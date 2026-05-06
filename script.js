// EnviroCare site JS - lightweight, no dependencies
(function(){
  'use strict';
  // Sticky header shrink on scroll
  var header = document.querySelector('.site-header');
  if(header){
    var lastScroll = 0;
    var ticking = false;
    function update(){
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if(y > 40){
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if(!ticking){
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, {passive:true});
  }
  // Track which office is active based on viewport
  var officeButtons = document.querySelectorAll('.off-btn[data-area]');
  // simple smooth-scroll for anchor links (older browsers)
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var t = document.querySelector(this.getAttribute('href'));
      if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });
})();
