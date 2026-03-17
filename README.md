## ⚙️ 사전 준비 사항 (Prerequisites)

프로젝트 폴더에서 아래 명령어를 통해 Node.js 환경을 초기화하고 `ethers.js` 라이브러리를 설치해야 합니다.

```bash
npm init -y
npm install ethers
```

## 📝 실습 진행 과정

### 1단계: 메타마스크에 테스트넷 추가
메타마스크 지갑에 다음 세 가지 테스트 네트워크를 설정했습니다.

- Sepolia: 이더리움 공식 테스트넷 (https://rpc.sepolia.org, 체인 ID: 11155111)
- Base Sepolia: 코인베이스의 L2 네트워크 (https://sepolia.base.org, 체인 ID: 84532)
- Giwa Sepolia: 업비트/두나무의 L2 네트워크 (https://sepolia-rpc.giwa.io, 체인 ID: 91342)

### 2단계: 테스트넷 ETH 획득
트랜잭션 가스비로 사용할 Sepolia ETH를 테스트넷 파우셋(Faucet)에서 획득했습니다.

### 3단계: 다른 지갑으로 ETH 전송하기
Sepolia 네트워크에서 다른 지갑 주소(친구 또는 본인의 부계정)로 0.01 ETH를 전송하고, 해당 트랜잭션 해시(TxHash)를 블록 익스플로러에서 확보했습니다.

### 4단계: 전송 내역 조회 스크립트 작성 (get_transfer.js)
ethers.js를 사용하여 Sepolia 블록체인에서 특정 트랜잭션의 상세 정보(Nonce, 수신자, 전송 금액)를 읽어오는 스크립트입니다.

실행 방법:

```bash
node get_transfer.js
```
### 5단계: Base Sepolia 브릿지 이용 및 조회 (get_bridge.js)
Superbridge를 이용하여 Base Sepolia에서 Sepolia로 ETH를 출금(Withdraw)하는 트랜잭션을 발생시켰습니다. (옵티미스틱 롤업 특성상 실제 출금 완료까지는 7일의 대기 시간이 소요되지만, 출금을 시작한 트랜잭션 기록은 즉시 확인 가능합니다.) Base Sepolia 익스플로러에서 확인한 해시값을 바탕으로 브릿지 내역을 조회하는 스크립트입니다.

실행 방법:

```bash
node get_bridge.js
```

### 🔍 트랜잭션 ID (TxHash) 수정하는 방법
실습 코드를 본인의 트랜잭션 기록에 맞게 테스트하려면, 스크립트 파일 내에 있는 트랜잭션 ID(해시값)를 직접 변경해주어야 합니다.

#### get_transfer.js 수정하기
get_transfer.js 파일을 엽니다.

상단에 있는 txHash 변수의 값을 본인이 3단계에서 발생시킨 Sepolia 트랜잭션 해시로 교체합니다.

```javascript
// 수정 전
const txHash = "YOUR_TRANSACTION_HASH_HERE";

// 수정 후 (예시)
const txHash = "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef";
```

#### get_bridge.js 수정하기
get_bridge.js 파일을 엽니다.

상단에 있는 bridgeTxHash 변수의 값을 본인이 5단계에서 발생시킨 Base Sepolia 브릿지 트랜잭션 해시로 교체합니다.

```javascript
// 수정 전
const bridgeTxHash = "YOUR_BRIDGE_TX_HASH_HERE";

// 수정 후 (예시)
const bridgeTxHash = "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890";
```

주의사항: 트랜잭션 해시값은 반드시 양쪽에 따옴표(") 또는 작은따옴표(')를 붙여 문자열(String) 형태로 입력해야 합니다.
