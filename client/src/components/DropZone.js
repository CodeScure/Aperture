import { useCallback, useRef, useState } from 'react';
import './DropZone.css';

/**
 * The signature moment of Aperture: a target that stays quiet until
 * something is dragged over the window, then opens to receive it.
 * Also works as a conventional file picker for keyboard/click users.
 */
function DropZone({ onFiles }) {
  const [isActive, setIsActive] = useState(false);
  const dragCounter = useRef(0);
  const inputRef = useRef(null);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    dragCounter.current += 1;
    setIsActive(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    dragCounter.current -= 1;
    if (dragCounter.current <= 0) {
      dragCounter.current = 0;
      setIsActive(false);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      dragCounter.current = 0;
      setIsActive(false);
      const files = Array.from(e.dataTransfer.files || []);
      if (files.length) onFiles(files);
    },
    [onFiles]
  );

  const handlePick = useCallback(
    (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length) onFiles(files);
      e.target.value = '';
    },
    [onFiles]
  );

  return (
    <div
      className={`dropzone ${isActive ? 'dropzone--active' : ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
      aria-label="Drop assets here, or click to browse"
    >
      <div className="dropzone__ring" aria-hidden="true" />
      <p className="dropzone__label">
        {isActive ? 'Release to add' : 'Drop assets here'}
      </p>
      <p className="dropzone__hint">or click to browse</p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
        onChange={handlePick}
        hidden
      />
    </div>
  );
}

export default DropZone;
