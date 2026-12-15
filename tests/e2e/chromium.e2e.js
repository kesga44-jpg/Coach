// Browser QA in Chromium and WebKit; device emulation is not a physical device test.
const http=require('http'),fs=require('fs'),path=require('path');
const engine=process.env.E2E_BROWSER||'chromium';
let browserType,devices;
try{const pw=require('playwright');browserType=pw[engine];devices=pw.devices}catch{console.error('Playwright niet geïnstalleerd');process.exit(1)}
const ROOT=path.resolve(__dirname,'..','..'),OUT=path.join(__dirname,'output'),PORT=Number(process.env.E2E_PORT||8765);
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png'};
fs.mkdirSync(OUT,{recursive:true});
const server=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);
  if(p==='/api/chat' && q.method==='POST'){let body='';q.on('data',chunk=>body+=chunk);q.on('end',()=>{aiRequests++;r.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});r.end(JSON.stringify({message:{content:'ok'}}))});return}
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});fs.createReadStream(f).pipe(r)});
const results=[];let failed=0,aiRequests=0;
async function step(name,fn){try{await fn();results.push(['OK',name]);console.log('ok   ',name)}catch(e){failed++;results.push(['FOUT',name,e.message]);console.log('FOUT ',name,'—',e.message)}}
const assert=(c,m)=>{if(!c)throw new Error(m)};
const PAGES=['dashboard','players','attendance','trainings','exercises','matches','tactics','gamemodel','season','stats','notes','knowledge','documents','assistant','settings'];

