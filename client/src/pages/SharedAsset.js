import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchSharedAsset } from '../utils/api';
import './SharedAsset.css';

function SharedAsset() {
  const { token } = useParams();
  const [asset, setAsset] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSharedAsset(token)
      .then(setAsset)
      .catch((err) => setError(err.message));
  }, [token]);

  if (error) {
    return (
      <div className="shared-asset shared-asset--empty">
        <p>{error}</p>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="shared-asset shared-asset--empty">
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="shared-asset">
      <img src={`/uploads/${asset.filename}`} alt={asset.original_name} className="shared-asset__image" />
      <p className="shared-asset__caption">{asset.original_name}</p>
    </div>
  );
}

export default SharedAsset;
