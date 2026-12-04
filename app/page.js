"use client";

import { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard";

const url = "https://rickandmortyapi.com/api/character";

export default function Home() {
  const [personagens, setPersonagens] = useState([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const buscarPersonagens = async () => {
      const resposta = await fetch(url);
      const dados = await resposta.json();
      setPersonagens(dados.results);
    };

    buscarPersonagens();
  }, []);

  const buscarPorNome = async () => {
    const nome = encodeURIComponent(busca.trim());

    const resposta = await fetch(
      `${url}/?name=${nome}`
    );

    if (!resposta.ok) {
      setPersonagens([]);
      return;
    }

    const dados = await resposta.json();
    setPersonagens(dados.results);
  };

  return (
    <main>
      <h1>Personagens de Rick and Morty</h1>

      <input
        type="text"
        placeholder="Digite um nome"
        value={busca}
        onChange={(evento) =>
          setBusca(evento.target.value)
        }
      />

      <button onClick={buscarPorNome}>
        Buscar
      </button>

      {personagens.map((personagem) => (
        <CharacterCard
          key={personagem.id}
          personagem={personagem}
        />
      ))}
    </main>
  );
};