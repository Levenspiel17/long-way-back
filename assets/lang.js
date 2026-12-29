(function () {
  var META = {
    ja: {
      title: "こんにちは、ずいぶん遠回りをしました — 連作小説・全六話 | Levenspiel ESP",
      desc: "九年勤めた会社を辞めた三十三のミンジェが、駅から九つ目の角にある古い雑居ビルの三階——302号室にカメラを据える。そばを通り過ぎた人たちが、ひとりずつ自分の話を始める全六話の連作短編。第1話「ミンジェ」・第2話「チョンフン」公開中。"
    },
    ko: {
      title: "안녕하세요, 돌아오느라 오래 걸렸습니다 — 연작소설 · 전 6화 | Levenspiel ESP",
      desc: "9년 다닌 회사를 그만둔 서른셋 민재가 낡은 상가 3층 302호에 카메라를 세운다. 그 곁을 스친 사람들이 차례로 자기 이야기를 꺼내는 6부작 릴레이 단편. 1화 「민재」 연재 중, 2화 「정훈」은 note.com 일본어판 공개 중."
    },
    en: {
      title: "Hello, I Took the Long Way Back — A Six-Part Relay Novel | Levenspiel ESP",
      desc: "Two weeks after leaving the company he served for nine years, Minjae, thirty-three, sets up a camera in Room 302 of an old commercial building. One by one, the people who pass close by tell their own stories. A relay novella in six parts. Episode 1 is live in English on Wattpad; Episode 2 is live in Japanese on note.com."
    }
  };

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-set-lang]"));
  var desc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');

  function normalize(l) {
    return (l === "ko" || l === "en" || l === "ja") ? l : "ja";
  }

  function fromQuery() {
    try {
      var l = new URLSearchParams(window.location.search).get("lang");
      return l ? normalize(l) : null;
    } catch (e) {
      return null;
    }
  }

  function apply(lang, writeUrl) {
    lang = normalize(lang);
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var m = META[lang];
    document.title = m.title;
    if (desc) desc.setAttribute("content", m.desc);
    if (ogTitle) ogTitle.setAttribute("content", m.title);
    if (ogDesc) ogDesc.setAttribute("content", m.desc);
    buttons.forEach(function (b) {
      var on = b.getAttribute("data-set-lang") === lang;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (writeUrl) {
      try {
        var u = new URL(window.location.href);
        if (lang === "ja") u.searchParams.delete("lang");
        else u.searchParams.set("lang", lang);
        window.history.replaceState(null, "", u.pathname + (u.search ? u.search : "") + u.hash);
      } catch (e) {}
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      apply(b.getAttribute("data-set-lang"), true);
    });
  });

  apply(fromQuery() || "ja", false);
})();
