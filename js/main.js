(function () {
  "use strict";

  // --- モバイルナビ開閉 ---
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --- 外部リンクの描画（links.js のデータから生成） ---
  function makeLinkBtn(href, text) {
    var a = document.createElement("a");
    a.className = "link-btn";
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = text;
    return a;
  }

  function makeMediaBtn(href, bizName, platformName, pending) {
    var a = document.createElement("a");
    a.className = "media-btn" + (pending ? " pending" : "");
    if (pending) {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
    } else {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    var name = document.createElement("span");
    name.className = "biz-name";
    name.textContent = bizName;
    var platform = document.createElement("span");
    platform.className = "platform-name";
    platform.textContent = pending ? platformName + "（準備中）" : platformName;
    a.appendChild(name);
    a.appendChild(platform);
    return a;
  }

  // 事業カード内のミニリンク
  document.querySelectorAll(".biz-links[data-biz]").forEach(function (el) {
    var biz = HITOP_LINKS[el.getAttribute("data-biz")];
    if (!biz) return;
    if (biz.note) el.appendChild(makeLinkBtn(biz.note, "note"));
    if (biz.youtube) el.appendChild(makeLinkBtn(biz.youtube, "YouTube"));
    if (biz.booth) el.appendChild(makeLinkBtn(biz.booth, "booth"));
  });

  // メディア・販売サイトセクション（プラットフォーム別）
  var noteWrap = document.getElementById("links-note");
  var youtubeWrap = document.getElementById("links-youtube");
  var boothWrap = document.getElementById("links-booth");
  var footerWrap = document.getElementById("footer-links");

  Object.keys(HITOP_LINKS).forEach(function (key) {
    var biz = HITOP_LINKS[key];
    if (biz.note && noteWrap) {
      noteWrap.appendChild(makeMediaBtn(biz.note, biz.label, "note"));
    }
    if (biz.youtube && youtubeWrap) {
      youtubeWrap.appendChild(makeMediaBtn(biz.youtube, biz.label, "YouTube"));
    }
    if (biz.booth && boothWrap) {
      boothWrap.appendChild(makeMediaBtn(biz.booth, biz.label, "booth"));
    }
  });

  // フッターの簡易リンク
  if (footerWrap) {
    Object.keys(HITOP_LINKS).forEach(function (key) {
      var biz = HITOP_LINKS[key];
      if (biz.note) footerWrap.appendChild(makeLinkBtn(biz.note, biz.label + " note"));
      if (biz.youtube) footerWrap.appendChild(makeLinkBtn(biz.youtube, biz.label + " YouTube"));
      if (biz.booth) footerWrap.appendChild(makeLinkBtn(biz.booth, biz.label + " booth"));
    });
  }
})();
