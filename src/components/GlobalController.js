import React from 'react';

// 두 뷰어를 동시에 제어하는 글로벌 컨트롤러 컴포넌트
const GlobalController = ({ onPrev, onNext, onFirst, onLast }) => {
  return (
    <div className="global-controller shadow-sm">
      <h5 className="mb-0 me-3">글로벌 컨트롤러</h5>
      <div className="btn-group">
        <button className="btn btn-primary" onClick={onLast}>마지막 (W)</button>
        <button className="btn btn-primary" onClick={onNext}>
          다음 (D)
        </button>
        <button className="btn btn-primary" onClick={onPrev}>
          이전 (S)
        </button>
        <button className="btn btn-primary" onClick={onFirst}>처음 (Q)</button>
      </div>
    </div>
  );
};

export default GlobalController;
