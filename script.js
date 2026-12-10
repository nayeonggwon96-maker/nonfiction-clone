const slides = document.querySelectorAll('.hero-slide-item');
const currentSlide = document.querySelector('.current-slide');
const progressBar = document.querySelector('.slide-line-bar');

let currentIndex = 0;

// 슬라이드 보여주기
function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slides[index].classList.add('active');

    // 숫자 변경
    currentSlide.textContent = String(index + 1).padStart(2, '0');

    // 진행 바 초기화
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';

    // 진행 바 애니메이션
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            progressBar.style.transition = 'width 5s linear';
            progressBar.style.width = '100%';
        });
    });
}

// 다음 배너로 이동
function nextSlide() {

    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}

// 자동 슬라이드 실행
showSlide(currentIndex);
setInterval(nextSlide, 5000);

// section 2 슬라이드 요소 선택
const sec2Track = document.querySelector('.section_sec_2_track');
const sec2Item = document.querySelectorAll('.section_sec_2_item');
const sec2Window = document.querySelector('.section_sec_2_window');
const sec2Prev = document.querySelector('.section_sec_2_prev');
const sec2Next = document.querySelector('.section_sec_2_next');

// 슬라이드 현재 위치
let sec2Index = 0;

// 마우스 드래그 변수
let sec2StartX = 0;
let sec2CurrentX = 0;
let sec2Dragging = false;
let sec2StartTranslate = 0;

// 슬라이드 이동함수
function moveSec2Slide() {
    const itemWidth = sec2Item[0].offsetWidth;
    const gap = 14;
    const moveWidth = itemWidth + gap;

    const visibleCount = Math.max(
        1,
        Math.floor(sec2Window.offsetWidth / moveWidth)
    );
    const maxIndex = Math.max(
        0,
        sec2Item.length - visibleCount
    );
    sec2Index = Math.max(
        0,
        Math.min(sec2Index, maxIndex)
    );
    sec2Track.style.transform =
        `translateX(-${sec2Index * moveWidth}px)`;
};

// 다음 버튼 클릭
sec2Next.addEventListener('click', function () {
    sec2Index++;
    moveSec2Slide();
});

// 이전 버튼 클릭
sec2Prev.addEventListener('click', function () {
    sec2Index--;
    moveSec2Slide();
});

// 마우스 드래그 시작
sec2Window.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    sec2Dragging = true;
    sec2StartX = e.clientX;
    sec2CurrentX = e.clientX

    sec2StartTranslate =
        -sec2Index * (sec2Item[0].offsetWidth + 14);
    sec2Track.classList.add('dragging');
});

// 마우스 움직이기
window.addEventListener('mousemove', function (e) {
    if (!sec2Dragging) return;
    sec2CurrentX = e.clientX;
    const distance = sec2CurrentX - sec2StartX;
    sec2Track.style.transform = `translateX(${sec2StartTranslate + distance}px)`;

});

// 마우스 드래그 종료
window.addEventListener('mouseup', function () {
    if (!sec2Dragging) return;
    sec2Dragging = false;
    sec2Track.classList.remove('dragging');
    const distance = sec2CurrentX - sec2StartX;
    if (distance < -50) {
        sec2Index++;
    }
    else if (distance > 50) {
        sec2Index--;
    }
    moveSec2Slide();
});

// 브라우저 크기 변경
window.addEventListener('resize', function () {
    moveSec2Slide();
});

// 처음 화면 설정
moveSec2Slide();



// 베스트셀러 섹션

// 요소 선택

const sec3Window = document.querySelector('.section_sec_3_window');
const sec3Track = document.querySelector('.section_sec_3_track');
const sec3Items = document.querySelectorAll('.section_sec_3_item');
const sec3Filters = document.querySelectorAll('.section_sec_3_filter button');
const sec3Progress = document.querySelector('.section_sec_3_progress_bar');

// 기본 설정

let sec3Index = 0;
let sec3VisibleItems = [];
let sec3MaxIndex = 0;
let sec3VisibleCount = 4;

const sec3Gap = 40;

// 현재 보이는 상품 가져오기

function getSec3VisibleItems() {
    return [...sec3Items].filter(item => !item.hidden);
}

// 슬라이드 위치 계산

function updateSec3Slider() {

    sec3VisibleItems = getSec3VisibleItems();
    const windowWidth = sec3Window.clientWidth;
    const itemWidth = sec3VisibleItems[0]?.offsetWidth || 0;
    sec3VisibleCount = itemWidth
        ? Math.max(1, Math.floor(
            (windowWidth + sec3Gap) / (itemWidth + sec3Gap)
        ))
        : 0;

    sec3MaxIndex = Math.max(
        0,
        sec3VisibleItems.length - sec3VisibleCount
    );

    sec3Index = Math.min(sec3Index, sec3MaxIndex);

    moveSec3Slider();

}

// 슬라이드 이동

