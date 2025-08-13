async function connectSolflare() {
    if (!window.solflare || !window.solflare.isSolflare) {
        throw new Error("Solflare 지갑이 설치되어 있지 않습니다.");
    }

    try {
        // 연결 요청
        await window.solflare.connect();

        // 연결 후 publicKey 확인
        const publicKey = window.solflare.publicKey;
        if (!publicKey) {
            throw new Error("지갑 연결이 승인되지 않았습니다.");
        }

        console.log("지갑 주소:", publicKey.toString());
        return publicKey;
    } catch (err) {
        console.error("❌ 지갑 연결 실패:", err);
        throw err;
    }
}

async function signMessageSolflare(message) {
    if (!window.solflare || !window.solflare.signMessage) {
        throw new Error("Solflare 지갑에서 서명 기능을 지원하지 않습니다.");
    }

    const encodedMessage = new TextEncoder().encode(message);

    // 3. 서명 요청
    const {
        signature
    } = await window.solflare.signMessage(encodedMessage, "utf8");
    console.log(`signature`, signature)
    const signatureString = btoa(String.fromCharCode(...signature));
    console.log(`btoa signature`, signatureString)
    return signatureString;
}

// 3. 실행 예시
(async () => {
    try {
        // 연결 요청
        await window.solflare.connect();

        // 연결 후 publicKey 확인
        const publicKey = window.solflare.publicKey;
        if (!publicKey) {
            throw new Error("지갑 연결이 승인되지 않았습니다.");
        }

        console.log("지갑 주소:", publicKey.toString());

        const message = "This signature was requested by 1";
        await signMessageSolflare(message);
    } catch (err) {
        console.error("실행 중 오류:", err);
    }
})();