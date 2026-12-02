/*
 * 포트폴리오 내용 편집 파일
 * 따옴표 안의 문구를 수정한 뒤 GitHub main 브랜치에 저장하면 페이지에 반영됩니다.
 * 비어 있는 값(null 또는 "")은 준비 중 안내로 표시됩니다.
 * 예시 기여율과 미확인 성과는 넣지 않았습니다. 확인된 내용으로 직접 채워 주세요.
 */
window.PORTFOLIO = {
  profile: {
    name: "박태현",
    github: "https://github.com/taehyunpark84-lang",
    email: "", // TODO: 공개할 이메일 입력
    education: "", // TODO: 학력·교육·자격
    heroDescription: "공감형 AI 대화 앱과 타이어 진단 웹 서비스를 만들며, AI 기능이 실제 사용자 경험으로 이어지는 과정을 배우고 있습니다.",
    aboutLead: "사용자의 감정부터 이동의 안전까지, 일상에 닿는 AI 서비스를 만듭니다.",
    aboutDescription: "‘마음이 머무는 곳’에서는 감정 대화와 창작 경험을, ‘DRIVE WELL’에서는 이미지 진단과 예약 흐름을 다뤘습니다. 모델과 API를 서비스에 연결하고, 사용자가 기능을 자연스럽게 경험할 수 있는 흐름을 고민합니다.",
    focus: [
      { icon: "AI", title: "AI를 서비스에 연결", description: "감정 분류, 이미지 진단, 생성형 AI를 서비스 흐름에 적용합니다." },
      { icon: "{ }", title: "화면에서 기능까지", description: "대화와 저장, 진단과 예약처럼 연결된 사용자 경험을 고민합니다." },
      { icon: "+", title: "팀과 함께 완성", description: "개발과 핵심 기능 구현에 참여하고, 팀장과 발표 역할을 경험했습니다." }
    ]
  },
  skills: [
    { icon: "✳", title: "AI & Generative AI", description: "감정 분류와 이미지 진단, 대화·이미지·시 생성", tags: ["Python", "YOLO", "KoBERT / KoELECTRA", "OpenAI API", "Prompt Design"] },
    { icon: "{ }", title: "Backend & Data", description: "서비스 API와 회원·차량·예약 데이터 흐름", tags: ["Java", "Spring Boot", "FastAPI", "MySQL"] },
    { icon: "</>", title: "Web & Tools", description: "웹 화면, 지도 연동과 모델 학습 도구", tags: ["HTML · CSS · JavaScript", "JSP", "Bootstrap", "Kakao Maps", "GitHub", "Colab", "Roboflow"] }
  ],
  projects: [
    {
      id: "maeum", title: "마음이 머무는 곳", type: "ANDROID APP · EMOTIONAL AI", previewLabel: "A SPACE FOR YOUR MIND", previewCaption: "공간, 대화, 그리고 마음의 기록",
      summary: "공간에 몰입하며 AI와 대화하고, 감정을 그림과 시로 남기는 공감형 AI 챗봇 앱입니다.",
      team: "5인 팀 프로젝트", role: "개발 · 핵심 기능 구현", period: "", // TODO: 기간 입력
      tags: ["OpenAI API", "KoBERT / KoELECTRA", "Prompt Design"],
      flow: ["공간 선택", "AI 대화", "감정 분류·요약 확인", "그림·시 생성", "전시실 저장"],
      features: ["풍경, 배경음, AI 캐릭터가 결합된 공간별 대화 경험", "대화에서 감정을 분류하고 사용자가 요약을 확인·수정하는 흐름", "대화와 감정을 바탕으로 이미지와 시를 생성하고 마음의 전시실에 저장"],
      architecture: "OpenAI API를 활용한 대화·콘텐츠 생성과 KoBERT/KoELECTRA 기반 감정 분류를 Android 앱의 사용자 흐름으로 연결했습니다.",
      contribution: "", // TODO: 본인이 직접 구현한 기능과 범위를 구체적으로 작성
      troubleshooting: "", // TODO: 문제 → 원인 → 해결 → 결과
      results: "", // TODO: 확인 가능한 결과·검증 수치·회고
      sourceUrl: "", // TODO: 프로젝트 GitHub 저장소 URL
      demoUrl: "", // TODO: 시연 영상 또는 서비스 URL
      gallery: [
        { src: "./assets/maeum-chat.jpg", caption: "공간 몰입형 AI 대화", alt: "숲 풍경에서 AI 캐릭터와 대화하는 앱 화면" },
        { src: "./assets/maeum-gallery.jpg", caption: "마음의 전시실", alt: "생성한 그림과 시를 보관하는 앱 전시실 화면" }
      ]
    },
    {
      id: "drivewell", title: "DRIVE WELL", type: "WEB SERVICE · COMPUTER VISION", previewLabel: "A BETTER WAY TO DRIVE", previewCaption: "사진 진단부터 교체 예약까지",
      summary: "타이어 사진을 AI로 점검하고, 주변 매장 탐색과 방문·픽업 예약까지 이어주는 웹 서비스입니다.",
      team: "3인 팀 프로젝트", role: "팀장 · 발표 · 개발", period: "", // TODO: 기간 입력
      tags: ["YOLO", "OpenAI API", "Spring Boot", "FastAPI", "MySQL"],
      flow: ["사진 업로드", "AI 진단", "매장·타이어 선택", "방문·픽업 예약", "이력 관리"],
      features: ["YOLO 빠른 진단과 OpenAI 정밀 진단으로 타이어 사진 점검", "Kakao Maps를 활용한 주변 매장 탐색과 호환 타이어 선택", "방문·픽업 예약, 차량 및 예약 이력 관리"],
      architecture: "JSP·Bootstrap 화면에서 Spring Boot의 회원·차량·예약 기능으로 연결하고, FastAPI에서 YOLO와 OpenAI 진단을 분기하는 구조입니다. 데이터 저장에는 MySQL을 사용했습니다.",
      contribution: "", // TODO: 팀장 역할 사례와 직접 구현한 기능 작성
      troubleshooting: "", // TODO: 문제 → 원인 → 해결 → 결과
      results: "", // TODO: 모델 평가 조건·개인 기여·회고를 확인해 추가
      sourceUrl: "", // TODO: 프로젝트 GitHub 저장소 URL
      demoUrl: "", // TODO: 시연 영상 또는 서비스 URL
      gallery: [
        { src: "./assets/drivewell-diagnosis.jpg", caption: "타이어 사진 AI 진단", alt: "타이어 이미지에서 결함을 표시한 YOLO 진단 화면" },
        { src: "./assets/drivewell-stores.jpg", caption: "지도 기반 매장 탐색", alt: "Kakao Maps 지도와 주변 타이어 매장 목록" }
      ]
    }
  ]
};
