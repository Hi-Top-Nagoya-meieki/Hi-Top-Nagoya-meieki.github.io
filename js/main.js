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
  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }

  function makeLink(url, className, text) {
    var a = el("a", className, text);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function makeArticle(item) {
    var a = makeLink(item.url, "article-card");
    var img = el("img");
    img.src = item.img;
    img.alt = "";
    img.width = 640;
    img.height = 335;
    a.appendChild(img);
    a.appendChild(el("span", "article-title", item.title));
    return a;
  }

  function makeProduct(item) {
    var a = makeLink(item.url, "article-card");
    var img = el("img");
    img.src = item.img;
    img.alt = "";
    img.width = 260;
    img.height = 260;
    a.appendChild(img);
    a.appendChild(el("span", "product-type", item.type));
    a.appendChild(el("span", "article-title", item.title));
    return a;
  }

  // 動画：最初は画像だけを表示し、押されたらその場で再生する
  function makeVideo(item, isShort) {
    var box = el("div", "video-card");
    var frame = el("div", "video-frame" + (isShort ? " is-short" : ""));
    var button = el("button", "video-play");
    button.type = "button";
    button.setAttribute("aria-label", item.title + " を再生");
    var img = el("img");
    img.src = "https://i.ytimg.com/vi/" + item.id + "/hqdefault.jpg";
    img.alt = "";
    img.loading = "lazy";
    button.appendChild(img);
    button.appendChild(el("span", "play-mark"));
    button.addEventListener("click", function () {
      var iframe = el("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + item.id + "?autoplay=1&rel=0&playsinline=1";
      iframe.title = item.title;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.replaceChildren(iframe);
      iframe.focus();
    });
    frame.appendChild(button);
    box.appendChild(frame);
    box.appendChild(el("p", "video-title", item.title));
    return box;
  }

  // 事業ページ：data-list の名前に対応するデータを並べる
  var page = document.querySelector("main[data-biz]");
  if (page) {
    var data = HITOP_LINKS[page.getAttribute("data-biz")] || {};
    page.querySelectorAll("[data-list]").forEach(function (wrap) {
      var name = wrap.getAttribute("data-list");
      (data[name] || []).forEach(function (item) {
        if (name === "lifeArticles" || name === "moneyArticles") wrap.appendChild(makeArticle(item));
        else if (name === "suzuriProducts" || name === "zazzleProducts") wrap.appendChild(makeProduct(item));
        else if (name === "videos") wrap.appendChild(makeVideo(item, false));
        else if (name === "shorts") wrap.appendChild(makeVideo(item, true));
        else wrap.appendChild(makeLink(item.url, "btn btn-navy", item.text));
      });
    });
  }

  // アドレスのコピー（アプリ内の画面でショップが開かないとき用）
  function copyText(text) {
    function oldWay() {
      var area = el("textarea");
      area.value = text;
      area.readOnly = true;
      area.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      area.remove();
      return ok;
    }
    if (!navigator.clipboard) return Promise.resolve(oldWay());
    return navigator.clipboard.writeText(text).then(function () { return true; }, oldWay);
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var biz = page && HITOP_LINKS[page.getAttribute("data-biz")];
    var links = biz && biz[button.getAttribute("data-copy")];
    var status = button.parentNode.querySelector(".copy-status");
    if (!links || !links[0]) { button.hidden = true; return; }
    button.addEventListener("click", function () {
      copyText(links[0].url).then(function (ok) {
        if (ok) {
          status.textContent = "コピーしました";
        } else {
          status.textContent = "コピーできませんでした。下のアドレスを長押ししてコピーしてください。";
          status.appendChild(el("span", "copy-address", links[0].url));
        }
      });
    });
  });

  // フッターの簡易リンク（情報提供：note・YouTube、Shop：SUZURI・Zazzle）
  var footerWrap = document.getElementById("footer-links");
  if (footerWrap) {
    var noteRow = el("div", "footer-row footer-row-media");
    var youtubeRow = el("div", "footer-row footer-row-media");
    var shopRow = el("div", "footer-row");
    Object.keys(HITOP_LINKS).forEach(function (key) {
      var biz = HITOP_LINKS[key];
      (biz.lifeNoteLinks || []).concat(biz.moneyNoteLinks || [], biz.natureNoteLinks || []).forEach(function (item) {
        noteRow.appendChild(makeLink(item.url, "link-btn", item.footerText || item.text));
      });
      if (biz.channelLinks) youtubeRow.appendChild(makeLink(biz.channelLinks[0].url, "link-btn", biz.label + " YouTube"));
      (biz.suzuriLinks || []).concat(biz.zazzleLinks || []).forEach(function (item) {
        shopRow.appendChild(makeLink(item.url, "link-btn", item.text));
      });
    });
    footerWrap.appendChild(el("p", "footer-links-title", "情報提供"));
    footerWrap.appendChild(noteRow);
    footerWrap.appendChild(youtubeRow);
    footerWrap.appendChild(el("p", "footer-links-title", "Shop"));
    footerWrap.appendChild(shopRow);
  }
})();
