// 1. 20-Year Phase Data & SVG Forest Visualization
const PHASES = {
  1: {
    title: "Phase 1 · 씨앗과 방패 (2027 — 2031)",
    caption: "2027년: 서울·초근교 산자락 소형 농지에 고양이 무독성 묘목을 심고, 무주택 자립 방패를 쌓는 시기",
    bullets: [
      "<strong>무주택·생애최초 유지</strong>: 주택 매입 대신 소형 농지(1~2억 이하) + 묘목 식재부터 시작",
      "<strong>시간의 복리 선점</strong>: 대추·감·블루베리·개박하 등 저관리 다년생 수종을 2027년에 먼저 심어둠",
      "<strong>자립 방패 구축</strong>: 본업(금융·AI UXR) 레버리지 + 절세·복리 자동적립 시스템 가동",
      "<strong>익명 창작 시작</strong>: 수익화 압박 없이 그림·생태 기록·오픈소스를 카피레프트로 세상에 공개"
    ],
    quote: "“집을 짓지 않아도 된다. 지금 심은 묘목과 자동 복리 시스템이 10년 동안 조용히 나를 대신해 자란다.”"
  },
  2: {
    title: "Phase 2 · 생추어리 완성 & 완전한 자립 (2036년)",
    caption: "2036년: 10년 전 심은 나무가 그늘을 만들고, 길고양이 천국과 익명 작업실이 하나로 완성된 삶",
    bullets: [
      "<strong>경제적 자유 달성</strong>: 생존을 위한 노동을 졸업하고, 나와 가족을 지키는 자동 자산 시스템 완성",
      "<strong>상주 생추어리 완성</strong>: 100% 고양이 안전 숲 정원 + 구조된 길고양이 천국 + 고요한 그림 작업실",
      "<strong>익명 창작의 만개</strong>: 개인의 얼굴과 이름은 알려져 있지 않지만, 카피레프트 작품이 국경을 넘어 널리 사랑받음",
      "<strong>은둔의 평화</strong>: 세상의 소음과 인정 욕구에서 벗어나, 매일 흙과 생명과 그림 곁에서 숨 쉬는 일상"
    ],
    quote: "“사랑하는 것을 단 1원도 팔지 않고도, 나와 가족과 생명들을 온전히 지켜내는 자립의 완성.”"
  },
  3: {
    title: "Phase 3 · 영구히 남는 생명의 커먼즈 (2046년)",
    caption: "2046년: 20년 전 심은 묘목이 울창한 숲이 되고, 사후에도 개발되지 않는 영구 생명의 공유지로 남는 유산",
    bullets: [
      "<strong>스스로 순환하는 숲</strong>: 20년간 자란 교목·관목·야생화가 어우러진 온전한 생태 피난처",
      "<strong>영구 보전 커먼즈화</strong>: 내가 떠난 뒤에도 팔리거나 개발되지 않도록 신탁·기증 등 영구 보전 구조 완성",
      "<strong>인류의 공공 도서관</strong>: 20년간 카피레프트로 남긴 익명의 그림·식물 아카이브·오픈소스 도구가 모두의 유산이 됨",
      "<strong>다정한 흔적</strong>: 인간이 아닌 생명들에게 가장 안전하고 다정한 피난처를 남기고 고요히 머무는 삶"
    ],
    quote: "“나의 이름은 남지 않아도, 내가 심은 숲과 내가 남긴 선물은 오래도록 살아 숨 쉰다.”"
  }
};

