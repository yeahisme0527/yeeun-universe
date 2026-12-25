import { useEffect, useState } from "react";
import profileImage from "./assets/profile.png";

const DOC = (f) => `${import.meta.env.BASE_URL}docs/${f}`;
const LINKS = {
  teacherguard: "https://github.com/yeahisme0527/teacherguard",
  teacherguardApp: "https://teacherguard-fvbmbnmh4wij5lqulq8unt.streamlit.app/",
  esg: "https://github.com/yeahisme0527/esg-dart-kcgs-analysis",
  movie: "https://github.com/yeahisme0527/korean-movie-review-sentiment",
  sgcc: "https://github.com/yeahisme0527/sgcc",
  sgccSite: "https://yeahisme0527.github.io/sgcc/",
  oss: "https://github.com/yeahisme0527/opensource-term-project-team45",
  regression: "https://github.com/yeahisme0527/data_mining_analysis_Regression",
  classification: "https://github.com/yeahisme0527/data_mining_analysis_Classification",
  wine: "https://github.com/yeahisme0527/ai_datascience",
  karrot: "https://github.com/yeahisme0527/karrot-market-global-strategy-project",
  finds: "https://findslab.github.io/site/",
  kai: "https://www.koreaaero.com/KO/Sustainability/AerospaceJournalPrizeInfo.aspx",
  ahpDoi: "http://dx.doi.org/10.17703/JCCT.2026.12.5.191",
  ahpPdf: DOC("ahp-paper-jcct-2026.pdf"),
  fxPdf: DOC("fx-volatility-yield-curve.pdf"),
  tgPdf: DOC("teacherguard-overview.pdf"),
  kaiPdf: DOC("kai-2026-paper.pdf"),
  kaiNbHtml: DOC("kai-2026-reproduction.html"),
  kaiNb: DOC("kai-2026-reproduction.ipynb"),
  findsCert: DOC("finds-lab-certificate.pdf"),
  valReport: DOC("valuation-report.pdf"),
};
// 수료증 이미지: public/certs/ 에 파일을 넣으면 자동으로 "수료증 보기" 버튼이 생깁니다
const CERT = (f) => `${import.meta.env.BASE_URL}certs/${f}`;

const profile = {
  name: "황예은",
  school: "가천대학교 빅데이터경영전공 3학년",
  tagline: "데이터를 해석하고, 결과를 지표와 제품으로 만듭니다.",
  github: "https://github.com/yeahisme0527",
  blog: "https://blog.naver.com/oh_yeahisme",
  instagram: "https://www.instagram.com/informa.pick",
  email: "yeahisme@gachon.ac.kr",
  personalEmail: "yeahisme0527@gmail.com",
};

const gpa = [
  { term: "1-1", v: 4.13 },
  { term: "1-2", v: 4.34 },
  { term: "2-1", v: 4.39 },
  { term: "2-2", v: 4.5 },
  { term: "3-1", v: 4.41 },
  { term: "3-2", v: 4.5 },
  { term: "계절", v: 4.5 },
];

const sectionStars = [
  { id: "about", cls: "r s1", x: 22, y: 30, title: "소개", sub: "성적, 도구, 관심 분야" },
  { id: "projects", cls: "s2", x: 78, y: 26, title: "프로젝트 · 9", sub: "분석과 개발" },
  { id: "research", cls: "s3", x: 82, y: 68, title: "논문 · 2", sub: "KCI 등재" },
  { id: "awards", cls: "s4", x: 56, y: 88, title: "기록", sub: "공모전, 인턴, 학회" },
  { id: "goals", cls: "r s5 dim", x: 20, y: 74, title: "다음 탐사", sub: "2026 겨울, 공개 전" },
  { id: "contact", cls: "s6", x: 42, y: 13, title: "연락", sub: "이메일, 블로그" },
];

const milestones = [
  { x: 5, y: 62, when: "2024", what: "아르테크네 우수상", big: true, detail: "가천대학교 아르테크네 2024 공모전. CSO 역할로 참가해 우수상을 받았습니다." },
  { x: 16, y: 30, when: "2024", what: "Global AI Ambassador 우수 활동자", detail: "VANK 글로벌 AI 앰배서더. 홍보 및 정책 제안 활동으로 우수 활동자에 선정됐습니다." },
  { x: 27, y: 64, when: "2025", what: "오픈소스 팀프로젝트 팀장", detail: "Open Source SW 텀프로젝트. HuggingFace 기반 한국어 감정 분석을 개발하며 팀장으로 저장소 관리와 결과물 통합을 맡았습니다." },
  { x: 38, y: 28, when: "2026.02", what: "ADsP 취득", detail: "데이터분석 준전문가(ADsP) 자격 취득. 한국데이터산업진흥원, 제48회." },
  { x: 49, y: 62, when: "2026 상반기", what: "AHP 논문 KCI 등재", big: true, detail: "「경영대학 대학생의 취업 시 기업 선택 요인에 관한 우선순위 분석: AHP 기법을 중심으로」. 지도교수님·수강생과 공동 집필, KCI 등재." },
  { x: 60, y: 26, when: "2026 여름", what: "FINDS Lab 연구인턴 · KCI 논문", big: true, detail: "FINDS Lab 학부 연구인턴 3기(6/28~8/31) 수료. 「환율변동성의 수익률곡선 전달과 경기 예측력의 분리」 작성, KCI 게재 예정." },
  { x: 71, y: 60, when: "2026", what: "기업메이커 SGCC 우수상", big: true, detail: "꿈꾸는 기업메이커 SGCC, CEO. SSG 배송 경로 최적화로 이동거리 34% 감소·연 CO₂ 9.13톤 절감을 정량화하고 ESG 전략을 수립해 우수상." },
  { x: 82, y: 28, when: "2026.09", what: "BDAI 실전반 수료", detail: "AI 빅데이터 학회 B.D.A.I 12기. 데이터 분석 실전반(지표설계 및 고객분석) 수료, 2026.03~08." },
  { x: 94, y: 60, when: "2026", what: "KAI 항공우주논문상 심사 중", dim: true, detail: "KAI(한국항공우주산업) 항공우주논문상 2026. 논문을 제출했고 현재 심사 중입니다." },
];

