(function(){
var $=function(i){return document.getElementById(i)};
var header=[],rows=[],cleaned=null,fixedCells={};
function parseCSV(t){var out=[],r=[],f="",q=false,i,c;t=t.replace(/\r\n?/g,"\n");
for(i=0;i<t.length;i++){c=t[i];
if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
else if(c=='"')q=true;else if(c==","){r.push(f);f=""}
else if(c=="\n"){r.push(f);out.push(r);r=[];f=""}else f+=c}
if(f!==""||r.length){r.push(f);out.push(r)}
return out.filter(function(x){return x.join("").trim()!==""})}
function toCSV(h,d){var e=function(v){v=v==null?"":String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
return [h].concat(d).map(function(r){return r.map(e).join(",")}).join("\n")}
function norm(v){return String(v||"").trim().replace(/\s+/g," ").toLowerCase()}
function isEmail(h){return /mail/i.test(h)}
function isName(h){return /name|city|town|state|district/i.test(h)}
function title(s){return s.toLowerCase().replace(/(^|[\s\-'])([a-z])/g,function(m,a,b){return a+b.toUpperCase()})}
function analyse(){
var p=parseCSV($("in").value);
if(p.length<2){alert("Please add a header row and at least one data row.");return}
header=p[0].map(function(x){return x.trim()});
rows=p.slice(1).map(function(r){var o=r.slice(0,header.length);while(o.length<header.length)o.push("");return o});
var k=$("key");k.innerHTML="";
header.forEach(function(h,i){var o=document.createElement("option");o.value=i;o.textContent=h;k.appendChild(o)});
var gi=header.findIndex(isEmail);if(gi>=0)k.value=gi;
$("opts").hidden=false;cleaned=null;fixedCells={};$("dl").disabled=true;$("msg").textContent="";
render(rows)}
function dupSet(d){var ki=+$("key").value,seen={},dup={};
d.forEach(function(r,i){var v=norm(r[ki]);if(!v)return;if(seen[v]!==undefined){dup[i]=1}else seen[v]=i});return dup}
function render(d){
var dup=dupSet(d),miss=0,mrows=0,dc=Object.keys(dup).length;
var h="<thead><tr><th>#</th>"+header.map(function(x){return"<th>"+esc(x)+"</th>"}).join("")+"</tr></thead><tbody>";
d.forEach(function(r,i){var m=false;
h+="<tr"+(dup[i]?' class="dup"':"")+"><td>"+(i+1)+"</td>"+r.map(function(v,j){
var e=String(v).trim()==="";if(e){miss++;m=true}
var cls=e?' class="miss"':(fixedCells[i+","+j]?' class="fix"':"");
return"<td"+cls+">"+esc(v)+"</td>"}).join("")+"</tr>";if(m)mrows++});
$("tbl").innerHTML=h+"</tbody>";
$("stats").innerHTML=st("Rows",d.length)+st("Duplicate rows",dc)+st("Missing cells",miss)+st("Rows with gaps",mrows)+st("Auto-fixed cells",Object.keys(fixedCells).length);
$("res").hidden=false}
function st(a,b){return'<div class="stat"><b>'+b+"</b>"+a+"</div>"}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function clean(){
var ki=+$("key").value,seen={},out=[],removed=0;fixedCells={};
rows.forEach(function(r){
var n=r.map(function(v,j){var o=String(v),x=o;
if($("trim").checked)x=x.trim().replace(/\s+/g," ");
if($("case").checked&&isName(header[j]))x=title(x);
if($("lower").checked&&isEmail(header[j]))x=x.toLowerCase();return x});
var v=norm(n[ki]);
if(v&&seen[v]){removed++;return}if(v)seen[v]=1;
var idx=out.length;n.forEach(function(x,j){if(x!==r[j])fixedCells[idx+","+j]=1});
out.push(n)});
cleaned=out;render(out);$("dl").disabled=false;
$("msg").textContent="Done: "+removed+" duplicate row(s) removed (first occurrence kept). Review the table, then download."}
function dl(){if(!cleaned)return;
var b=new Blob([toCSV(header,cleaned)],{type:"text/csv"}),a=document.createElement("a");
a.href=URL.createObjectURL(b);a.download="cleaned_data.csv";document.body.appendChild(a);a.click();a.remove()}
var SAMPLE="Name,Email,City,Phone\n  rahul sharma ,Rahul.Sharma@Mail.com,kadapa,9876543210\nPRIYA  REDDY,priya.reddy@mail.com,KADAPA,9123456780\nRahul Sharma,rahul.sharma@mail.com,Kadapa,9876543210\nanita kumari,anita.k@mail.com,,9988776655\nVikram singh,,hyderabad,9012345678\nPriya Reddy,PRIYA.REDDY@mail.com,Kadapa,\nmohan rao,mohan.rao@mail.com,tirupati,9345612780";
$("sample").onclick=function(){$("in").value=SAMPLE;analyse()};
$("run").onclick=analyse;$("clean").onclick=clean;$("dl").onclick=dl;
$("key").onchange=function(){render(cleaned||rows)};
$("file").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();
r.onload=function(){$("in").value=r.result;analyse()};r.readAsText(f)};
})();
