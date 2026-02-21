import http from 'k6/http';
import { sleep, check } from 'k6';

// 테스트 설정: 10초 동안 100명의 가상 사용자가 동시에 접속
export const options = {
  vus: 100,
  duration: '10s',
};

export default function () {
  const url = 'http://localhost:8000';
  const res = http.get(url);

  // 응답 상태가 200인지 확인
  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  // 실제 사용자 패턴 모사를 위해 약간의 대기 (선택 사항)
  // sleep(1); 
}
