/* 포트폴리오 내용 편집 파일. 문구를 수정한 뒤 main 브랜치에 저장하세요.
 * 빈 값은 추가 예정으로 표시됩니다. features는 팀 기능, contribution은 개인 담당 업무입니다.
 * roleSummary는 역할 요약, problemCases는 문제·해결·확인한 결과를 편집하는 항목입니다.
 */
window.PORTFOLIO = {
  "profile": {
    "name": "박태현",
    "github": "https://github.com/taehyunpark84-lang",
    "email": "dreaming1103@naver.com",
    "education": "전자통신컴퓨터공학부 졸업\n\n스마트인재개발원\n헬스케어 AX 서비스 개발 과정\n2026.06 ~ 2026.12 · 6개월 이수",
    "heroDescription": "사용자의 불편을 구체적인 기능으로 정리하고, AI를 활용해 서비스로 연결합니다. 공감형 대화 앱 기획·개발과 타이어 진단 웹 서비스의 PM을 경험했습니다.",
    "aboutLead": "기획이 실제 서비스가 되는 과정을 경험한 신입 기획·AI 서비스 개발자입니다.",
    "aboutDescription": "‘마음이 머무는 곳’의 기본 아이디어와 채팅 공간을 기획하고, Codex를 활용해 채팅·이미지 생성 기능을 구현했습니다. ‘DRIVE WELL’에서는 PM으로 일정과 산출 문서를 관리하고 팀원 간 조율을 맡았으며, YOLO 학습과 OpenAI 진단 기능 구현에 참여했습니다.",
    "focus": [
      {
        "icon": "?",
        "title": "사용자 문제에서 시작하는 기획",
        "description": "누구의 어떤 불편을 해결할지 정하고, 필요한 기능과 사용자 흐름을 구체화합니다."
      },
      {
        "icon": "AI",
        "title": "AI를 활용한 서비스 구현",
        "description": "YOLO와 OpenAI API를 연결하고, 생성형 AI 개발 도구를 활용해 기획을 구현합니다."
      },
      {
        "icon": "+",
        "title": "팀의 진행을 연결하는 PM",
        "description": "일정 관리와 산출 문서 작성, 팀원 간 조율을 담당한 경험이 있습니다."
      }
    ],
    "certifications": [
      "Azure AI Fundamentals (AI-901)",
      "정보처리기사 필기 합격",
      "전기기사"
    ]
  },
  "skills": [
    {
      "icon": "✳",
      "title": "AI & Generative AI",
      "description": "이미지 진단, 대화·이미지 생성과 페르소나 설정",
      "tags": [
        "Python",
        "YOLO",
        "OpenAI API",
        "Prompt Design",
        "Codex"
      ]
    },
    {
      "icon": "{ }",
      "title": "Service Development",
      "description": "두 프로젝트에서 사용한 앱·서버·웹 기술",
      "tags": [
        "React Native · Expo",
        "FastAPI",
        "Java · Spring Boot",
        "JSP · Bootstrap",
        "MySQL"
      ]
    },
    {
      "icon": "+",
      "title": "Planning & Collaboration",
      "description": "서비스 기획과 팀 운영, 모델 학습 도구",
      "tags": [
        "서비스 기획",
        "일정 관리",
        "산출 문서",
        "GitHub",
        "Colab",
        "Roboflow"
      ]
    }
  ],
  "projects": [
    {
      "id": "maeum",
      "title": "마음이 머무는 곳",
      "type": "ANDROID APP · EMOTIONAL AI",
      "previewLabel": "A SPACE FOR YOUR MIND",
      "previewCaption": "대화와 작품, 그리고 마음회의",
      "summary": "공간 속 AI 캐릭터와 감정을 나누고, 대화를 그림과 시로 남기는 앱입니다. 작품을 공유하고 네 캐릭터의 마음회의로 고민을 여러 관점에서 돌아볼 수 있습니다.",
      "team": "팀 프로젝트",
      "role": "기획 · 채팅·이미지 생성 구현",
      "period": "2026.11 ~ 2026.12",
      "tags": [
        "React Native · Expo",
        "FastAPI",
        "OpenAI API",
        "Prompt Design"
      ],
      "flow": [
        "공간 선택·대화",
        "이야기 확인·수정",
        "그림·시 생성",
        "전시실 감상·저장",
        "선택한 작품 공유"
      ],
      "features": [
        "공간별 AI 캐릭터 대화와 배경 소리·빛 설정",
        "대화 내용을 확인·수정해 그림과 시 생성",
        "그림 생성 중 채팅 유지, 작품 수정·삭제",
        "전시실에서 작품 감상·대화 기록 확인·그림 저장",
        "익명·닉네임으로 작품 공유, 감정 반응·댓글",
        "네 캐릭터와 마음회의, 사회자 정리와 패널별 질문·답변"
      ],
      "architecture": "React Native·Expo 앱에서 FastAPI 서버에 요청합니다. 채팅은 OpenAI 텍스트 API로 처리하고, 그림 생성은 DB에 접수한 뒤 별도 작업 프로그램(worker)이 이미지 API를 호출합니다. 앱은 진행 상태를 주기적으로 확인합니다. 기본 캐릭터 지침은 매 대화 요청에 전달하며, 마음회의에는 별도의 페르소나 리마인더를 적용했습니다.",
      "contribution": "서비스 기본 아이디어 제안과 채팅 대화 공간 기획을 담당했습니다. 원하는 동작과 구조를 정리하고 Codex를 활용해 채팅 및 이미지 생성 기능을 구현했습니다. 채팅과 그림 생성을 분리하는 방향을 제안하고, 실제 앱에서 동시 이용 동작을 확인했습니다.",
      "troubleshooting": "채팅과 그림 생성의 동시 이용: 시간이 걸리는 그림 생성을 별도 worker가 처리하도록 분리하고, 앱에서는 작업 상태만 주기적으로 확인하도록 구성했습니다. 사용자는 그림이 생성되는 동안에도 대화를 이어갈 수 있습니다.\n\n캐릭터 개성 유지: 시니컬하고 비판적으로 설정한 캐릭터가 긴 대화에서 일반적인 챗봇처럼 응답하는 문제가 있었습니다. 기본 캐릭터 지침을 매 요청에 전달하고, 마음회의에서는 발언 직전 핵심 성격과 역할을 다시 전달하는 리마인더를 적용했습니다.",
      "results": "실제 앱에서 이미지 생성 중 채팅이 가능한 것을 직접 확인했습니다. 리마인더 적용 후에는 대화가 길어져도 설정한 캐릭터의 말투와 성격이 유지되는 것을 직접 확인했습니다.",
      "sourceUrl": "https://github.com/taehyunpark84-lang/maeum-2nd",
      "demoUrl": "",
      "gallery": [
        {
          "src": "./assets/maeum-v2/spaces.jpg",
          "caption": "공간 선택",
          "alt": "숲속 쉼터와 은빛 바닷가 등 대화 공간을 선택하는 완성 앱 화면",
          "group": "공간과 대화"
        },
        {
          "src": "./assets/maeum-v2/chat.jpg",
          "caption": "캐릭터와 대화",
          "alt": "숲속 쉼터의 캐릭터와 감정을 나누는 대화 화면",
          "group": "공간과 대화"
        },
        {
          "src": "./assets/maeum-v2/settings.jpg",
          "caption": "공간의 소리와 빛",
          "alt": "이전 대화 표시와 배경 소리·빛을 조절하는 설정 화면",
          "group": "공간과 대화"
        },
        {
          "src": "./assets/maeum-v2/summary.jpg",
          "caption": "그림으로 남길 마음 확인",
          "alt": "작품에 담길 이야기를 확인하고 수정하는 화면",
          "group": "작품 생성과 전시실"
        },
        {
          "src": "./assets/maeum-v2/generated.jpg",
          "caption": "그림·시와 캐릭터의 설명",
          "alt": "대화 중 생성된 그림과 시, 캐릭터의 설명이 표시된 화면",
          "group": "작품 생성과 전시실"
        },
        {
          "src": "./assets/maeum-v2/gallery.jpg",
          "caption": "마음의 전시실",
          "alt": "완성된 그림 작품을 모아 보는 개인 전시실 화면",
          "group": "작품 생성과 전시실"
        },
        {
          "src": "./assets/maeum-v2/poem.jpg",
          "caption": "작품 감상·저장·대화 보기",
          "alt": "작품의 시와 설명, 사진 저장과 대화 보기 기능이 있는 화면",
          "group": "작품 생성과 전시실"
        },
        {
          "src": "./assets/maeum-v2/share.jpg",
          "caption": "작품 공유 설정",
          "alt": "제목과 내용을 작성하고 익명 또는 닉네임 공개를 선택하는 화면",
          "group": "작품 공유와 마음회의"
        },
        {
          "src": "./assets/maeum-v2/feed.jpg",
          "caption": "작품 피드와 반응·댓글",
          "alt": "공유된 작품과 감정 반응, 댓글 기능이 표시된 피드 화면",
          "group": "작품 공유와 마음회의"
        },
        {
          "src": "./assets/maeum-v2/council-topic.jpg",
          "caption": "마음회의 주제 입력",
          "alt": "슬픔·불안·분노·기쁨 네 캐릭터와 마음회의를 시작하는 화면",
          "group": "작품 공유와 마음회의"
        },
        {
          "src": "./assets/maeum-v2/council-discussion.jpg",
          "caption": "캐릭터 의견과 사회자 정리",
          "alt": "캐릭터들의 의견과 사회자 브리핑을 읽고 패널을 선택하는 마음회의 화면",
          "group": "작품 공유와 마음회의"
        },
        {
          "src": "./assets/maeum-v2/council-question.jpg",
          "caption": "선택한 패널과 질문·답변",
          "alt": "선택한 캐릭터의 질문에 사용자가 답변하며 마음회의를 이어가는 화면",
          "group": "작품 공유와 마음회의"
        }
      ],
      "purpose": "마음이 지친 사용자가 AI와의 대화에서 감정을 이해받고, 자신의 이야기를 그림과 시로 돌아보며 위로와 힘을 얻을 수 있도록 기획했습니다.",
      "lessons": "챗봇의 기본 대화 처리 구조를 이해하고, 생성형 AI를 활용해 처음으로 모바일 앱을 개발했습니다. 원하는 기능을 구현하려면 구체적인 기획과 명확한 구현 방향이 중요하다는 점을 배웠습니다.",
      "demos": [],
      "roleSummary": "서비스 아이디어·채팅 공간 기획\nCodex를 활용한 채팅·이미지 생성 구현",
      "problemCases": [
        {
          "title": "그림 생성과 채팅의 동시 처리",
          "problem": "그림 생성에 시간이 걸리는 동안에도 사용자가 대화를 이어갈 수 있는 구조가 필요했습니다.",
          "solution": "이미지 생성을 별도 worker와 DB 작업 큐로 분리하고, 앱에서는 작업 상태를 주기적으로 확인하도록 구성했습니다.",
          "result": "실제 앱에서 이미지 생성 중에도 채팅이 가능한 것을 직접 확인했습니다."
        },
        {
          "title": "긴 대화에서 캐릭터 개성이 희미해지는 문제",
          "problem": "시니컬하고 비판적으로 설정한 캐릭터가 긴 대화에서 일반적인 챗봇처럼 응답하는 문제가 있었습니다.",
          "solution": "기본 캐릭터 지침을 매 대화 요청에 전달하고, 마음회의에는 발언 전 핵심 성격과 역할을 다시 알려주는 리마인더를 적용했습니다.",
          "result": "대화가 길어져도 설정한 캐릭터의 말투와 성격이 유지되는 것을 직접 확인했습니다."
        }
      ]
    },
    {
      "id": "drivewell",
      "title": "DRIVE WELL",
      "type": "WEB SERVICE · COMPUTER VISION",
      "previewLabel": "A BETTER WAY TO DRIVE",
      "previewCaption": "사진 진단부터 교체 예약까지",
      "summary": "타이어 사진을 AI로 점검하고, 주변 매장 탐색과 방문·픽업 예약까지 이어주는 웹 서비스입니다.",
      "team": "팀 프로젝트",
      "role": "PM(팀장) · 발표 · AI 진단 개발",
      "period": "2026.09 · 1개월",
      "tags": [
        "YOLO",
        "OpenAI API",
        "Spring Boot",
        "FastAPI",
        "MySQL"
      ],
      "flow": [
        "사진 업로드",
        "AI 진단",
        "매장·타이어 선택",
        "방문·픽업 예약",
        "이력 관리"
      ],
      "features": [
        "YOLO 빠른 진단과 OpenAI 진단을 선택해 타이어 사진 점검",
        "Kakao Maps를 활용한 주변 매장 탐색과 호환 타이어 선택",
        "방문·픽업 예약, 차량 및 진단·예약 이력 관리"
      ],
      "architecture": "JSP·Bootstrap 화면에서 Spring Boot의 회원·차량·예약 기능으로 연결하고, FastAPI에서 YOLO와 OpenAI 진단을 분기하는 구조입니다. 데이터 저장에는 MySQL을 사용했습니다.",
      "contribution": "PM(팀장)으로 일정 관리, 산출 문서 작성과 팀원 간 조율을 담당하고 프로젝트를 발표했습니다. YOLO 모델 학습과 타이어 불량 판별 기능, GPT API로 이미지 진단을 요청하고 결과를 받아오는 기능을 구현했습니다. 회원·예약·픽업 등 나머지 서비스 기능은 팀 전체 구현 범위입니다.",
      "troubleshooting": "확보한 공개 데이터가 정면 촬영과 결함이 뚜렷한 이미지에 치우쳐 있어, 다양한 실제 사진을 판별하는 데 한계가 있었습니다. YOLO 학습 결과가 기대에 미치지 못해 이를 보완할 GPT API 기반 타이어 진단 기능을 추가했습니다.",
      "results": "직접 테스트한 사진에서는 GPT API가 YOLO 단독 진단보다 유용한 결과를 제공했고, 점검이 필요한 타이어의 문제점을 설명해 주었습니다. 이 결과는 실제 사진을 확인한 경험에 기반하며, 두 모델의 정확도를 수치로 비교한 결과는 아닙니다.",
      "sourceUrl": "https://github.com/2026-AICampus-HealthCare-2/Key-project",
      "demoUrl": "",
      "gallery": [
        {
          "src": "./assets/drivewell-yolo.jpg",
          "caption": "YOLO 타이어 결함 탐지",
          "alt": "타이어의 균열 위치를 박스로 표시한 YOLO 탐지 결과 화면",
          "width": 546,
          "height": 538
        },
        {
          "src": "./assets/drivewell-diagnosis.jpg",
          "caption": "OpenAI 타이어 정밀 진단",
          "alt": "타이어 사진과 점검 정보를 함께 보여주는 OpenAI 진단 결과 화면",
          "width": 726,
          "height": 526
        },
        {
          "src": "./assets/drivewell-stores.jpg",
          "caption": "지도 기반 매장 탐색",
          "alt": "Kakao Maps 지도와 주변 타이어 매장 목록",
          "width": 620,
          "height": 438
        },
        {
          "src": "./assets/drivewell-reservation.jpg",
          "caption": "예약 정보 입력",
          "alt": "교체 방식과 예약 일시, 픽업·반납 주소 및 예약 요약을 확인하는 화면",
          "width": 620,
          "height": 410
        }
      ],
      "purpose": "타이어 점검을 위해 매장에 방문할 시간이 부족한 장거리·장시간 운전자를 대상으로 기획했습니다. 기존 차량 점검·수리 서비스와 구분되는 타이어 특화 서비스로, 사진 점검부터 교체 예약까지 연결하고자 했습니다.",
      "lessons": "처음으로 웹 서비스를 개발하며 기획이 실제 서비스로 구현되는 전체 과정을 이해했습니다. 개발 중 불필요한 변경과 수정을 줄이려면 기획 단계에서 기능과 구현 방향을 구체적으로 정리해야 한다는 점을 배웠습니다.",
      "demos": [
        {
          "label": "YOLO 진단·회원·차량·예약·픽업 시연",
          "url": "https://www.youtube.com/watch?v=-sASpD7ZI5c"
        },
        {
          "label": "OpenAI 진단·진단 이력 시연",
          "url": "https://www.youtube.com/watch?v=C00a6yp_nE8"
        }
      ],
      "roleSummary": "PM(팀장)·발표·YOLO 모델 학습\nYOLO·GPT API 타이어 진단 기능 구현",
      "problemCases": [
        {
          "title": "제한된 학습 데이터로 인한 실제 사진의 YOLO 판별 한계",
          "problem": "확보한 공개 데이터가 정면 촬영과 명확한 결함 이미지에 치우쳐, 다양한 실제 사진에서 YOLO 판별 결과가 기대에 미치지 못했습니다.",
          "solution": "YOLO 진단의 한계를 보완하기 위해 GPT API 기반 타이어 이미지 진단을 추가했습니다.",
          "result": "직접 테스트한 사진에서는 GPT API가 YOLO 단독 진단보다 유용한 결과를 제공했고, 점검이 필요한 타이어의 문제점을 설명해 주었습니다. 두 모델의 정확도를 수치로 비교한 결과는 아닙니다."
        }
      ]
    }
  ]
};
