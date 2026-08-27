import { useCallback, useEffect, useState } from 'react';
import DropZone from '../components/DropZone';
import AssetCard from '../components/AssetCard';
import ShareModal from '../components/ShareModal';
import { fetchAssets, uploadAsset, deleteAsset, createShareLink } from '../utils/api';
import './Library.css';

function Library() {
  const [assets, setAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeLink, setActiveLink] = useState(null);

  const loadAssets = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchAssets();
      setAssets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const handleFiles = useCallback(
    async (files) => {
      try {
        await Promise.all(files.map((file) => uploadAsset(file)));
        await loadAssets();
      } catch (err) {
        setError(err.message);
      }
    },
    [loadAssets]
  );

  const handleShare = useCallback(async (asset) => {
    try {
      const link = await createShareLink(asset.id);
      setActiveLink(link);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const handleDelete = useCallback(async (asset) => {
    try {
      await deleteAsset(asset.id);
      setAssets((prev) => prev.filter((a) => a.id !== asset.id));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="wordmark">Aperture</span>
        <span className="tagline">assets in focus</span>
      </header>

      <DropZone onFiles={handleFiles} />

      {error && <p className="library__error">{error}</p>}

      {isLoading ? (
        <p className="library__status">Loading assets…</p>
      ) : assets.length === 0 ? (
        <p className="library__status">Nothing here yet. Drop something in to get started.</p>
      ) : (
        <div className="library__grid">
          {assets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} onShare={handleShare} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <ShareModal link={activeLink} onClose={() => setActiveLink(null)} />
    </div>
  );
}

export default Library;
