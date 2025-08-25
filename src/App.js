import React, { useRef, useEffect, useCallback } from 'react';
import ImageViewer from './components/ImageViewer';
import GlobalController from './components/GlobalController';
import './App.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  // 각 이미지 뷰어 컴포넌트에 대한 참조 생성
  const viewer1Ref = useRef(null);
  const viewer2Ref = useRef(null);

  // 글로벌 컨트롤러가 호출할 함수
  const handleGlobalPrev = useCallback(() => {
    viewer1Ref.current?.prev();
    viewer2Ref.current?.prev();
  }, []);

  const handleGlobalNext = useCallback(() => {
    viewer1Ref.current?.next();
    viewer2Ref.current?.next();
  }, []);

  const handleGlobalFirst = useCallback(() => {
    viewer1Ref.current?.first();
    viewer2Ref.current?.first();
  }, []);

  const handleGlobalLast = useCallback(() => {
    viewer1Ref.current?.last();
    viewer2Ref.current?.last();
  }, []);

  // 키보드 단축키 처리
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key.toLowerCase()) {
        case 'q':
          handleGlobalFirst();
          break;
        case 'w':
          handleGlobalLast();
          break;
        case 's':
          handleGlobalPrev();
          break;
        case 'd':
          handleGlobalNext();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // 컴포넌트 언마운트 시 이벤트 리스너 제거
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleGlobalPrev, handleGlobalNext, handleGlobalFirst, handleGlobalLast]); // 의존성 배열에 핸들러 함수 추가

  // 이미지 로드 시 콘솔에 총 이미지 개수 출력 (디버깅/확인용)
  const handleImagesLoad = (viewerId, count) => {
    console.log(`뷰어 ${viewerId}에 총 ${count}개의 이미지가 로드되었습니다.`);
  };

  return (
    <div className="app-container">
      <h1 className="text-center mb-4">다중 이미지 뷰어</h1>
      <div className="viewers-container">
        <ImageViewer 
          ref={viewer1Ref} 
          viewerId={1} 
          onImagesLoad={(count) => handleImagesLoad(1, count)} 
        />
        <ImageViewer 
          ref={viewer2Ref} 
          viewerId={2} 
          onImagesLoad={(count) => handleImagesLoad(2, count)} 
        />
      </div>
      <GlobalController 
        onPrev={handleGlobalPrev} 
        onNext={handleGlobalNext}
        onFirst={handleGlobalFirst}
        onLast={handleGlobalLast}
      />
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default App;