const projects = [
  { year: "2026.11.27 ~ 12.18 · 가천대 P-실무 프로젝트", title: "기업가치분석 프로젝트", tag: "전체 3등 · 장학금", desc: "회사의 가치 지표가 주가와 정말 이어지는지를, AI 모델로 종목을 고르는 모의투자로 확인한 2인 팀 프로젝트(조장). 규칙은 개발 구간에서만 정해 12월 8일에 동결했고, 그 뒤 구간의 결과는 한계까지 그대로 적었습니다.", links: [["자세히 보기", "#valuation"], ["보고서 PDF", LINKS.valReport]] },
  { year: "2026 · KAI 항공우주논문상 (SW 분야)", title: "AI 기반 품질위험 회피형 홀로닉 자율제조 시스템", tag: "심사중", desc: "항공기 구조물 무인 가공공장을 대상으로, 기존 홀로닉 실행체계에 품질위험 예측 → 요인별 대응 → 사전 검증 → 실패 시 복구를 잇는 예측–설명–대응 폐루프 지능 계층을 설계하고 시뮬레이션으로 검증. 고위험 조건에서 예방 교체 규칙 대비 이상률 2.3~3.1%p·공구 교체 약 12% 감소, 예측기는 공개 밀링 데이터로 AUC 0.89(구간)·0.79(실험) 확인, 장애 주입 SIL 시험으로 복구 동작 검증. 논문 전 과정을 재현하는 노트북(109 cells, 실행 결과·해석 포함)을 함께 공개합니다.", links: [["논문 PDF", LINKS.kaiPdf], ["재현 노트북 보기", LINKS.kaiNbHtml], ["ipynb 다운로드", LINKS.kaiNb], ["공모전 안내", LINKS.kai]] },
  { year: "2026", title: "TeacherGuard 티쳐가드", desc: "교사를 학부모 갑질로부터 보호하는 AI 플랫폼. 7유형 실시간 탐지, 증거 보관, 신고서 자동 생성. Streamlit 배포.", links: [["GitHub", LINKS.teacherguard], ["배포 앱", LINKS.teacherguardApp], ["정리 문서 PDF", LINKS.tgPdf]] },
  { year: "2026", title: "ESG-DART 텍스트 분석", desc: "Kiwi·SBERT로 공시 텍스트를 정량화하고 KCGS 등급과의 연관성을 회귀로 8개 가설 검증.", links: [["GitHub", LINKS.esg]] },
  { year: "2026", title: "한국어 영화 리뷰 감성 분석", desc: "PeCab + TF-IDF 듀얼 피처, LR·ComplementNB 앙상블, MCC 기준 threshold 최적화.", links: [["GitHub", LINKS.movie]] },
  { year: "2026", title: "SSG 배송 경로 최적화", tag: "우수상", desc: "OR-Tools로 이동거리 34% 감소, 연 CO₂ 9.13톤 절감 정량화. ESG 마케팅 전략, 웹 배포. CEO.", links: [["사이트", LINKS.sgccSite], ["GitHub", LINKS.sgcc]] },
  { year: "2025", title: "Korean Sentiment Analysis, 오픈소스", desc: "HuggingFace 기반 한국어 감정 분석. 팀장.", links: [["GitHub", LINKS.oss]] },
  { year: "2025", title: "Regression · Classification", desc: "데이터마이닝 수업 회귀·분류 모델 비교와 해석.", links: [["GitHub · Regression", LINKS.regression], ["GitHub · Classification", LINKS.classification]] },
  { year: "2025", title: "Wine Quality Data Analysis", desc: "전처리·EDA·상관관계 분석.", links: [["GitHub", LINKS.wine]] },
  { year: "2024", title: "당근마켓 해외 진출 전략", desc: "교내 기업메이커 공모전. 시장 분석과 플랫폼 전략.", links: [["GitHub", LINKS.karrot]] },
];

