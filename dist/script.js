// 等網頁內容載入完成後才執行，避免找不到元素
function gpInit(){
{
const sounds=[
 ["咻咻叫","Wheek","又長又響的尖叫聲","興奮、期待，常在餵食時出現","確認牧草與水是否充足"],
 ["低沉咕嚕聲","低音 Purr","冒泡泡般的低音","滿足、安心，常在被撫摸或餵食時","繼續目前的互動"],
 ["高音短促咕嚕聲","高音 Purr","僵硬、短促的震動聲","不耐煩或緊張","檢查環境，先暫停互動"],
 ["咯咯聲","Chutt","簡短的咯咯、咕咕聲","放鬆地到處探索","不用處理"],
 ["磨牙聲","Teeth chattering","牙齒快速碰撞","警告、準備打架","立刻停止接觸，給牠空間"],
 ["嘶嘶聲","Hissing","類似磨牙的氣音","生氣，想被單獨留下，可能咬人","退開，讓牠平靜"],
 ["尖叫","Squeal / Shriek","尖銳、急促的叫聲","不開心、疼痛或感到危險","檢查是否受傷或受驚嚇"],
 ["爆米花跳","Popcorning","原地往上跳（動作）","非常開心","好好欣賞就好"]
];
document.getElementById('soundGrid').innerHTML=sounds.map((s,i)=>`<button class="card sound" aria-expanded="false" id="snd${i}"><div class="zh">${s[0]}</div><div class="en">${s[1]}</div><div class="like">聽起來像：${s[2]}</div><div class="ans"><b>代表：</b>${s[3]}<br><b>你可以：</b>${s[4]}</div></button>`).join('');
document.querySelectorAll('.sound').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')==='true'?'false':'true')));

const foods=[
 ["彩椒（甜椒）","ok","可以","維生素 C 的好來源"],
 ["紅葉、綠葉萵苣","ok","可以","常見的日常葉菜"],
 ["紅蘿蔔葉","ok","可以","葉子可以常餵；紅蘿蔔本體含糖，當點心"],
 ["美生菜（球生菜）","no","避免","幾乎都是水，沒什麼營養"],
 ["菠菜、羽衣甘藍、巴西里","few","少量","鈣含量高，吃太多可能增加膀胱結石風險"],
 ["蘋果、梨子","few","偶爾","含糖，只當點心"],
 ["優格豆等鼠類零食","no","避免","通常糖分很高"],
 ["兔子飼料","no","避免","維生素 C 不夠，要用天竺鼠專用飼料"]
];
document.getElementById('foodGrid').innerHTML=foods.map((f,i)=>`<button class="card food" aria-pressed="false" id="food${i}"><div class="q">${f[0]}</div><div class="hint">能吃嗎？點我看答案</div><div class="a"><span class="tag ${f[1]}">${f[2]}</span> ${f[3]}</div></button>`).join('');
document.querySelectorAll('.food').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')));

const signs=["食慾變差或不吃東西","體重下降","毛色變得粗糙、沒光澤","走路跛腳、關節腫脹","腹瀉","肚子脹氣、看起來很痛","精神差、全身無力","發出尖銳的尖叫聲"];
document.getElementById('checks').innerHTML=signs.map((s,i)=>`<label for="sg${i}"><input type="checkbox" id="sg${i}"> ${s}</label>`).join('');
const verdict=document.getElementById('verdict');
document.getElementById('checks').addEventListener('change',()=>{
  const n=document.querySelectorAll('#checks input:checked').length;
  verdict.classList.toggle('alert',n>0);
  verdict.textContent=n?`勾選了 ${n} 項警訊：建議盡快帶牠去看能診治天竺鼠的獸醫。`:'目前沒有勾選任何警訊。';
});

const qs=[
 ["天竺鼠為什麼每天都需要從食物中獲得維生素 C？",["因為牠們很愛吃酸的東西","因為牠們無法自行製造維生素 C","因為維生素 C 可以讓牠長得更快"],1,"天竺鼠和人類一樣無法自己製造維生素 C，缺乏會得壞血病。"],
 ["你在寵物店看到兔子飼料在特價，可以買來給天竺鼠吃嗎？",["可以，都是吃草的動物","不行，兔子飼料的維生素 C 不夠","可以，只要混一半天竺鼠飼料"],1,"請選天竺鼠專用飼料，兔子飼料無法提供足夠的維生素 C。"],
 ["下列哪一種最適合當天竺鼠的主食，而且要無限量供應？",["牧草","蘋果","美生菜"],0,"牧草是主食，還能幫助磨牙；蘋果含糖只當點心，美生菜幾乎都是水。"],
 ["你摸天竺鼠時，牠開始發出牙齒快速碰撞的磨牙聲。你該怎麼做？",["繼續摸，牠很開心","給牠點心獎勵牠","停止接觸，給牠空間"],2,"磨牙聲是警告，代表牠不高興、可能準備攻擊。"],
 ["下列哪個狀況最需要帶天竺鼠去看獸醫？",["清晨和黃昏特別有活力","食慾變差、體重下降","聽到你進門就咻咻叫"],1,"其他兩個是正常行為；食慾變差和體重下降是健康警訊。"]
];
const box=document.getElementById('qbox');
let qi=0,score=0;
function showQ(){
  if(qi>=qs.length){
    const msg=score===5?'滿分！你是合格的天竺鼠飼主。':score>=3?'不錯！回頭看看答錯的單元。':'再複習一次上面的單元，你一定可以的。';
    box.innerHTML=`<h3>你的分數：${score*20} 分</h3><p>${msg}</p><div class="progress"><i style="width:100%"></i></div><div class="btns"><button class="btn" id="again">再玩一次</button><a class="btn ghost" href="#sounds">回去複習</a></div>`;
    document.getElementById('again').addEventListener('click',()=>{qi=0;score=0;showQ();});
    return;
  }
  const q=qs[qi];
  box.innerHTML=`<p class="small">第 ${qi+1} 題，共 ${qs.length} 題</p><div class="progress"><i style="width:${qi/qs.length*100}%"></i></div><h3 style="margin-top:12px">${q[0]}</h3><div class="opts">${q[1].map((o,j)=>`<button class="opt" data-j="${j}" id="opt${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join('')}</div><div class="fb" id="fb" aria-live="polite"></div>`;
  box.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
    const j=+b.dataset.j,right=j===q[2];
    if(right)score++;
    box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.j===q[2])x.classList.add('right');});
    if(!right)b.classList.add('wrong');
    const fb=document.getElementById('fb');
    fb.innerHTML=`<b>${right?'答對了！':'差一點！'}</b>${q[3]}`;
    const nx=document.createElement('button');nx.className='btn';nx.style.marginTop='12px';nx.textContent=qi<qs.length-1?'下一題':'看分數';
    nx.addEventListener('click',()=>{qi++;showQ();});
    fb.appendChild(document.createElement('br'));fb.appendChild(nx);
  }));
}
showQ();

const hay=document.getElementById('hay');let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
let h='';for(let i=0;i<34;i++){h+=`<use href="#straw" transform="translate(${120+r()*560} ${290+r()*36}) rotate(${-30+r()*60}) scale(${.7+r()*.8})"/>`}
hay.innerHTML=h;
const pig=document.getElementById('pig'),say=document.getElementById('say'),scene=document.getElementById('scene');
const lines=['咻咻！','好開心！','要吃草！','咕嚕～'];let li=0;
function hop(){pig.classList.remove('hop');void pig.getBBox();pig.classList.add('hop');li=(li+1)%lines.length;say.textContent=lines[li];}
scene.addEventListener('click',hop);
scene.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hop();}});
}

// 外部連結一律開新分頁（避免 YouTube 等網站拒絕在框架內開啟）
document.querySelectorAll('a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener';});

}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',gpInit);}else{gpInit();}