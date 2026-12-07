(function(){
var HOOK='https://website-leads-hq.base44.app/api/quote';
function sms(f,body){var ios=/iP(hone|ad|od)/.test(navigator.userAgent);return 'sms:'+f.dataset.sms+(ios?'&':'?')+'body='+encodeURIComponent(body);}
function esc(s){return String(s).replace(/[<>&"]/g,'');}
[].slice.call(document.querySelectorAll('form.q')).forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();
  var d=new FormData(f),n=(d.get('name')||'').trim(),p=(d.get('phone')||'').trim(),ok=f.querySelector('.form-ok'),btn=f.querySelector('button[type=submit]');
  var digits=p.replace(/\D/g,'');if(digits.length===11&&digits[0]==='1')digits=digits.slice(1);
  var bad=!n?f.elements.name:(digits.length!==10?f.elements.phone:null);
  f.querySelectorAll('[aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});
  if(bad){bad.setAttribute('aria-invalid','true');ok.innerHTML=bad===f.elements.name?'Please add your name.':'Please enter a 10-digit phone number so we can call you back.';ok.style.display='block';bad.focus();return;}
  p='('+digits.slice(0,3)+') '+digits.slice(3,6)+'-'+digits.slice(6);
  var when=d.get('when')||'',det=(d.get('details')||'').trim(),barber=d.get('barber')||'No preference';
  var details='Barber: '+barber+'. When: '+when+(det?'. '+det:'');
  var rec={site:f.dataset.site,business:f.dataset.biz,name:n,phone:p,service:d.get('service'),city:d.get('city'),details:details,page:location.href,status:'new',website:d.get('website')||''};
  var text='Booking request for '+f.dataset.biz+'\nName: '+n+'\nPhone: '+p+'\nService: '+rec.service+'\nArea: '+rec.city+'\n'+details;
  btn.disabled=true;btn.style.opacity=.7;
  function post(){return fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(rec)}).then(function(r){if(!r.ok)throw 0;return r;});}
  post().catch(function(){return new Promise(function(r){setTimeout(r,1500)}).then(post);})
  .then(function(){ok.innerHTML='<b>Got it, '+esc(n.split(' ')[0])+'!</b> Your request is in and we will call you back at '+esc(p)+'. In a hurry? <a href="'+sms(f,text)+'">Text us too</a>.';ok.style.display='block';f.reset();})
  .catch(function(){ok.innerHTML='Opening a text to us with your details. If nothing opens, call or text '+f.dataset.phone+'.';ok.style.display='block';location.href=sms(f,text);})
  .finally(function(){btn.disabled=false;btn.style.opacity=1;});
 });});
var qf=document.getElementById('quoteform'),qbox=document.getElementById('book');
[].slice.call(document.querySelectorAll('[data-book],[data-barber]')).forEach(function(a){a.addEventListener('click',function(e){if(!qf)return;e.preventDefault();
 if(a.dataset.barber){var s=qf.querySelector('select[name=barber]');if(s)s.value=a.dataset.barber;}qbox.scrollIntoView({behavior:'smooth',block:'start'});var i=qf.querySelector('input[name=name]');setTimeout(function(){try{i.focus({preventScroll:true})}catch(x){i.focus()}},450);});});
var cards=[].slice.call(document.querySelectorAll('.reviews .rv-card')),more=document.getElementById('more'),cur='all',expanded=false;
function render(){var shown=0;cards.forEach(function(c){var match=cur==='all'||(' '+c.dataset.themes+' ').indexOf(' '+cur+' ')>-1;var vis=match&&(expanded||cur!=='all'||!c.hasAttribute('data-more'));c.hidden=!vis;if(vis)shown++;});
 if(more)more.parentNode.hidden=expanded||cur!=='all';}
[].slice.call(document.querySelectorAll('.chip')).forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.f;document.querySelectorAll('.chip').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});render();});});
if(more)more.addEventListener('click',function(){expanded=true;render();});
})();
