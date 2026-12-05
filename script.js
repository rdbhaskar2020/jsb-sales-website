const menuToggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('.menu');
menuToggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.menu a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>{const category=document.getElementById('category');if(category)category.value=link.dataset.category;}));
document.getElementById('enquiryForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const message=[
    'Hello JSB Sales Corporation, I would like to make an enquiry.',
    '',
    'Name: '+data.get('name'),
    'Company: '+(data.get('company')||'Not provided'),
    'Phone: '+(data.get('phone')||'Not provided'),
    'Product category: '+(data.get('category')||'Not selected'),
    '',
    'Requirement: '+data.get('message')
  ].join('\n');
  document.getElementById('formNote').textContent='Opening WhatsApp. Please review and send your message.';
  window.open('https://wa.me/917709262565?text='+encodeURIComponent(message),'_blank','noopener');
});