const papers = [
  { year: "2026 여름 · FINDS Lab 연구인턴", title: "환율변동성의 수익률곡선 전달과 경기 예측력의 분리", tag: "KCI 게재 예정", desc: "원/달러 환율변동성이 국채 수익률곡선에 전달되는지, 그 전달이 장단기 금리차를 통제한 뒤에도 경기 수축 국면의 표본외 예측력으로 이어지는지를 2006~2026년 월별 자료로 검증. 표본내 전달과 표본외 예측력이 분리될 수 있음을 보였습니다.", links: [["논문 PDF", LINKS.fxPdf], ["FINDS Lab 연구실", LINKS.finds]] },
  { year: "2026.09 · The Journal of the Convergence on Culture Technology (JCCT) Vol.12 No.5, pp.191–199", title: "경영대학 대학생의 취업 시 기업 선택 요인에 관한 우선순위 분석: AHP 기법을 중심으로", tag: "KCI 등재", desc: "지도교수님·수강생과 공동 집필(공저). 기업 선택 요인을 재무 상태·기업 이미지 및 규모·복리후생·임금 4개 상위요인으로 구성하고 AHP로 상대적 중요도를 분석. 임금이 가장 높고, 하위요인은 급여체계·신입사원 초임·4대 보험 순으로 나타났습니다.", links: [["논문 PDF", LINKS.ahpPdf], ["DOI", LINKS.ahpDoi]] },
];

const goals = [
  "신구장·신생구단의 지역 상권 효과 연구 (DID) — 구장 반경 1km 상권 효과를 이중차분으로 추정하고 울산 웨일즈 효과를 예측",
  "KBO 데이터 기반 신규 야구 지표 — 세이버메트릭스를 응용한 평가 지표 설계·검증",
  "음성 인식 AI 비서 — 음성 인식, 자연어 이해, 음성 응답 흐름 구현",
];

// [제목, 연도, 링크들?]
const awards = {
  "공모전·수상": [
    ["P-실무 프로젝트 「기업가치분석」 — 전체 3등 · 장학금", "2026", [["자세히 보기", "#valuation"], ["보고서 PDF", LINKS.valReport]], "가천대 금융·빅데이터학부 · 3팀 조장 · 외부 전문가 심사"],
    ["꿈꾸는 기업메이커 SGCC — 우수상", "2026", [["사이트", LINKS.sgccSite], ["GitHub", LINKS.sgcc]]],
    ["KAI 항공우주논문상 — 심사중", "2026", [["공모전 안내", LINKS.kai]]],
    ["티쳐가드 — 교육부·KERIS, 미수상", "2026", [["GitHub", LINKS.teacherguard], ["배포 앱", LINKS.teacherguardApp]]],
    ["창원시 BI 프로젝트 공모전", "2025"],
    ["아르테크네 — 우수상", "2024"],
  ],
  "인턴·수료·자격": [
    ["FINDS Lab 학부 연구인턴 3기 수료", "2026", [["연구실", LINKS.finds], ["논문 PDF", LINKS.fxPdf], ["연구활동 증명서", LINKS.findsCert]], "가천대 금융데이터인텔리전스 연구실 · 2026.06.22 ~ 08.31 · 지정 연구 과제 수행"],
    ["BDAI 데이터 분석 실전반 수료", "2026", [], "AI 빅데이터 학회 B.D.A.I 12기 · 지표설계 및 고객분석 · 2026.03.03 ~ 08.17 (수료 2026.09.03)"],
    ["ADsP 데이터분석 준전문가", "2026", [], "한국데이터산업진흥원 · 2026.02 취득"],
    ["2025 글로벌리더십 챌린지 수료", "2025", [], "재단법인 NSI 주최 · 한국경제인협회·유네스코 아태 국제이해교육원·한국경제신문 후원 · 온라인 클래스 부문 우수 성적 · 2025.02.12"],
    ["2024 산림빅데이터 활용 우수사례 발굴 교육 수료", "2024", [], "한국임업진흥원(Kofpi) 기본과정 · 2024.02.19 ~ 22 (4일/16시간) · 산림빅데이터 이해·활용, 빅데이터 개론, 생성형 AI 활용, 드론·AI의 산림 적용, 비즈니스 모델(NABC)·시장조사(페르미 추정)·사업계획서 작성"],
    ["코드잇 대학생 코딩 캠프 15기 수료", "2024", [], "2024.02.14 ~ 03.12 · 토픽: 프로그래밍 오버뷰, 프로그래밍 핵심 개념 in Python, 프로그래머의 세계 이해하기, 데이터 분석 프로젝트(대형 마트 고객 데이터), 웹 퍼블리싱 프로젝트(MBTI별 좋아하는 컬러), 반응형 웹 퍼블리싱"],
  ],
  대외활동: [["Global AI Ambassador — 우수 활동자", ""], ["다문화·탈북 학생 멘토링 — 국어·수학", ""], ["주3만 프로그램 관리자 — 6개월", ""]],
  "학회·스터디": [["BDAI 12기 — 지표설계·고객분석", ""], ["퍼널 분석 스터디", ""]],
};

