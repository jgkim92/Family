// ===== 포토앨범 사진 목록 =====
// 사진을 추가하려면 photos 폴더에 파일을 넣고, 아래에 한 줄을 추가하세요.
// 형식: ["파일이름", "사진 설명"],
const PHOTOS = [
  ["hanok01.jpg", "센터 앞 골목 (예시 사진)"],
  ["snack.jpg", "오후 다과 시간 (예시 사진)"],
  ["hanok03.jpg", "동네 산책길 (예시 사진)"],
  ["tea.jpg", "따뜻한 차 한 잔 (예시 사진)"],
  ["hanok05.jpg", "어르신 댁 가는 길 (예시 사진)"],
  ["kettles.jpg", "센터 부엌 (예시 사진)"],
  ["hanok07.jpg", "센터 찾아오는 길 (예시 사진)"],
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
  if (tab === "map") drawMap();
}

// ===== 카카오맵 (카카오맵 '지도퍼가기'에서 받은 값) =====
// 숨긴 탭에서는 지도가 제대로 안 그려져서, 오시는길 탭을 처음 열 때 그립니다.
let mapDrawn = false;
function drawMap() {
  if (mapDrawn) return;
  // 카카오 스크립트가 아직 안 왔으면 잠시 뒤 다시 시도
  if (!window.daum || !daum.roughmap || !daum.roughmap.Lander) { setTimeout(drawMap, 300); return; }
  mapDrawn = true;
  new daum.roughmap.Lander({
    "timestamp": "1797840238991",
    "key": "748m52pxzhk",
    "mapWidth": "640",
    "mapHeight": "380"
  }).render();
}
window.addEventListener("hashchange", showTab);
showTab();

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// ===== 포토앨범 + 크게 보기 =====
const list = document.getElementById("gallery-list");
const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");
PHOTOS.forEach(([file, caption]) => {
  const fig = document.createElement("figure");
  fig.innerHTML = `<img src="photos/${file}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption>`;
  fig.addEventListener("click", () => { boxImg.src = "photos/" + file; boxImg.alt = caption; box.hidden = false; });
  list.appendChild(fig);
});
box.addEventListener("click", () => (box.hidden = true));
document.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });
