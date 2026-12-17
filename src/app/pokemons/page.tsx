import Image from 'next/image';
import styles from './page.module.css';
import SearchBar from '@/components/SearchBar'
type PokemonApi = { name: string; url: string };
type Pokemon = { id: number; name: string };


function getIdFromUrl(url: string): number {
  const segments = new URL(url).pathname.split('/').filter(Boolean);
  return Number(segments.at(-1));
}

async function getPokemons(): Promise<Pokemon[]> {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
  if (!res.ok) throw new Error('Impossible de charger les Pokémon');
  const data: { results: PokemonApi[] } = await res.json();

  return data.results.map((pokemon) => ({
    id: getIdFromUrl(pokemon.url),
    name: pokemon.name,
  }));
}

export default async function Page() {
  const pokemons = await getPokemons();
  return (
    <main className={styles.container}>
      <h1>100 Pokémon</h1>
       <SearchBar pokemons={pokemons}/> 
      <ul className={styles.grille}>
        {pokemons.map(({ id, name }) => (
          <li key={id} className={styles.carte}>
            <Image
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
              alt={name}
              width={96}
              height={96}
            />
            <p className={styles.nom}>#{id} {name}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}