function moveSec3Slider() {

    if (sec3VisibleItems.length === 0) {
        sec3Track.style.transform = 'translateX(0)';
        sec3Progress.style.width = '0%';
        sec3Progress.style.left = '0%';
        return;
    }

    const itemWidth = sec3VisibleItems[0].offsetWidth;
    const moveWidth = itemWidth + sec3Gap;

    sec3Track.style.transform =
        `translateX(-${sec3Index * moveWidth}px)`;

    const barWidth = Math.min(
        100,
        (sec3VisibleCount / sec3VisibleItems.length) * 100
    );

    const barPosition = sec3MaxIndex > 0
        ? (sec3Index / sec3MaxIndex) * (100 - barWidth)
        : 0;
    sec3Progress.style.width = `${barWidth}%`;
    sec3Progress.style.left = `${barPosition}%`;
}

// 카테고리 필터

sec3Filters.forEach(button => {
    button.addEventListener('click', () => {
        sec3Filters.forEach(btn => btn.classList.remove('active'));

        button.classList.add('active');

        const category = button.dataset.filter;

        sec3Items.forEach(item => {
            item.hidden = category !== 'all' &&
                item.dataset.category !== category;
        });

        sec3Index = 0;

        updateSec3Slider();

    });

});

// 상품 드래그

let sec3Dragging = false;
let sec3StartX = 0;
let sec3StartPosition = 0;
let sec3CurrentPosition = 0;
let sec3Moved = false;
let sec3BlockClick = false;

sec3Window.addEventListener('mousedown', e => {

    if (e.button !== 0) return;

    sec3Dragging = true;
    sec3Moved = false;
    sec3StartX = e.clientX;

    const matrix = new DOMMatrix(
        getComputedStyle(sec3Track).transform
    );

    sec3StartPosition = matrix.m41;
    sec3CurrentPosition = matrix.m41;

    sec3Track.classList.add('dragging');
    sec3Window.classList.add('is-dragging');
    e.preventDefault();
});

window.addEventListener('mousemove', e => {

    if (!sec3Dragging) return;

    const distance = e.clientX - sec3StartX;

    if (Math.abs(distance) > 5) {
        sec3Moved = true;
    }

    const itemWidth = sec3VisibleItems[0].offsetWidth;
    const maxMove = sec3MaxIndex * (itemWidth + sec3Gap);

    sec3CurrentPosition = Math.max(
        -maxMove,
        Math.min(0, sec3StartPosition + distance)
    );

    sec3Track.style.transform =
        `translateX(${sec3CurrentPosition}px)`;
});

window.addEventListener('mouseup', () => {

    if (!sec3Dragging) return;
    sec3Dragging = false;

    sec3Track.classList.remove('dragging');
    sec3Window.classList.remove('is-dragging');

    const itemWidth = sec3VisibleItems[0].offsetWidth;
    const moveWidth = itemWidth + sec3Gap;

    sec3Index = Math.round(
        Math.abs(sec3CurrentPosition) / moveWidth
    );

    sec3Index = Math.max(
        0,
        Math.min(sec3Index, sec3MaxIndex)
    );

    moveSec3Slider();

    if (sec3Moved) {
        sec3BlockClick = true;
        setTimeout(() => {
            sec3BlockClick = false;
        }, 0);
    }
});

// 드래그 후 링크 클릭 방지

sec3Window.addEventListener('click', e => {

    if (sec3BlockClick) {
        e.preventDefault();
        e.stopPropagation();
        sec3BlockClick = false;
    }

}, true);

// 진행 바 드래그

let sec3ProgressDragging = false;

sec3Progress.addEventListener('mousedown', e => {
    sec3ProgressDragging = true;
    e.preventDefault();
});

window.addEventListener('mousemove', e => {

    if (!sec3ProgressDragging) return;
    const rect = sec3Progress.parentElement.getBoundingClientRect();
    const position = Math.max(
        0,
        Math.min(1, (e.clientX - rect.left) / rect.width)
    );

    sec3Index = Math.round(position * sec3MaxIndex);

    moveSec3Slider();

});

window.addEventListener('mouseup', () => {
    sec3ProgressDragging = false;
});

// 처음 실행
updateSec3Slider();

// 화면 크기 변경 시 다시 계산
window.addEventListener('resize', updateSec3Slider);



// 스토어 매장

const storeSlides = document.querySelectorAll(".store_slide");

const storeSlider = document.querySelector(".store_slider");

const storeSliderTrack = document.querySelector(".store_slider_track");

const storePrev = document.querySelector(".store_prev");

const storeNext = document.querySelector(".store_next");

const storeTitle = document.querySelector(".store_info h3");

const storeTexts = document.querySelectorAll(".store_info_item p");

const storeMapImage = document.querySelector(".store_map_image");

let storeIndex = 0;

// 매장별 정보

