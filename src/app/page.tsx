import Image from 'next/image';
import styles from './page.module.css';
import RootLayout from './layout';

const Page = () => {
    return (
        <>
            <section className={styles.homeSection1}>
                <h1 className={styles.title1}>Welcome in the Pokedex App</h1>
                <div className={styles.titles}>
                    <h2 className={styles.title2}>Discover. Explore. Catch them all.</h2>
                    <p className={styles.introText}>
                        Your journey into the fascinating world
                        of Pokémon starts here. Discover their abilities,
                        characteristics and different forms.
                    </p>
                    
                </div>
            </section>

            <section>

            </section>
        </>
    )
}

export default Page;