/* ===== SITE_DATA: edit the values here, or use the Admin panel (gear button, bottom left) ===== */
const ADMIN_PASSWORD='cws2026';
const SITE_DATA={
  email:'hello@creativeworldstudio.com',
  phone:'+880 1XXX-XXXXXX',
  wa:'8801XXXXXXXXX',
  fb:'https://www.facebook.com/YOUR_PAGE',
  ig:'https://www.instagram.com/YOUR_PAGE',
  li:'https://www.linkedin.com/company/YOUR_PAGE',
  yt:'https://www.youtube.com/@YOUR_CHANNEL',
  tt:'https://www.tiktok.com/@YOUR_PAGE',
  be:'https://www.behance.net/YOUR_PAGE',
  dr:'https://dribbble.com/YOUR_PAGE',
  ad:'https://stock.adobe.com/contributor/YOUR_ID'
};
const PORTFOLIO_DEFAULT=[
  /* Example: {type:'image',url:'logo1.jpg',title:'My Logo',cat:'logo'}, */
  /* Example: {type:'video',url:'https://youtu.be/VIDEO_ID',title:'My Reel',cat:'video'}, */
];

/* ===== Do not change below this line ===== */
const KEYS=Object.keys(SITE_DATA);
const ID_MAP={email:'f_email',phone:'f_phone',wa:'f_wa',fb:'f_fb',ig:'f_ig',li:'f_li',yt:'f_yt',tt:'f_tt',be:'f_be',dr:'f_dr',ad:'f_ad'};
let data=Object.assign({},SITE_DATA);
try{const s=localStorage.getItem('cws_data');if(s)data=Object.assign(data,JSON.parse(s));}catch(e){}
let portfolio=PORTFOLIO_DEFAULT.slice();
try{const p=localStorage.getItem('cws_portfolio');if(p)portfolio=JSON.parse(p);}catch(e){}

function applyData(){
  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){a.href='mailto:'+data.email;});
  const el=document.getElementById('emailLink');if(el)el.textContent=data.email;
  const ph=document.getElementById('phoneText');if(ph)ph.textContent=data.phone;
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){
    const h=a.getAttribute('href');
    const q=h.indexOf('?')>-1?h.substring(h.indexOf('?')):'';
    a.href='https://wa.me/'+data.wa+q;
  });
  const order=['fb','ig','li','yt','tt','be','dr','ad'];
  document.querySelectorAll('.social-row a.soc').forEach(function(a,i){if(order[i])a.href=data[order[i]];});
}
applyData();

