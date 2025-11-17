# 📑 DocFlow AI

> 문서 기반 협업의 전체 흐름을 자동화하는 AI 기반 보고서 생성 및 승인 워크플로우

---

## 🧩 프로젝트 개요

**DocFlow AI**는 팀 협업에서 반복적으로 발생하는 보고서 작성·공유·승인·후속 일정 등록 과정을 자동화하는 시스템입니다.

Google Drive → 문서 요약(Upstage) → Slack 승인 → Calendar 등록까지 하나의 흐름으로 연결된 **End-to-End 자동화 파이프라인**을 제공합니다.


---

## ⚙️ 기술 스택

| 구성 요소                 | 역할 설명 |
|--------------------------|-----------|
| **n8n**                  | 전체 워크플로우 구성 및 실행 |
| **Upstage Parser**       | 문서 → JSON 구조화 |
| **Solar Chat (LLM)**     | 요약 및 Follow-Up 항목 생성 |
| **Slack API**            | 승인 요청 및 결과 공유 |
| **Google Calendar API**  | 일정 자동 등록 |
| **Google Sheets API**    | 승인 이력 저장 |

---

## 🔧 주요 기능 

- 다양한 포맷의 문서를 **자동 인식 및 파싱**
- LLM을 활용한 **정형화된 보고서 생성**
- Slack 승인 버튼 기반 **비동기 승인 플로우**
- Follow-Up 항목을 **Google Calendar에 자동 등록**
- **메인/서브 워크플로우 분리** → 유지보수성 향상

---

## 🧠 워크플로우 구성

### 메인: `DocFlow_FILE`  
Google Drive 업로드 트리거 → 파싱 → 요약 및 Follow-Up 작성 → Slack 승인 요청

![DocFlow_FILE 워크플로우](https://github.com/user-attachments/assets/06f58179-1fe5-442f-a2d1-2e30796f1037)

### 서브: `DocFlow_Slack_approval`  
Slack 승인 Webhook → 승인/반려 처리 → 보고서 전송 및 일정 등록

![DocFlow_Slack_approval 워크플로우](https://github.com/user-attachments/assets/7b1316d9-98ab-47bf-b4f6-4799eaae3634)

---

## 📈 기대 효과

- 문서 수합 및 정리 시간 **30초 ~ 1분 이내로 단축**
- 승인 흐름에서의 **오류/누락 방지**
- 별도의 인프라 없이도 **즉시 도입 가능한 경량 자동화 솔루션**



