'use client';
import { useState } from 'react';
import styles from './css/pokemonSearch.module.css';
import { PokeCard } from './PokeCard';
import { Pokemon } from '@/pokemons/page';
import Link from 'next/link';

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
        <p className={styles.empty}>Aucun Pokémon trouvé pour <span>« {query} ».</span></p>
      ) : (
        <ul className={styles.grid}>
          {filteredPokemons.map(({ id, name }) => (
            <Link href={`/pokemon/${name.toLowerCase()}`}>
              <PokeCard id={id} name={name} imageUrl={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`} />
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}
