(async () => {
    if (!window.tronLink || !window.tronLink.tronWeb) {
        console.error("❌ 지갑이 연결되어 있지 않습니다.");
        return;
    }

    try {
        // // 1. Tron 지갑 연결
        // const res = await window.tronLink.request({
        //     method: 'tron_requestAccounts'
        // });
        // if (res.code !== 200) {
        //     console.error("❌ OKX Tron 지갑이 연결되어 있지 않습니다.");
        //     return;
        // }
        const tronWeb = window.tronLink.tronWeb;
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