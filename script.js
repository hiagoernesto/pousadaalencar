var hd=document.getElementById('hd');function sc(){hd.classList.toggle('solid',scrollY>40)}sc();addEventListener('scroll',sc,{passive:true});
function fmt(v){if(!v)return 'a combinar';var p=v.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
document.getElementById('reserva').addEventListener('submit',function(e){e.preventDefault();
var t='Olá! Gostaria de consultar disponibilidade na Pousada Alencar.\nEntrada: '+fmt(a.value)+'\nSaída: '+fmt(d.value)+'\nHóspedes: '+h.value+'\nSuíte: '+s.value;
window.open('https://wa.me/559981445737?text='+encodeURIComponent(t),'_blank')});
var navToggle=document.querySelector('.nav-toggle'),primaryNavigation=document.getElementById('primary-navigation');
function closeMobileNav(){navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','Abrir menu');primaryNavigation.classList.remove('is-open')}
navToggle.addEventListener('click',function(){var isOpen=this.getAttribute('aria-expanded')==='true';this.setAttribute('aria-expanded',String(!isOpen));this.setAttribute('aria-label',isOpen?'Abrir menu':'Fechar menu');primaryNavigation.classList.toggle('is-open',!isOpen)});
primaryNavigation.addEventListener('click',function(e){if(e.target.closest('a'))closeMobileNav()});
addEventListener('keydown',function(e){if(e.key==='Escape')closeMobileNav()});
addEventListener('resize',function(){if(innerWidth>960)closeMobileNav()});
