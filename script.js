// SPIDER ANIMATION
const spider = document.querySelector('.scroll-spider');

function updateSpiderPosition() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollProgress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

    const maxDrop = window.innerHeight * 0.6;
    const minDrop = 100;

    const spiderPosition = minDrop + scrollProgress * maxDrop;

    spider.style.setProperty('--spider-drop', `${spiderPosition}px`);
}

window.addEventListener('scroll', updateSpiderPosition, {
    passive: true
});

window.addEventListener('resize', updateSpiderPosition);

updateSpiderPosition();

// TRANSLATIONS

const translation = {
    "ru": {
        "introduction": {
            "title": "Привет, я Виолетта!",
            "subtitle": "Machine Learning Engineer · Data Science · Software Engineering",
            "description": "Разрабатываю ML-решения и исследую методы машинного обучения для работы с реальными данными и задачами."
        },

        "about": {
            "title": "Немного обо мне...",
            "description": "Я получила образование в двух программах бакалавриата: <strong>Информационные технологии и системы, Мобильный и веб разработчик</strong> в МПГУ и <strong>Computer Science, Machine Learning & NN</strong> в University of London.\n\n" +
                "Мои основные интересы - Machine Learning, Computer Vision и Data Science. Также я изучаю робототехнику, схемотехнику, цифровую логику и FPGA на инженерных курсах YADRO."
        },

        "experience": {
            "title": "Мой опыт",
            "description": "За время работы в крупных компаниях и стартапах я получила опыт в аналитике, разработке и тестировании программных систем, работе с данными и инфраструктурой.",
            "jobs": [
                {
                    "position": "Бизнес-аналитик",
                    "company": "ВТБ",
                    "period": "Сентябрь 2025 - март 2026",
                    "type": "Стажировка",
                    "technologies": ["Grafana", "Excel", "Базис", "Сфера"],
                    "responsibilities": [
                        "Ведение и актуализация глоссария бизнес-терминов: загрузка, проверка и корректировка данных.",
                        "Проверка и обработка информации в базах данных.",
                        "Мониторинг и анализ данных с использованием Grafana."
                    ]
                },

                {
                    "position": "Стажёр Linux-инженер",
                    "company": "Rubytech",
                    "period": "Июнь 2024 - октябрь 2024",
                    "type": "Стажировка",
                    "technologies": ["VMware vSphere", "Astra Linux", "Alt Linux", "Docker"],
                    "responsibilities": [
                        "Развёртывание виртуальных систем в VMware vSphere.",
                        "Диагностика и устранение ошибок в Astra Linux и Alt Linux.",
                        "Сбор системных логов."
                    ]
                }
            ]
        },

        "contact": {
            "title": "Let's contact!",
            "description": "Interested in software engineering, machine learning, or robotics? Feel free to reach out. I'm always open to discussing engineering ideas and interesting projects."
        }
    },

    "en": {
        "introduction": {
            "title": "Hi, I'm Violetta!",
            "subtitle": "Machine Learning Engineer · Data Science · Software Engineering",
            "description": "I develop machine learning solutions and explore data-driven methods to solve real-world problems."
        },

        "about": {
            "title": "About me",
            "description": "I hold two bachelor's degrees: <strong>Information Technology and Systems, specializing in Mobile and Web Development</strong> from Moscow Pedagogical State University (MPGU), and <strong>Computer Science, with a focus on Machine Learning and Neural Networks</strong> from the University of London.\n\n" +
                "My main interests include Machine Learning, Computer Vision, and Data Science. I also explore robotics, circuit design, digital logic, and FPGA development through engineering courses at YADRO."
        },

        "experience": {
            "title": "Experience",
            "description": "Through internships and roles at established companies and startups, I have gained experience in analytics, software development and testing, data processing, and IT infrastructure.",
            "jobs": [
                {
                    "position": "Business Analyst Intern",
                    "company": "VTB",
                    "period": "September 2025 – March 2026",
                    "type": "Internship",
                    "technologies": ["Grafana", "Excel", "Basis", "Sfera"],
                    "responsibilities": [
                        "Maintained and updated a business terminology glossary, including data uploads, validation, and corrections.",
                        "Validated and processed information in databases.",
                        "Monitored and analyzed data using Grafana."
                    ]
                },

                {
                    "position": "Linux Engineering Intern",
                    "company": "Rubytech",
                    "period": "June 2024 – October 2024",
                    "type": "Internship",
                    "technologies": ["VMware vSphere", "Astra Linux", "Alt Linux", "Docker"],
                    "responsibilities": [
                        "Deployed virtual environments using VMware vSphere.",
                        "Diagnosed and troubleshot issues in Astra Linux and Alt Linux.",
                        "Collected and analyzed system logs."
                    ]
                }
            ]
        }
    },

    "es": {
        "introduction": {
            "title": "¡Hola, soy Violetta!",
            "subtitle": "Ingeniería de Machine Learning · Ciencia de Datos · Ingeniería de Software",
            "description": "Desarrollo soluciones de aprendizaje automático y exploro métodos basados en datos para resolver problemas del mundo real."
        },

        "about": {
            "title": "Sobre mí",
            "description": "Cuento con dos titulaciones de grado: <strong>Tecnologías de la Información y Sistemas, con especialización en Desarrollo de Aplicaciones Móviles y Web</strong> por la Universidad Pedagógica Estatal de Moscú (MPGU), e <strong>Informática, con especialización en Machine Learning y Redes Neuronales</strong> por la Universidad de Londres.\n\n" +
                "Mis principales intereses son el Machine Learning, la Visión Artificial y la Ciencia de Datos. También me interesan la robótica, el diseño de circuitos, la lógica digital y el desarrollo con FPGA, áreas que estudio en cursos de ingeniería de YADRO."
        },

        "experience": {
            "title": "Experiencia profesional",
            "description": "A través de prácticas profesionales y puestos en grandes empresas y startups, he adquirido experiencia en análisis, desarrollo y pruebas de software, procesamiento de datos e infraestructura informática.",
            "jobs": [
                {
                    "position": "Becaria de Análisis de Negocio",
                    "company": "VTB",
                    "period": "Septiembre de 2025 – marzo de 2026",
                    "type": "Prácticas profesionales",
                    "technologies": ["Grafana", "Excel", "Basis", "Sfera"],
                    "responsibilities": [
                        "Mantenimiento y actualización de un glosario de términos empresariales, incluyendo la carga, validación y corrección de datos.",
                        "Validación y procesamiento de información en bases de datos.",
                        "Supervisión y análisis de datos mediante Grafana."
                    ]
                },

                {
                    "position": "Becaria de Ingeniería Linux",
                    "company": "Rubytech",
                    "period": "Junio de 2024 – octubre de 2024",
                    "type": "Prácticas profesionales",
                    "technologies": ["VMware vSphere", "Astra Linux", "Alt Linux", "Docker"],
                    "responsibilities": [
                        "Despliegue de entornos virtuales mediante VMware vSphere.",
                        "Diagnóstico y resolución de problemas en Astra Linux y Alt Linux.",
                        "Recopilación y análisis de registros del sistema."
                    ]
                }
            ]
        }
    },

}

