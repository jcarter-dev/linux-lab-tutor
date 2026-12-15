const test=require("node:test"); const assert=require("node:assert/strict");
const {lessons,check,inspect}=require("./logic.js");
for(const [i,t] of lessons.entries()) test(t.title+" validates answer and sample",()=>{assert.match(check(i,t.options[t.answer]),/^Correct/);assert.match(check(i,t.options[(t.answer+1)%3]),/^Not quite/);assert.match(inspect(i,t.example),/^Looks like/);});
test("invalid input is safe",()=>{assert.match(check(0,null),/Choose/);assert.match(inspect(0,"<script>"),/doesn’t look/);});

