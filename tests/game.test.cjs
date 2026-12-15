const assert=require('node:assert/strict');
const test=require('node:test');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(new URL('../index.html','file://'+__filename),'utf8');
const code=html.split('<script>')[1].split('</script>')[0].split("if(location.hash")[0];
const run=expr=>vm.runInNewContext(code+'\n'+expr);
test('all generated equations use the printed digits in order and have exactly one correct choice',()=>{
  const report=run(`(()=>{
    let seen=0,fail=[];
    for(const q of equationPool){
      const opts=equationOptions(q.ns,q.os,q.r);
      const value=x=>{const [l,r]=x.split(' = ');return Math.abs(Function('return '+l.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-'))()-Number(r))<1e-9};
      if(opts.length!==4||new Set(opts).size!==4||opts.filter(value).length!==1||opts.some(x=>x.replace(/[^0-9]/g,'')!==q.block))fail.push(q);
      seen++;
    }
    return [seen,fail.length]
  })()`);
  assert.ok(report[0]>6000);assert.equal(report[1],0);
});
test('the example on 1236AR uses all four digits, with only one valid option',()=>{
  const r=run(`[calc([1,2,3],['+','+']),equationText([1,2,3],['+','+'],6),equationOptions([1,2,3],['+','+'],6).length]`);
  assert.deepEqual(Array.from(r),[6,'1 + 2 + 3 = 6',4]);
});
test('Connections families are mutually exclusive with at least four examples each',()=>{
  const r=run(`(()=>{const f=patterns.slice(0,6),v=f.flatMap(x=>x.s);return [f.every(x=>x.s.length>=4),v.length===new Set(v).size]})()`);
  assert.deepEqual(Array.from(r),[true,true]);
});
test('daily seeds are reproducible for a date and change by date and round',()=>{
  const make=(day,i)=>Array.from(run(`Array.from({length:16},seedRandom(${JSON.stringify('plate-spotter-1:'+day+':'+i)}))`));
  assert.deepEqual(make('2026-12-14',0),make('2026-12-14',0));
  assert.notDeepEqual(make('2026-12-14',0),make('2026-12-15',0));
  assert.notDeepEqual(make('2026-12-14',0),make('2026-12-14',1));
});
