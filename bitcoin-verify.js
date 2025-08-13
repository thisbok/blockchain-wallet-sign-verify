const bitcoinMessage = require('bitcoinjs-message');

const address = "1E79uT6DWsUZitRzekeHEHUTPkWfJ1aZ1t";
const message = "This signature was requested by 1";
const signature = 'HxjnAblt+X7u7zsMg15VRMw+occkWGNLHvhwCDQS+K+beQHXCVikXaM3gNBUhhoXRnEMobT7boE9Y45H7u7Gtmo='; // base64 형식

try {
    const valid = bitcoinMessage.verify(message, address, Buffer.from(signature, 'base64'));
    console.log('✅ 검증 결과:', valid);
} catch (err) {
    console.error('❌ 오류:', err.message);
}