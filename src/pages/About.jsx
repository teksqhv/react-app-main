function About() {
    return (
        <section className="page about-page">
            <h1>О проекте</h1>

            <p className="about-lead">
                <strong>ReactProjectKatusha</strong> — это уютная соцсеть,
                сделанная с любовью, как заметки в любимой тетради.
                Здесь можно делиться мыслями, ставить лайки, закреплять
                важные посты и следить за курсом валют.
            </p>

            <div className="about-photo-wrap">
                <div className="about-photo-frame">
                    <img
                        src="images (1).jfif"
                        alt="Атмосфера проекта"
                        className="about-photo"
                    />
                    <span className="about-tape" aria-hidden="true"></span>
                </div>
                <p className="about-caption">
                    📸 немного вдохновения и уюта
                </p>
            </div>

            <div className="about-cards">
                <article className="about-card">
                    <h2>✨ Что умеет проект</h2>
                    <ul>
                        <li>Публикация постов и лента</li>
                        <li>Лайки и репосты (переключатели)</li>
                        <li>Закрепление важных постов наверху</li>
                        <li>Поиск по заголовкам</li>
                        <li>Настройка профиля и аватарки</li>
                        <li>Конвертер валют и курсы ЦБ РФ</li>
                    </ul>
                </article>

                <article className="about-card">
                    <h2>💡 Интересные факты</h2>
                    <p>
                        Проект написан на React + Vite. Данные хранятся
                        в <code>localStorage</code>, поэтому всё сохраняется
                        даже после перезагрузки страницы.
                    </p>
                    <p>
                        Тема оформления вдохновлена бумажными заметками:
                        неровные рамки, «скотч» и мягкие тени.
                    </p>
                </article>

                <article className="about-card about-secret">
                    <h2>🤫 Секретная записка</h2>
                    <p>
                        Если читаешь это — значит, тебе не всё равно.
                        Спасибо, что заглянул! Поставь лайк любимому посту
                        и загляни в конвертер валют 😉
                    </p>
                </article>
            </div>
        </section>
    );
}

export default About;