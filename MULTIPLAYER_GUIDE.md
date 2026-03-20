# 🌐 Shadow Land — 외부 친구와 멀티플레이 가이드

> 같은 WiFi가 아닌 **인터넷 너머 친구**와 함께 플레이하는 방법입니다.

---

## 방법 1 ✅ Railway (가장 쉬움, 무료, 권장)

Railway는 이미 설정된 배포 플랫폼입니다. 한 번 배포하면 **전세계 어디서나 접속 가능**합니다.

### 배포 절차

```bash
# 1. 이미지 용량 문제 해결 (Git LFS 설정)
git lfs install
git lfs track "*.png"
git add .gitattributes

# 2. 변경사항 커밋
git add .
git commit -m "🗺️ v5.0: 24구역 확장, 신규 몬스터/기믹, Git LFS"
git push origin main
```

### Railway 접속 URL 확인
1. [railway.app](https://railway.app) → 내 프로젝트 클릭
2. **Settings** 탭 → **Domains** 섹션
3. `*.up.railway.app` URL 복사

### 친구에게 공유하기
```
🎮 Shadow Land 접속 링크:
https://[내-앱명].up.railway.app

방 ID를 서로 정하고 같은 방에 입장하면 됩니다!
예: 방 ID = "shadowgame123"
```

---

## 방법 2 🚀 ngrok (PC에서 직접 호스팅)

Railway 없이 **내 컴퓨터를 서버로** 사용하는 방법입니다.

### 설치 & 실행

```bash
# 1. ngrok 설치 (https://ngrok.com 에서 무료 가입)
# Windows:
winget install ngrok

# Mac:
brew install ngrok/ngrok/ngrok

# 2. ngrok 계정 인증
ngrok config add-authtoken [YOUR_TOKEN]

# 3. 게임 서버 시작 (shadowland 폴더에서)
cd shadowland
npm install
node server.js
# → "Server running on port 3000" 확인

# 4. 별도 터미널에서 ngrok 실행
ngrok http 3000
```

### ngrok 실행 결과
```
Session Status: online
Account: YourName (Plan: Free)
Forwarding: https://xxxx-xxx-xxx.ngrok-free.app → http://localhost:3000
```

### 친구에게 공유
```
🎮 오늘의 게임 링크:
https://xxxx-xxx-xxx.ngrok-free.app

(ngrok 무료 플랜은 매번 URL이 바뀝니다)
```

⚠️ **주의**: ngrok 무료 플랜은 8시간 제한, 컴퓨터 꺼지면 접속 불가

---

## 방법 3 💡 Cloudflare Tunnel (무료 영구)

ngrok의 영구 버전입니다.

```bash
# 1. cloudflared 설치
# https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/

# 2. 로그인
cloudflared tunnel login

# 3. 터널 생성
cloudflared tunnel create shadowland

# 4. 실행
node server.js &
cloudflared tunnel --url http://localhost:3000
```

---

## 방법 4 🏠 같은 인터넷(공유기) 사용 시

집에서 여러 명이 같은 WiFi로 플레이할 때:

```bash
# 서버 컴퓨터의 내부 IP 확인
# Windows
ipconfig
# Mac/Linux  
ifconfig | grep "inet "

# 게임 서버 시작
node server.js

# 친구 접속 주소 (같은 공유기 내)
http://[내부IP]:3000
# 예: http://192.168.0.5:3000
```

---

## 🎮 플레이 방법

### 방 만들기 & 입장
1. 위 링크로 접속
2. **닉네임 입력** (영문/한글 2~12자)
3. **방 ID 입력** — 친구들과 같은 ID 사용 (예: `dragon2024`)
4. **입장** 클릭

### 게임 시작
- 모든 플레이어 **준비 완료** 체크
- 방장(첫 입장자)이 **게임 시작** 버튼 클릭
- **최소 2명**, **최대 12명** 지원

### 역할 배정
게임 시작 시 자동으로 역할이 배정됩니다:

| 인원 | 시민 | 탱커 | 힐러 | 마피아 | 스파이 |
|------|------|------|------|--------|--------|
| 4명  | 1    | 1    | 1    | 1      | 0      |
| 6명  | 1    | 1    | 1    | 2      | 1      |
| 8명  | 2    | 1    | 1    | 2      | 2      |
| 10명 | 2    | 2    | 1    | 3      | 2      |
| 12명 | 3    | 2    | 2    | 3      | 2      |

---

## 🗺️ 지도 & 구역 (24구역)

```
[Row 0] 황금 평원 | 어둠의 숲  | 바위 언덕 | 수정 동굴 | 독 늪지  | 하늘 섬
[Row 1] 폐허 마을 | 용암 지대  | 고대 신전 | 광산 갱도 | 얼음 설원| 대나무 숲
[Row 2] 사막오아시| 어둠의 요새| 묘지      | 절벽 해안 | 수몰 유적| 화산재 황무지
[Row 3] 산 정상   | 망령 습지  | 수정동굴심| 혈월 투기장| 심연의 균열| 고룡의 둥지
```

### 특수 구역
| 구역 | 특징 |
|------|------|
| 혈월 투기장 | 공격 ×1.5, 방어 ×0.6 — 최고 공격 지형 |
| 수정 동굴 심층 | 방어 ×1.4 — 최고 방어 지형 |
| 고룡의 둥지 | 필드보스 고정 출현, 용의 알 기믹 |
| 심연의 균열 | 필드보스 출현, 공방 ×1.2 |
| 혈월 투기장 | 필드보스 출현, 극단 공격 |

---

## 🐉 몬스터 등급

| 등급 | 아이콘 | 공격력 | 보상 |
|------|-------|--------|------|
| 일반 | — | 6~13 | +2~3 |
| 엘리트 ⭐ | — | 14~18 | +4~6 |
| 중간보스 💥 | — | 20~24 | +7~8 |
| 필드보스 👑 | — | 28~40 | +9~15 |

---

## ❓ 자주 묻는 질문

**Q: 친구가 접속이 안 돼요**
- Railway: 배포 상태(Active) 확인, URL 정확히 복사했는지 확인
- ngrok: 터미널에서 ngrok이 실행 중인지 확인

**Q: 게임이 갑자기 끊겨요**
- ngrok 무료 플랜은 8시간 제한 → Railway 사용 권장
- Railway는 비활성 시 슬립 모드 → Settings에서 "Sleep" 비활성화

**Q: 같은 방에 못 들어가요**
- 방 ID가 정확히 같은지 확인 (대소문자 구분)
- 최대 12명 초과 시 입장 불가

**Q: 이미지가 안 보여요**
- Railway 첫 배포 후 1~2분 대기
- F12 → Console에서 오류 확인
