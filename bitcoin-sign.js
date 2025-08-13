(async () => {
    const accounts = await window.okxwallet.bitcoin.requestAccounts();
    console.log(`accounts`, accounts)
    const address = accounts[0];
    const message = "This signature was requested by 1";
    const signature = await window.okxwallet.bitcoin.signMessage(message, 'ecdsa');
    console.log('서명 결과:', signature); // base64 또는 hex 문자열
})();