function renderForestSvg(phase) {
  const g = document.getElementById("svgDynamic");
  if (phase === 1) {
    g.innerHTML = `
      <!-- Small saplings -->
      <g stroke="#3e5c45" stroke-width="3" stroke-linecap="round">
        <line x1="160" y1="270" x2="160" y2="235" />
        <line x1="250" y1="270" x2="250" y2="240" />
        <line x1="360" y1="270" x2="360" y2="232" />
        <line x1="470" y1="270" x2="470" y2="238" />
        <line x1="600" y1="270" x2="600" y2="235" />
      </g>
      <g fill="#7fa678">
        <circle cx="160" cy="228" r="14" />
        <circle cx="250" cy="234" r="12" />
        <circle cx="360" cy="225" r="15" />
        <circle cx="470" cy="232" r="13" />
        <circle cx="600" cy="228" r="14" />
      </g>
      <!-- Catnip tufts -->
      <g fill="#92b89a">
        <ellipse cx="205" cy="272" rx="14" ry="7" />
        <ellipse cx="310" cy="272" rx="16" ry="7" />
        <ellipse cx="535" cy="272" rx="15" ry="7" />
      </g>
      <!-- Subtle dotted outline of future shelter -->
      <rect x="640" y="218" width="90" height="52" rx="4" fill="rgba(255,255,255,0.35)" stroke="#3e5c45" stroke-width="2" stroke-dasharray="5 5" />
      <text x="685" y="248" text-anchor="middle" font-size="11" fill="#293e2e">2년 차 쉼터 예정</text>
    `;
  } else if (phase === 2) {
    g.innerHTML = `
      <!-- Medium grown trees -->
      <g fill="#5b4636">
        <rect x="135" y="195" width="12" height="75" rx="3" />
        <rect x="265" y="185" width="14" height="85" rx="3" />
        <rect x="415" y="190" width="13" height="80" rx="3" />
      </g>
      <g fill="#4c7353">
        <circle cx="141" cy="182" r="38" />
        <circle cx="118" cy="196" r="24" />
        <circle cx="165" cy="198" r="24" />
        <circle cx="272" cy="168" r="44" />
        <circle cx="244" cy="186" r="26" />
        <circle cx="300" cy="188" r="26" />
        <circle cx="421" cy="176" r="40" />
      </g>
      <!-- Sanctuary Studio Cabin -->
      <g>
        <rect x="530" y="192" width="150" height="78" rx="6" fill="#f7f2e7" stroke="#5b4636" stroke-width="2.5" />
        <polygon points="520,194 605,148 690,194" fill="#8b5d43" />
        <!-- Big south window -->
        <rect x="550" y="212" width="60" height="40" rx="3" fill="#f3dfb6" stroke="#5b4636" stroke-width="2" />
        <line x1="580" y1="212" x2="580" y2="252" stroke="#5b4636" stroke-width="1.5" />
        <!-- Door -->
        <rect x="630" y="220" width="28" height="50" rx="2" fill="#b48a6b" />
      </g>
      <!-- Cats silhouette in the sanctuary -->
      <g fill="#232a24">
        <circle cx="345" cy="264" r="6" />
        <ellipse cx="354" cy="268" rx="9" ry="5" />
        <polygon points="341,259 343,253 346,259" />
        <polygon points="346,259 349,253 350,259" />
        <circle cx="490" cy="264" r="5.5" />
        <ellipse cx="481" cy="268" rx="8" ry="5" />
        <polygon points="487,259 489,254 491,259" />
        <polygon points="491,259 494,254 495,259" />
      </g>
    `;
  } else {
    g.innerHTML = `
      <!-- Lush 20-year full canopy forest -->
      <g fill="#4d3b2d">
        <rect x="95" y="155" width="18" height="115" rx="4" />
        <rect x="215" y="135" width="20" height="135" rx="4" />
        <rect x="355" y="145" width="18" height="125" rx="4" />
        <rect x="690" y="150" width="18" height="120" rx="4" />
      </g>
      <g fill="#2f5236">
        <circle cx="104" cy="135" r="56" />
        <circle cx="225" cy="115" r="64" />
        <circle cx="364" cy="128" r="58" />
        <circle cx="699" cy="132" r="56" />
      </g>
      <g fill="#497351" opacity="0.92">
        <circle cx="155" cy="158" r="42" />
        <circle cx="290" cy="152" r="46" />
        <circle cx="425" cy="160" r="42" />
        <circle cx="645" cy="162" r="40" />
      </g>
      <!-- Cozy sanctuary nestled deep in forest -->
      <g>
        <rect x="485" y="200" width="136" height="70" rx="6" fill="#f7f2e7" stroke="#4d3b2d" stroke-width="2.5" />
        <polygon points="475,202 553,160 631,202" fill="#7c523a" />
        <rect x="505" y="218" width="54" height="34" rx="3" fill="#f5de9f" stroke="#4d3b2d" stroke-width="2" />
        <rect x="576" y="224" width="24" height="46" rx="2" fill="#a87e60" />
      </g>
      <!-- Peaceful cats & wildflowers -->
      <g fill="#232a24">
        <circle cx="315" cy="264" r="6" />
        <ellipse cx="324" cy="268" rx="9" ry="5" />
        <circle cx="445" cy="264" r="6" />
        <ellipse cx="436" cy="268" rx="9" ry="5" />
        <circle cx="655" cy="264" r="5.5" />
        <ellipse cx="663" cy="268" rx="8" ry="5" />
      </g>
      <g fill="#f3dfb6">
        <circle cx="170" cy="272" r="3" />
        <circle cx="245" cy="275" r="3" />
        <circle cx="395" cy="273" r="3" />
        <circle cx="620" cy="275" r="3" />
      </g>
    `;
  }
}

