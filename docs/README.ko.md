# DSH 디자인 레퍼런스

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

DeepSeek Harness에서 디자인 레퍼런스 134개를 오프라인으로 검색하고 색상, 글꼴, 간격을 비교할 수 있습니다.

## 설치 및 열기

Node.js 24와 도구, 스킬, 웹 서버를 지원하는 DSH 데스크톱 또는 웹 프로필이 필요합니다. [v0.3.0 릴리스](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0)에서 `.tgz` 파일을 내려받아 저장한 폴더에서 다음 명령을 실행하세요. 다른 프로필을 쓰면 `desktop`을 해당 프로필 이름으로 바꾸세요.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

사이드바의 **작업 공간** 위에서 **디자인 레퍼런스**를 선택하세요. DSH 기본 패널 목록(`sidebar.panellist`)을 통해 갤러리가 주 패널(`main`)에 열립니다. 항목이 보이지 않으면 화면을 새로 고치고 플러그인 목록에서 활성화 상태를 확인하세요.

## 사용 방법

1. **검색**에서 `Linear`나 `#5e6ad2`를 입력하거나 태그를 선택하세요. 카드를 열면 일치한 이유를 확인하고 디자인 토큰과 출처를 JSON으로 복사할 수 있습니다.
2. **대화형 예시**에서 개요를 살펴보고 양식을 수정하거나 활동 목록을 확인하세요. 변경 사항은 로컬 예시에만 반영됩니다.
3. **원문**에서 섹션을 선택하고 **캐시에서 읽기**를 누르세요. 필요할 때만 **원문 불러오기**로 GitHub에서 읽어 오세요. 제목과 인용문은 원래 언어로 표시됩니다.
4. **프로젝트 환경설정**에 프로젝트 폴더의 절대 경로를 입력하고 **프로젝트 레퍼런스로 설정**을 눌러야 선호 설정이 저장됩니다. 이 설정은 검색 순서에만 영향을 줍니다. **선호 설정 해제**로 지울 수 있습니다.

## 언어와 수동 업데이트

**언어**에서 한국어를 포함한 12개 언어 중 하나를 선택하세요. **자동**은 DSH, 문서, 브라우저 순으로 언어를 확인하며 일치하는 언어가 없으면 영어를 사용합니다.

**색인 업데이트**에서 **업데이트 확인**을 누르고 커밋과 라이선스 변경 사항을 검토한 다음 **업데이트 적용**을 선택하세요. 저장된 이전 버전으로 복원할 수 있습니다. 플러그인 자체는 별도로 업데이트합니다.

## 데이터 출처

색인에는 [VoltAgent/awesome-design-md의 고정 버전](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)에서 추출한 값과 출처가 들어 있습니다. 원문을 사용할 때는 각 출처의 라이선스와 [제3자 고지](../THIRD-PARTY.txt)를 확인하세요. 로컬 데이터는 `DSH_HOME/dsh-design-reference`에 저장됩니다.
