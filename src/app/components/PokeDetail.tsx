'use client';
import styles from '@/components/css/PokeDetails.module.css'

interface PokeDetailProps {
    title: string;
    content: string;
}

const PokeDetail = ({ title, content }: PokeDetailProps) => {
    return (
        <div className={styles.detail}>
            <span className={styles.title}>{title}</span>
            <span className={styles.content}>{content}</span>
        </div>
    );
};

export default PokeDetail;