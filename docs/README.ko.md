[简体中文](../README.md) · [English](README.en.md)

# DSH 디자인 레퍼런스

DeepSeek Harness(DSH)에서 웹 페이지, 앱, 슬라이드에 어울리는 색상과 글자 크기, 여백을 찾아보세요. 134개의 디자인 자료를 오프라인으로 검색하고 디자인 값을 JSON으로 복사할 수 있습니다. 자세한 설명이 필요할 때는 원하는 섹션의 원문만 열어 보세요.

![검색 결과와 색상 팔레트, 레이아웃 예시가 표시된 갤러리](gallery.png)

## 빠른 시작

### 배포판 설치

Node.js 24와 도구, 스킬, 웹 서버가 활성화된 DSH 데스크톱 또는 웹 프로필이 필요합니다. [최신 릴리스](https://github.com/AiranFS/dsh-design-reference/releases/latest)의 **Assets**에서 `.tgz` 파일을 내려받고 다운로드 폴더에서 다음 명령을 실행하세요. 예시는 0.2.0 버전입니다. 실제 파일명에 맞춰 버전 번호를 바꾸고 `desktop` 대신 사용하는 프로필 이름을 입력하세요.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

수동 활성화가 필요한 프로필에서는 플러그인 관리 화면에서 플러그인을 켠 뒤 화면을 새로 고치세요.

### 개발판 0.3.0 사용하기

먼저 아래 절차에 따라 소스에서 빌드하고 설치하세요.

1. 워크스페이스 위에 있는 DSH 탐색 메뉴에서 **디자인 레퍼런스**를 선택하세요. 기본 영역(`main`)에 갤러리가 별도 페이지로 열립니다.
2. `Linear` 또는 `#5e6ad2`로 검색한 뒤 카드를 선택하세요. 선택한 디자인이 갤러리 페이지 전체에 자동으로 적용됩니다. DSH 테마를 따르거나 라이트 모드와 다크 모드를 직접 선택할 수도 있습니다.
3. 처음에는 간단한 예시가 표시됩니다. 필요할 때 차트, 양식, 목록 예시를 펼쳐 보세요. 배경 화면 모드에서는 DSH에 배경이 설정된 경우에만 반투명 유리처럼 배경이 흐리게 보입니다. 언제든 단색 배경으로 돌아갈 수 있습니다. DSH의 채팅, 사이드바, 전역 테마는 그대로 유지됩니다.
4. 색상, 글자 크기, 간격, 모서리 반경을 확인하고 JSON을 복사하세요. 섹션을 열면 먼저 캐시를 확인합니다. 원문 불러오기를 선택할 때만 해당 문서를 내려받아 검증합니다.

다음 검색에서 특정 자료를 우선 표시하려면 프로젝트 폴더의 절대 경로를 입력하고 선호 설정을 저장하세요. 이 설정은 검색 순위에만 영향을 주며 언제든 지울 수 있습니다.

## 로컬 검증 및 패키지 만들기

Node.js 24, pnpm 11.28.5, Chrome을 준비하고 저장소 루트에서 다음 명령을 실행하세요.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

터미널에 표시된 로컬 주소를 Chrome에서 여세요. 카드 두 장을 차례로 선택해 갤러리 전체의 스타일이 바뀌는지 확인하세요. 확인이 끝나면 Ctrl+C로 미리 보기를 종료한 뒤 개발판 패키지를 만들어 설치하세요.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## 디렉터리 구조

| 경로 | 내용 |
| --- | --- |
| [src/client/](../src/client/), [src/locales/](../src/locales/) | 갤러리 화면과 언어별 문구 |
| [src/core/](../src/core/), [src/host/](../src/host/) | 색인, 검색, 캐시, DSH 연동 |
| [data/](../data/), [skills/](../skills/) | 기본 색인, 출처 정보, 에이전트 스킬 |
| [scripts/](../scripts/), [tests/](../tests/) | 미리 보기, 패키지 검증, 자동화 테스트 |

## 원본 자료, 변경 사항 및 라이선스

색인은 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)의 커밋 [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)을 기준으로 작성했습니다. `DESIGN.md` 문서 134개에서 디자인 값, 출처 링크, 섹션 4,827개의 위치를 추출했습니다. 원문은 원본 저장소에 두고 이 프로젝트에서 로컬 검색, 다국어 갤러리, DSH 연동을 별도로 구현했습니다.

플러그인 코드에는 [MIT 라이선스](../LICENSE)가 적용됩니다. VoltAgent의 저작권 표시와 MIT 라이선스 전문은 [제3자 고지](../THIRD-PARTY.txt)에 있습니다. 원본 자료에는 각 출처의 이용 조건이 적용되며 브랜드명은 각 권리자에게 귀속됩니다.

[기여 안내](../CONTRIBUTING.md) · [변경 기록](../CHANGELOG.md) · [문제 신고](https://github.com/AiranFS/dsh-design-reference/issues)
