# 🎮 my-arcade — 코딩 탐험가의 작품 모음

Claude와 함께 만든, 브라우저에서 바로 돌아가는 게임과 3D 작품 포트폴리오입니다.
설치 없이 HTML 파일만으로 동작합니다.

**▶ 바로 플레이하기: https://sungtaekim.github.io/my-arcade/**

## 대표 작품

| 작품 | 종류 | 조작 |
|---|---|---|
| [은하 방어대 3D](https://sungtaekim.github.io/my-arcade/my-arcade/game.html) | 3D 슈팅 게임 | ← → 이동 · Space 발사 · Z 무기 전환 · P 일시정지 |
| [우리 집 3D 둘러보기](https://sungtaekim.github.io/my-arcade/my-arcade/home-3d.html) | 3D 공간 둘러보기 | 드래그 회전 · 휠 확대/축소 · 방 버튼 이동 |
| [섬 미니 RPG](https://sungtaekim.github.io/my-arcade/3d실습/world.html) (제작 중) | 3D 미니 RPG | WASD 이동 · Shift 달리기 · 드래그 카메라 |

## 그 밖의 작품

- [이번 주 일정 3D 막대그래프](https://sungtaekim.github.io/my-arcade/calendar-3d.html)
- [벽돌깨기](https://sungtaekim.github.io/my-arcade/my-arcade/breakout.html)
- [스네이크](https://sungtaekim.github.io/my-arcade/my-arcade/snake.html)
- [은하 방어대 (2D)](https://sungtaekim.github.io/my-arcade/my-arcade/shooter-2d.html)
- [동네 공원 산책](https://sungtaekim.github.io/my-arcade/my-arcade/index.html)

## 폴더 구성

```
index.html      포트폴리오 첫 화면 (작품 카드 + 방명록)
style.css       포트폴리오 전용 스타일
script.js       방명록 기능 (브라우저 localStorage에 저장)
common.css      모든 페이지가 함께 쓰는 색과 상단 메뉴
calendar-3d.html
my-arcade/      게임 모음 (은하 방어대 3D, 우리 집 3D, 벽돌깨기, 스네이크 등)
3d실습/         섬 미니 RPG (lib/three.min.js 포함)
first-test/     첫 실습 페이지
sample/         달력 예제
```

## 내 컴퓨터에서 실행하기

`index.html`을 더블클릭하면 브라우저에서 열립니다.

- 은하 방어대 3D, 우리 집 3D, 동네 공원 산책은 3D 라이브러리(Three.js)를 인터넷에서 불러오므로 **인터넷 연결이 필요**합니다.
- 방명록 글은 방문한 사람 각자의 브라우저에만 저장되어, 다른 사람에게는 보이지 않습니다.

## 사용 기술

HTML · CSS · JavaScript · [Three.js](https://threejs.org/)
