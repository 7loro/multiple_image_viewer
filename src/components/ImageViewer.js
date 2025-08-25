import React, { useState, useCallback, useImperativeHandle, forwardRef } from 'react';
import JSZip from 'jszip';
import { toast } from 'react-toastify';

// 개별 이미지 뷰어 컴포넌트
const ImageViewer = forwardRef(({ viewerId, onImagesLoad }, ref) => {
  const [zipName, setZipName] = useState('');
  const [images, setImages] = useState([]); // { name, url }
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // 외부에서 호출할 함수들을 정의
  useImperativeHandle(ref, () => ({
    prev: () => {
      if (images.length > 0) {
        handlePrev();
      }
    },
    next: () => {
      if (images.length > 0) {
        handleNext();
      }
    },
    first: () => {
      if (images.length > 0) {
        handleFirst();
      }
    },
    last: () => {
      if (images.length > 0) {
        handleLast();
      }
    }
  }));

  // 이미지 파일 확장자 확인
  const isImageFile = (fileName) => {
    return /\.(jpe?g|png|gif|webp)$/i.test(fileName);
  };

  // 파일 드롭 처리
  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.zip')) {
      setZipName(file.name);
      const zip = await JSZip.loadAsync(file);
      const imageFiles = [];

      // ZIP 파일 내의 모든 파일을 순회
      for (const fileName in zip.files) {
        if (isImageFile(fileName)) {
          const fileData = await zip.files[fileName].async('blob');
          const url = URL.createObjectURL(fileData);
          imageFiles.push({ name: fileName, url });
        }
      }
      
      // 이미지 파일 이름순으로 정렬
      imageFiles.sort((a, b) => a.name.localeCompare(b.name));

      // 기존 이미지 URL 해제
      images.forEach(img => URL.revokeObjectURL(img.url));

      setImages(imageFiles);
      setCurrentIndex(0);
      onImagesLoad(imageFiles.length); // 이미지 총 개수 상위 컴포넌트로 전달
    }
  }, [images, onImagesLoad]);

  const handleDragEvents = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = (e) => {
    handleDragEvents(e);
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    handleDragEvents(e);
    setIsDragging(false);
  };

  // 개별 컨트롤러
  const handlePrev = () => {
    if (currentIndex === 0) {
      toast.info('첫 페이지입니다.');
      return;
    }
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentIndex >= images.length - 1) {
      toast.info('마지막 페이지입니다.');
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const handleFirst = () => {
    setCurrentIndex(0);
  };

  const handleLast = () => {
    setCurrentIndex(images.length - 1);
  };

  const currentImage = images[currentIndex];

  return (
    <div
      className={`image-viewer shadow-sm ${isDragging ? 'dragging-over' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragEvents}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
    >
      {images.length === 0 ? (
        <div className="drop-prompt">
          <h3>뷰어 #{viewerId}</h3>
          <p>이곳에 ZIP 파일을 드래그 앤 드롭하세요.</p>
        </div>
      ) : (
        <>
          <div className="viewer-info">
            <strong>파일:</strong> {zipName}<br />
            <strong>페이지:</strong> {currentIndex + 1} / {images.length}<br />
            <strong>이미지:</strong> {currentImage?.name}
          </div>
          <div className="image-display-area">
            <img src={currentImage?.url} alt={currentImage?.name} />
          </div>
          <div className="viewer-controls">
            <div className="btn-group">
              <button className="btn btn-secondary" onClick={handleLast}>마지막</button>
              <button className="btn btn-secondary" onClick={handlePrev}>이전</button>
              <button className="btn btn-secondary" onClick={handleNext}>다음</button>
              <button className="btn btn-secondary" onClick={handleFirst}>처음</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
});

export default ImageViewer;
