(async () => {
    if (!window.tokenpocket) {
        console.error("❌ 토큰포켓 지갑이 존재하지 않습니다.");
        return;
    }

    try {
        // // 1. Tron 지갑 연결
        const res = await window.tokenpocket.tron.request({
            method: 'eth_requestAccounts'
        })
        console.log(`res`, res)
        const tronWeb = window.tokenpocket.tronWeb;
        // TronLink에 연결 (자동 연결된 경우 생략 가능)
        const address = tronWeb.defaultAddress.base58;
        console.log("지갑 주소:", address);
        // 2. 서명할 메시지
        const message = "This signature was requested by 1";
        const hexMessage = new TextEncoder().encode(message);
        // 3. OKX Tron 서명 요청
        const signature = await tronWeb.trx.signMessageV2(message);

        console.log("✅ 서명 성공:");
        console.log(JSON.stringify({
            address,
            message,
            signature
        }, null, 2));

        console.log(`hexMessage`, hexMessage)
        const base58Address = await tronWeb.trx.verifyMessageV2(message, signature);
        console.log(`recoverAddress`, base58Address)
    } catch (err) {
        console.error("서명 오류:", err.message || err);
    }
})();