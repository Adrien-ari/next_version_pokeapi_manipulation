import PokemonProfile from "@/components/PokemonProfile";

type PageProps = {
    params: Promise<{
        name: string;
    }>;
};

interface PokemonAbility {
    ability: {
        name: string;
        url: string;
    };
    is_hidden: boolean;
    slot: number;
}

interface PokemonType {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

interface Pokemon {
    abilities: PokemonAbility[];
}
const PokemonDetailsPage = async ({ params }: PageProps) => {
    const { name } = await params;

    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
    );

    const pokemon = await response.json();

    const mainImage =
        pokemon.sprites.other["official-artwork"].front_default;

    const profiles = [
        { label: "Front", url: pokemon.sprites.front_default },
        { label: "Back", url: pokemon.sprites.back_default },
        { label: "Shiny", url: pokemon.sprites.front_shiny },
        { label: "Back Shiny", url: pokemon.sprites.back_shiny },
    ].filter((profile) => profile.url !== null);

    return (
        <main>
            <PokemonProfile
                name={pokemon.name}
                id={pokemon.id}
                mainImage={mainImage}
                profiles={profiles}
                types={pokemon.types.map((t:PokemonType) => t.type.name)}
                height={pokemon.height}
                weight={pokemon.weight}
                abilities={pokemon.abilities.map((a: PokemonAbility) => a.ability.name)}
            />
        </main>
    );
};

export default PokemonDetailsPage;