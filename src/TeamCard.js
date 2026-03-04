function TeamCard({ school, name, city, state }) {
  return (
    <div className="team-card">
      <h2>{school}</h2>
      <p><strong>Mascot:</strong> {name}</p>
      <p><strong>Location:</strong> {city}, {state}</p>
    </div>
  );
}

export default TeamCard;
