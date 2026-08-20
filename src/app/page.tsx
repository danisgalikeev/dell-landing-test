import styles from "../components/page.module.scss";

const dellUrl = "https://www.dell.com/";

type ProductTone = "laptop" | "monitor" | "business";

const features: Array<{
    title: string;
    text: string;
    tone: ProductTone;
}> = [
    {
        title: "Ноутбуки для работы и учебы",
        text: "Линейки XPS, Inspiron, Latitude и Alienware закрывают задачи от ежедневной офисной нагрузки до разработки, дизайна и игр.",
        tone: "laptop",
    },
    {
        title: "Мониторы и периферия",
        text: "Дисплеи Dell помогают собрать аккуратное рабочее место дома, в офисе или гибридной команде.",
        tone: "monitor",
    },
    {
        title: "Решения для бизнеса",
        text: "Рабочие станции, серверы, сервисная поддержка и корпоративные конфигурации для команд любого масштаба.",
        tone: "business",
    },
];

const reasons = [
    "Надежные устройства для продуктивной работы каждый день",
    "Широкий выбор конфигураций под бюджет и сценарий",
    "Официальная гарантия, поддержка и актуальные предложения",
    "Экосистема ноутбуков, мониторов, аксессуаров и сервисов",
];

export default function HomePage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <p className={styles.eyebrow}>Официальные решения Dell</p>
                            <h1 className={styles.title}>Dell для работы, учебы и бизнеса</h1>
                            <p className={styles.lead}>
                                Подберите ноутбук, монитор или корпоративное решение Dell под свои задачи и перейдите
                                на официальный сайт бренда, чтобы посмотреть актуальные модели и предложения.
                            </p>

                            <div className={styles.actions}>
                                <a
                                    className={styles.primaryButton}
                                    href={dellUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-analytics-event="cta_click"
                                    data-analytics-label="hero_go_to_dell"
                                >
                                    Перейти на Dell
                                </a>
                                <a
                                    className={styles.secondaryButton}
                                    href={`${dellUrl}en-us/shop`}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-analytics-event="cta_click"
                                    data-analytics-label="hero_catalog"
                                >
                                    Смотреть каталог
                                </a>
                            </div>
                        </div>

                        <div className={styles.heroVisual} aria-label="Техника Dell">
                            <div className={styles.monitorMock}>
                                <div className={styles.monitorScreen}>
                                    <span />
                                    <span />
                                    <span />
                                </div>
                                <div className={styles.monitorStand} />
                            </div>
                            <div className={styles.laptopMock}>
                                <div className={styles.laptopScreen} />
                                <div className={styles.laptopBase} />
                            </div>
                            <div className={styles.towerMock}>
                                <span />
                                <span />
                            </div>
                            <div className={styles.devicePanel}>
                                <span>DELL</span>
                                <strong>PC, monitors and business tech</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.infoSection} id="solutions">
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Почему Dell</p>
                        <h2>Технологии, которые легко подобрать под задачу</h2>
                    </div>

                    <div className={styles.reasonGrid}>
                        {reasons.map((reason) => (
                            <div className={styles.reason} key={reason}>
                                <span />
                                <p>{reason}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.products} id="devices">
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Основные направления</p>
                        <h2>Выберите формат, который нужен именно вам</h2>
                    </div>

                    <div className={styles.productGrid}>
                        {features.map((feature) => (
                            <article className={styles.productCard} key={feature.title}>
                                <div className={`${styles.productVisual} ${styles[feature.tone]}`} aria-hidden="true">
                                    <span />
                                    <span />
                                    <span />
                                </div>
                                <div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.text}</p>
                                    <a
                                        href={dellUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        data-analytics-event="cta_click"
                                        data-analytics-label={`product_${feature.tone}`}
                                    >
                                        Узнать больше
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.ctaBand}>
                <div className="container">
                    <div className={styles.ctaInner}>
                        <div>
                            <p className={styles.eyebrow}>Dell.com</p>
                            <h2>Посмотрите актуальные модели на официальном сайте</h2>
                            <p>
                                Все кнопки на этом приленде ведут на официальный сайт Dell, где доступны свежие
                                характеристики, цены, конфигураторы и условия поддержки.
                            </p>
                        </div>
                        <a
                            className={styles.primaryButton}
                            href={dellUrl}
                            target="_blank"
                            rel="noreferrer"
                            data-analytics-event="cta_click"
                            data-analytics-label="footer_official_site"
                        >
                            Открыть официальный сайт
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
