// Run with Node.js and Playwright available: node tools/verify-portfolio.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{once}=require('node:events');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.mp4':'video/mp4'};
const server=http.createServer((req,res)=>{
  let requested=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(requested==='/')requested='/index.html';
  let file=path.resolve(root,'.'+requested);
  if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
  if(!fs.existsSync(file)&&!path.extname(file))file+='.html';
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end();}
  res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
});
(async()=>{
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  const errors=[],failed=[],counts=[];
  try {
    for(const width of [360,390,768,1440]){
      const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
      const page=await context.newPage();
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))failed.push(r.status()+' '+r.url())});
      await page.goto(base+'/projects',{waitUntil:'networkidle'});
      assert.deepEqual(await page.locator('main h2').allTextContents(),['Rango B','Rango A','Developed projects']);
      assert.equal(await page.locator('.catalog .line ul li').count(),5);
      assert.equal(await page.locator('.catalog .line ul li span').allTextContents().then(x=>x.join('|')),'USD 59|USD 99|USD 59|USD 249|USD 299');
      await page.locator('.work-card-head a').first().click();
      await page.waitForFunction(()=>document.querySelector('#gym-omar').open);
      for (const btn of await page.locator('#gym-omar .gallery-choice').all()){
        await btn.click();
        assert.equal(await page.locator('#gym-omar figure:not([hidden])').count(),1);
        const img=page.locator('#gym-omar figure:not([hidden]) img');
        await img.scrollIntoViewIfNeeded();
        await img.evaluate(el=>el.decode());
        assert(await img.evaluate(el=>el.naturalWidth>0));
      }
      const media=page.locator('#gym-omar video');
      const mediaResult=await media.evaluate(v=>new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('Video metadata timeout')),12000);v.addEventListener('loadedmetadata',()=>{clearTimeout(timeout);resolve({duration:v.duration,width:v.videoWidth,height:v.videoHeight})},{once:true});v.addEventListener('error',()=>{clearTimeout(timeout);reject(new Error('Video could not load'))},{once:true});v.preload='metadata';v.load();}));
      assert.equal(mediaResult.width,1920);assert.equal(mediaResult.height,1080);assert(mediaResult.duration>40&&mediaResult.duration<45);
      await page.goto(base+'/projects#sintara-website',{waitUntil:'networkidle'});
      await page.waitForFunction(()=>document.querySelector('#sintara-website').open);
      for (const btn of await page.locator('#sintara-website .gallery-choice').all()){
        await btn.click();assert.equal(await page.locator('#sintara-website figure:not([hidden])').count(),1);
        const img=page.locator('#sintara-website figure:not([hidden]) img');
        await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert(await img.evaluate(el=>el.naturalWidth>0));
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+width);
      for(const link of await page.locator('main a[href^="rango-b.html#"]').all()){
        const href=await link.getAttribute('href');
        const [pathname,id]=href.split('#');
        const response=await page.request.get(base+'/'+pathname);
        assert.equal(response.status(),200);
        assert((await response.text()).includes('id="'+id+'"')||(await response.text()).includes("id='"+id+"'"),'Missing anchor '+href);
      }
      counts.push({width,services:5,gymScreens:6,websiteScreens:5,video:mediaResult.duration,horizontalOverflow:false});
      if(process.env.PORTFOLIO_SCREENSHOTS){
        await page.goto(base+'/projects',{waitUntil:'networkidle'});
        await page.locator('#developed-projects').scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(process.env.PORTFOLIO_SCREENSHOTS,'projects-'+width+'.png'),fullPage:true});
        if(width===1440||width===390){
          await page.goto(base+'/projects#gym-omar',{waitUntil:'networkidle'});
          await page.locator('#gym-omar summary').scrollIntoViewIfNeeded();
          await page.screenshot({path:path.join(process.env.PORTFOLIO_SCREENSHOTS,'gym-'+width+'.png')});
        }
      }
      await context.close();
    }
    assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
    console.log(JSON.stringify({result:'PASS',checks:counts,runtimeErrors:errors,failedRequests:failed},null,2));
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});