// 사진 주위에 흩뿌리는 작은 별: 활동·논문·수료·수상·연락 전부
const activityItems = [
  ...projects.map((p) => ({ cat: "프로젝트", name: p.title, detail: p.desc, links: p.links })),
  ...papers.map((p) => ({ cat: "논문", name: p.title, detail: `${p.tag} · ${p.year}`, links: p.links })),
  { cat: "인턴", name: "FINDS Lab 학부 연구인턴 3기", detail: "2026.06.22 ~ 08.31 수료 · 금융데이터인텔리전스 연구실", links: [["연구실", LINKS.finds], ["증명서", LINKS.findsCert]] },
  { cat: "수료", name: "BDAI 데이터 분석 실전반", detail: "지표설계 및 고객분석 · 2026.03.03 ~ 08.17 · AI 빅데이터 학회 B.D.A.I 12기" },
  { cat: "자격", name: "ADsP 데이터분석 준전문가", detail: "한국데이터산업진흥원 · 2026.02 취득" },
  { cat: "수료", name: "코드잇 대학생 코딩 캠프 15기", detail: "2024.02.14 ~ 03.12 · 프로그래밍 오버뷰, Python 핵심 개념, 데이터 분석 프로젝트, 웹 퍼블리싱 등" },
  { cat: "수료", name: "2025 글로벌리더십 챌린지", detail: "재단법인 NSI · 온라인 클래스 부문 우수 성적 · 2025.02.12" },
  { cat: "수료", name: "2024 산림빅데이터 활용 우수사례 발굴 교육", detail: "한국임업진흥원 기본과정 · 2024.02.19 ~ 22 (16시간) · 산림빅데이터·AI·비즈니스 모델" },
  { cat: "수상", name: "아르테크네 2024 우수상", detail: "가천대학교 아르테크네 공모전 · CSO" },
  { cat: "수상", name: "꿈꾸는 기업메이커 SGCC 우수상", detail: "SSG 배송 경로 최적화·ESG 전략 · CEO · 2026", links: [["사이트", LINKS.sgccSite], ["GitHub", LINKS.sgcc]] },
  { cat: "공모전", name: "티쳐가드 (교육부·KERIS)", detail: "기획·구현 · 미수상 · 2026", links: [["GitHub", LINKS.teacherguard], ["배포 앱", LINKS.teacherguardApp]] },
  { cat: "공모전", name: "창원시 BI 프로젝트 공모전", detail: "참여 · 2025" },
  { cat: "활동", name: "Global AI Ambassador", detail: "VANK · 홍보 및 정책 제안 · 우수 활동자" },
  { cat: "활동", name: "다문화·탈북 학생 멘토링", detail: "국어·수학 멘토" },
  { cat: "활동", name: "주3만 프로그램 관리자", detail: "참여자 20명 보고서 취합·주간 보고 · 6개월" },
  { cat: "활동", name: "캐치드림 진로탐색 프로젝트", detail: "참여" },
  { cat: "학회", name: "BDAI 12기", detail: "지표 설계 및 고객 분석 학습" },
  { cat: "스터디", name: "퍼널 분석 스터디", detail: "조원들과 퍼널 분석 학습" },
  { cat: "목표", name: "신구장·신생구단 상권 효과 연구 (DID)", detail: "2026 겨울 예정" },
  { cat: "목표", name: "KBO 신규 야구 지표 개발", detail: "2026 겨울 예정" },
  { cat: "목표", name: "음성 인식 AI 비서", detail: "2026 겨울 예정" },
  { cat: "연락", name: "yeahisme@gachon.ac.kr", detail: "학교 이메일", links: [["메일 보내기", "mailto:yeahisme@gachon.ac.kr"]] },
  { cat: "연락", name: "yeahisme0527@gmail.com", detail: "개인 이메일", links: [["메일 보내기", "mailto:yeahisme0527@gmail.com"]] },
  { cat: "연락", name: "github.com/yeahisme0527", detail: "GitHub", links: [["열기", "https://github.com/yeahisme0527"]] },
  { cat: "연락", name: "blog.naver.com/oh_yeahisme", detail: "블로그", links: [["열기", "https://blog.naver.com/oh_yeahisme"]] },
];

// 황금각으로 흩뿌리되, 가운데 사진과 섹션 별 근처는 비워둔다
const activityStars = (() => {
  const out = [];
  let i = 0;
  while (out.length < activityItems.length && i < 400) {
    const a = (i * 137.508 * Math.PI) / 180;
    const r = 17 + (i % 6) * 5.2;
    const x = 50 + r * Math.cos(a) * 1.05;
    const y = 50 + r * Math.sin(a) * 0.95;
    i += 1;
    if (x < 5 || x > 95 || y < 7 || y > 93) continue;
    const nearSection = sectionStars.some((s) => Math.hypot(s.x - x, s.y - y) < 11);
    const nearOther = out.some((o) => Math.hypot(o.x - x, o.y - y) < 6);
    if (nearSection || nearOther) continue;
    out.push({ ...activityItems[out.length], x: +x.toFixed(1), y: +y.toFixed(1) });
  }
  return out;
})();

// 전체 배경의 반짝이는 흰 별 (고정 위치, 서로 다른 속도로 반짝임)
const bgStars = Array.from({ length: 120 }, (_, i) => {
  const left = ((i * 37.7) % 100) + ((i * 13) % 7) * 0.13;
  const top = ((i * 53.3) % 100) + ((i * 11) % 5) * 0.17;
  const size = i % 9 === 0 ? 3 : i % 4 === 0 ? 2.2 : 1.3;
  return {
    left: +left.toFixed(2),
    top: +top.toFixed(2),
    size,
    big: size >= 2.2,
    sparkle: i % 17 === 0,
    d: 2.6 + ((i * 7) % 9) * 0.55,
    dl: ((i * 5) % 11) * 0.45,
  };
});

