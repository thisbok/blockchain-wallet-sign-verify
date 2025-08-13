import {
    default as nacl
} from 'tweetnacl';
import {
    default as bs58
} from 'bs58';
try {
    const pubkeyStr = "2YbabquzLBB9PWZ5Ba61MZQoHMQcWxysKPDtrSC6jJsQ";
    const signatureBase64 = "pjbI14ASpctHGM+Q+aWoewOK8f6KBibIvNaz/EvZ6bdV+0fQLMOyIeWS7bmzv39sIDx+cXiPOcbJOLFQb1rmDQ==";
    const message = "This signature was requested by 1";

    // 변환
    const pubkey = bs58.decode(pubkeyStr);
    console.log("📎 Uint8Array Length:", pubkey.length); // ✅ 반드시 32
    const signature = Uint8Array.from(atob(signatureBase64), c => c.charCodeAt(0)); // Base64 → Uint8Array
    const encodedMessage = new TextEncoder().encode(message); // 문자열 → Uint8Array

    console.log(`pubkey`, pubkey);
    console.log(`signature`, signature);
    console.log(`encodedMessage`, encodedMessage);

    // 검증
    const isValid = nacl.sign.detached.verify(encodedMessage, signature, pubkey);
    console.log("✅ 서명 검증 결과:", isValid);
} catch (e) {
    console.error("❌ 오류 발생:", e.message || e);
}