const storeData = [

    {

        name: "NONFICTION 한남",

        address: "서울시 용산구 이태원로 242, 1층",

        hours: "월 - 일 11:00 - 20:30",

        phone: "+82 2 790 4097",

        map: "store/hannam.png"

    },

    {

        name: "NONFICTION 성수",

        address: "서울시 성동구 연무장길 8-1, 1층",

        hours: "월 - 일 11:00 - 20:30",

        phone: "+82 2 462 4096",

        map: "store/seonsu.png"

    },

    {

        name: "NONFICTION 신사",

        address: "서울시 강남구 압구정로 10길 13, 1층",

        hours: "월 - 일 11:00 - 20:30",

        phone: "+82 2 511 4098",

        map: "store/sinsa.png"

    },

    {

        name: "NONFICTION 홍콩",

        address: "Hilltop Plaza, 49 Hollywood Road, HONG KONG",

        hours: "월 - 일 11:00 - 20:30",

        phone: "+85 2 2333 8287",

        map: "store/hongkong.png"

    },

    {

        name: "NONFICTION 다이칸야마",

        address: "1F 1-35-16 Ebisunishi, Shibuya-ku, Tokyo, Japan",

        hours: "월 - 일 11:00 - 20:00",

        phone: "+81 3 6416 0339",

        map: "store/daikanyama.png"

    },

    {

        name: "NONFICTION 다이칸야마 카페",

        address: "2F 1-35-16 Ebisunishi, Shibuya-ku, Tokyo, Japan",

        hours: "월 - 일 11:00 - 19:00",

        phone: "+81 3 6416 3938",

        map: "store/daikanyama cafe.png"

    }

];

// 매장 정보 변경

function updateStoreInfo() {

    const store = storeData[storeIndex];

    storeTitle.textContent = store.name;

    storeTexts[0].textContent = store.address;

    storeTexts[1].textContent = store.hours;

    storeTexts[2].textContent = store.phone;

    storeMapImage.src = store.map;

    storeMapImage.alt = store.name + " 지도";

}

// 사진 변경

function updateStoreSlider() {

    storeSlides.forEach((slide, index) => {

        slide.classList.remove("active", "prev", "next");

        if (index === storeIndex) {

            slide.classList.add("active");

        } else if (

            index === (storeIndex - 1 + storeSlides.length) % storeSlides.length

        ) {

            slide.classList.add("prev");

        } else if (

            index === (storeIndex + 1) % storeSlides.length

        ) {

            slide.classList.add("next");

        }

    });

    updateStoreInfo();

}

// 다음 매장

function nextStore() {

    storeIndex = (storeIndex + 1) % storeSlides.length;

    updateStoreSlider();

}

// 이전 매장

function prevStore() {

    storeIndex = (storeIndex - 1 + storeSlides.length) % storeSlides.length;

    updateStoreSlider();

}

// PC 화살표

storeNext.addEventListener("click", nextStore);

storePrev.addEventListener("click", prevStore);

// PC 마우스 드래그

let storeMouseStartX = 0;

let storeIsDragging = false;

storeSliderTrack.addEventListener("mousedown", function(e) {

    if (e.button !== 0) return;

    storeMouseStartX = e.clientX;

    storeIsDragging = true;

});

window.addEventListener("mouseup", function(e) {

    if (!storeIsDragging) return;

    const moveDistance = storeMouseStartX - e.clientX;

    storeIsDragging = false;

    if (Math.abs(moveDistance) < 40) return;

    if (moveDistance > 0) {

        nextStore();

    } else {

        prevStore();

    }

});

// 모바일 스와이프

let storeTouchStartX = 0;

let storePointerId = null;

storeSlider.addEventListener("pointerdown", function(e) {

    if (e.pointerType !== "touch") return;

    storePointerId = e.pointerId;

    storeTouchStartX = e.clientX;

});

window.addEventListener("pointerup", function(e) {

    if (storePointerId === null || e.pointerId !== storePointerId) return;

    const moveDistance = storeTouchStartX - e.clientX;

    storePointerId = null;

    if (Math.abs(moveDistance) < 40) return;

    if (moveDistance > 0) {

        nextStore();

    } else {

        prevStore();

    }

});

storeSlider.addEventListener("pointercancel", function() {

    storePointerId = null;

});

// 처음 실행

updateStoreSlider();






/* 모바일 푸터 아코디언 */

const footerBoxes = document.querySelectorAll('.footer_box');

footerBoxes.forEach((box, index) => {
    if (index === 0) return;

    const title = box.querySelector('h3');

    title.addEventListener('click', () => {
        if (window.innerWidth > 768) return;
        box.classList.toggle('open');
    });
});

// 스크롤 시 헤더 따라오기 + 맨 위로 버튼
(function () {
    const header = document.querySelector('.header');
    const banner = document.querySelector('.event-banner');
    const topBtn = document.querySelector('.top-btn');

    function onScroll() {
        const y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > (banner ? banner.offsetHeight : 0));
        if (topBtn) topBtn.classList.toggle('show', y > 400);
    }

    if (topBtn) {
        topBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();