const technologyData = {
    "title": "Tools & Technologies",
    "categories": [
        {
            "name": "Machine Learning & Data Science",
            "technologies": [
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "LightGBM",
                "PyTorch",
                "Transformers",
                "BERT / ruBERT",
                "Matplotlib",
                "Seaborn"
            ]
        },
        {
            "name": "Backend & Data Engineering",
            "technologies": [
                "FastAPI",
                "REST API",
                "SQL",
                "PostgreSQL",
                "Redis",
                "Celery",
                "PyTest",
                "Docker"
            ]
        },
        {
            "name": "Hardware & Digital Systems",
            "technologies": [
                "Verilog",
                "FPGA",
                "Intel Quartus",
                "Digital Logic",
                "Circuit Design"
            ]
        },
        {
            "name": "Programming Languages & Tools",
            "technologies": [
                "Python",
                "Kotlin",
                "JavaScript",
                "C++",
                "Git",
                "GitHub",
                "Linux",
                "Grafana"
            ]
        },
    ]
};

// TRANSLATIONS -- CODE
function renderIntroduction(lang) {
    const introduction = translation[lang].introduction;

    document.getElementById("introduction-title").textContent = introduction.title;
    document.getElementById("introduction-subtitle").textContent = introduction.subtitle;
    document.getElementById("introduction-description").innerHTML = introduction.description;
}

function renderAbout(lang) {
    const about = translation[lang].about;

    document.getElementById("about-title").textContent = about.title;
    document.getElementById("about-description").innerHTML = about.description;
}

function renderExperience(lang) {
    const experience = translation[lang].experience;

    document.getElementById("experience-title").textContent = experience.title;
    document.getElementById("experience-description").textContent = experience.description;

    const experienceList = document.getElementById("experience-list");

    experienceList.innerHTML = experience.jobs.map(job => `
        <article class="experience-card">
            <h3>${job.position}</h3>
            <p>${job.company}</p>
            <p>${job.period} · ${job.type}</p>
            <div class="experience-technologies">
                ${job.technologies.map(tech =>
        `<span>${tech}</span>`
    ).join("")}
            </div>
            <ul>
                ${job.responsibilities.map(item =>
        `<li>${item}</li>`
    ).join("")}
            </ul>

        </article>
    `).join("");
}

function renderProjects(lang) {

}

function renderTechnologies() {
    const technologies = technologyData;

    document.getElementById("technologies-title").textContent =
        technologies.title;

    const technologiesList = document.getElementById("technologies-list");

    technologiesList.innerHTML = technologies.categories.map(category => `
        <article class="technology-category">
            <h3>${category.name}</h3>
            <div class="technology-tags">
                ${category.technologies.map(tech =>
                    `<span>${tech}</span>`
                ).join("")}
            </div>
        </article>
    `).join("");
}

function renderAchievements(lang) {

}


function renderContact(lang) {

}


// --- Language Switcher ---
const renderers = {
    introduction: renderIntroduction,
    about: renderAbout,
    experience: renderExperience,
    projects: renderProjects,
    technologies: renderTechnologies,
    achievements: renderAchievements,
    contact: renderContact
};

function changeLanguage(lang) {
    const languageData = translation[lang];

    if (!languageData) {
        console.error(`Language "${lang}" is not supported.`);
        return;
    }

    for (const [section, render] of Object.entries(renderers)) {
        if (languageData[section]) {
            render(lang);
        }
    }

    renderTechnologies();
}

// LANGUAGE SELECT

const languageSelect = document.querySelector(".language-select");

languageSelect.addEventListener("change", function () {
    changeLanguage(this.value);
});

changeLanguage("en")