const aw=document.getElementById('admWrap');
function closeAdm(){
  aw.classList.remove('open');
  document.getElementById('admLogin').style.display='block';
  document.getElementById('admPanel').style.display='none';
  document.getElementById('admPass').value='';
}
document.getElementById('admOpen').onclick=function(){aw.classList.add('open');};
document.getElementById('admClose1').onclick=closeAdm;
document.getElementById('admClose2').onclick=closeAdm;
document.getElementById('admEnter').onclick=function(){
  if(document.getElementById('admPass').value===ADMIN_PASSWORD){
    document.getElementById('admLogin').style.display='none';
    document.getElementById('admPanel').style.display='block';
    KEYS.forEach(function(k){document.getElementById(ID_MAP[k]).value=data[k];});
    renderPortfolio();
  }else{alert('Wrong password');}
};
document.getElementById('admSave').onclick=function(){
  KEYS.forEach(function(k){data[k]=document.getElementById(ID_MAP[k]).value.trim();});
  localStorage.setItem('cws_data',JSON.stringify(data));
  applyData();alert('Saved on this browser.');
};
document.getElementById('admReset').onclick=function(){
  localStorage.removeItem('cws_data');
  data=Object.assign({},SITE_DATA);applyData();
  KEYS.forEach(function(k){document.getElementById(ID_MAP[k]).value=data[k];});
  alert('Reset done.');
};
document.getElementById('admCopy').onclick=function(){
  KEYS.forEach(function(k){data[k]=document.getElementById(ID_MAP[k]).value.trim();});
  let code='const SITE_DATA={\n';
  KEYS.forEach(function(k,i){code+='  '+k+":'"+data[k].replace(/'/g,"\\'")+"'"+(i<KEYS.length-1?',':'')+'\n';});
  code+='};\nconst PORTFOLIO_DEFAULT='+JSON.stringify(portfolio,null,1)+';';
  const ta=document.getElementById('admCode');ta.value=code;ta.select();
  try{document.execCommand('copy');alert('Code copied.');}catch(e){}
};

function ytId(u){
  const m=u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  return m?m[1]:u;
}
function esc(s){
  return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});
}
let pfFilter='all';
function savePortfolio(){localStorage.setItem('cws_portfolio',JSON.stringify(portfolio));}
function renderPortfolio(){
  const g=document.getElementById('pfGrid');
  const items=portfolio.filter(function(i){return pfFilter==='all'||i.cat===pfFilter;});
  if(!items.length){
    g.innerHTML='<p style="grid-column:1/-1;text-align:center;color:#7d7076">No work added here yet. Open the admin panel (gear button) to add your portfolio.</p>';
  }else{
    g.innerHTML=items.map(function(i){
      if(i.type==='video'){
        return '<div class="pf-card"><iframe src="https://www.youtube.com/embed/'+esc(ytId(i.url))+'" allowfullscreen loading="lazy"></iframe></div>';
      }
      return '<div class="pf-card"><img src="'+esc(i.url)+'" alt="'+esc(i.title)+'"><div class="cap"><b>'+esc(i.title)+'</b><small>'+esc(i.cat)+'</small></div></div>';
    }).join('');
  }
  const l=document.getElementById('pfList');
  if(l){
    l.innerHTML=portfolio.map(function(i,n){
      return '<div class="pf-item"><span>'+esc(i.title||i.url)+' ('+esc(i.type)+')</span><button data-del="'+n+'">Delete</button></div>';
    }).join('');
    l.querySelectorAll('button').forEach(function(b){
      b.onclick=function(){portfolio.splice(Number(b.dataset.del),1);savePortfolio();renderPortfolio();};
    });
  }
}
document.querySelectorAll('#pfFilters .fbtn').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('#pfFilters .fbtn').forEach(function(x){x.classList.remove('on');});
    b.classList.add('on');pfFilter=b.dataset.pf;renderPortfolio();
  });
});
document.getElementById('pfAdd').onclick=function(){
  const url=document.getElementById('pf_url').value.trim();
  if(!url){alert('Please paste a link or file name.');return;}
  portfolio.push({
    type:document.getElementById('pf_type').value,
    url:url,
    title:document.getElementById('pf_title').value.trim()||'Untitled',
    cat:document.getElementById('pf_cat').value
  });
  savePortfolio();
  document.getElementById('pf_url').value='';
  document.getElementById('pf_title').value='';
  renderPortfolio();
};
renderPortfolio();

const tplBtns=document.querySelectorAll('#templates .fbtn');
const tp=document.querySelectorAll('.tpl');
tplBtns.forEach(function(b){
  b.addEventListener('click',function(){
    tplBtns.forEach(function(x){x.classList.remove('on');});
    b.classList.add('on');
    const f=b.dataset.f;
    tp.forEach(function(t){t.style.display=(f==='all'||t.dataset.c===f)?'block':'none';});
  });
});
function doSearch(){
  const q=document.getElementById('q').value.toLowerCase().trim();
  tp.forEach(function(t){
    const txt=t.innerText.toLowerCase();
    t.style.display=(!q||txt.indexOf(q)>-1)?'block':'none';
  });
  document.getElementById('templates').scrollIntoView({behavior:'smooth'});
}
document.getElementById('q').addEventListener('keydown',function(e){if(e.key==='Enter')doSearch();});