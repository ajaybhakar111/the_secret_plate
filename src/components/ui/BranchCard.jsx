export default function BranchCard({ branch, showMap = false }) {
  const query = encodeURIComponent(`The Secret Plate, ${branch.address}`);

  return (
    <article className="card">
      {showMap && (
        <iframe className="map" title={`Map of ${branch.name}`} loading="lazy"
          src={`https://www.google.com/maps?q=${query}&output=embed`} />
      )}
      <div className="card-body">
        <h3>{branch.name}</h3>
        <p>{branch.address}</p>
        {branch.hours && <p>{branch.hours}</p>}
        <div className="actions">
          <a className="btn" target="_blank" rel="noreferrer"
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}>Directions</a>
          {branch.phone && <a className="btn outline" href={`tel:${branch.phone}`}>Call</a>}
        </div>
      </div>
    </article>
  );
}