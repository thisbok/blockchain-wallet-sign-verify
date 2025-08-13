(async () => {
  // 1. MetaMask 설치 여부 확인
  if (typeof window.ethereum === 'undefined') {
    console.error('MetaMask가 설치되어 있지 않습니다.');
    return;
  }

  try {
    // 2. 사용자 지갑 연결 (eth_requestAccounts)
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });
    const account = accounts[0];
    console.log('지갑 주소:', account);

    // 3. 서명할 메시지 입력 (원하는 내용으로 수정 가능)
    const message = "This signature was requested by 1";

    // 4. personal_sign 메소드로 서명 요청
    const signature = await window.ethereum.request({
      method: 'personal_sign',
      params: [message, account],
    });

    console.log('서명 값:', signature);

    // 추가: 백엔드 검증용으로 메시지/지갑주소/서명 값 모두 출력
    console.log('서명 데이터:', {
      account,
      message,
      signature,
    });
  } catch (err) {
    console.error('서명 요청 실패:', err.message || err);
  }
})();