function BackButton({ onClick }) {
  return (
    <button className="back" onClick={onClick}>
      유니버스로 돌아가기
    </button>
  );
}

function Home({ go }) {
  const [open, setOpen] = useState(null);
  const pts = milestones.filter((m) => !m.dim).map((m) => `${m.x},${m.y}`).join(" ");
  const last = milestones[milestones.length - 2];
  const dimStar = milestones[milestones.length - 1];
  return (
    <>
      <div className="hero">
        <p className="eyebrow">Yeeun's cosmos</p>
        <h1>예은의 유니버스</h1>
        <p>{profile.tagline} 별을 선택해 들어가세요.</p>
      </div>

      <div className="map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="rgba(255,255,255,.07)" strokeWidth=".25">
            <ellipse cx="50" cy="50" rx="18" ry="22" />
            <ellipse cx="50" cy="50" rx="34" ry="40" />
            <ellipse cx="50" cy="50" rx="50" ry="58" />
            <line x1="50" y1="0" x2="50" y2="100" />
            <line x1="0" y1="50" x2="100" y2="50" />
          </g>
          <g fill="none" stroke="rgba(255,255,255,.28)" strokeWidth=".35">
            {sectionStars.map((s) => (
              <line key={s.id} x1="50" y1="50" x2={s.x} y2={s.y} strokeDasharray={s.cls.includes("dim") ? "1 1" : undefined} stroke={s.cls.includes("dim") ? "rgba(255,255,255,.16)" : undefined} />
            ))}
            <line x1="22" y1="30" x2="42" y2="13" />
            <line x1="78" y1="26" x2="82" y2="68" />
          </g>
        </svg>
        <div className="me">
          <img src={profileImage} alt="" />
          <b>{profile.name}</b>
        </div>
        <div className="minis">
        {activityStars.map((s, i) => {
          const key = `a${i}`;
          return (
            <div
              key={key}
              className={`star mini${s.y < 40 ? " below" : ""}${s.x > 82 ? " edge-r" : s.x < 18 ? " edge-l" : ""}${open === key ? " open" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              tabIndex={0}
              role="button"
              aria-expanded={open === key}
              aria-label={`${s.cat}: ${s.name}`}
              onClick={() => setOpen(open === key ? null : key)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(open === key ? null : key); } if (e.key === "Escape") setOpen(null); }}
              onBlur={() => setOpen((o) => (o === key ? null : o))}
            >
              <i />
              <div className="tip" role="tooltip">
                <em>{s.cat}</em>
                <b>{s.name}</b>
                {s.detail}
                {s.links && s.links.length > 0 && (
                  <div className="tip-links" onClick={(e) => e.stopPropagation()}>
                    {s.links.map(([label, href]) => (
                      <a key={href} href={href} target={href.startsWith("mailto:") || href.startsWith("#") ? undefined : "_blank"} rel="noreferrer">{label}</a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        </div>
        {sectionStars.map((s) => (
          <button key={s.id} className={`st ${s.cls}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} onClick={() => go(s.id)}>
            <i />
            <span>
              <b>{s.title}</b>
              <small>{s.sub}</small>
            </span>
          </button>
        ))}
      </div>
      <p className="hint">큰 별은 섹션으로 들어가는 문, 작은 별은 올리거나 눌러보면 무엇인지 알려줍니다. 흐린 별은 아직 공개 전인 계획입니다.</p>

      <div className="const">
        <h4>예은 별자리</h4>
        <p>주요 활동과 수상을 시간순으로 이었어요. 큰 별은 수상과 논문, 흐린 별은 심사 중</p>
        <div className="sky">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points={pts} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth=".5" />
            <line x1={last.x} y1={last.y} x2={dimStar.x} y2={dimStar.y} stroke="rgba(255,255,255,.18)" strokeWidth=".5" strokeDasharray="1.2 1.2" />
          </svg>
          {milestones.map((m, i) => (
            <div
              key={m.what}
              className={`star${m.big ? " big" : ""}${m.dim ? " dim" : ""}${m.y < 45 ? " below" : ""}${m.x > 80 ? " edge-r" : m.x < 20 ? " edge-l" : ""}${open === i ? " open" : ""}`}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              tabIndex={0}
              role="button"
              aria-expanded={open === i}
              aria-label={`${m.when} ${m.what}. ${m.detail}`}
              onClick={() => setOpen(open === i ? null : i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(open === i ? null : i); } if (e.key === "Escape") setOpen(null); }}
              onBlur={() => setOpen((o) => (o === i ? null : o))}
            >
              <i />
              <span>
                <em>{m.when}</em>
                {m.what}
              </span>
              <div className="tip" role="tooltip">
                <b>{m.what}</b>
                <em>{m.when}</em>
                {m.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="log">
        <div><div className="n">4.38<small>/ 4.5</small></div><div className="l">전체 평점, 최고 4.5</div></div>
        <div><div className="n">2<small>편</small></div><div className="l">KCI 등재 논문</div></div>
        <div><div className="n">9<small>개</small></div><div className="l">프로젝트</div></div>
        <div><div className="n">2<small>회</small></div><div className="l">공모전 우수상</div></div>
      </div>
    </>
  );
}

function About({ go }) {
  return (
    <div className="landed">
      <BackButton onClick={() => go("home")} />
      <h2>소개</h2>
      <p className="lead">Python·SQL 분석 프로젝트, 공모전, 금융 연구인턴을 거치며 전처리부터 모델링·해석·배포까지 직접 수행했습니다. 팀장·CEO로 프로젝트를 이끈 경험이 있습니다.</p>
      <div className="stats">
        <div><div className="n">4.38</div><div className="l">전체 평점 / 4.5</div></div>
        <div><div className="n">2</div><div className="l">KCI 등재 논문</div></div>
        <div><div className="n">9</div><div className="l">프로젝트</div></div>
      </div>
      <div className="bars">
        {gpa.map((g) => (
          <div key={g.term}>
            <b>{g.v.toFixed(2)}</b>
            <i style={{ height: `${((g.v - 3.5) / 1) * 100}%` }} />
            {g.term}
          </div>
        ))}
      </div>
      <div className="two">
        <div>
          <h4>다루는 도구</h4>
          <ul className="ls"><li>Python (Pandas, scikit-learn)</li><li>SQL</li><li>Streamlit, HTML</li><li>HuggingFace, Google Colab</li></ul>
        </div>
        <div>
          <h4>관심 분야</h4>
          <ul className="ls"><li>데이터 기반 지표 설계</li><li>금융 시계열, 인과추론</li><li>비즈니스 애널리틱스</li><li>백엔드 개발</li></ul>
        </div>
      </div>
    </div>
  );
}

function Cards({ items }) {
  return (
    <div className="cards">
      {items.map((p) => (
        <div key={p.title} className={`card${p.wide ? " wide" : ""}`}>
          <div className="y">{p.year}</div>
          <h3>
            {p.title}
            {p.tag && <span className="tag">{p.tag}</span>}
          </h3>
          <p>{p.desc}</p>
          {p.links && p.links.length > 0 && (
            <div className="links">
              {p.links.map(([label, href]) => (
                <a key={href} href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noreferrer">{label}</a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Projects({ go }) {
  return (
    <div className="landed">
      <BackButton onClick={() => go("home")} />
      <h2>프로젝트</h2>
      <p className="lead">분석에서 끝내지 않고 결과물을 만듭니다.</p>
      <Cards items={projects} />
    </div>
  );
}

function Research({ go }) {
  return (
    <div className="landed">
      <BackButton onClick={() => go("home")} />
      <h2>논문</h2>
      <p className="lead">KCI 등재 논문 2편.</p>
      <Cards items={papers.map((p) => ({ ...p, wide: true }))} />
    </div>
  );
}

function Goals({ go }) {
  return (
    <div className="landed">
      <BackButton onClick={() => go("home")} />
      <h2>다음 탐사</h2>
      <p className="lead">2026 겨울에 진행할 연구와 개발입니다.</p>
      <ul className="ls" style={{ marginTop: 18 }}>
        {goals.map((g) => (
          <li key={g} className="todo">{g}<span>예정</span></li>
        ))}
      </ul>
    </div>
  );
}

function Awards({ go }) {
  return (
    <div className="landed">
      <BackButton onClick={() => go("home")} />
      <h2>기록</h2>
      <p className="lead">공모전, 인턴, 학회, 대외활동.</p>
      <div className="two">
        {Object.entries(awards).map(([group, rows]) => (
          <div key={group}>
            <h4>{group}</h4>
            <ul className="ls">
              {rows.map(([t, y, links, detail]) => (
                <li key={t}>
                  <div>
                    {t}
                    {detail && <div className="detail">{detail}</div>}
                    {links && links.length > 0 && (
                      <div className="mini-links">
                        {links.map(([label, href]) => (
                          <a key={href} href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noreferrer">{label}</a>
                        ))}
                      </div>
                    )}
                  </div>
                  {y && <span>{y}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact({ go }) {
  return (
    <div className="landed">
      <BackButton onClick={() => go("home")} />
      <h2>연락</h2>
      <p className="lead">편하게 연락 주세요.</p>
      <div className="cards">
        <div className="card"><div className="y">학교 이메일</div><h3>{profile.email}</h3><div className="links"><a href={`mailto:${profile.email}`}>메일 보내기</a></div></div>
        <div className="card"><div className="y">개인 이메일</div><h3>{profile.personalEmail}</h3><div className="links"><a href={`mailto:${profile.personalEmail}`}>메일 보내기</a></div></div>
        <div className="card"><div className="y">GitHub</div><h3>github.com/yeahisme0527</h3><div className="links"><a href={profile.github} target="_blank" rel="noreferrer">열기</a></div></div>
        <div className="card"><div className="y">블로그</div><h3>blog.naver.com/oh_yeahisme</h3><div className="links"><a href={profile.blog} target="_blank" rel="noreferrer">열기</a><a href={profile.instagram} target="_blank" rel="noreferrer">Instagram</a></div></div>
      </div>
    </div>
  );
}

function Valuation({ go }) {
  return (
    <div className="landed doc">
      <button className="back" onClick={() => go("projects")}>프로젝트로 돌아가기</button>
      <h2>기업가치분석 프로젝트<span className="tag">전체 3등 · 장학금</span></h2>
      <p className="lead">회사의 가치 지표가 주가와 정말 이어지는지를, AI 모델로 종목을 고르는 모의투자로 확인한 팀 프로젝트입니다.</p>
      <ul className="meta">
        <li><b>과목</b>가천대 금융·빅데이터학부 「기업가치분석」 팀 프로젝트 (P-실무)</li>
        <li><b>주제</b>기업가치가 주가에 미치는 영향 분석 — 인공지능 활용 주가 예측을 통한 검증</li>
        <li><b>기간</b>2026년 11월 27일 ~ 12월 18일 (12/17 최종 제출, 12/18 발표)</li>
        <li><b>팀</b>3팀, 2명 — 황예은(조장), 방채원(조원)</li>
        <li><b>평가</b>외부 전문가 심사 (전 증권사 팀장, 회계사, 파이낸스 교수, 데이터 회사 대표)</li>
      </ul>

      <div className="stats">
        <div><div className="n">3등</div><div className="l">전체 3등, 장학금 수상</div></div>
        <div><div className="n">1.49억 원</div><div className="l">테스트 구간(2024~2026) 결과. 1억 원 시작, 규칙 동결 뒤 한 번만 실행</div></div>
        <div><div className="n">129분</div><div className="l">원자료부터 최종 결과까지 다시 계산하는 재현 노트북 실행 시간 (Colab)</div></div>
      </div>

      <h3>문제와 목표</h3>
      <p>"좋은 회사의 주가가 더 오른다"는 말이 실제 자료에서도 맞는지 확인하고 싶었습니다. 그래서 회사의 재무 정보로 AI 모델이 종목을 고르게 하고, 그 종목을 실제로 샀다면 계좌가 어떻게 됐을지 계산했습니다.</p>
      <p>목표는 수익률을 높게 보이게 하는 것이 아니라 믿을 수 있는 숫자를 내는 것이었습니다. 그날 투자자가 실제로 알 수 있었던 정보만 쓰고, 규칙을 먼저 정한 뒤에 뒤 구간의 결과를 보는 방식으로 설계했습니다.</p>

      <h3>내가 한 일</h3>
      <ul className="ul">
        <li>프로젝트 전체 계획과 일정 조정 (조장)</li>
        <li>외부 자료 수집: OpenDART(공시 접수일, 현금흐름표), KIND(상장일), 한국거래소(과거 업종, 투자자별 수급, 지수), 한국은행 ECOS(금리, 환율), 빅카인즈(경제 뉴스 제목)</li>
        <li>외부 정보 실험 세 가지: 뉴스 감성 신호(채택하지 않음), 실적 변화 신호(기준을 통과하지 못함), 현금흐름 신호(통과해 최종 전략에 사용)</li>
        <li>팀원의 내부 전략과 외부 신호를 합친 최종 전략의 계좌 계산과 평가</li>
        <li>원자료부터 최종 결과까지 한 번에 다시 계산하는 재현 노트북 작성과 실행 (Colab, 129분)</li>
        <li>보고서(54쪽)와 발표자료 제작, 최종 제출</li>
      </ul>
      <p className="note">팀원 방채원은 내부 전략(변수, 모델, 종목 선정)의 설계와 계산 코드, 발표와 질의응답을 맡았습니다. 아래 과정 가운데 변수·모델·종목 선정은 팀원의 작업입니다.</p>

      <h3>진행 과정</h3>
      <ol className="ul">
        <li><b>자료 수집</b> — 수업 제공 가격·재무 자료에 더해, 공시 접수일과 과거 업종처럼 "그때 알 수 있었던 정보"를 가리는 데 필요한 외부 자료를 받았습니다.</li>
        <li><b>전처리</b> — 상장 전 장외 가격과 스팩 기간을 뺐습니다. 재무 숫자는 DART 최초 공시 접수일의 다음 거래일부터 썼고, 업종도 그 시점의 업종을 썼습니다.</li>
        <li><b>실험</b> — 변수 140개를 미리 등록하고, 해마다 그 전까지의 자료로만 학습하는 시계열 교차검증으로 그래디언트 부스팅 등 여러 모델을 비교했습니다(팀원). 외부 신호는 수익률을 보기 전에 통과 기준을 적어 두고, 넘지 못한 신호는 쓰지 않았습니다.</li>
        <li><b>동결</b> — 규칙은 개발 구간(2014~2020)에서만 정하고 12월 8일에 문서로 동결했습니다. 최종 전략은 ① 재무 점수 하위 20% 제외 → ② 부스팅 모델(외국인 수급 상호작용 포함)로 상위 20종목 → ③ 현금흐름 신호가 가장 나쁜 묶음은 건너뜀 → ④ 외국인이 60일 순매수이면 주식 비중을 70%로 줄임, 의 순서입니다.</li>
        <li><b>검증·테스트</b> — 동결한 뒤 검증 구간(2021~2023)과 테스트 구간(2024~2026)을 실행했고, 결과를 보고 규칙을 바꾸지 않았습니다. 검증 구간은 입력 파일의 누락을 바로잡아 한 번 더 실행했고(두 번째가 공식 결과), 테스트 구간은 한 번 실행했습니다.</li>
        <li><b>재현</b> — 제출 전에 원자료부터 전 과정을 한 번에 다시 계산해, 같은 결과가 나오는지 확인했습니다.</li>
      </ol>

      <h3>결과와 해석</h3>
      <p>구간마다 1억 원으로 새로 시작하고, 사고팔 때마다 비용 0.15%를 뺀 결과입니다.</p>
      <div className="stats">
        <div><div className="n">5.43억 원</div><div className="l">개발 구간 (규칙을 정한 구간이라 실제보다 좋게 나온 숫자)</div></div>
        <div><div className="n">1.65억 원</div><div className="l">검증 구간 (2021~2023)</div></div>
        <div><div className="n">1.49억 원</div><div className="l">테스트 구간 (2024~2026). 같은 기간 코스피는 1.97억 원</div></div>
      </div>
      <ul className="ul">
        <li><b>누수 시연</b> — 시계열 교차검증을 끄면 개발 구간 금액이 22.50억 원으로 부풀어 올랐습니다. 평가하는 해의 정답이 학습에 섞였기 때문이고, 이런 숫자는 쓰지 않았습니다.</li>
        <li><b>해석</b> — 구간마다 강한 지표가 달랐습니다. 개발·검증 구간은 작은 회사가, 테스트 구간은 큰 회사와 수익성 높은 회사가 강했습니다. 시장 상황 16가지를 3년 창으로 밀어 가며 이 변화를 확인했습니다.</li>
        <li><b>한계</b> — 고른 종목이 작은 회사에 몰렸습니다. 개발 구간 성과는 결과를 보고 고른 것이라 실제보다 좋게 나옵니다. 테스트 구간은 코스피보다 낮았습니다.</li>
      </ul>

      <h3>배운 점</h3>
      <ul className="ul">
        <li>학습 방법 하나만 틀려도 결과가 몇 배로 부풀 수 있다는 것을 직접 계산해 보고, 숫자보다 그 숫자가 나온 과정을 먼저 의심하게 됐습니다.</li>
        <li>규칙을 먼저 동결하고 결과를 나중에 보는 것이, 좋은 결과를 골라 쓰고 싶은 마음을 막는 가장 확실한 방법이었습니다.</li>
        <li>통과하지 못한 실험과 시장보다 낮았던 결과를 그대로 적는 것이 보고서를 더 믿을 수 있게 만든다는 것을 배웠습니다.</li>
        <li>누가 실행해도 같은 숫자가 나오게 만드는 일(재현)이 분석만큼 손이 많이 간다는 것을 알게 됐습니다.</li>
      </ul>

      <h3>결과물</h3>
      <div className="cards">
        <div className="card"><div className="y">보고서</div><h3>최종 보고서 (54쪽)</h3><p>분석 과정, 결과, 해석, 한계를 모두 담았습니다.</p><div className="links"><a href={LINKS.valReport} target="_blank" rel="noreferrer">보고서 PDF</a></div></div>
        <div className="card"><div className="y">발표</div><h3>발표자료와 발표 대본</h3><p>12월 18일 최종 발표에 쓴 자료입니다.</p></div>
        <div className="card wide"><div className="y">재현 노트북</div><h3>원자료부터 최종 결과까지 다시 계산하는 노트북</h3><p>자료 정리 → 변수 → 모델 학습 → 종목 선정 → 계좌 계산을 한 번에 실행합니다(Colab, 129분). 수업 제공 가격·재무 자료는 외부 사용이 제한돼 있어, 노트북과 데이터는 이 페이지에 싣지 않았습니다.</p></div>
      </div>
      <p className="note">발표자료와 발표 대본은 요청하시면 보내드립니다. ({profile.email})</p>

      <h3>사용 도구</h3>
      <p>Python, Google Colab, pandas, scikit-learn, OpenDART API, KRX, ECOS, 빅카인즈, AI(Claude, ChatGPT)</p>
      <p className="note">코드 정리, 설명 글, 보고서·발표 초안에 AI를 활용했고, 모든 노트북은 직접 실행했으며 숫자는 실행 결과에서만 가져왔습니다.</p>
    </div>
  );
}

const PAGES = { home: Home, about: About, projects: Projects, research: Research, goals: Goals, awards: Awards, contact: Contact, valuation: Valuation };

export default function App() {
  const [page, setPage] = useState(() => {
    const h = window.location.hash.replace("#", "");
    return PAGES[h] ? h : "home";
  });

  const go = (id) => {
    setPage(id);
    window.location.hash = id === "home" ? "" : id;
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = page === "home" ? "Yeeun universe — 황예은" : `${page} — Yeeun universe`;
  }, [page]);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      setPage(PAGES[h] ? h : "home");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const Page = PAGES[page];

  return (
    <>
      <div className="bg" aria-hidden="true">
        {bgStars.map((s, i) => (
          <i
            key={i}
            className={`${s.big ? "b" : ""}${s.sparkle ? " x" : ""}`}
            style={{ left: `${s.left}%`, top: `${s.top}%`, "--s": `${s.size}px`, "--d": `${s.d}s`, "--dl": `${s.dl}s` }}
          />
        ))}
      </div>
      <div className="wrap">
        <div className="top">
          <div className="who">
            <button onClick={() => go("home")} aria-label="홈으로">
              <img src={profileImage} alt="황예은 프로필" />
              <div>
                <b>{profile.name}</b>
                <span>{profile.school}</span>
              </div>
            </button>
          </div>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>

        <Page go={go} />

        <p className="foot">© 2026 황예은 · Yeeun universe</p>
      </div>
    </>
  );
}
