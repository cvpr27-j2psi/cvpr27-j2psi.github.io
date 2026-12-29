const nav = document.querySelector('#navbarNav');
const toggle = document.querySelector('.navbar-toggler');
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => {
    if (nav.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(nav, {toggle:false}).hide();
    }
  });
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && nav.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(nav, {toggle:false}).hide();
    toggle.focus();
  }
});
const sections = [...nav.querySelectorAll('a')].map(a=>[a, document.querySelector(a.hash)]);
function current() {
  let active = null;
  for(const [link,section] of sections){
    const rect = section.getBoundingClientRect();
    if (rect.top<=132 && rect.bottom>132) active=link;
  }
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5)
    active = nav.querySelector('[href="#contact"]');
  for(const [link] of sections) {
    if(active===link) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', current, {passive:true});
window.addEventListener('resize', current);
current();
const profile=document.querySelector('#profile');
document.querySelectorAll('[data-profile]').forEach(button=>{
  button.addEventListener('click',()=>{
    const person=document.getElementById('person-'+button.dataset.profile);
    const photo=person.querySelector('.portrait');
    const frame=document.querySelector('#profile-photo');
    const img=photo.querySelector('img').cloneNode();
    img.loading='eager'; img.alt='';
    frame.style.cssText=photo.style.cssText;
    frame.replaceChildren(img);
    document.querySelector('#profile-name').textContent=person.querySelector('h3').textContent;
    document.querySelector('#profile-affiliation').textContent=person.querySelector('p').textContent;
    document.querySelector('#profile-bio').textContent=person.querySelector('.bio').textContent;
    document.querySelector('#profile-site').href=person.querySelector('a').href;
    profile.showModal();
    profile.scrollTop=0;
  });
});
profile.addEventListener('click', event=>{
  if(event.target===profile) {
    const r=profile.getBoundingClientRect();
    if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) profile.close();
  }
});
