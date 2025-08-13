(async () => {
    try {
        const message = "This signature was requested by 1";
        const signature = '0xd7054da7510c7964ffdf344d18fe5e7d3c31bf0a81aa1c513f7c150539e03d713606d455748f1c511726daf74f27c899c5ffb99efa88f0996777d3fd918dedbf1b'
        const base58Address = await tronWeb.trx.verifyMessageV2(message, signature);
        console.log(`recoverAddress`, base58Address)
    } catch (err) {
        console.error("서명 오류:", err.message || err);
    }
})();