function selectPhase(phaseNum) {
  const data = PHASES[phaseNum];
  document.querySelectorAll(".phase-tab").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.phase) === phaseNum);
  });
  document.getElementById("canvasCaption").textContent = data.caption;
  document.getElementById("phaseDetail").innerHTML = `
    <h3>${data.title}</h3>
    <ul>${data.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    <div class="phase-quote">${data.quote}</div>
  `;
  renderForestSvg(phaseNum);
}

document.querySelectorAll(".phase-tab").forEach((btn) => {
  btn.addEventListener("click", () => selectPhase(Number(btn.dataset.phase)));
});

// 2. Cat-Safe Plants Data
const PLANTS = [
  { name: "대추나무", layer: "canopy", layerLabel: "교목층", desc: "중부지방 내한성 최강. 가뭄·병해충에 강해 월 1회 방문으로도 잘 자라며 영농 인정이 확실합니다.", tags: ["영농인정", "극저관리", "내한성 최상"] },
  { name: "감나무 (중부 내한성)", layer: "canopy", layerLabel: "교목층", desc: "고종시·둥시 등 중부 품종. 자리 잡으면 거의 방임해도 10년 뒤 웅장한 그늘나무가 됩니다.", tags: ["영농인정", "10년 그늘", "방임 가능"] },
  { name: "밤나무", layer: "canopy", layerLabel: "교목층", desc: "산자락 경사지에 최적. 10~20년 뒤 진짜 숲의 골격을 만들고 다람쥐·새들까지 찾는 생태계를 형성합니다.", tags: ["임산물", "숲 골격", "생태계"] },
  { name: "헛개나무 · 음나무", layer: "canopy", layerLabel: "교목층", desc: "약용·임산물 가치가 높고 농약 없이도 병해충을 잘 버티는 토종 수종입니다.", tags: ["약용수종", "무농약", "토종"] },
  { name: "블루베리 (북부 하이부시)", layer: "shrub", layerLabel: "관목층", desc: "고양이에게 안전하며 3~5년 안에 열매 보람이 큽니다. 초기 피트모스·멀칭만 잘해두면 관리가 쉽습니다.", tags: ["고양이 안전", "열매 수확", "저관리"] },
  { name: "뜰보리수 · 아로니아", layer: "shrub", layerLabel: "관목층", desc: "농약 없이도 생명력이 매우 강하고 열매가 풍성하게 열리는 대표 저관리 유실 관목입니다.", tags: ["무농약", "강한 생명력", "고양이 안전"] },
  { name: "두릅나무 · 오가피", layer: "shrub", layerLabel: "관목층", desc: "산자락 반그늘에서도 스스로 잘 자라는 토종 산채·약용 관목으로 봄마다 새순을 선물합니다.", tags: ["산채·약용", "반그늘 OK", "방임 가능"] },
  { name: "산수유", layer: "shrub", layerLabel: "관목층", desc: "이른 봄 노란 꽃과 가을 붉은 열매로 생추어리의 계절감을 만들어주는 강인한 약용 나무입니다.", tags: ["사계절 경관", "약용", "내한성"] },
  { name: "개박하 (캣닙) · 캣그라스", layer: "ground", layerLabel: "바닥층", desc: "다년생 허브로 매년 알아서 번식해 잡초를 막아주고, 10년 뒤 길고양이 천국의 최고의 선물이 됩니다.", tags: ["고양이 천국", "잡초 억제", "다년생"] },
  { name: "곰취 · 산마늘 · 고사리", layer: "ground", layerLabel: "바닥층", desc: "키 큰 나무 아래 그늘에서 스스로 군락을 이루며 자생하는 토종 다년생 산채입니다.", tags: ["토종 자생", "그늘 식재", "저관리"] }
];

