import { useState } from 'react';
import './ShareModal.css';

function ShareModal({ link, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!link) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(link.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="share-modal__backdrop" onClick={onClose}>
      <div className="share-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="share-modal__title">Link ready</h2>
        <p className="share-modal__hint">Anyone with this link can view the asset. No account needed.</p>
        <div className="share-modal__row">
          <input readOnly value={link.url} className="share-modal__input" onFocus={(e) => e.target.select()} />
          <button type="button" onClick={handleCopy} className="share-modal__copy">
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <button type="button" onClick={onClose} className="share-modal__close">
          Done
        </button>
      </div>
    </div>
  );
}

export default ShareModal;
