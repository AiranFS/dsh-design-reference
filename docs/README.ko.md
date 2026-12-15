<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>DeepSeek Harness의 같은 화면에서 여러 디자인을 비교하세요.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>한국어</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#빠른-시작">빠른 시작</a> · <a href="#미리-보기">미리보기</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">문제 신고</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## 프로젝트 소개

디자인 레퍼런스는 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)(DSH)에서 디자인 자료 134개를 오프라인으로 검색할 수 있는 플러그인입니다. 갤러리는 12개 언어를 지원합니다. 웹 페이지, 앱, 슬라이드에 어울리는 색상과 글자 크기, 여백을 비교하고 필요한 값을 JSON 형식으로 복사하세요.

## 빠른 시작

### 에이전트로 설치하기

이 기기를 사용할 수 있는 에이전트에게 다음 문장을 보내세요.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### 직접 설치하기

Node.js 24를 준비하고 도구, 스킬, 웹 서버가 활성화된 DSH 데스크톱 또는 웹 프로필을 선택하세요.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

[최신 릴리스](https://github.com/AiranFS/dsh-design-reference/releases/latest)의 **Assets**에서 `.tgz` 파일을 내려받아 이름을 `dsh-design-reference.tgz`로 바꾸세요. 다운로드 폴더에서 다음 명령을 실행하세요. 다른 프로필을 사용한다면 `desktop`을 해당 프로필 이름으로 바꾸세요.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

수동으로 활성화해야 하는 경우 플러그인 관리 화면에서 플러그인을 켜고 DSH를 새로 고치세요. 사이드바에서 **디자인 레퍼런스**를 여세요. 설치한 버전에 따라 위치가 달라질 수 있습니다.

## 미리 보기

![갤러리의 검색 결과와 색상 팔레트, 레이아웃 예시](gallery.png)

[Linear](linear.png) · [Airbnb](airbnb.png) · [반투명 유리 효과](glass.png)

1. 브랜드 이름 `Linear`나 색상 코드 `#5e6ad2`로 검색하세요. 카드를 선택하면 갤러리 전체에 해당 스타일이 적용됩니다.
2. DSH 테마를 따르거나 라이트 모드와 다크 모드를 직접 선택하세요. 기본 배경은 반투명이며 자동, 유리 효과 또는 단색도 선택할 수 있습니다. 사이드바에서 페이지를 전환하세요.
3. 비교가 필요할 때 차트, 양식, 목록 예시를 펼쳐 보세요. 문서의 섹션을 열면 플러그인이 캐시를 먼저 확인합니다. 원문 불러오기를 선택할 때만 해당 문서를 내려받아 검증합니다.

다음 검색에서 선택한 자료를 먼저 보려면 프로젝트 폴더의 절대 경로를 입력하고 선호 설정을 저장하세요. 이 설정은 검색 순위에만 영향을 주며 언제든 지울 수 있습니다.

## 설정 및 빠른 읽기

**설정 → 디자인 참조**에서 사이드바, 메시지 표시줄 또는 둘 다를 선택할 수 있습니다. 메시지 표시줄 리더는 작성 중인 초안을 유지합니다. 마우스 휠, 드래그, 슬라이더 또는 위아래 방향키로 참조를 바꾸고 라이트/다크 필터로 범위를 좁힐 수 있습니다. [메시지 표시줄 화면](composer.png)에서 이 흐름을 확인하세요.

`/design Linear`로 첫 페이지를 읽고, `/design linear.app --sections`로 섹션 목록을 보고, `/design linear.app #colors`로 색상 섹션을 읽습니다. `--offline`을 추가하면 캐시만 사용합니다. 그렇지 않고 캐시에 없으면 고정된 원본을 가져옵니다. 다음 3,000자는 반환된 명령으로 이어서 읽습니다.

## 로컬 검증

Node.js 24와 Chrome을 준비하세요. pnpm은 [package.json](../package.json)의 `packageManager`에 지정된 버전을 사용하세요. 저장소 루트에서 다음 명령을 순서대로 실행하세요.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

터미널에 표시된 로컬 주소를 Chrome에서 여세요. 카드 두 장을 차례로 선택해 갤러리 스타일이 바뀌는지 확인하세요. `Ctrl+C`로 미리 보기를 종료한 뒤 다음 명령으로 패키지를 만드세요.

~~~sh
npm pack
~~~

## 디렉터리 구조

| 경로 | 내용 |
| --- | --- |
| [src/client/](../src/client/), [src/locales/](../src/locales/) | 갤러리 화면과 언어별 문구 |
| [src/core/](../src/core/), [src/host/](../src/host/) | 색인, 검색, 캐시, DSH 연동 |
| [data/](../data/), [skills/](../skills/) | 기본 색인, 출처 정보, 에이전트 스킬 |
| [scripts/](../scripts/), [tests/](../tests/) | 미리 보기, 패키지 검증, 자동화 테스트 |

## 원본 자료와 변경 사항

색인은 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)의 커밋 [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)을 기준으로 작성했습니다. `DESIGN.md` 문서 134개에서 디자인 값, 출처 링크, 섹션 4,827개의 위치를 추출했습니다. 원문은 원본 저장소에 두고 이 프로젝트에서 로컬 검색, 다국어 갤러리, DSH 연동을 별도로 구현했습니다.

플러그인 코드에는 [MIT 라이선스](../LICENSE)가 적용됩니다. VoltAgent의 저작권 표시와 MIT 라이선스 전문은 [제3자 고지](../THIRD-PARTY.txt)에 있습니다. 원본 자료에는 각 출처의 이용 조건이 적용되며 브랜드명은 각 권리자에게 귀속됩니다.

[기여 안내](../CONTRIBUTING.md) · [변경 기록](../CHANGELOG.md) · [문제 신고](https://github.com/AiranFS/dsh-design-reference/issues)
