(function(){
var t=document.querySelector('.nav-toggle'),n=document.querySelector('.nav');
if(t){t.addEventListener('click',function(){var s=n.classList.toggle('show');t.setAttribute('aria-expanded',s)})}
document.querySelectorAll('.nav li.has-sub>a').forEach(function(a){
a.addEventListener('click',function(e){if(window.innerWidth<=980&&!a.dataset.go){e.preventDefault();a.parentNode.classList.toggle('open');a.dataset.go='';}});
});
document.querySelectorAll('.nav .sub a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('show')})});
var tag=document.querySelector('.hero .tag');
if(tag){var lines=JSON.parse(tag.getAttribute('data-lines')),i=0;
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
setInterval(function(){tag.classList.add('fade');setTimeout(function(){i=(i+1)%lines.length;tag.textContent=lines[i];tag.classList.remove('fade')},600)},4500);}}
})();
