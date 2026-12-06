const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
const tracks=[...document.querySelectorAll('.track')];let current=null;tracks.forEach(row=>{const audio=row.querySelector('audio'),btn=row.querySelector('.play-button'),icon=row.querySelector('.play-icon');btn.addEventListener('click',()=>{if(current&&current!==audio){current.pause();const old=current.closest('.track');old?.classList.remove('playing');old?.querySelector('.play-icon')&&(old.querySelector('.play-icon').textContent='▶')}if(audio.paused){audio.play().then(()=>{current=audio;row.classList.add('playing');icon.textContent='Ⅱ'}).catch(()=>{icon.textContent='▶'})}else{audio.pause();row.classList.remove('playing');icon.textContent='▶'}});audio.addEventListener('ended',()=>{row.classList.remove('playing');icon.textContent='▶';if(current===audio)current=null});audio.addEventListener('pause',()=>{row.classList.remove('playing');icon.textContent='▶'})});


// Feedback form — sends messages to the artist's inbox through FormSubmit.
const feedbackForm=document.querySelector('#feedback-form');
if(feedbackForm){
  const status=document.querySelector('#form-status');
  const submitButton=feedbackForm.querySelector('button[type="submit"]');
  feedbackForm.addEventListener('submit',async(event)=>{
    event.preventDefault();
    if(!feedbackForm.reportValidity()) return;
    const originalText=submitButton.innerHTML;
    submitButton.disabled=true;
    submitButton.innerHTML='ОТПРАВКА...';
    status.textContent='ОТПРАВЛЯЕМ СООБЩЕНИЕ...';
    status.classList.remove('is-error','is-success');
    try{
      const response=await fetch('https://formsubmit.co/ajax/formantaa@gmail.com',{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify(Object.fromEntries(new FormData(feedbackForm)))
      });
      const result=await response.json();
      if(!response.ok || result.success===false) throw new Error(result.message || 'Не удалось отправить сообщение');
      status.textContent='СООБЩЕНИЕ ОТПРАВЛЕНО. СПАСИБО!';
      status.classList.add('is-success');
      feedbackForm.reset();
    }catch(error){
      status.textContent='НЕ УДАЛОСЬ ОТПРАВИТЬ. ПОПРОБУЙТЕ НАПИСАТЬ НА FORMANTAA@GMAIL.COM';
      status.classList.add('is-error');
    }finally{
      submitButton.disabled=false;
      submitButton.innerHTML=originalText;
    }
  });
}
