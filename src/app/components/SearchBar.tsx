'use client';

import { useState } from 'react';
import styles from './pokemonSearch.module.css';

type Pokemon = { id: number; name: string };

export default function PokemonSearch({ pokemons }: { pokemons: Pokemon[] }) {
  const [query, setQuery] = useState('');

  
  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Rechercher un Pokémon..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles.searchInput}
      />

      {filteredPokemons.length === 0 ? (
        <p className={styles.empty}>Aucun Pokémon trouvé pour « {query} ».</p>
      ) : (
        <ul className={styles.grid}>
          {filteredPokemons.map((pokemon) => (
            <li key={pokemon.name} className={styles.card}>
              {pokemon.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
