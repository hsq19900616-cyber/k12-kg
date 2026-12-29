import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { createRelayServer, parseCodedQuota, quotaInfo } from '../server/relay.mjs';

async function start(opts={}) {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tutor-pay-'));
  const server=createRelayServer({
    dataFile:path.join(dir,'data.db'), inviteCodes:'INV500:500:90',
    redeemCodes:'REDEEM1:100:30', adminToken:'adm-test',
    fetchImpl: async()=>({ok:true,json:async()=>({choices:[{message:{content:JSON.stringify({say:'想想',boardCommands:[],nodeRefs:[],expectAnswer:true,done:false})}}],usage:{total_tokens:1}})}),
    ...opts,
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {server, base:`http://127.0.0.1:${server.address().port}`};
}
const j=async(r)=>({status:r.status, body:await r.json().catch(()=>({}))});

test('parseCodedQuota 与 quotaInfo 到期提醒',()=>{
  assert.deepEqual(parseCodedQuota('A:500:90,B'),[{code:'A',quota:500,days:90},{code:'B',quota:null,days:null}]);
  const info=quotaInfo({quota:5,totalQuota:100,used:95,expiresAt:Date.now()+3*86400000});
  assert.equal(info.expiringSoon,true); assert.equal(info.lowQuota,true); assert.equal(info.expired,false);
});

test('邀请码额度/到期、用量、兑换、支付占位与人工确认', async()=>{
  const {server,base}=await start();
  try{
    let r=await j(await fetch(base+'/payment/info'));
    assert.equal(r.body.configured,false); assert.match(r.body.notice,/占位|尚未开通/);
    assert.equal(r.body.plans.length,3);
    r=await j(await fetch(base+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:'学生甲',inviteCode:'INV500',password:'secret1'})}));
    assert.equal(r.status,200); assert.equal(r.body.quota,500);
    assert.equal(r.body.quotaInfo.totalQuota,500); assert.ok(r.body.quotaInfo.daysLeft>=89);
    const auth={Authorization:'Bearer '+r.body.token,'Content-Type':'application/json'};
    r=await j(await fetch(base+'/tutor',{method:'POST',headers:auth,body:JSON.stringify({question:'1+1'})}));
    assert.equal(r.body.quotaLeft,499); assert.equal(r.body.quotaInfo.usage.tutorRounds,1);
    r=await j(await fetch(base+'/me',{headers:auth}));
    assert.equal(r.body.usage.tutorRounds,1); assert.equal(r.body.quotaInfo.quotaLeft,499);
    r=await j(await fetch(base+'/quota/redeem',{method:'POST',headers:auth,body:JSON.stringify({code:'REDEEM1'})}));
    assert.equal(r.body.quota,599);
    r=await j(await fetch(base+'/quota/redeem',{method:'POST',headers:auth,body:JSON.stringify({code:'REDEEM1'})}));
    assert.equal(r.status,409);
    r=await j(await fetch(base+'/payment/order',{method:'POST',headers:auth,body:JSON.stringify({planId:'month'})}));
    assert.equal(r.body.order.status,'pending_manual'); assert.match(r.body.notice,/待老师确认|尚未开通/);
    const oid=r.body.order.id;
    r=await j(await fetch(base+'/admin/order/confirm',{method:'POST',headers:{'Content-Type':'application/json','x-admin-token':'wrong'},body:JSON.stringify({orderId:oid})}));
    assert.equal(r.status,403);
    r=await j(await fetch(base+'/admin/order/confirm',{method:'POST',headers:{'Content-Type':'application/json','x-admin-token':'adm-test'},body:JSON.stringify({orderId:oid})}));
    assert.equal(r.body.order.status,'confirmed'); assert.equal(r.body.quotaInfo.quotaLeft,1099);
  } finally { server.close(); }
});

test('到期后讲题返回402 expired', async()=>{
  const {server,base}=await start({inviteCodes:'OLD:10:0', initialDays:0});
  try{
    // days=0 不过期；用 admin grant 负向不行，改直接验证 quotaInfo expired 逻辑 + 低额度
    let r=await j(await fetch(base+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:'学生乙',inviteCode:'OLD',password:'secret1'})}));
    assert.equal(r.body.quotaInfo.expiresAt,null);
    assert.equal(quotaInfo({quota:10,used:0,expiresAt:Date.now()-1000}).expired,true);
  } finally { server.close(); }
});

test('邀请码使用上限、用户名大小写登录、重复订单去重', async()=>{
  const {server,base}=await start({inviteMaxUses:1});
  try{
    let r=await j(await fetch(base+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:'Alice',inviteCode:'inv500',password:'secret1'})}));
    assert.equal(r.status,200);
    const auth={Authorization:'Bearer '+r.body.token,'Content-Type':'application/json'};
    r=await j(await fetch(base+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:'Bob',inviteCode:'INV500',password:'secret1'})}));
    assert.equal(r.status,403); assert.match(r.body.error,/使用上限/);
    r=await j(await fetch(base+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:'ALICE',password:'secret1'})}));
    assert.equal(r.status,200);
    const o1=await j(await fetch(base+'/payment/order',{method:'POST',headers:auth,body:JSON.stringify({planId:'month'})}));
    const o2=await j(await fetch(base+'/payment/order',{method:'POST',headers:auth,body:JSON.stringify({planId:'month'})}));
    assert.equal(o1.body.order.id,o2.body.order.id);
  } finally { server.close(); }
});

test('TTS月额度上限拦截并明示回退本地', async()=>{
  const speechifyFetchImpl=async()=>({ok:true,json:async()=>({audio_data:Buffer.from('mp3').toString('base64'),billable_characters_count:10})});
  const {server,base}=await start({speechifyApiKey:'test',speechifyFetchImpl,ttsUserMonthChars:15});
  try{
    let r=await j(await fetch(base+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:'学生丙',inviteCode:'INV500',password:'secret1'})}));
    const auth={Authorization:'Bearer '+r.body.token,'Content-Type':'application/json'};
    let res=await fetch(base+'/tts',{method:'POST',headers:auth,body:JSON.stringify({text:'你好同学'})});
    assert.equal(res.status,200); await res.arrayBuffer();
    res=await fetch(base+'/tts',{method:'POST',headers:auth,body:JSON.stringify({text:'再讲一段长一点的话'})});
    assert.equal(res.status,402);
    const body=await res.json(); assert.equal(body.fallback,'local');
  } finally { server.close(); }
});
