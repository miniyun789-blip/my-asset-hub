const {test}=require('node:test'),assert=require('node:assert/strict');
require('../public/js/cashflow.js');
require('../public/js/portfolio.js');
const P=globalThis.Portfolio,C=globalThis.Cashflow;
function fixture(){
 return {
  config:{minCash:1000000,fx:1400,cashRiskId:'risk_4',risks:['risk_2','risk_4'],
    riskGroups:[{id:'risk_2',label:'위험'},{id:'risk_4',label:'안전'}],
    salary:{amount:4500000,day:31,autoApply:true,targetId:'cash'}},
  stocks:[{name:'A',ticker:'A',id:'a',buyKrw:100000,price:100000,quantity:1,risk:'risk_2'}],
  cash:{id:'cash',amount:2000000},
  savings:[{id:'bank',balance:3000000,liquidityType:'liquid',risk:'risk_4'},
    {id:'saving',name:'적금',balance:3000000,liquidityType:'fixed',risk:'risk_4',
     autoApply:true,monthlyPayment:500000,paymentDay:31,sourceAssetId:'cash'}],
  riskTargets:{risk_2:100,risk_4:0},allocations:{},recurringApplied:{},transactions:[],cashflows:[]
 };
}
for(const last of ['2027-02-28','2028-02-29','2026-04-30']){
 test('KST '+last+' handles day 31 once, income before transfer',()=>{
  const s=fixture(),at=Date.parse(last+'T00:00:00+09:00');
  s.cash.amount=0;
  assert.equal(C.apply(s,at-1).changes.length,0);
  const a=C.apply(s,at);
  assert.deepEqual(a.changes.map(x=>x.type),['salary','saving_transfer']);
  assert.equal(P.calc(a.state).total-P.calc(s).total,4500000);
  assert.equal(a.state.cash.amount,4000000);
  assert.equal(P.reserveInfo(a.state,at).scheduled,0);
  assert.equal(C.apply(a.state,at+100).changes.length,0);
  assert.equal(P.reserveInfo(a.state,at+86400000).scheduled,500000);
 });
}
for(const mode of ['investment','rebalance']){
 test(mode+': protect specified source and minimum in forecast and actual fill',()=>{
  const s=fixture(),p=P.riskPlan(s,{mode,contribution:5000000});
  assert.equal(p.cashAfter,1500000);
  assert.equal(p.trades[0].delta,35);
  const buy={id:'a',quantity:35,price:100000,fee:0};
  assert.throws(()=>P.execute(s,p,[{...buy,fee:1}]),/최소 현금/);
  const n=P.execute(s,p,[buy]);
  assert.equal(n.cash.amount,500000);
  assert.equal(n.savings[0].balance,1000000);
  assert.equal(n.savings[1].balance,3000000);
  assert.equal(P.calc(n).total,P.calc(s).total);
  assert.throws(()=>P.execute(s,{...p,at:'2000-01-01T00:00:00Z'},[buy]),/날짜/);
 });
}
test('two payments from one bank never reserve more than that source; inactive ignored',()=>{
 const s=fixture(),saving=s.savings[1];
 saving.sourceAssetId='bank';s.savings[0].balance=700000;
 s.savings.push({...saving,id:'second'});
 assert.deepEqual(C.holds(s),{bank:700000});
 saving.autoApply=false;assert.equal(P.reserveInfo(s).scheduled,500000);
 s.savings[2].sourceAssetId='missing';assert.equal(P.reserveInfo(s).scheduled,0);
});
test('partial fill and percentage reserve preserve cash for automated saving',()=>{
 const s=fixture();s.config.minCashMode='percent';s.config.minCash=10;
 const p=P.riskPlan(s,{mode:'investment',contribution:5000000});
 assert.equal(p.minCash,1310000);
 const n=P.execute(s,p,[{id:'a',quantity:30,price:100000,fee:500}]);
 assert.equal(n.cash.amount,500000);assert.equal(P.liquidTotal(n),1999500);
 assert.equal(P.calc(n).total,P.calc(s).total-500);
});
