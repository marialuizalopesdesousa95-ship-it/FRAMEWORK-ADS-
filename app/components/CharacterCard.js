export default function CharacterCard({ personagem }) {
  return (
    <div className="card">
      <img
        src={personagem.image}
        alt={personagem.name}
      />

      <h2>{personagem.name}</h2>

      <p>Status: {personagem.status}</p>

      <p>Espécie: {personagem.species}</p>

      <p>Gênero: {personagem.gender}</p>

    </div>
  );
}