function renderPlants(filter = "all") {
  const grid = document.getElementById("plantGrid");
  const list = filter === "all" ? PLANTS : PLANTS.filter((p) => p.layer === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <div class="plant-card">
        <div class="plant-meta">
          <span class="plant-layer-tag">${p.layerLabel}</span>
          <span class="cat-safe-badge">✓ Cat-Safe</span>
        </div>
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <div class="plant-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
    `
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPlants(btn.dataset.layer);
  });
});

// 3. AI Sensing Prompt
const SENSING_PROMPT = `# 역할
너는 나의 ‘1단계 식물 보존 생추어리’ 부지를 탐색하는 전담 토지 리서처다.
서울 내 산자락 소형 토지를 1순위로, 서울 경계 초근교를 2순위 비교군으로 정기 탐색·필터링해 리포트로 정리하라.

# 핵심 원칙
- 목적: 1단계로 고양이 무독성 다년생 나무·식물을 가꾸고, 가능 시 농막·농촌체류형 쉼터를 검토한다.
- 절대 원칙: 무주택 및 생애최초 청약 자격 유지를 위해 공부상 ‘주택’이 포함된 매물은 무조건 제외한다.

# 탐색 대상 지역
[1순위: 서울 산자락 — 대중교통 접근]
- 강북구(우이·수유 외곽), 도봉구(도봉·방학 외곽), 노원구(상계·중계·공릉 외곽), 은평구(진관·불광 외곽), 성북구(정릉 외곽)
[2순위: 서울 경계 초근교 비교군 — 대중교통 30~50분, 쉼터 가능 위주]
- 고양 덕양구 외곽(효자·원당·관산), 양주(장흥·송추), 남양주(별내·진접·덕소), 양평(양수·국수)

# 필수 조건
- 지목: 전(田)·과수원 우선 / 면적: 1,000㎡(300평) 미만 (서울 30~299평, 초근교 100~299평)
- 매매가: 5,000만 원 ~ 2억 원 이하 / 대중교통 도보 20분 이내
- 무조건 제외: 주택 포함 매물, 농업진흥지역(절대농지), 축사·송전탑 인접
- 경고 표기: 개발제한구역(그린벨트 — 식물 재배만 가능/쉼터 제한), 맹지 여부

# 출력 형식
1. 이번 회차 3줄 요약
2. [서울 1순위] & [초근교 2순위] 추천 매물 표 (위치, 지목/평수, 매매가, 대중교통, 규제체크, 링크)
3. 매물별 현장 확인 포인트 (신규 매물 없으면 지어내지 말고 ‘없음’ 보고)`;

document.getElementById("sensingPromptText").textContent = SENSING_PROMPT;

document.getElementById("copyPromptBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SENSING_PROMPT);
    const btn = document.getElementById("copyPromptBtn");
    btn.textContent = "복사 완료 ✓";
    setTimeout(() => (btn.textContent = "프롬프트 복사"), 2000);
  } catch {
    alert("복사에 실패했습니다. 텍스트를 직접 선택해 복사해주세요.");
  }
});

// 4. Financial Shield Simulator
function formatEok(manwon) {
  if (manwon >= 10000) {
    return (manwon / 10000).toFixed(2) + "억 원";
  }
  return Math.round(manwon).toLocaleString() + "만 원";
}

function calcFV(principal, monthly, annualRate, years) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  const fvPrincipal = principal * Math.pow(1 + r, n);
  const fvMonthly = r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r);
  return fvPrincipal + fvMonthly;
}

function updateSim() {
  const seed = Number(document.getElementById("inSeed").value); // 만원
  const monthly = Number(document.getElementById("inMonthly").value); // 만원
  const rate = Number(document.getElementById("inRate").value); // %
  const land = Number(document.getElementById("inLand").value); // 만원
  const expense = Number(document.getElementById("inExpense").value); // 만원

  document.getElementById("valSeed").textContent = formatEok(seed);
  document.getElementById("valMonthly").textContent = `${monthly.toLocaleString()}만 원`;
  document.getElementById("valRate").textContent = `${rate.toFixed(1)}%`;
  document.getElementById("valLand").textContent = formatEok(land);
  document.getElementById("valExpense").textContent = `${expense.toLocaleString()}만 원`;

  // Target FIRE number (4% rule = annual expense * 25)
  const target = expense * 12 * 25;
  document.getElementById("resTarget").textContent = formatEok(target);
  document.getElementById("resTargetSub").textContent = `월 ${expense}만 원 × 12 × 25 (연금 별도)`;

  // Deduct 2027 land purchase from seed (or first year savings if seed < land)
  const netSeed = Math.max(0, seed - land);
  const landShortfall = Math.max(0, land - seed);
  const fv10 = Math.max(0, calcFV(netSeed, monthly, rate, 10) - landShortfall * Math.pow(1 + rate / 100, 9));
  const fv15 = Math.max(0, calcFV(netSeed, monthly, rate, 15) - landShortfall * Math.pow(1 + rate / 100, 14));

  const pct10 = Math.round((fv10 / target) * 100);
  const pct15 = Math.round((fv15 / target) * 100);

  document.getElementById("res10y").textContent = formatEok(fv10);
  document.getElementById("res10yPct").textContent = `목표 달성률 ${pct10}%`;
  document.getElementById("res15y").textContent = formatEok(fv15);
  document.getElementById("res15yPct").textContent = `목표 달성률 ${pct15}%`;

  const clampedPct = Math.min(100, pct10);
  document.getElementById("progressFill").style.width = `${clampedPct}%`;
  document.getElementById("barLabel").textContent = `${pct10}%`;

  const advice = document.getElementById("simAdvice");
  if (land > seed && seed > 0) {
    advice.textContent = `⚠️ 2027년 토지 예산(${formatEok(land)})이 현재 시드(${formatEok(seed)})를 초과합니다. 복리 엔진이 멈추지 않도록 토지 예산을 시드 범위 안으로 조정하거나, 본업·비대면 수익으로 시드를 먼저 보강하는 전략을 권장합니다.`;
  } else if (pct10 >= 100) {
    advice.textContent = `🌿 2027년에 소형 토지(${formatEok(land)})를 매입하고도 2036년(10년 후)에 완전한 경제적 자립 방패에 도달합니다! 국민·퇴직연금을 더하면 여유가 훨씬 커집니다.`;
  } else if (pct15 >= 100) {
    advice.textContent = `🌱 10년 후에는 목표의 ${pct10}%에 도달하며, 15년 후(2041년)에는 완전 자립(${pct15}%)이 가능합니다. 10년 달성을 앞당기려면 본업 연봉 레버리지 또는 비대면 수익으로 월 저축액을 조금 높여보세요.`;
  } else {
    advice.textContent = `💡 현재 조건에서는 15년 후 목표의 ${pct15}% 수준입니다. 월 저축액 확대(본업 레버리지·비대면 수익) 또는 은둔 생활비 최적화, 토지 예산 조정을 슬라이더로 시뮬레이션해 보세요.`;
  }
}

["inSeed", "inMonthly", "inRate", "inLand", "inExpense"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateSim);
});

// 5. Workbook Persistence (localStorage) & Obsidian Markdown Export
const STORAGE_KEY = "invisible_gardener_workbook_v1";

function loadWorkbook() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.checks) {
      document.querySelectorAll(".chk input").forEach((el) => {
        if (typeof saved.checks[el.dataset.id] === "boolean") {
          el.checked = saved.checks[el.dataset.id];
        }
      });
    }
    if (saved.letterToFuture) document.getElementById("letterToFuture").value = saved.letterToFuture;
    if (saved.letterFromFuture) document.getElementById("letterFromFuture").value = saved.letterFromFuture;
  } catch {
    // ignore storage errors
  }
}

function saveWorkbook() {
  const checks = {};
  document.querySelectorAll(".chk input").forEach((el) => {
    checks[el.dataset.id] = el.checked;
  });
  const payload = {
    checks,
    letterToFuture: document.getElementById("letterToFuture").value,
    letterFromFuture: document.getElementById("letterFromFuture").value
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore
  }
}

document.querySelectorAll(".chk input").forEach((el) => {
  el.addEventListener("change", saveWorkbook);
});

["letterToFuture", "letterFromFuture"].forEach((id) => {
  document.getElementById(id).addEventListener("input", saveWorkbook);
});

document.getElementById("exportMdBtn").addEventListener("click", async () => {
  const toFuture = document.getElementById("letterToFuture").value.trim() || "(아직 작성 전)";
  const fromFuture = document.getElementById("letterFromFuture").value.trim() || "(아직 작성 전)";
  const md = `## 미래의 나 편지 (Work paper 1 & 2)\n\n### 2026년의 내가 2036년의 나에게\n${toFuture}\n\n### 2036년의 내가 지금의 나에게\n${fromFuture}\n`;
  try {
    await navigator.clipboard.writeText(md);
    const toast = document.getElementById("exportToast");
    toast.textContent = "옵시디언용 마크다운이 복사되었습니다 ✓";
    setTimeout(() => (toast.textContent = ""), 2500);
  } catch {
    alert("클립보드 복사에 실패했습니다.");
  }
});

// Init
selectPhase(1);
renderPlants("all");
updateSim();
loadWorkbook();
