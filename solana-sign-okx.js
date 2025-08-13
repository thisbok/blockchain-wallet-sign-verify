(async () => {
    if (!window.okxwallet?.solana?.signMessage) {
        console.error("❌ OKX Wallet Solana 기능이 없습니다.");
        return;
    }

    try {
        // 1. 연결 요청
        const res = await window.okxwallet.solana.connect();
        const address = res.publicKey
        console.log("✅ 연결된 지갑 주소:", address);
        console.log("📎 Uint8Array Length:", res.publicKey.length); // ✅ 반드시 32
        // 2. 서명할 메시지
        const message = "This signature was requested by 1";
        const encodedMessage = new TextEncoder().encode(message);

        // 3. 서명 요청
        const {
            signature
        } = await window.okxwallet.solana.signMessage(encodedMessage, "utf8");
        console.log(`signature`, signature)
        const signatureString = btoa(String.fromCharCode(...signature));
        console.log(JSON.stringify({
            message,
            address,
            signatureString
        }, null, 2));
    } catch (e) {
        console.error("오류 발생:", e.message || e);
    }
})();