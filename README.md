# Equations Finally Took Shape

수식은 끝내 모습을 드러냈다. — 코와와의 3D 공식 홈페이지.

브라우저에서 바로 열리는 정적 페이지입니다. 빌드 과정 없이 `index.html` 하나로 동작하고,
공식 장면은 모두 캔버스 위에서 직접 계산해 그립니다. 외부 라이브러리나 CDN을 쓰지 않습니다.

- 주소: <https://cowawa.github.io/>
- 인스타그램: [@cowawa_](https://www.instagram.com/cowawa_/)

## 들어 있는 것

| | 수 |
| --- | --- |
| 공식 | 180개 (`catalog.js`) |
| 컬렉션(주제) | 24개 |
| 인터랙티브 3D 모델 | 26개 (`visuals.js`) |
| 손으로 만든 대표 장면 | 8개 (`index.html` 안의 `SCENES`) |

`catalog.js`와 `visuals.js`는 인스타그램 바이오 링크의 공식집
(`equations-finally-took-shapes.y-00niverse.chatgpt.site`)에 있던 것을 그대로 가져와
이 사이트 안에서 스스로 동작하도록 둔 파일입니다. 공식·컬렉션·3D 모델을 고칠 때는 이 두 파일을 고치면
화면(개수·필터·모델)이 자동으로 따라갑니다.

## 보는 법

- 3D 화면을 **끌면** 회전, **꼬집거나 휠**하면 확대·축소됩니다. (터치 화면에서는 세로로 밀면 페이지가 스크롤됩니다.)
- 오른쪽 아래 `⟲` 는 시점 초기화, 그 위 `❙❙` 는 움직임 정지/재생.
- 슬라이더를 움직이면 그림과 `LIVE CALCULATION` 수치가 바로 따라갑니다. 3D 모델은 `3D / 2D` 로 시점을 바꿀 수 있습니다.
- **SIGNATURE SCENES**: 손으로 만든 여덟 장면(가우스 법칙·전기쌍극자·외적·로런츠 힘·이변량 정규분포·정상파·리사주 곡선·정사영).
- **FORMULA LIBRARY**: 180개 전체. 과목 칩·컬렉션 선택·검색·`3D 모델만` 으로 좁히고, 카드를 누르면 위 화면에서 바로 열립니다.
- 주소 뒤에 `#f=08-3`(공식) 또는 `#s=dipole`(대표 장면)을 붙이면 그 화면으로 바로 열립니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 화면·스타일·대표 장면 8개 렌더러·라이브러리 UI |
| `catalog.js` | `window.CATALOG` — 컬렉션 24개, 공식 180개, 릴스 설명 8개 |
| `visuals.js` | `window.LAB_CONFIG` · `window.VisualLab` — 26개 모델의 캔버스 렌더러 |

## GitHub Pages

`main` 브랜치 루트를 그대로 올리면 됩니다. 저장소 Settings → Pages → Source 가
`Deploy from a branch` / `main` / `(root)` 로 되어 있고, 푸시하면 몇십 초 뒤 반영됩니다.
