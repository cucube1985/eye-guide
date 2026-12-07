# For your eyes · 안과 진료 안내

안과 외래에서 환자·보호자와 함께 보는 한국어 설명 사이트입니다. **6개 분류, 52개 안내**에 검색·분류, 1분 요약, 큰 글씨, 인쇄, 질환·구역별 링크와 QR 공유를 제공합니다. 환자정보를 입력하거나 저장하지 않습니다.

공식 공개 사이트: https://cucube1985.github.io/eye-guide/

GitHub 저장소: https://github.com/cucube1985/eye-guide

## 해부학 참고 자료 (2026-12-07)

메뉴의 **참고**에서 눈꺼풀, 안구, 안와·외안근, 눈물길, 안면부의 해부학 그림 6개를 5개 항목으로 볼 수 있습니다. [해부학 모아보기](https://cucube1985.github.io/eye-guide/#/reference)에서 그림 확대, 한국어 용어 설명, 관련 질환, 원본 출처와 이용허락을 제공합니다. Ciba/Netter는 별도 재사용 허락이 필요하므로 공식 자료 링크만 연결하고, 재사용 가능한 OpenStax 및 보호기간이 만료된 Gray·Sobotta 도판을 수록했습니다.

- `content/references.json`: 참고 항목과 한국어 용어
- `content/images/anatomy-reference.json`: 원본·이용허락 근거
- `dist/reference-guide.js`: 참고 메뉴와 화면

운영 방침(2026-11-09): GitHub Pages만 공개 운영합니다. 기존 ChatGPT Sites 주소는 소유자만 접근하는 비공개 보관 상태로 전환했습니다. 이후 콘텐츠 수정은 GitHub에 반영하며, 사용자의 별도 요청 없이 Sites를 재공개하거나 배포하지 않습니다.

## 포함된 설명

| 분류 | 항목 수 | 주요 내용 |
| --- | --- | --- |
| 전안부 질환 | 19 | 결막염의 유형, 다래끼·절개, 눈물, 안구건조증과 치료 6종, 눈꺼풀염·모낭충, 익상편, 각막염 |
| 백내장·노안 | 4 | 백내장, 수술 시기, 노안, 필로카르핀 안약 |
| 녹내장 | 7 | 기본, 유병률·위험 요인, 생활 습관, 악화 판단, 치료, 예후, 폐쇄각 |
| 망막질환 | 13 | 망막박리·전막, 황반변성·드루젠, CSC, 비문증, 당뇨망막병증과 치료, 황반부종, 정맥폐쇄, 황반원공 |
| 소아 안과 | 4 | 소아 근시, 유병률 참고표, 약시, 사시 |
| 기타 외래 질환 | 4 | 눈꺼풀 떨림, 포도막염, 안검하수, 속눈썹 찔림 |

2026-10-26에 제공된 원고를 반영했습니다. 표 9개와 설명 간 내부 링크 13개를 지원합니다. 기존 13개 항목의 공유 주소는 유지했습니다. 이번 작업은 모든 의료 문장·인용 수치를 새로 검증했다는 의미가 아닙니다. 일부 안전 관련 문구를 보완했으며 자세한 내용은 [반영 및 확인 내역](content/반영_및_확인_내역.md)을 참고하세요.

## 원고 편집과 실행

원고는 **`content/guide.md`** 한 파일에서 편집합니다. Node.js 22 이상에서 추가 패키지 설치 없이 실행합니다.

```powershell
npm run build
npm run check
npm run dev
```

- `build`: 원고의 제목·섹션을 읽어 `dist/data/topics.js`와 `dist/guide.md`를 생성합니다.
- `check`: 52개 설명, 원고와 생성 데이터 일치, 기존 주소, 표·내부 링크, Markdown 안전 처리와 문법, 해부학 참고 화면을 확인합니다.
- `dev`: `http://127.0.0.1:4173`에서 사이트를 실행합니다.

`index.html`을 파일로 직접 여는 대신 로컬 서버를 사용하세요. 항목을 새로 추가할 때는 `scripts/import-guide.mjs`에 문서 번호와 고유 주소를 추가하고, 검사 스크립트의 예상 항목 수를 갱신합니다.

## GitHub Pages 게시

저장소는 `https://github.com/cucube1985/eye-guide`를 사용하도록 준비했습니다. 이 URL 자체는 업로드 완료나 권한을 의미하지 않습니다.

1. `cucube1985`로 로그인한 뒤 이름이 `eye-guide`인 공개 저장소를 만듭니다.
2. 이 폴더의 **내용물**을 저장소 최상위에 올립니다. `content/`, `dist/`, `scripts/`, `.github/`, `package.json` 등이 최상위에 있어야 합니다.
3. **Settings → Pages → Source**에서 **GitHub Actions**를 선택합니다.
4. **Actions → Publish patient guide to GitHub Pages → Run workflow**를 실행합니다.
5. 이후 `main` 브랜치 변경은 원고 생성·검사 후 자동 배포됩니다.

GitHub CLI로 게시하려면 이 폴더에서 아래 명령을 실행합니다. Sites용 Git 원격과 혼동하지 않도록 `github`라는 별도 원격 이름을 사용합니다. `gh auth status`에서 `cucube1985` 또는 해당 저장소에 쓰기 권한이 있는 계정인지 확인하세요.

```powershell
gh auth login --hostname github.com --git-protocol https
gh auth status
git add content dist scripts .github package.json README.md THIRD_PARTY_NOTICES.md .gitignore
git commit -m "Expand Korean ophthalmology guide to 51 topics"
gh repo create cucube1985/eye-guide --public --source . --remote github --push
```

이미 저장소를 만들었다면 `gh repo create` 대신 다음 명령을 사용합니다. 기존에 `github` 원격이 있다면 먼저 `git remote -v`로 확인하고 중복 추가하지 마세요.

```powershell
git remote add github https://github.com/cucube1985/eye-guide.git
git push github HEAD:main
```

Sites에서 만든 기본 브랜치가 `main`이 아닐 수 있으므로, 배포 브랜치는 `HEAD:main`으로 명시합니다. 새 저장소를 CLI로 만드는 경우에도 첫 push 후 GitHub 기본 브랜치와 workflow의 `main` 일치 여부를 확인하세요. `.openai/`는 Sites 설정이므로 GitHub Pages에는 필요하지 않습니다.

GitHub Pages 게시 주소는 설정 완료 후 보통 `https://cucube1985.github.io/eye-guide/`입니다. 공유 예: `https://cucube1985.github.io/eye-guide/#/glaucoma-progression`. 상대 자산 경로와 해시 주소를 사용하므로 저장소 하위 경로에서도 동작합니다.

## 화면과 라이브러리

- `dist/app.js`: 분류·검색·공유·글씨 크기·경로 처리
- `dist/views.js`: 원고 섹션과 목차 표시
- `dist/markdown.js`: 표·강조·목록·문서 간 연결과 안전한 Markdown 렌더링
- `dist/styles.css`: 일반·모바일·큰 글씨·인쇄 스타일
- `dist/vendor/`: 사이트에 포함한 markdown-it 15.0.3 및 MIT 라이선스

Markdown의 원시 HTML은 실행하지 않습니다. 외부 링크는 별도 창으로 열고 `noopener noreferrer`를 적용합니다. 라이브러리는 외부 CDN 대신 사이트 안에서 제공합니다. Google Fonts를 불러오지 못하면 시스템 글꼴을 사용합니다. [외부 라이브러리 고지](THIRD_PARTY_NOTICES.md)를 포함합니다.

## 환자교육 그림 (2026-10-29 추가)

개별 이용허락을 확인한 이미지·그래프 51개를 51개 설명의 66곳에 연결했습니다. 같은 질환군의 구조 그림을 세부 치료 설명에도 활용하며, 실제 시술·치료 전후 사진과는 구분해 설명합니다. 한국어 설명, 실제 사진/도식/증상 재현 구분, 확대·원본 크기 보기, 저작자·라이선스·원본 링크와 인쇄 시 출처 표시를 지원합니다.

- [이미지 전체 출처와 이용 조건](IMAGE_CREDITS.md)
- [그림 관리 및 검토 기록](content/images/README.md)
- `content/images/topic-map.json`: 설명별 그림 연결
- `content/images/*.json`: 이미지와 이용허락 확인 근거
- `dist/images/`: 외부 요청 없이 표시하는 이미지 사본

그림과 그래프의 출처·제작 방식, 원고 수정 범위는 그림 관리 기록에 정리했습니다. 특정 기관·저작자의 사이트 추천·보증을 의미하지 않습니다.

## 망막·소아·눈꺼풀 보완 (2026-10-29)

망막박리 초광각 안저, 망막전막 OCT 비교, 드루젠 안저 비교, 증식성 당뇨망막병증과 각막·눈꺼풀 사진을 교체했습니다. 드루젠 위치·당뇨 혈관 손상·안구내 주사·눈 길이 비교·약시 시야·눈꺼풀 떨림 요인은 자체 모식도로 제공합니다. 비문증의 노화 설명 아래에는 액화 단계·보기 각도·움직임을 조절하는 3D 개념 모형을 넣었습니다.

CSC에는 치료별 적용 조건을 구분한 목록과 PDT 문의 팝업을 추가했습니다. 근시 유병률 원본 그래프와 근시 테스트 링크, 약시의 연령별 연구 반응 그래프도 제공합니다. [의학 근거와 그래프 정의](content/research/retina-pediatric-evidence.md)를 확인하세요.

## 그림·설명 비판적 수정 (2026-10-31)

근시의 비검증 백분위 표와 비문증 원인 자가분류 표를 제거하고, 응급 안내·주사 일정·수술 및 예방 치료 판단을 개별화했습니다. 눈물막과 노안 광선 모식도, 녹내장 시야 설명을 고치고 원인이 다른 각막 흉터 사례를 분리했습니다. [수정 내역과 근거](content/research/critical-revision-summary-2026-10-31.md)에 검토 범위와 남은 한계를 기록했습니다.

## 전체 안내 카툰 카드 (2026-11-04)

51개 질환·치료 카드의 반복된 눈 단면 그림을 질환별 특징과 치료 상징을 더한 자체 제작 카툰으로 교체했습니다. `scripts/card-art.mjs`에서 생성하며 `dist/images/cards/`에 저장합니다. 상세 설명의 임상 사진·본문과 상단 눈 구조 그림은 유지했습니다. 제작·이용허락은 [카드 일러스트 기록](content/images/CARD_ART.md)을 참고하세요.

## 진료실 요약과 구역별 QR 공유 (2026-11-09)

모든 안내에서 ‘1분 요약’과 ‘자세히 읽기’를 전환할 수 있습니다. 상단 또는 각 구역의 ‘공유 · QR’에서 전체·요약·특정 구역을 선택하고 주소를 복사하거나 QR을 저장합니다. 공유받은 주소는 해당 구역으로 바로 이동합니다. 요약 원고는 `content/briefs.json`, 생성 Markdown은 `dist/one-minute-guide.md`입니다. [변경 및 검증 내역](content/research/clinic-summary-sharing-2026-11-09.md)을 참고하세요.

51개 요약과 그림·본문을 재대조하여 유리체 부착 설명, 당뇨·녹내장 카드, 응급 문구와 안전 안내를 보완했습니다. [재검토 결과와 근거](content/research/clinical-review-2026-11-09.md)를 함께 확인할 수 있습니다.

## 가시아메바 각막염 (2026-12-02)

1.8.2에 전용 안내를 추가했습니다. 실제 배양 영양형 GIF(재생·멈춤), 공초점현미경 낭포 사진, 가성수지상 병변·고리 모양 기질 침윤·신경 주위 침윤·기존 진행된 사례를 함께 보여줍니다. [원본·이용 조건과 검증 기록](content/research/acanthamoeba-guide-2026-12-02.md)을 참고하세요.
