# DocFlow AI 🧠📑

> 문서 기반 협업의 전체 흐름을 자동화하는 AI 기반 보고서 생성 및 후속 작업 처리 워크플로우

---

## 🧩 프로젝트 개요

**DocFlow AI**는 팀 협업에서 반복적으로 발생하는 보고서 작성·공유·승인·후속 일정 등록 과정을 자동화하는 시스템입니다.  
Google Drive, Upstage API, Slack, Google Calendar, n8n을 연동하여 완전 자동화된 협업 워크플로우를 제공합니다.

---

## ❗ 문제 정의

- 팀원들이 다양한 형식(PDF, Word, Excel)의 보고서를 업로드함  
- 조교 또는 리더가 문서를 **직접 읽고 요약**하여 Slack에 보고서를 작성해야 함  
- Slack 공유 이후에는 **일정을 등록하거나 피드백을 정리하는 후속 작업**도 수작업으로 처리됨  
- 이 모든 과정은 **전적으로 수작업에 의존**, 누락과 커뮤니케이션 오류 발생 가능성 존재  

---

## 💡 DocFlow AI의 해결 방식

**DocFlow AI는 다음과 같은 자동화 파이프라인을 통해 문제를 해결합니다:**

1. 팀원이 Google Drive에 주간 보고서 업로드  
2. Upstage Document Parser로 문서 내용을 **구조화된 JSON으로 변환**  
3. Solar Chat이 **개인 보고서 요약 → 팀 통합 보고서 자동 생성**  
4. Slack에 보고서 자동 공유 + 승인 버튼 포함  
5. 승인자가 버튼 클릭 시:
   - 승인 결과를 Slack에 공유  
   - Follow-Up 항목을 Google Calendar에 **자동 등록**  

---

## ⚙️ 기술 스택 및 아키텍처 구성

| 구성 요소                 | 역할 설명 |
|--------------------------|-----------|
| **n8n**                  | 전체 워크플로우 구성 및 실행 |
| **Upstage Document Parser** | 다양한 문서 포맷 → JSON 구조화 |
| **Upstage Solar Chat**   | LLM 기반 보고서 요약 및 Follow-Up 생성 |
| **Slack API**            | 승인 요청 메시지 및 승인 결과 공유 |
| **Google Calendar API**  | 후속 작업 일정 자동 등록 |
| **Google Sheets API**    | 승인 내역 로그 저장 |

---

## 🔑 핵심 기능 요약

- **문서 → JSON 자동 구조화** (PDF, Word, Excel 등 지원)  
- **LLM 기반 요약 & 통합 보고서 자동 생성** (프롬프트 최적화 포함)  
- **Slack 버튼 클릭만으로 승인 및 공유 처리**  
- **Google Calendar 일정 자동 등록** (Follow-Up 항목 기반)  
- **Sub-Workflow로 구성 분리 → 재사용성과 유지보수성 향상**  

---

## 📸 대표 이미지

![대표 이미지](./AIDERS_대표이미지.jpg)
