import './AssetCard.css';

function AssetCard({ asset, onShare, onDelete }) {
  return (
    <div className="asset-card">
      <div className="asset-card__thumb">
        <img src={`/uploads/${asset.filename}`} alt={asset.original_name} loading="lazy" />
      </div>
      <div className="asset-card__meta">
        <p className="asset-card__name" title={asset.original_name}>
          {asset.original_name}
        </p>
        {asset.tags?.length > 0 && (
          <ul className="asset-card__tags">
            {asset.tags.map((tag) => (
              <li key={tag.id} className="asset-card__tag">
                {tag.name}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="asset-card__actions">
        <button type="button" onClick={() => onShare(asset)} className="asset-card__action">
          Share
        </button>
        <button
          type="button"
          onClick={() => onDelete(asset)}
          className="asset-card__action asset-card__action--danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default AssetCard;
