"use strict";

// JavaScriptが無効な場合も、メニューと元の画像へのリンクをそのまま使える。
const bar = document.querySelector(".bar");
const menu = document.querySelector("#menu");
const toggle = document.querySelector(".menu-toggle");
const small = window.matchMedia("(max-width: 760px)");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  menu.classList.toggle("is-open", open);
}
toggle.hidden = false;
bar.classList.add("has-menu");
toggle.addEventListener("click", (event) => {
  const open = !menu.classList.contains("is-open");
  setMenu(open);
  if (open && event.detail === 0) menu.querySelector("a").focus();
});
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});
bar.addEventListener("focusout", (event) => {
  if (!bar.contains(event.relatedTarget)) setMenu(false);
});
small.addEventListener("change", () => setMenu(false));

const preview = document.querySelector("#preview");
if (typeof preview.showModal === "function") {
  const image = preview.querySelector("img");
  const viewport = preview.querySelector(".image-viewport");
  const zoom = document.querySelector("#zoom");
  function setZoom(fullSize) {
    preview.classList.toggle("full-size", fullSize);
    zoom.textContent = fullSize ? "全体を表示" : "原寸で見る";
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = 0;
  }
  zoom.addEventListener("click", () => setZoom(!preview.classList.contains("full-size")));
  document.querySelectorAll("[data-preview]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      preview.showModal();
      setZoom(false);
    });
  });
  preview.addEventListener("click", (event) => {
    if (event.target === preview) preview.close();
  });
}

// LP内だけで完結する表示例。スマホ連携やVTSへの接続は行わない。
const demo = document.querySelector(".demo");
const keys = demo.querySelectorAll(".demo-keys button");
const feedback = demo.querySelector("output");
demo.querySelector(".demo-bar span").textContent = "操作デモ";
demo.querySelector(".demo-hint").hidden = false;
keys.forEach((key) => {
  key.disabled = false;
  key.addEventListener("click", () => {
    demo.dataset.look = key.dataset.look;
    keys.forEach((item) => item.setAttribute("aria-pressed", String(item === key)));
    feedback.textContent = "「" + key.textContent + "」を表示中";
  });
});

// JavaScriptがない場合は全分類を縦に並べ、標準の開閉操作を残す。
const topics = document.querySelector(".faq-topics");
const topicButtons = topics.querySelectorAll("button");
function selectTopic(id) {
  topicButtons.forEach((button) => {
    const group = document.getElementById(button.getAttribute("aria-controls"));
    const selected = group.id === id;
    button.setAttribute("aria-pressed", String(selected));
    group.hidden = !selected;
  });
}
topicButtons.forEach((button) => {
  button.addEventListener("click", () => selectTopic(button.getAttribute("aria-controls")));
});
topics.hidden = false;
selectTopic(topicButtons[0].getAttribute("aria-controls"));

// ほかの分類を表示中でも、USBの注意事項へ直接移動できるようにする。
function openUsbQuestion() {
  const question = document.getElementById("phone-faq");
  selectTopic(question.closest(".faq-group").id);
  question.open = true;
}
document.querySelector('a[href="#phone-faq"]').addEventListener("click", openUsbQuestion);
if (location.hash === "#phone-faq") openUsbQuestion();
window.addEventListener("hashchange", () => {
  if (location.hash === "#phone-faq") {
    openUsbQuestion();
    document.getElementById("phone-faq").scrollIntoView();
  }
});