(async()=>{
  await new Promise(r=>server.listen(PORT,'127.0.0.1',r));
  const base=`http://127.0.0.1:${PORT}/`;
  if(!['chromium','webkit'].includes(engine))throw new Error('Unsupported browser: '+engine);
  const browser=await browserType.launch();
  const watch=page=>{const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!/net::ERR|Failed to load resource/.test(m.text()))errs.push(m.text())});return errs};

  await step('desktop 1280: alle pagina\'s renderen zonder JavaScript-fouten',async()=>{
    const ctx=await browser.newContext({viewport:{width:1280,height:900}}),page=await ctx.newPage(),errs=watch(page);
    await page.goto(base);await page.waitForSelector('#app .card, #app section, #app div');
    for(const p of PAGES){await page.click(`.side-nav [data-page="${p}"]`);await page.waitForTimeout(120);const len=await page.$eval('#app',e=>e.innerHTML.length);assert(len>200,`pagina ${p} leeg`)}
    assert((await page.getAttribute('.side-nav [data-page="settings"]','aria-current'))==='page','aria-current op actieve pagina');
    await page.click('.side-nav [data-page="dashboard"]');await page.screenshot({path:path.join(OUT,'desktop-dashboard.png')});
    assert(!errs.length,'fouten: '+errs.join(' | '));await ctx.close();
  });

  for(const [label,dev] of [['iPhone 13',devices['iPhone 13']],['iPad (gen 7)',devices['iPad (gen 7)']]]){
    await step(`${label} (${engine}-emulatie): navigatie zichtbaar, geen horizontaal scrollen`,async()=>{
      const {defaultBrowserType,...opts}=dev;const ctx=await browser.newContext(opts),page=await ctx.newPage(),errs=watch(page);
      await page.goto(base);await page.waitForTimeout(300);
      const mobile=opts.viewport.width<740;
      if(!mobile)assert(await page.isVisible('.sidebar'),'zijmenu zichtbaar');
      if(mobile)assert(await page.isVisible('.bottom-nav'),'onderste navigatie zichtbaar');
      assert(await page.isVisible('.vis-next-training'),'nieuw trainingsblok zichtbaar');
      await page.screenshot({path:path.join(OUT,`${label.replace(/\W+/g,'-')}-dashboard.png`)});
      for(const p of mobile?['dashboard','players','matches','stats','more']:['dashboard','players','trainings','matches','settings']){
        await page.click(mobile?`.bottom-nav [data-page="${p}"]`:`.side-nav [data-page="${p}"]`);await page.waitForTimeout(150);
        const o=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);assert(o<=1,`pagina ${p}: ${o}px horizontale overloop`);
      }
      if(mobile){
        // Every secondary module must remain reachable through Meer.
        for(const p of ['coachtoolkit','trainings','attendance','exercises','tactics','gamemodel','season','notes','knowledge','kennis','documents','assistant','settings']){
          await page.click('.bottom-nav [data-page="more"]');
          await page.click('#app [data-go="'+p+'"]');
          await page.waitForFunction(()=>!document.querySelector('#app .more-link') && document.querySelector('#app').innerHTML.length>200);
          const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
          assert(overflow<=1,'module '+p+': '+overflow+'px horizontale overloop');
        }
      }
      await page.screenshot({path:path.join(OUT,`${label.replace(/\W+/g,'-')}.png`)});
      assert(!errs.length,'fouten: '+errs.join(' | '));await ctx.close();
    });
  }

  await step('XSS: kwaadaardige namen/teksten worden op alle pagina\'s als tekst getoond, niet uitgevoerd',async()=>{
    const ctx=await browser.newContext({viewport:{width:1280,height:900}}),page=await ctx.newPage();
    const X='<img src=x onerror="window.__xss=(window.__xss||0)+1">';
    await page.goto(base);await page.waitForTimeout(200);
    await page.evaluate(X=>{const d=JSON.parse(localStorage.getItem('footballCoachDataV2'));
      d.players[0].firstName=X;d.players[0].lastName=X;d.players[0].name=X+' '+X;d.players[0].notes=X;d.players[0].developmentGoals=X;
      d.teams[0].name=X;d.matches[0].opponent=X;d.matches[0].notes=X;d.exercises[0].name=X;d.exercises[0].description=X;
      d.trainings[0].focus=X;d.trainings[0].coachNotes=X;d.coachNotes.push({id:'nx',teamId:d.teams[0].id,date:'2026-10-01',category:'Training',text:X});
      localStorage.setItem('footballCoachDataV2',JSON.stringify(d));
      localStorage.setItem('footballCoachKnowledgeV1',JSON.stringify({version:1,updates:[{id:'u',fingerprint:'f',importedAt:'2026',root:{title:X,update_date:'2026-10-01',next_training_action:X},itemIds:['i']}],items:[{id:'i',updateId:'u',category:'Overig',raw:{title:X,source:'javascript:alert(1) '+X,key_findings:X}}]}));
    },X);
    await page.reload();await page.waitForTimeout(300);
    for(const p of PAGES){await page.click(`.side-nav [data-page="${p}"]`);await page.waitForTimeout(100)}
    await page.click('.side-nav [data-page="players"]');await page.waitForTimeout(100);
    const prof=await page.$('[data-player-profile],[data-open-player],[data-player]');if(prof){await prof.click().catch(()=>{});await page.waitForTimeout(150)}
    await page.evaluate(()=>{if(typeof setPage==='function')setPage('kennis')});await page.waitForTimeout(150);
    for(const tab of ['advies','artikelen']){const b=await page.$(`[data-kd="tab"][data-kd-id="${tab}"]`);if(b){await b.click();await page.waitForTimeout(100)}}
    const hits=await page.evaluate(()=>window.__xss||0);
    const jsLinks=await page.$$eval('a[href^="javascript:"]',a=>a.length);
    assert(hits===0,`script uitgevoerd (${hits}x)`);assert(jsLinks===0,'javascript:-link gevonden');
    await ctx.close();
  });

  await step('AI-preview: lokaal endpoint toont exact verzoek zonder namen; annuleren verstuurt niets',async()=>{
    const ctx=await browser.newContext({viewport:{width:1280,height:900}}),page=await ctx.newPage();const before=aiRequests;
    await page.goto(base);await page.waitForTimeout(200);
    const names=await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('footballCoachDataV2'));d.ai={...d.ai,endpoint:location.origin+'/api/chat',model:'testmodel'};localStorage.setItem('footballCoachDataV2',JSON.stringify(d));return d.players.map(p=>p.name)});
    await page.reload();await page.click('.side-nav [data-page="assistant"]');
    await page.fill('#assistantPrompt','Welke spelers hebben de laagste trainingsopkomst?');await page.click('[data-run-assistant]');
    await page.waitForSelector('#aiPreviewBody',{timeout:3000});
    const body=await page.textContent('#aiPreviewBody');
    assert(body.includes('S1')&&!names.some(n=>body.includes(n)),'preview zonder namen');
    await page.screenshot({path:path.join(OUT,'ai-preview.png')});
    await page.click('#modal .modal-actions [value="cancel"]');await page.waitForTimeout(200);
    assert(aiRequests===before,'niets verstuurd na annuleren');
    await page.click('[data-run-assistant]');await page.waitForSelector('#aiPreviewBody');await page.click('#modalSave');await page.waitForFunction(()=>/Bron: lokaal AI-model/.test(document.querySelector('.assistant-box')?.textContent||''),null,{timeout:10000});
    assert(aiRequests===before+1,'precies één verzoek na “Versturen”');
    assert(/Bron: lokaal AI-model/.test(await page.textContent('.assistant-box')),'bronlabel');
    await ctx.close();
  });

  await step('back-up downloaden bevat backupMeta en Kennis & Ontwikkeling',async()=>{
    const ctx=await browser.newContext({acceptDownloads:true}),page=await ctx.newPage();
    await page.addInitScript(()=>{if(!localStorage.getItem('footballCoachKnowledgeV1'))localStorage.setItem('footballCoachKnowledgeV1',JSON.stringify({version:1,updates:[{id:'u1',fingerprint:'f',importedAt:'2026-10-01',root:{title:'U'},itemIds:['i1']}],items:[{id:'i1',updateId:'u1',category:'Overig',raw:{title:'E2E-artikel',source:'Bron'}}]}))});
    await page.goto(base);await page.click('.side-nav [data-page="settings"]');
    const [dl]=await Promise.all([page.waitForEvent('download'),page.click('[data-export]')]);
    const data=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
    assert(data.backupMeta&&data.backupMeta.appVersion,'backupMeta ontbreekt');
    assert(data.knowledgeModule&&data.knowledgeModule.updates[0].items[0].raw.title==='E2E-artikel','kennis ontbreekt');
    assert(Array.isArray(data.trainings)&&data.trainings.length>0,'trainingen ontbreken');
    await ctx.close();
  });

  await step('offline: na eerste bezoek start de app zonder netwerk (service worker)',async()=>{
    const ctx=await browser.newContext(),page=await ctx.newPage(),errs=watch(page);
    await page.goto(base);await page.evaluate(()=>navigator.serviceWorker.ready);
    await page.reload();await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await ctx.setOffline(true);
    // WebKit can reject the navigation promise even when cached content is available.
    await page.reload().catch(e=>{if(engine!=='webkit'||!e.message.includes('WebKit encountered an internal error'))throw e});
    await page.waitForFunction(()=>document.querySelector('#app')?.innerHTML.length>200 && /Offline/.test(document.querySelector('#connectionState')?.textContent||''),null,{timeout:5000});
    assert((await page.$eval('#app',e=>e.innerHTML.length))>200,'app leeg offline');
    assert(/Offline/.test(await page.textContent('#connectionState')),'offline-indicator');
    await page.click('.side-nav [data-page="trainings"]');
    await ctx.setOffline(false);
    assert(!errs.length,'fouten: '+errs.join(' | '));await ctx.close();
  });

  await browser.close();server.close();
  fs.writeFileSync(path.join(OUT,'resultaat.json'),JSON.stringify({at:new Date().toISOString(),results},null,2));
  console.log(failed?`${failed} browserstap(pen) mislukt`:'ALLE BROWSERSTAPPEN GESLAAGD');process.exit(failed?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
