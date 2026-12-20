// 広告カルーセル: 手動操作のみ（自動再生なし）
(function(){
  var root=document.querySelector('[data-carousel]');
  if(!root) return;
  var track=root.querySelector('.carousel-track');
  var cards=track.children;
  var dotsBox=root.querySelector('[data-dots]');
  var dots=[];
  for(var i=0;i<cards.length;i++){
    var d=document.createElement('button');
    d.type='button';
    d.setAttribute('aria-label',(i+1)+'番目の広告へ');
    if(i===0) d.setAttribute('aria-current','true');
    (function(idx){
      d.addEventListener('click',function(){ goTo(idx); });
    })(i);
    dotsBox.appendChild(d);
    dots.push(d);
  }
  function current(){
    var w=track.clientWidth;
    return Math.min(cards.length-1, Math.round(track.scrollLeft/(w*0.9)));
  }
  function goTo(idx){
    track.scrollTo({left: cards[idx].offsetLeft - track.offsetLeft, behavior:'smooth'});
  }
  function sync(){
    var c=current();
    dots.forEach(function(d,i){ d.setAttribute('aria-current', i===c ? 'true':'false'); });
  }
  track.addEventListener('scroll', function(){ window.requestAnimationFrame(sync); }, {passive:true});
  root.querySelector('[data-prev]').addEventListener('click', function(){ goTo(Math.max(0, current()-1)); });
  root.querySelector('[data-next]').addEventListener('click', function(){ goTo(Math.min(cards.length-1, current()+1)); });
  if(cards.length<=1){
    root.querySelector('.carousel-ui').style.display='none';
  }
})();

// セクションの出現アニメーション（控えめ）
(function(){
  var secs = document.querySelectorAll('main section');
  if(!('IntersectionObserver' in window)){ return; }
  secs.forEach(function(el){ el.classList.add('reveal'); });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold: 0.08});
  secs.forEach(function(el){ io.observe(el); });
})();

// 紹介スライドの左右ボタン
document.querySelectorAll('.carousel').forEach(function (car) {
  var track = car.querySelector('.car-track');
  if(!track || !car.querySelector('.prev') || !car.querySelector('.next')){ return; }
  var step = function () { return track.clientWidth * 0.92; };
  car.querySelector('.prev').addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
  car.querySelector('.next').addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
});

// テーマ切り替え（昼＝紙／夜＝藍）
(function(){
  var btn = document.getElementById('themeBtn');
  if(!btn){ return; }
  btn.addEventListener('click', function(){
    var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try{ localStorage.setItem('kk-theme', next); }catch(e){}
  });
})();

// 本カードのスクロール出現
(function(){
  var cards=document.querySelectorAll('#books .book-card');
  if(!cards.length){return;}
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    cards.forEach(function(c){c.classList.add('in');});return;
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.15});
  cards.forEach(function(c){io.observe(c);});
})();
