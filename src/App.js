import './App.css';
import Ballpit from './Ballpit';

function App() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      background: '#FFFEF5'
    }}>
      <Ballpit
        count={30}
        gravity={0.5}
        friction={0.9975}
        wallBounce={0.95}
        //followCursor={true}
        colors={[
          0xFDBCB4,  // 살구색
          0xFFB6D9,  // 연분홍
          0xE6D7E6,  // 연자주색
          0xFFC0CB,  // 핑크색
          0xFFB6C1,  // 라이트 핑크
          0xE6E6FA,  // 라벤더
          0xFFFFFF,  // 흰색
          0xFFCCCB,  // 연 복숭아색
          0xDDA0DD,  // 자주색
          0xFFFACD   // 연 크림색
        ]}
        labels={[
          '김민수', '이서연', '박지훈', '최유진', '정재현',
          '강하늘', '윤서준', '임지우', '한소희', '오승호',
          '신예은', '송민재', '조다은', '홍준영', '배수진',
          '권도윤', '안태희', '양시우', '서연우', '노지민',
          '문현우', '곽은비', '진아름', '황서영', '백준혁',
          '석민지', '남도현', '탁소연', '천지훈', '성유리'
        ]}
      />
    </div>
  );
}

export default App;
