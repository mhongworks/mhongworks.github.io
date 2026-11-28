/* 엠홍웍스 인테리어 — Mhong Works */
(function () {
  "use strict";

  /* ---------- nav ---------- */
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");

  function onScroll() {
    if (window.scrollY > 40) nav.classList.add("is-solid");
    else nav.classList.remove("is-solid");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger) {
    burger.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      drawer.hidden = false;
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      nav.classList.toggle("is-solid", open || window.scrollY > 40);
    });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- cards ---------- */
  /* 분류 필터는 2026-11-28 제거(6건 모두 주거). 상업 사례가 생기면
     .filter 버튼 + is-hidden 토글을 다시 넣으면 됩니다. */
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));

  /* ---------- case data ----------
     카드 순서는 네이버 블로그 최신순과 동일합니다(2026-11-28 확인).
     삼한골든뷰 35A(2026.04.27) → 대우마리나 1차(2026.04.17) → 이편한세상 32평(2026.02.27)
     → 거제현대홈타운 32평(2026.02.25) → 삼한골든뷰 35C(2025.09.03) → 대연힐스테이트 푸르지오(2025.04.22)
     키는 사진 폴더(assets/caseN)와 짝을 맞추므로 카드 순서와 번호가 어긋날 수 있습니다. */
  var CASES = {
    case1: {
      title: "범전동 삼한골든뷰센트럴파크 35 A 타입",
      meta: "부산 범전동 · 35평 · 주거 · 2026.04",
      desc:
        "신혼부부 고객의 35평 A 타입. 예산을 거실과 주방에 집중해 분위기를 확실히 바꿨습니다. 천장의 간접조명과 등박스를 이어 붙여 빛이 이어지는 느낌을 만들고, 벽면 줄눈과 스위치까지 가로로 통일했습니다. 3M가 넘는 아일랜드는 서랍과 뒷면 수납, 홈바 간접등으로 구성했습니다.",
      spec: [
        ["공사 범위", "실내 전체 — 거실 · 주방 · 복도 · 현관 · 욕실"],
        ["주요 자재", "한솔 SB 스토리보드 베르겐오크(주방 문짝), 칸스톤 록키마운틴 상판, 알루미늄 프레임 + 래핑 중문, COB 다운라이트, 에어로웨이 실링팬"],
        ["현장 메모", "우물천장으로 천고 확보 · 현관 스타일러와 벤치장(세라믹 상판) · 욕실은 경량벽체 보호를 위해 벽면 덧방 + 바닥 철거"]
      ],
      link: "https://blog.naver.com/primelove/224267047571",
      images: [
        ["assets/case1/c1-02.jpg", "소파와 라운드 테이블이 놓인 거실"],
        ["assets/case1/c1-01.jpg", "거실 전체 — 가로 줄눈과 이어지는 간접조명"],
        ["assets/case1/c1-03.jpg", "3M가 넘는 아일랜드가 놓인 주방"],
        ["assets/case1/c1-04.jpg", "주방 전체 — 우드 상부장과 베르겐오크 문짝"],
        ["assets/case1/c1-05.jpg", "복도 끝 중문 — 알루미늄 프레임에 래핑한 원목 간살 느낌"],
        ["assets/case1/c1-06.jpg", "현관 벤치장과 수납장"],
        ["assets/case1/c1-07.jpg", "공용 욕실"],
        ["assets/case1/c1-08.jpg", "디테일 소품과 마감"]
      ]
    },
    case2: {
      title: "해운대 대우마리나 1차 34평형",
      meta: "부산 해운대 · 34평 · 주거 · 2026.04",
      desc:
        "전형적인 3베이 구축에 저층이라 천고가 낮은 현장. 1층이라 빛이 오래 들지 않는 조건을 감안해 직접광보다 간접등 중심으로 조명을 잡았습니다. 영림 발렌블랑 필름과 구정 마뷸러스젠 웜브리즈로 톤을 밝게 잡으면서 색감 차이를 두어 흐리멍텅해 보이지 않게 했고, 벽면 가로 줄눈으로 시각적 부담을 줄였습니다.",
      spec: [
        ["공사 범위", "실내 전체 — 거실 · 주방 · 각 방 · 욕실 · 현관"],
        ["주요 자재", "영림 발렌블랑 필름, 구정 마뷸러스젠 웜브리즈, 르그랑 아펠라 유럽형 스위치, 한솔 라솔라 베르겐오크 · 포그그레이, 박판 세라믹 오브제 선반, 에어로웨이 실링팬"],
        ["현장 메모", "일자 주방을 확장하고 아일랜드 배치 · 드레스룸은 시스템행거 + 센서 간접등 · 안방 욕실 구조 변경(샤워실 · 코너 세면대) · 사진은 전문 작가 촬영"]
      ],
      link: "https://blog.naver.com/primelove/224255974536",
      images: [
        ["assets/case2/c2-02.jpg", "창가로 햇빛이 드는 거실"],
        ["assets/case2/c2-01.jpg", "간접등으로 밝기를 잡은 거실 천장"],
        ["assets/case2/c2-03.jpg", "우드 아일랜드가 놓인 주방"],
        ["assets/case2/c2-04.jpg", "복도에서 본 주방"],
        ["assets/case2/c2-05.jpg", "마그네틱 조명이 지나가는 복도"]
      ]
    },
    case3: {
      title: "수영강변 이편한세상 32평형",
      meta: "부산 수영강변 · 32평 · 주거 · 2026.02",
      desc:
        "작은방을 확장하면 숨은 공간이 나오고 베란다 서비스 면적이 좋은 32평. 안방 베란다 화단을 철거해(행위허가) 다용도실로 쓰고, 공용부는 벽체를 필름으로 마감했습니다. 톤을 맞춘 벽지와 아이방 디아망 포티스로 집 전체를 베이지 톤으로 통일했습니다.",
      spec: [
        ["주요 자재", "그란데 이모션블랑 바닥, LX 베스티 벽지, 디아망 포티스(아이방), 루씨에어 실링팬, 600각 포슬린 타일 + 졸리컷"],
        ["현장 메모", "시스템에어컨 단내림 정리 · 거실 확장부 캣타워 자리에 벽등 · 안방 베란다 화단 철거 후 다용도실(행위허가 필수)"]
      ],
      link: "https://blog.naver.com/primelove/224198171716",
      images: [
        ["assets/case3/c3-02.jpg", "베이지 톤으로 통일한 거실"],
        ["assets/case3/c3-01.jpg", "거실 확장부와 실링팬"],
        ["assets/case3/c3-03.jpg", "거실에서 바라본 주방 입구"],
        ["assets/case3/c3-04.jpg", "수납장과 간접등"],
        ["assets/case3/c3-05.jpg", "아일랜드가 놓인 주방"]
      ]
    },
    case4: {
      title: "거제동 거제현대홈타운 32평형",
      meta: "부산 거제동 · 32평 · 주거 · 2026.02",
      desc:
        "32평이라는 면적이 무색할 만큼 전실과 발코니 서비스 면적이 좋은 구축. 그 면적을 살려 주방과 거실을 키우고, 기존 주방을 지워 대형 아일랜드를 놓았습니다. 조리와 수납, 간이 식탁을 한 덩어리로 해결하고 주방 상판과 아일랜드 상판, 벽면을 엔지니어드 스톤 한 소재로 통일했습니다.",
      spec: [
        ["주요 자재", "엔지니어드 스톤 상판 · 벽면 통일, 대형 아일랜드(조리 + 수납 + 간이 식탁), 실링팬"],
        ["현장 메모", "가스 계량기 노출은 법적 요건에 따른 것 · 실링팬과 간접등으로 천장 선 정리"]
      ],
      link: "https://blog.naver.com/primelove/224195734224",
      images: [
        ["assets/case4/c4-01.jpg", "대형 아일랜드가 놓인 주방과 거실"],
        ["assets/case4/c4-02.jpg", "창가에서 본 거실"],
        ["assets/case4/c4-03.jpg", "엔지니어드 스톤으로 마감한 아일랜드"]
      ]
    },
    case5: {
      title: "대연힐스테이트 푸르지오 44평형",
      meta: "부산 대연동 · 44평 · 주거 · 2025.04",
      desc:
        "7주 전체 공사. 고객의 취향이 분명했던 44평으로, 대면형 아일랜드와 내부 카페장을 중심으로 잡았습니다. 6.5T 박판 세라믹 두 장을 접합한 아일랜드 상판과 오렌지 포인트 선반이 공간의 중심을 만들고, 각 방문은 무문선으로 정리했습니다.",
      spec: [
        ["공사 기간", "7주 · 실내 전체"],
        ["주요 자재", "파타고니아 박판 세라믹 상판(6.5T 두 장 접합), 블룸 인티보 서랍, 한솔 라솔라 세레나딥오크, 구정마루 마뷸러스젠 웜브리즈, IoT 2세대 마그네틱 레일 전등"],
        ["디테일", "각 방문 무문선 시공 · 도무스 905SS 손잡이 · 필로토 1258 수전 · 페브릭 접합유리 원슬라이딩 중문 · 현관 센서 연동 원형 벽등"]
      ],
      link: "https://blog.naver.com/primelove/223842870418",
      images: [
        ["assets/case5/c5-01.jpg", "박판 세라믹 상판과 우드 수납장의 주방"],
        ["assets/case5/c5-02.jpg", "대면형 아일랜드와 펜던트 조명"],
        ["assets/case5/c5-03.jpg", "오렌지 포인트 선반과 카페장"],
        ["assets/case5/c5-04.jpg", "세라믹 상판 디테일과 수전"],
        ["assets/case5/c5-05.jpg", "아일랜드와 세라믹 벽면"],
        ["assets/case5/c5-06.jpg", "싱크볼과 상판 마감"]
      ]
    },
    case6: {
      title: "범전동 삼한골든뷰센트럴파크 35 C 타입",
      meta: "부산 범전동 · 35평 · 주거 · 2025.09",
      desc:
        "서면 옆 범전동, 신혼부부의 C type. 샷시와 에어컨 비용을 아낀 만큼 실내 마감에 힘을 실었고, 공용부는 전체를 필름으로 정리했습니다. 거실 벽은 디아망 회벽, 주방은 파타고니아 박판 세라믹 상판의 아일랜드와 세레나딥오크 도어·다크 우드 수납으로 담백하게 잡았습니다.",
      spec: [
        ["공사 범위", "실내 전체 공사 · 공용부 전체 필름 마감"],
        ["공사 기간", "6주"],
        ["주요 자재", "파타고니아 박판 세라믹 상판, 한솔 SB 무이네 화이트, 주방 세레나딥오크 도어, 디아망 회벽, 마그네틱 레일 전등, 에어라트론 실링팬"],
        ["현장 메모", "샷시·에어컨을 아낀 만큼 실내 마감에 집중 · 주방 세레나딥오크 도어와 다크 우드 수납으로 톤 통일"]
      ],
      link: "https://blog.naver.com/primelove/223994233427",
      images: [
        ["assets/case6/c6-01.jpg", "아일랜드 너머로 본 거실 — 창가 소파와 원목 다이닝"],
        ["assets/case6/c6-02.jpg", "박판 세라믹 상판의 아일랜드와 거실"],
        ["assets/case6/c6-03.jpg", "다크 우드 수납장과 세라믹 벽면의 주방"],
        ["assets/case6/c6-04.jpg", "주방과 다이닝 전경 — 마그네틱 레일 조명과 실링팬"],
        ["assets/case6/c6-05.jpg", "회벽 마감과 커튼으로 정리한 거실"],
        ["assets/case6/c6-06.jpg", "창가 소파와 회벽 마감"],
        ["assets/case6/c6-07.jpg", "아일랜드 상판 팝업 콘센트 디테일"],
        ["assets/case6/c6-08.jpg", "우드 슬릿 중문과 빛의 그림자"]
      ]
    }
  };

  /* ---------- modal ---------- */
  var modal = document.getElementById("modal");
  var modalImg = document.getElementById("modal-img");
  var modalMeta = document.getElementById("modal-meta");
  var modalTitle = document.getElementById("modal-title");
  var modalDesc = document.getElementById("modal-desc");
  var modalSpec = document.getElementById("modal-spec");
  var modalLink = document.getElementById("modal-link");
  var modalThumbs = document.getElementById("modal-thumbs");
  var galPrev = document.getElementById("gal-prev");
  var galNext = document.getElementById("gal-next");
  var galCount = document.getElementById("gal-count");
  var current = null;
  var idx = 0;
  var lastFocus = null;

  function render(i) {
    if (!current) return;
    idx = (i + current.images.length) % current.images.length;
    var img = current.images[idx];
    modalImg.src = img[0];
    modalImg.alt = current.title + " — " + img[1];
    galCount.textContent = idx + 1 + " / " + current.images.length;
    modalThumbs.querySelectorAll("button").forEach(function (b, n) {
      b.classList.toggle("is-active", n === idx);
    });
  }

  function openCase(key, skipHistory) {
    var c = CASES[key];
    if (!c) return;
    var wasOpen = current !== null;
    current = c;
    lastFocus = document.activeElement;

    modalMeta.textContent = c.meta;
    modalTitle.textContent = c.title;
    modalDesc.textContent = c.desc;
    modalLink.href = c.link;

    modalSpec.innerHTML = "";
    c.spec.forEach(function (row) {
      var div = document.createElement("div");
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = row[0];
      dd.textContent = row[1];
      div.appendChild(dt);
      div.appendChild(dd);
      modalSpec.appendChild(div);
    });

    modalThumbs.innerHTML = "";
    c.images.forEach(function (img, n) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", img[1] + " 사진 보기");
      var im = document.createElement("img");
      im.src = img[0];
      im.alt = "";
      b.appendChild(im);
      b.addEventListener("click", function () { render(n); });
      modalThumbs.appendChild(b);
    });

    render(0);
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    document.getElementById("modal-close").focus({ preventScroll: true });

    /* 모바일 브라우저 뒤로가기로 모달만 닫히도록 히스토리 한 칸을 쌓습니다.
       이미 모달이 열려 다른 사례로 바뀐 경우에는 쌓지 않고 교체합니다. */
    if (!skipHistory) {
      var hash = "#case-" + key;
      try {
        if (wasOpen) history.replaceState({ caseModal: key }, "", hash);
        else history.pushState({ caseModal: key }, "", hash);
      } catch (err) {}
    }
  }

  /* fromPopstate: 브라우저 뒤로가기가 이미 히스토리를 되돌렸으므로 다시 back() 하지 않습니다. */
  function closeModal(fromPopstate) {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    current = null;
    if (lastFocus) lastFocus.focus();

    /* ✕ · 오버레이 · ESC 로 닫을 때는 #case-... 히스토리도 같이 정리합니다. */
    if (!fromPopstate && location.hash.indexOf("#case-") === 0) {
      try { history.back(); } catch (err) {}
    }
  }

  window.addEventListener("popstate", function () {
    if (!modal.hidden) closeModal(true);
  });

  cards.forEach(function (card) {
    function open() { openCase(card.dataset.case); }
    card.addEventListener("click", open);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  document.getElementById("modal-close").addEventListener("click", function () { closeModal(); });
  modal.querySelector("[data-close]").addEventListener("click", function () { closeModal(); });
  galPrev.addEventListener("click", function () { render(idx - 1); });
  galNext.addEventListener("click", function () { render(idx + 1); });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") render(idx - 1);
    if (e.key === "ArrowRight") render(idx + 1);
  });

  /* #case-... 링크로 바로 들어온 경우(새로고침 포함) 해당 사례를 열어 줍니다. */
  if (location.hash.indexOf("#case-") === 0) {
    var initialKey = location.hash.slice(6);
    if (CASES[initialKey]) openCase(initialKey, true);
  }

  /* ---------- quote form ----------
     2026-11-28: FormSubmit(무료 폼 서비스) 연동.
     보내기를 누르면 고객의 메일 앱을 열지 않고 바로 primelove@naver.com 으로 전송됩니다.
     네트워크/서비스 오류일 때만 기존 메일·문자·복사 폴백을 보여줍니다. */
  var form = document.getElementById("quote-form");
  var errBox = document.getElementById("form-error");
  var result = document.getElementById("result");
  var resultBody = document.getElementById("result-body");
  var sentBox = document.getElementById("sent");
  var submitBtn = document.getElementById("submit-btn");
  var sendMail = document.getElementById("send-mail");
  var sendSms = document.getElementById("send-sms");
  var copyBtn = document.getElementById("copy-btn");
  var EMAIL = "primelove@naver.com";
  var PHONE = "010-9231-9592";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + EMAIL;

  function val(id) {
    var el = document.getElementById(id);
    return el && el.value ? el.value.trim() : "";
  }
  function radio(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }

  function compose() {
    var name = val("f-name") || "이름 미기재";
    var phone = val("f-phone");
    var area = val("f-area");
    var size = val("f-size");
    var kind = radio("kind");
    var grade = radio("grade");
    var memo = val("f-memo");

    var lines = [
      "[엠홍웍스 인테리어 견적 문의]",
      "",
      "이름: " + name,
      "연락처: " + phone,
      "지역: " + (area ? "부산 " + area : "미선택"),
      "평형: " + (size || "미선택"),
      "희망 공사 일정: " + (val("f-schedule") || "미정"),
      "공사 구분: " + (kind || "미선택"),
      "희망 등급: " + (grade || "미선택"),
      "",
      "문의 내용:",
      memo || "(작성 안 함)",
      "",
      "— 홈페이지 견적 문의 폼에서 보냄"
    ];
    return lines.join("\n");
  }

  /* FormSubmit 로 보낼 데이터 (표 형태 메일로 도착) */
  function mailPayload() {
    var area = val("f-area");
    var size = val("f-size");
    return {
      _subject:
        "[엠홍웍스 견적문의] " + (area ? area : "지역 미선택") + " " + (size || "평형 미선택") + " - " + val("f-phone"),
      _template: "table",
      _captcha: "false",
      이름: val("f-name") || "이름 미기재",
      연락처: val("f-phone"),
      지역: area ? "부산 " + area : "미선택",
      평형: size || "미선택",
      희망공사일정: val("f-schedule") || "미정",
      공사구분: radio("kind") || "미선택",
      희망등급: radio("grade") || "미선택",
      문의내용: val("f-memo") || "(작성 안 함)",
      접수경로: "홈페이지(mhongworks.github.io) 견적 문의 폼"
    };
  }

  /* JSON 대신 일반 폼 전송 형식으로 보냅니다.
     (JSON 은 브라우저가 사전 요청(OPTIONS)을 먼저 보내는데, 폼 서비스 쪽 방화벽이
      이를 막아 전송이 실패하는 경우가 있어 실제 <form> 과 같은 형식을 씁니다.) */
  function encodePayload() {
    var p = mailPayload();
    var parts = [];
    Object.keys(p).forEach(function (k) {
      parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(p[k]));
    });
    return parts.join("&");
  }

  function setBusy(on) {
    if (!submitBtn) return;
    submitBtn.disabled = !!on;
    submitBtn.textContent = on ? "보내는 중…" : "견적 문의 보내기";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var phone = val("f-phone");
    var digits = phone.replace(/[^0-9]/g, "");
    if (!phone) {
      errBox.textContent = "연락처를 입력해 주세요. 견적 안내에 꼭 필요한 항목입니다.";
      errBox.hidden = false;
      document.getElementById("f-phone").focus();
      return;
    }
    if (digits.length < 9) {
      errBox.textContent = "연락처를 다시 확인해 주세요. 숫자 9자리 이상이어야 합니다.";
      errBox.hidden = false;
      document.getElementById("f-phone").focus();
      return;
    }
    errBox.hidden = true;

    var text = compose();
    resultBody.textContent = text;
    sendMail.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("엠홍웍스 인테리어 견적 문의 — " + (val("f-area") || "부산") + " " + (val("f-size") || "")) + "&body=" + encodeURIComponent(text);
    sendSms.href = "sms:" + PHONE + "?&body=" + encodeURIComponent(text);

    result.hidden = true;
    if (sentBox) sentBox.hidden = true;
    setBusy(true);

    var finished = false;
    function showSent() {
      if (finished) return;
      finished = true;
      setBusy(false);
      if (result) result.hidden = true;
      if (sentBox) {
        sentBox.hidden = false;
        sentBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    function showFallback(why) {
      if (finished) return;
      finished = true;
      setBusy(false);
      if (sentBox) sentBox.hidden = true;
      result.hidden = false;
      result.scrollIntoView({ behavior: "smooth", block: "center" });
      try { console.warn("[quote-form] automatic send failed", why); } catch (err) {}
    }

    var controller = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (controller) controller.abort();
      showFallback("timeout");
    }, 15000);

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8", "Accept": "application/json" },
      body: encodePayload(),
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        return res.text().then(function (raw) {
          var data = null;
          try { data = JSON.parse(raw); } catch (err) {}
          return { status: res.status, ok: res.ok, data: data, raw: raw };
        });
      })
      .then(function (r) {
        clearTimeout(timer);
        var okFlag = r.ok && r.data && (r.data.success === "true" || r.data.success === true);
        if (okFlag) showSent();
        else showFallback(r);
      })
      .catch(function (err) {
        clearTimeout(timer);
        showFallback(err);
      });
  });

  copyBtn.addEventListener("click", function () {
    var text = resultBody.textContent;
    function done() {
      var old = copyBtn.textContent;
      copyBtn.textContent = "복사됨";
      setTimeout(function () { copyBtn.textContent = old; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(ta);
      done();
    }
  });
})();
