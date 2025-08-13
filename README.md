# 블록체인 멀티지갑 서명 모듈 개요

본 프로젝트는 다양한 블록체인 네트워크(Bitcoin, Ethereum, Solana, Tron)와 브라우저 지갑 확장 프로그램을 이용해  
메시지/트랜잭션을 서명·검증하는 자바스크립트 예제입니다. 아래는 각 소스 파일의 역할과 대응 체인 설명입니다.

---

## 📂 파일별 설명

### **Bitcoin**

- **`bitcoin-sign.js`**  
  Bitcoin 네트워크에서 메시지 또는 트랜잭션을 서명하는 모듈.  
  (_예상 의존성: `bitcoinjs-lib`, 필요 시 `bitcoinjs-message`_)

- **`bitcoin-verify.js`**  
  Bitcoin 서명의 유효성을 검증하는 모듈(원문 메시지·서명·공개키로 검증).

---

### **Ethereum (EVM)**

- **`eth-sign.js`**  
  MetaMask 등 EVM 지갑에서 메시지/트랜잭션을 서명하는 모듈.  
  `window.ethereum` 기반으로 `personal_sign`, `eth_signTypedData_v4` 등 지원.

---

### **Solana**

- **`solana-sign-Solflare.js`**  
  **Solflare** 확장 지갑 전용 메시지/트랜잭션 서명 모듈 (`window.solflare` 사용).

- **`solana-sign-okx.js`**  
  **OKX Wallet**의 Solana 계정으로 메시지/트랜잭션을 서명하는 모듈  
  (OKX의 inpage provider 감지 후 Solana 서명 API 호출).

- **`solana-verify-okx.js`**  
  OKX Wallet(Solana)에서 생성된 서명의 유효성을 검증하는 모듈  
  (`tweetnacl` 등을 사용하여 공개키·메시지·서명 검증).

---

### **Tron**

- **`tron-sign-okx.js`**  
  **OKX Wallet**에서 Tron 네트워크 메시지/트랜잭션 서명 모듈 (`window.okxwallet`/`tronWeb` 등).

- **`tron-sign-tokenpocket.js`**  
  **TokenPocket** 지갑에서 Tron 메시지/트랜잭션 서명 모듈.

- **`tron-sign-tronlink.js`**  
  **TronLink** 지갑에서 Tron 메시지/트랜잭션 서명 모듈 (`window.tronWeb` 사용).

- **`tron-verify-okx.js`**  
  OKX Wallet(Tron)에서 생성된 서명 검증 모듈(메시지·서명·공개키 검증).

---

## 📝 참고

- 각 모듈은 **브라우저 환경**에서 동작하며, 대응 지갑(확장 프로그램) 설치가 필요합니다.
- 실제 트랜잭션 전송은 각 체인/지갑의 RPC 또는 in-page API를 통해 확장 가능합니다.
- 서명 검증 시 체인별 인코딩(Base58/Hex/Base64)과 서명 스킴(Ed25519/ECDSA/secp256k1)을 정확히 맞춰야 합니다.
