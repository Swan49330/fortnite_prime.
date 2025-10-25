// Form simulation
document.getElementById('contactForm')?.addEventListener('submit', function(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Message envoyé (simulation) — merci !';
  this.reset();
  setTimeout(()=> status.textContent='',5000);
});
