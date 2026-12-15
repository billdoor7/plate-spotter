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
      if(opts.length!==4||new Set(opts).size!==4||opts.filter(value).length!==1||(q.block.length!==4||opts.some(x=>x.replace(/[^0-9]/g,'')!==q.block)))fail.push(q);
      seen++;
    }
    return [seen,fail.length]
  })()`);
  assert.ok(report[0]>1000);assert.equal(report[1],0);
});
test('the example on 1236AR uses all four digits, with only one valid option',()=>{
  const r=run(`[calc([1,2,3],['+','+']),equationText([1,2,3],['+','+'],6),equationOptions([1,2,3],['+','+'],6).length]`);
  assert.deepEqual(Array.from(r),[6,'1 + 2 + 3 = 6',4]);
});
test('Connections families are mutually exclusive with at least four examples each',()=>{
  const r=run(`(()=>{const f=patterns,v=f.flatMap(x=>x.s);return [f.every(x=>x.s.length>=4),v.length===new Set(v).size]})()`);
  assert.deepEqual(Array.from(r),[true,true]);
});
test('daily seeds are reproducible for a date and change by date and round',()=>{
  const make=(day,i)=>Array.from(run(`Array.from({length:16},seedRandom(${JSON.stringify('plate-spotter-2:'+day+':'+i)}))`));
  assert.deepEqual(make('2026-12-14',0),make('2026-12-14',0));
  assert.notDeepEqual(make('2026-12-14',0),make('2026-12-15',0));
  assert.notDeepEqual(make('2026-12-14',0),make('2026-12-14',1));
});
test('road trip covers all 50 states with four unique options in both quiz types',()=>{
  const r=run(`(()=>{
    const all=STATE_DECK;
    const signature=s=>s.replace(/[^A-Z0-9]/g,'').replace(/[A-Z]/g,'A').replace(/[0-9]/g,'1');
    let masks=true,places=true,sources=true;
    for(const q of all){
      for(let i=0;i<24;i++){
        const a=statePuzzle(q,'format',i), b=statePuzzle(q,'place',i);
        masks &&= a.options.length===4 && new Set(a.options.map(signature)).size===4 && a.options.includes(q[2]);
        places &&= b.options.length===4 && new Set(b.options).size===4 && b.options.includes(q[1]);
      }
      sources &&= (q[4]||PLATE_ARCHIVE).startsWith('https://');
    }
    const ca=statePuzzle(all.find(x=>x[0]==='CA'),'mix',0);
    return [new Set(all.map(x=>x[0])).size,masks,places,sources,ca.correct,ca.options.includes('1ABC234')]
  })()`);
  assert.deepEqual(Array.from(r),[50,true,true,true,'123ABC4',true]);
});
test('all printed digits survive insertion of the letter hint in either layout',()=>{
  const r=run(`(()=>{let count=0,errors=0;for(const p of patterns)for(const s of p.s)for(const style of ['classic','reverse']){
    const tag=p.words[0],q=puzzlePlate(s,tag,style);count++;
    if(s.length!==4||q.raw.replace(/[A-Z]/g,'')!==s||q.raw.replace(/\\d/g,'')!==tag||!wordNotes[tag])errors++;
  }return [count,errors]})()`);
  assert.ok(r[0]>100);assert.equal(r[1],0);
});
