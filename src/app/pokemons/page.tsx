import styles from './page.module.css';
import SearchBar from '@/components/SearchBar'
type PokemonApi = { name: string; url: string };
export type Pokemon = { id: number; name: string; imageUrl:string};

function getIdFromUrl(url: string): number {
  const segments = new URL(url).pathname.split('/').filter(Boolean);
  return Number(segments.at(-1));
}

async function getPokemons(): Promise<Pokemon[]> {
  let res = null;
  try {
    res =  await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
  } catch (error) {
    throw new Error("erreur lors du fetch  : " + error)
  }
  
  const data: { results: PokemonApi[] } = await res.json();

  return data.results.map((pokemon) => ({
    id: getIdFromUrl(pokemon.url),
    name: pokemon.name,
    imageUrl: ''
  }));
}

export default async function Page() {
  const pokemons = await getPokemons();
  return (
    <main className={styles.container}>
      <h1> Gotta catch 'em all!</h1>
       <SearchBar pokemons={pokemons}/> 
    </main>
  );
}