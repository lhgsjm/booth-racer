const assert=require('node:assert/strict');
const script=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const labels=[];
const ctx={fillText:t=>labels.push(t),fillRect(){},save(){},restore(){}};
const nodes={};
const document={getElementById:id=>nodes[id]??={selectedIndex:1,getContext:()=>ctx,replaceChildren(){}},createElement:()=>({})};
require('node:vm').runInNewContext(script+`
start();next=Infinity;held=true;
for(let i=0;i<181;i++)step();
assert.equal(score,361);assert.equal(charge,0);
function coffee(){o=[{x:p,y:485,t:'☕'}];step()}
coffee();assert.equal(charge,60);assert.equal(score,562);
held=false;step();assert.equal(charge,60);
coffee();coffee();coffee();assert.equal(charge,180);
keys.add('ArrowUp');step();assert.equal(charge,179);
for(const [i,name] of ['OPENING','RETAKE','CLUTCH'].entries()){
  ticks=i*900;if(i){ticks--;step()}
  labels.length=0;draw();assert(labels.some(t=>t.startsWith(name)&&(!i||t.includes('SPEED ↑'))));
  ticks+=120;labels.length=0;draw();assert(!labels.some(t=>t.includes('KILLS')));
}
`,{assert,labels,document,window:{},performance,addEventListener(){},requestAnimationFrame(){}});