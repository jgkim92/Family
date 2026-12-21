// ===== 포토앨범 사진 목록 =====
// 사진을 추가하려면 images/gallery 폴더에 파일을 넣고, 아래에 한 줄을 추가하세요.
// 형식: ["파일이름", "사진 설명"],
const PHOTOS = [
  ["photo01.svg", "TEST 사진 1 · 생신 잔치"],
  ["photo02.svg", "TEST 사진 2 · 봄 나들이"],
  ["photo03.svg", "TEST 사진 3 · 건강 체조"],
  ["photo04.svg", "TEST 사진 4 · 미술 활동"],
  ["photo05.svg", "TEST 사진 5 · 송편 만들기"],
  ["photo06.svg", "TEST 사진 6 · 요양보호사 교육"],
  ["photo07.svg", "TEST 사진 7 · 김장 나눔"],
  ["photo08.svg", "TEST 사진 8 · 어버이날 행사"],
  ["photo09.svg", "TEST 사진 9 · 가을 소풍"],
  ["photo10.svg", "TEST 사진 10 · 노래 교실"],
  ["photo11.svg", "TEST 사진 11 · 성탄 행사"],
  ["photo12.svg", "TEST 사진 12 · 송년회"],
];

// ===== 탭(메뉴) 전환 =====
const TABS = ["home", "intro", "service", "gallery", "contact", "map"];
const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");

function showTab() {
  const name = location.hash.slice(1);
  const tab = TABS.includes(name) ? name : "home";
  document.querySelectorAll(".tab").forEach(s => (s.hidden = s.id !== "tab-" + tab));
  document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + tab));
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showTab);
showTab();

// 휴대폰 메뉴 열기/닫기
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// ===== 배너 슬라이드 (5초마다 넘어감) =====
const slides = document.querySelectorAll(".slide");
const dots = document.querySelector(".dots");
let current = 0;
slides.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", i + 1 + "번째 배너");
  b.addEventListener("click", () => goSlide(i));
  dots.appendChild(b);
});
function goSlide(i) {
  slides[current].classList.remove("active");
  dots.children[current].classList.remove("on");
  current = (i + slides.length) % slides.length;
  slides[current].classList.add("active");
  dots.children[current].classList.add("on");
}
goSlide(0);
setInterval(() => goSlide(current + 1), 5000);

// ===== 포토앨범 그리기 + 크게 보기 =====
const list = document.getElementById("gallery-list");
const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");
PHOTOS.forEach(([file, caption]) => {
  const fig = document.createElement("figure");
  fig.innerHTML = `<img src="images/gallery/${file}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption>`;
  fig.addEventListener("click", () => {
    boxImg.src = "images/gallery/" + file;
    boxImg.alt = caption;
    box.hidden = false;
  });
  list.appendChild(fig);
});
box.addEventListener("click", () => (box.hidden = true));
document.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });
