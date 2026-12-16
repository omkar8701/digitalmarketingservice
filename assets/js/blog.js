(function(){
 var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
 var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
 var t=$('.nav__toggle'),m=$('#menu');
 if(t)t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close menu':'Open menu')});
 var posts=$$('#posts .post'),box=$('#posts'),cat='all',q='';
 function apply(){
  if(!box||!$('#q'))return;var n=0;
  posts.forEach(function(p){var ok=(cat==='all'||p.dataset.cat===cat)&&(!q||p.dataset.text.indexOf(q)>-1);p.hidden=!ok;p.classList.remove('feat');if(ok)n++;});
  var f=posts.filter(function(p){return !p.hidden})[0];if(f&&cat==='all'&&!q)f.classList.add('feat');
  var e=$('#empty');if(e){e.hidden=n>0;if(!n&&posts.length)e.textContent='No articles match your search. Try another keyword or category.';}
  $$('.chip').forEach(function(c){var a=c.dataset.c===cat;c.classList.toggle('active',a);c.setAttribute('aria-pressed',a)});
 }
 $$('.chip').forEach(function(c){c.addEventListener('click',function(){cat=c.dataset.c;apply()})});
 $$('.cats button').forEach(function(c){c.addEventListener('click',function(){cat=c.dataset.c;apply();box.scrollIntoView({behavior:'smooth'})})});
 var qi=$('#q');if(qi)qi.addEventListener('input',function(e){q=e.target.value.trim().toLowerCase();apply()});
 if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.1});$$('.reveal').forEach(function(el){o.observe(el)})}else{$$('.reveal').forEach(function(el){el.classList.add('in')})}
 apply();
})();
