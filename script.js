const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('show'));
}

document.querySelectorAll('.detail-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.service-card');
    card.classList.toggle('open');
    button.textContent = card.classList.contains('open') ? '접기' : '상세보기';
    button.setAttribute('aria-expanded', String(card.classList.contains('open')));
  });
});

const guides = { '관절 건강':'보행과 활동량 변화를 기록하고 필요 시 수의사와 상담하세요.', '장 건강':'식사와 배변 패턴을 기록하세요.', '체중 관리':'체중과 식사량, 간식 섭취를 함께 기록하세요.', '피부·모질':'피부와 털 상태의 변화를 기록하세요.' };
const stages = {'성장기':'성장과 체중 변화에 유의하세요.', '성년기':'일상 식사와 활동 패턴을 확인하세요.', '노령기':'식욕과 행동 변화를 세심하게 관찰하세요.'};
function updateMatching(){
 const selected = key => document.querySelector(`[data-group="${key}"] .active`)?.textContent.trim();
 const species=selected('species'), stage=selected('stage'), goal=selected('goal');
 const title=document.getElementById('matching-title'), result=document.getElementById('matching-result');
 if(title && result && species && stage && goal){title.textContent=[species,stage,goal].join(' · '); result.textContent=stages[stage]+' '+guides[goal];}
}
document.querySelectorAll('[data-group] .chip').forEach(chip=>chip.addEventListener('click',()=>{
 chip.closest('[data-group]').querySelectorAll('.chip').forEach(b=>{b.classList.toggle('active',b===chip);b.setAttribute('aria-pressed',String(b===chip));});updateMatching();
}));
updateMatching();

const modal = document.getElementById('signupModal');
const selectedPlan = document.getElementById('selectedPlan');
document.querySelectorAll('.open-modal').forEach((button) => {
  button.addEventListener('click', () => {
    if (selectedPlan) selectedPlan.value = button.dataset.plan || '베타 신청';
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
  });
});
const closeBtn = document.querySelector('.modal-close');
if (closeBtn) closeBtn.addEventListener('click', () => closeModal());
if (modal) modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
function closeModal(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.signup-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('베타 신청 데모입니다. 실제 신청 기능은 정식 오픈 시 연결됩니다.');
    closeModal();
  });
});


// 4P update: launch the existing Google login window without changing Supabase auth.
document.querySelectorAll('.auth-open-trigger').forEach(button => {
  button.addEventListener('click', () => {
    const launcher = document.getElementById('petieum-auth-launcher');
    if (launcher) launcher.click();
    else alert('로그인 화면을 불러오지 못했습니다. 페이지를 새로고침한 후 다시 시도해 주세요.');
  });
});
