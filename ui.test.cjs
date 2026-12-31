const fs=require('node:fs'),vm=require('node:vm'),test=require('node:test'),assert=require('node:assert/strict'),lab=require('./logic.js');
function page(){
 const items=new Map();
 function node(){return {textContent:'',value:'',selectedIndex:0,selection:null,children:[],add(x){this.children.push(x)},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x}}}
 function get(id){if(!items.has(id))items.set(id,node());return items.get(id)}
 const html=fs.readFileSync('index.html','utf8'),src=html.match(/<script>([\s\S]+)<\/script>/)[1];
 vm.runInNewContext(src,{lab,document:{getElementById:get,createElement:node},Option:function(text){this.text=text},FormData:class{constructor(t){this.t=t}get(){return this.t.selection}}});
 return get;
}
test('editing inspected output invalidates feedback; inspect current text on demand',()=>{
 const $=page();$('sample').onclick();$('run').onclick();assert.match($('output').textContent,/Looks like the expected/);
 $('input').value='unrelated fictional text';$('input').oninput?.();assert.doesNotMatch($('output').textContent,/Looks like the expected/);assert.match($('output').textContent,/Inspect output/);
 $('run').onclick();assert.match($('output').textContent,/doesn’t look like/);
 $('input').value='';$('input').oninput?.();assert.equal($('output').textContent,'Ready for input.');
});
test('changing a checked radio invalidates old feedback; recheck yields new result',()=>{
 const $=page(),form=$('choices');form.selection=lab.lessons[0].options[0];form.onsubmit({target:form,preventDefault(){}});assert.match($('feedback').textContent,/^Correct/);
 form.selection=lab.lessons[0].options[1];form.onchange?.();assert.doesNotMatch($('feedback').textContent,/^Correct/);assert.match($('feedback').textContent,/Check answer/);
 form.onsubmit({target:form,preventDefault(){}});assert.match($('feedback').textContent,/^Not quite/);
});
test('sample and switching lessons remain deliberate and clear prior results',()=>{
 const $=page();$('sample').onclick();assert.match($('output').textContent,/Sample loaded/);$('run').onclick();$('choices').selection=lab.lessons[0].options[0];$('choices').onsubmit({target:$('choices'),preventDefault(){}});
 $('lesson').selectedIndex=1;$('lesson').onchange();assert.equal($('input').value,'');assert.equal($('output').textContent,'Ready for input.');assert.equal($('feedback').textContent,'');$('sample').onclick();$('run').onclick();assert.match($('output').textContent,/df -h/);
});
