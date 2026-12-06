// =========================================================
// 고수아 포트폴리오 · script.js
// 순서: 라이브러리 → 햄버거 메뉴 → 스크롤 헤더·맨 위로 → 탭 → 필터 → 모달 → 폼
// =========================================================


// ---------- 1. 라이브러리 시작 (Typed.js, AOS) ----------
// 인터넷이 끊겨 라이브러리를 못 불러와도 콘솔 오류가 나지 않게 먼저 확인
if (typeof Typed !== 'undefined') {
    new Typed('#typed', {
        strings: ['불편을 먼저 찾는', '테스트로 검증하는', '직접 만들어 보는'],
        typeSpeed: 80,
        backSpeed: 40,
        backDelay: 1400,
        loop: true,
    });
} else {
    document.querySelector('#typed').textContent = '불편을 먼저 찾는';
}

if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true });
}


// ---------- 2. 햄버거 메뉴 (768px 이하) ----------
const gnb = document.querySelector('#gnb');
const burger = document.querySelector('#hamburger');

burger.addEventListener('click', () => {
    gnb.classList.toggle('open');

    if (gnb.classList.contains('open')) {
        burger.textContent = '✕';
    } else {
        burger.textContent = '☰';
    }
});

// 메뉴 링크를 누르면 메뉴 닫기
const menuLinks = document.querySelectorAll('.menu a');

menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
        gnb.classList.remove('open');
        burger.textContent = '☰';
    });
});


// ---------- 3. 스크롤하면 헤더 바꾸기 + 맨 위로 버튼 ----------
const header = document.querySelector('#header');
const topBtn = document.querySelector('#top-btn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    if (window.scrollY > 600) {
        topBtn.classList.add('show');
    } else {
        topBtn.classList.remove('show');
    }
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ---------- 4. About 탭 메뉴 ----------
const tabButtons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        // 1. 모두 끈다
        tabButtons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        // 2. 누른 탭을 켠다
        btn.classList.add('active');

        // 3. 짝 패널을 켠다
        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    });
});


// ---------- 5. Projects 필터 (전체 / UX 디자인 / 3D 모델링) ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        // 탭과 같은 패턴: 모두 끄고 누른 것만 켜기
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        cards.forEach((card) => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});


// ---------- 6. 작품 상세 모달 ----------
const modal = document.querySelector('#modal');
const modalContent = document.querySelector('#modal-content');
const closeBtn = document.querySelector('.close');

function openModal(projectName) {
    // 숨겨 둔 상세 내용을 찾아서 모달 안에 넣는다
    const detail = document.querySelector('#detail-' + projectName);
    modalContent.innerHTML = detail.innerHTML;

    modal.classList.add('show');
    document.body.classList.add('no-scroll');
    modal.querySelector('.modal-box').scrollTop = 0;
}

function closeModal() {
    modal.classList.remove('show');
    document.body.classList.remove('no-scroll');
    modalContent.innerHTML = ''; // 영상이 재생 중이면 멈추도록 내용 비우기
}

// 카드를 누르면 열기 (data-project 값으로 어떤 작품인지 구분)
cards.forEach((card) => {
    card.addEventListener('click', () => {
        openModal(card.dataset.project);
    });
});

// 닫기 ① ✕ 버튼
closeBtn.addEventListener('click', closeModal);

// 닫기 ② 어두운 배경 클릭 (흰 상자 안을 누르면 target이 상자라서 안 닫힘)
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// 닫기 ③ ESC 키
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});


// ---------- 7. 연락 폼 (실제 전송 없이 안내만) ----------
const form = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // 새로고침 막기
    formMessage.textContent = '확인용 폼이라 실제로 보내지지는 않아요. 위의 이메일로 연락 주세요.';
    form.reset();
});
