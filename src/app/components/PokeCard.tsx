'use client';
import styles from '@/components/css/pokeCard.module.css'
import Image from 'next/image';

interface PokeCardProps {
    id: number;
    imageUrl: string;
    name: string;
}

export function PokeCard({ id, imageUrl, name }: PokeCardProps) {
    return (
        <li key={id} >
            <article className={styles.card}>
                <div className={styles.number}>#{String(id).padStart(3, "0")}</div>
                <div className={styles.imageContainer}>
                    <Image
                        src={imageUrl}
                        alt={name}
                        width={96}
                        height={96}
                        loading="eager"
                    />
                </div>
                <h2 className={styles.name}>
                    {name}
                </h2>
            </article>
        </li>

    );
}