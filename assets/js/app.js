
// Digital Toolkit – Shared JS
(function(){
  // Set active nav based on pathname
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a=>{
    const href = a.getAttribute('href');
    if((path === '' && href.endsWith('index.html')) || href.endsWith(path)){
      a.classList.add('active');
    }
  });
})();

// Vocabulary quiz logic (if present)
(function(){
  const quiz = document.querySelector('#vocab-quiz');
  if(!quiz) return;
  quiz.addEventListener('submit', (e)=>{
    e.preventDefault();
    let score = 0;
    const answers = { q1:'c', q2:'b', q3:'a' };
    Object.keys(answers).forEach(k=>{
      const checked = quiz.querySelector(`input[name=${k}]:checked`);
      if(checked && checked.value === answers[k]) score++;
    });
    const out = quiz.querySelector('.quiz-result');
    out.textContent = `Score: ${score}/3`;
    out.className = 'quiz-result badge ' + (score===3?'ok':score===2?'warn':'bad');
  });
})();

// Grammar check mock (if present)
(function(){
  const form = document.querySelector('#grammar-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const text = form.querySelector('textarea').value;
    const feedback = form.querySelector('.feedback');
    const suggestions = [];
    if(/i\s+am\s+go/gim.test(text)) suggestions.push('Consider: "I am going" instead of "I am go".');
    if(/their\s+is/gim.test(text)) suggestions.push('Use "There is" (existence), not "Their is" (possessive).');
    if(text.split(/\s+/).length < 20) suggestions.push('Add more details to reach at least 20 words.');
    feedback.innerHTML = suggestions.length ? '<ul><li>'+suggestions.join('</li><li>')+'</li></ul>' : 'Great job! No critical issues found.';
  });
})();

// Reading glossary popups
(function(){
  document.querySelectorAll('[data-gloss]').forEach(el=>{
    el.addEventListener('mouseenter', ()=>{
      const tip = document.createElement('div');
      tip.textContent = el.getAttribute('data-gloss');
      tip.style.position='absolute';
      tip.style.background='#111';
      tip.style.color='#fff';
      tip.style.padding='6px 8px';
      tip.style.borderRadius='6px';
      tip.style.fontSize='12px';
      tip.style.transform='translateY(-110%)';
      tip.className='gloss-tip';
      el.appendChild(tip);
    });
    el.addEventListener('mouseleave', ()=>{
      const tip = el.querySelector('.gloss-tip');
      if(tip) tip.remove();
    });
  });
})();

// Writing page: live counters
(function(){
  const ta = document.querySelector('#writing-input');
  if(!ta) return;
  const wc = document.querySelector('#word-count');
  const sc = document.querySelector('#sent-count');
  const gc = document.querySelector('#grade-check');
  const update=()=>{
    const text = ta.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    const sents = text ? text.split(/[.!?]+\s*/).filter(Boolean).length : 0;
    wc.textContent = words;
    sc.textContent = sents;
    gc.textContent = words>=150? '✔ Meets minimum length' : '✖ Add more content (min 150 words)';
    gc.className = 'badge ' + (words>=150?'ok':'warn');
  };
  ta.addEventListener('input', update);
  update();
})();
