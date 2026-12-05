const menuToggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('.menu');
menuToggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.menu a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>{const category=document.getElementById('category');if(category)category.value=link.dataset.category;}));
document.getElementById('enquiryForm')?.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget);const subject=encodeURIComponent('Website enquiry – JSB Sales Corporation');const body=encodeURIComponent(`Name: ${data.get('name')}\nCompany: ${data.get('company')||'Not provided'}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')||'Not provided'}\nProduct category: ${data.get('category')||'Not selected'}\n\nRequirement:\n${data.get('message')}`);document.getElementById('formNote').textContent='Opening your email application. Please review and send the prepared enquiry.';window.location.href=`mailto:support@jsbsales.in?subject=${subject}&body=${body}`;});
