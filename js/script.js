// ---------- 1. 라이브러리 시작 (Typed.js, AOS) ----------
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
        tabButtons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');

        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    });
});

// ---------- 5. Projects 필터 (전체 / UX 디자인 / 3D 모델링) ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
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
    const detail = document.querySelector('#detail-' + projectName);
    modalContent.innerHTML = detail.innerHTML;

    modal.classList.add('show');
    document.body.classList.add('no-scroll');
    modal.querySelector('.modal-box').scrollTop = 0;
}

function closeModal() {
    modal.classList.remove('show');
    document.body.classList.remove('no-scroll');
    modalContent.innerHTML = '';
}

cards.forEach((card) => {
    card.addEventListener('click', () => {
        openModal(card.dataset.project);
    });
});

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ---------- 7. 연락 폼 (실제 전송 없이 안내만) ----------
const form = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.textContent = '확인용 폼이라 실제로 보내지지는 않아요. 위의 이메일로 연락 주세요.';
    form.reset();
});
