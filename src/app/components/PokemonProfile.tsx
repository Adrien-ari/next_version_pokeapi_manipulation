"use client";

import { useState } from "react";
import Image from "next/image";
import PokeDetail from "./PokeDetail";
import styles from "./css/pokemonProfile.module.css";

interface PokemonProfileProps {
    name: string;
    id: number;
    mainImage: string;
    profiles: {
        label: string;
        url: string;
    }[];
    types: string[];
    height: number;
    weight: number;
    abilities: string[];
}

const PokemonProfile = ({
    name,
    id,
    mainImage,
    profiles,
    types,
    height,
    weight,
    abilities,
}: PokemonProfileProps) => {

    const [selectedImage, setSelectedImage] = useState(mainImage);

    return (
        <main className={styles.profile}>

            {/* Pokemon heading */}
            <section className={styles.heading}>
                <h1>{name}</h1>
                <span>#{String(id).padStart(3, "0")}</span>

                <div className={styles.types}>
                    {types.map((type) => (
                        <span key={type} className={styles.type}>
                            {type}
                        </span>
                    ))}
                </div>
            </section>

            {/* Main image */}
            <section className={styles.imageSection}>
                <Image
                    src={selectedImage}
                    alt={name}
                    width={400}
                    height={400}
                    className={styles.mainImage}
                    unoptimized
                />
            </section>

            {/* Alternative profiles */}
            <section className={styles.profiles}>
                <h2>Alternative profiles</h2>

                <div className={styles.profileGallery}>
                    {profiles.map((profile) => (
                        <button
                            key={profile.label}
                            type="button"
                            onClick={() => setSelectedImage(profile.url)}
                            className={
                                selectedImage === profile.url
                                    ? styles.selected
                                    : styles.thumbnail
                            }
                            aria-label={`Show ${profile.label} image`}
                        >
                            <Image
                                src={profile.url}
                                alt={`${name} ${profile.label}`}
                                width={90}
                                height={90}
                                unoptimized
                            />
                            <span>{profile.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Pokemon information */}
            <section className={styles.information}>
                <h2>About</h2>

                <PokeDetail
                    title="Height"
                    content={`${height / 10} m`}
                />

                <PokeDetail
                    title="Weight"
                    content={`${weight / 10} kg`}
                />

                <PokeDetail
                    title="Abilities"
                    content={abilities.join(", ")}
                />
            </section>

        </main>
    );
};

export default PokemonProfile;