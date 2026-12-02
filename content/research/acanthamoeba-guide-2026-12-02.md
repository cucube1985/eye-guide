# 1.8.2 가시아메바 각막염 · 자료와 검증

작성·이용 조건 확인: 2026-12-02. 공개 운영은 GitHub Pages만 사용합니다.

## 추가 내용

- 주소: `#/acanthamoeba-keratitis`. 상세 안내·1분 요약·대표 카드·구역별 QR 공유를 함께 연결했습니다.
- 영양형·낭포, 증상과 초기 오진 가능성, 각막 사진, 진단 검사, 치료·예방·응급 신호를 설명합니다.
- 기존 1.8.1에서 심한 통증과 불량한 예후를 일률적으로 단정하는 표현을 완화하고 새 안내로 연결했습니다. CDC는 통증이 없는 환자도 있음을 명시합니다.

## 실제 사진과 이용 조건

1. **초기 가성수지상 병변:** Battaini 등, CDC Emerging Infectious Diseases 2018 Figure A. [원본·캡션](https://wwwnc.cdc.gov/eid/article/24/2/17-0541-f1), [CDC Stacks의 Public Domain 표시](https://stacks.cdc.gov/view/cdc/51369). 원본 전체 600×449px의 A 패널을 화면에서 확대합니다. 세균 동반 감염 증례이며 가는 가지 모양을 평가하기에는 해상도 한계가 있음을 명시했습니다. 전체 원본의 C 패널은 공생 세균이므로 가시아메바 사진으로 사용하지 않습니다.
2. **고리 모양 기질 침윤과 신경 주위 침윤:** Fu 등, Life 2025;15:933 Figure 1의 B·C. [논문·그림·CC BY 4.0](https://www.mdpi.com/2075-1729/15/6/933). 원본 1926×601px을 유지하고 각 영역을 별도로 보여줍니다. 고리 침윤을 초기 다초점 침윤 사진으로 표시하지 않습니다.
3. **진행된 각막염:** 기존 `keratitis-acanthamoeba` 자산을 그대로 재사용합니다. Lorenzo-Morales 등, Parasite 2015 Figure 1A, CC BY 4.0. [원본 파일 설명](https://commons.wikimedia.org/wiki/File:Parasite140120-fig1_Acanthamoeba_keratitis_Figure_1A.png).
4. **생체 공초점현미경:** Fu 등 Figure 2, 2995×1565px, CC BY 4.0. A는 표층 상피, B는 앞쪽 기질의 낭포 소견입니다. 모든 밝은 점이 낭포라는 뜻이 아님을 설명합니다.

각막 비교 사진은 서로 다른 증례·검사의 예시이며, 한 사람의 정해진 진행 단계나 개인 예후를 뜻하지 않습니다. 사진 한 장으로 확진하지 않도록 설명했습니다.

## 실제 움직임 GIF

- 원본: Thelma Dunnebacke (2011), [Cell Image Library CIL:19326](https://www.cellimagelibrary.org/images/19326), **Public Domain**.
- [공개 원본 MP4](https://www.cellimagelibrary.org/download/web_mp4/19326): 살아 있는 배양 Acanthamoeba castellanii의 위상차 현미경 영상. 소독약 노출 실험·바이러스 감염 영상이 아닙니다.
- 원본 재생 구간 12–32초를 시간 흐름 변경 없이 320×240px, 5fps·64색 GIF로 변환했습니다. 실제 촬영의 시간 배율은 원본 설명에 없어 임의의 실시간·배속 수치를 붙이지 않았습니다. 환자 각막 내부 영상으로 설명하지 않습니다.
- GIF는 약 2.65MiB, 100프레임·20초입니다. 반복 경계는 시작 지점으로 돌아가며 원본의 연속 동작이 아닙니다.
- 기본 표시·멈춤은 정지 PNG이며 재생을 누를 때 GIF를 읽습니다. 상세 그림 확대 창에도 재생·멈춤 버튼을 제공합니다.
- 다른 세포 종의 영상, 임의 생성 애니메이션, 인공 보간·해상도 향상을 사용하지 않았습니다.

변환 명령은 FFmpeg의 `-ss 12 -t 20`, `fps=5`, `palettegen=max_colors=64:stats_mode=diff`, `paletteuse=dither=none:diff_mode=rectangle`, `-loop 0`을 사용했습니다. 원본 MP4는 재다운로드할 수 있고 배포에는 GIF·정지 PNG를 포함합니다.

## 임상 설명의 주요 근거

- [CDC · Clinical Overview of Acanthamoeba Keratitis](https://www.cdc.gov/acanthamoeba/hcp/clinical-overview-acanthamoeba-keratitis/index.html)
- [CDC · Acanthamoeba Keratitis](https://www.cdc.gov/acanthamoeba/about/about-acanthamoeba-keratitis.html)
- 위 실제 사진의 원 논문·캡션을 소견 확인에 사용했습니다. 치료는 전문의 평가에 따라 달라지며 고정된 자가 점안 용법을 새로 제시하지 않았습니다.

## 검증

- 빌드·검사: 52개 안내·요약·대표 카드, 임상 자산 55개·72곳 연결, 공유 주소 600개 통과.
- GIF 구조를 읽어 100개 프레임을 확인하고, 정지 PNG의 크기·해시를 함께 검사합니다. 별도 Pillow 검사로 재생 시간과 여러 프레임의 실제 형태 변화를 확인했습니다.
- 브라우저: 실제 이미지 로딩, 공초점 사진의 원본 확대, GIF 재생 시 GIF 파일 전환·멈춤 시 PNG 전환을 확인했습니다.
- 390px 휴대폰 폭: 사진·GIF에 가로 넘침과 깨진 이미지가 없고 재생·멈춤이 작동했습니다. 브라우저 콘솔 오류는 발견하지 못했습니다.
