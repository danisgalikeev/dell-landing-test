import Link from "next/link";
import styles from "./Header.module.scss";

const dellUrl = "https://www.dell.com/";

export function Header() {
    return (
        <header className={styles.header}>
            <div className="container">
                <div className={styles.inner}>
                    <Link className={styles.logo} href="/" aria-label="Dell">
                        <span className={styles.logoMark}>DELL</span>
                        <span className={styles.logoText}>Dell</span>
                    </Link>

                    <nav className={styles.nav} aria-label="Разделы лендинга">
                        <a href="#solutions">Решения</a>
                        <a href="#devices">Устройства</a>
                    </nav>

                    <a
                        className={styles.cta}
                        href={dellUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-analytics-event="cta_click"
                        data-analytics-label="header_official_site"
                    >
                        Официальный сайт
                    </a>
                </div>
            </div>
        </header>
    );
}
