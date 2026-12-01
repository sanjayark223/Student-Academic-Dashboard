/* app.js - data, page templates and rendering */
var courses=[
{n:"Calculus II",c:"MATH 201",g:88,l:"A-",cr:4,p:"Dr. Reyes",att:94,wk:[["Mon","09:00–10:30","Hall B2"],["Wed","09:00–10:30","Hall B2"],["Fri","11:00–12:00","Tutorial 4"]]},
{n:"Data Structures",c:"CS 220",g:92,l:"A",cr:4,p:"Prof. Lindqvist",att:98,wk:[["Tue","10:00–11:30","Lab 3"],["Thu","10:00–11:30","Lab 3"]]},
{n:"Organic Chemistry",c:"CHEM 210",g:76,l:"C+",cr:3,p:"Dr. Haddad",att:81,wk:[["Mon","13:00–14:30","Sci 101"],["Thu","14:00–17:00","Chem Lab"]]},
{n:"Technical Writing",c:"ENG 150",g:84,l:"B",cr:3,p:"Ms. Park",att:90,wk:[["Wed","14:00–15:30","Arts 12"]]},
{n:"Intro to Economics",c:"ECON 101",g:79,l:"B-",cr:3,p:"Dr. Mbeki",att:86,wk:[["Tue","13:00–14:30","Hall A1"],["Fri","13:00–14:00","Tutorial 2"]]}];
var terms=[["Fall Y1",3.1],["Spring Y1",3.3],["Fall Y2 (now)",3.45]];
var pts={"A":4,"A-":3.7,"B+":3.3,"B":3,"B-":2.7,"C+":2.3,"C":2,"C-":1.7,"D":1,"F":0};
var tasks=[
{t:"Calculus problem set 9",c:"MATH 201",d:"2026-12-02",done:false},
{t:"Org Chem lab report",c:"CHEM 210",d:"2026-12-04",done:false},
{t:"Data Structures project: graph search",c:"CS 220",d:"2026-12-07",done:false},
{t:"Economics reading: chapter 11",c:"ECON 101",d:"2026-12-01",done:true},
{t:"Technical Writing draft 3",c:"ENG 150",d:"2026-11-28",done:false}];
var filter="all",today="2026-11-30";
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(d){return new Date(d+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}
function gpa(list){var c=0,s=0;list.forEach(function(x){c+=x.cr;s+=x.cr*pts[x.l]});return s/c}
function dueTag(t){if(t.done)return'<span class="tag">Done</span>';return t.d<today?'<span class="tag late">Overdue · '+fmt(t.d)+'</span>':'<span class="tag">Due '+fmt(t.d)+'</span>'}
function chart(){var w=420,h=170,p=34,mn=2.8,mx=3.8,i=0;
var xy=terms.map(function(t,k){return[p+k*(w-2*p)/(terms.length-1),h-p-(t[1]-mn)/(mx-mn)*(h-2*p)]});
var pl=xy.map(function(a){return a.join(",")}).join(" ");
return'<svg viewBox="0 0 '+w+' '+h+'" width="100%" role="img" aria-label="GPA by term: '+terms.map(function(t){return t[0]+" "+t[1]}).join(", ")+'"><polyline points="'+pl+'" fill="none" stroke="var(--brand)" stroke-width="3"/>'+
xy.map(function(a,k){return'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="var(--hi)" stroke="var(--brand)" stroke-width="2"/><text x="'+a[0]+'" y="'+(a[1]-12)+'" text-anchor="middle">'+terms[k][1].toFixed(2)+'</text><text x="'+a[0]+'" y="'+(h-8)+'" text-anchor="middle">'+terms[k][0]+'</text>'}).join("")+'</svg>'}
var pages={
overview:function(){
var up=tasks.filter(function(t){return!t.done}).sort(function(a,b){return a.d<b.d?-1:1}).slice(0,3);
return'<h1>Good morning, Sanjay</h1><p class="sub">Monday, November 30 · three weeks to finals</p>'+
'<div class="panel"><h2>Up next</h2>'+up.map(function(t){return'<div class="row"><div class="grow"><b>'+esc(t.t)+'</b><br><small>'+t.c+'</small></div>'+dueTag(t)+'</div>'}).join("")+'<p style="margin:12px 0 0"><a href="#tasks">See all tasks</a></p></div>'+
'<div class="grid"><div class="panel"><h2>GPA by term</h2>'+chart()+'</div>'+
'<div class="panel"><h2>Attendance</h2>'+courses.map(function(c){return'<div style="margin-bottom:12px"><div class="row" style="padding:0 0 4px;border:0"><span class="grow">'+c.n+'</span><small>'+c.att+'%</small></div><div class="bar"><i style="width:'+c.att+'%"></i></div></div>'}).join("")+'</div></div>'+
'<div class="panel stats" style="margin-top:20px"><div><b>'+gpa(courses).toFixed(2)+'</b><span class="mute">Current GPA</span></div><div><b>'+courses.reduce(function(a,c){return a+c.cr},0)+'</b><span class="mute">Credits this term</span></div><div><b>'+tasks.filter(function(t){return!t.done}).length+'</b><span class="mute">Open tasks</span></div></div>'},
courses:function(){
return'<h1>Courses</h1><p class="sub">Your five courses this term.</p><div class="grid">'+courses.map(function(c){return'<div class="panel"><h2>'+c.n+'</h2><p class="mute" style="margin:0 0 12px">'+c.c+' · '+c.p+' · '+c.cr+' credits</p><div class="row" style="padding:4px 0 8px;border:0"><span class="grow">Current grade</span><b>'+c.g+'% · '+c.l+'</b></div><div class="bar"><i style="width:'+c.g+'%"></i></div>'+c.wk.map(function(w){return'<div class="slot" style="margin-top:8px"><time>'+w[0]+' '+w[1]+'</time><span>'+w[2]+'</span></div>'}).join("")+'</div>'}).join("")+'</div>'},
grades:function(){
var opts=Object.keys(pts);
return'<h1>Grades</h1><p class="sub">See where you stand, then try what-if scenarios.</p>'+
'<div class="panel scroll"><table><thead><tr><th>Course</th><th>Credits</th><th>Score</th><th>Grade</th><th>What if I finish with…</th></tr></thead><tbody>'+courses.map(function(c,i){return'<tr><td>'+c.n+'</td><td>'+c.cr+'</td><td>'+c.g+'%</td><td>'+c.l+'</td><td><select data-i="'+i+'" aria-label="Final grade for '+c.n+'">'+opts.map(function(o){return'<option'+(o===c.l?' selected':'')+'>'+o+'</option>'}).join("")+'</select></td></tr>'}).join("")+'</tbody></table></div>'+
'<div class="panel stats"><div><b>'+gpa(courses).toFixed(2)+'</b><span class="mute">Current term GPA</span></div><div><b id="wi">'+gpa(courses).toFixed(2)+'</b><span class="mute">What-if term GPA</span></div></div>'},
schedule:function(){
var days=["Mon","Tue","Wed","Thu","Fri"];
return'<h1>Weekly schedule</h1><p class="sub">Classes, labs and tutorials.</p><div class="panel">'+days.map(function(d){var s=[];courses.forEach(function(c){c.wk.forEach(function(w){if(w[0]===d)s.push([w[1],c.n,w[2]])})});s.sort();return'<div class="day"><h3>'+d+'</h3><div>'+s.map(function(x){return'<div class="slot"><time>'+x[0]+'</time><span><b>'+x[1]+'</b> <span class="mute">'+x[2]+'</span></span></div>'}).join("")+'</div></div>'}).join("")+'</div>'},
tasks:function(){
var list=tasks.map(function(t,i){return[t,i]}).filter(function(x){return filter==="all"||(filter==="open"?!x[0].done:x[0].done)});
var n=tasks.filter(function(t){return t.done}).length;
return'<h1>Tasks</h1><p class="sub">'+n+' of '+tasks.length+' finished.</p><div class="bar" style="margin-bottom:20px"><i style="width:'+Math.round(n/tasks.length*100)+'%"></i></div>'+
'<div class="chips">'+["all","open","done"].map(function(f){return'<button data-f="'+f+'" aria-pressed="'+(f===filter)+'">'+f[0].toUpperCase()+f.slice(1)+'</button>'}).join("")+'</div>'+
'<div class="panel">'+(list.length?list.map(function(x){var t=x[0];return'<div class="row'+(t.done?' done':'')+'"><input type="checkbox" data-t="'+x[1]+'"'+(t.done?' checked':'')+' aria-label="Mark '+esc(t.t)+' done"><div class="grow"><span class="t">'+esc(t.t)+'</span><br><small>'+t.c+'</small></div>'+dueTag(t)+'</div>'}).join(""):'<p class="mute">Nothing here yet. Add a task below.</p>')+'</div>'+
'<form class="add panel" id="add"><input type="text" id="nt" placeholder="New task, e.g. Read chapter 12" aria-label="Task name" required><select id="nc" aria-label="Course">'+courses.map(function(c){return'<option>'+c.c+'</option>'}).join("")+'</select><input type="date" id="nd" aria-label="Due date" value="2026-12-05" required><button class="primary">Add task</button></form>'}
};
function render(){
var r=(location.hash||"#overview").slice(1);if(!pages[r])r="overview";
$("#view").innerHTML=pages[r]();
setActiveMenu(r);
document.title=r[0].toUpperCase()+r.slice(1)+" · Student Academic Dashboard";
if(r==="grades")document.querySelectorAll("select[data-i]").forEach(function(s){s.onchange=function(){var m=courses.map(function(c,i){var sel=document.querySelector('select[data-i="'+i+'"]');return{cr:c.cr,l:sel.value}});$("#wi").textContent=gpa(m).toFixed(2)}});
if(r==="tasks"){
document.querySelectorAll("input[data-t]").forEach(function(c){c.onchange=function(){tasks[c.dataset.t].done=c.checked;render()}});
document.querySelectorAll("button[data-f]").forEach(function(b){b.onclick=function(){filter=b.dataset.f;render()}});
$("#add").onsubmit=function(e){e.preventDefault();tasks.push({t:$("#nt").value.trim(),c:$("#nc").value,d:$("#nd").value,done:false});filter="all";render()}}
}
render();
