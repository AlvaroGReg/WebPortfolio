(function (window, document) {
    // Add a new language by adding its texts here and to the JSON data files.
    var translations = {
        es: {
            documentTitle: 'AGReg Portfolio',
            language: { label: 'Seleccionar idioma' },
            nav: {
                home: 'Inicio',
                about: 'Sobre mí',
                other: 'Proyectos',
                skills: 'Habilidades',
                contact: 'Contacto'
            },
            home: {
                role: 'Desarrollador full stack · .NET · Vue · Angular · IA aplicada',
                projects: 'Proyectos',
                contact: 'Contactar'
            },
            projects: {
                title: 'Proyectos.',
                intro: 'Experimentos, herramientas y productos construidos para resolver algo concreto — y seguir aprendiendo por el camino.',
                allFilter: 'Todos',
                legacyLink: 'Ver proyectos antiguos y de aprendizaje'
            },
            legacy: {
                back: 'Volver a proyectos'
            },
            about: {
                title: 'Sobre mí',
                description: 'Desarrollador de software con experiencia en la construcción de aplicaciones web full stack: desde interfaces y backoffices hasta lógica de negocio, APIs, integración con bases de datos y servicios. Programo desde 2020 y trabajo profesionalmente como desarrollador desde 2023.<br><br>Durante estos años he trabajado principalmente con .NET y C#, Vue, React, Angular y TypeScript, además de desarrollar servicios y aplicaciones con tecnologías como NestJS y Go. Mi experiencia incluye plataformas de comercio electrónico y herramientas internas, así como el trabajo con SQL, PostgreSQL, Docker y pruebas automatizadas.<br><br>Me adapto con rapidez a nuevos stacks y contextos de producto, y abordo el aprendizaje de forma práctica, aplicándolo a problemas reales. También integro herramientas de IA en mi flujo de desarrollo mediante agentes, orquestación y desarrollo guiado por especificaciones (SDD), para estructurar tareas, coordinar la implementación y validar los resultados con criterio técnico.'
            },
            sections: {
                other: 'Proyectos',
                skills: 'Habilidades',
                contact: 'Contacto'
            }
        },
        en: {
            documentTitle: 'AGReg Portfolio',
            language: { label: 'Select language' },
            nav: {
                home: 'Home',
                about: 'About me',
                other: 'Projects',
                skills: 'Skills',
                contact: 'Contact'
            },
            home: {
                role: 'Full-stack developer · .NET · Vue · Angular · Applied AI',
                projects: 'Projects',
                contact: 'Get in touch'
            },
            projects: {
                title: 'Projects.',
                intro: 'Experiments, tools, and products built to solve something concrete — and keep learning along the way.',
                allFilter: 'All',
                legacyLink: 'Browse older learning projects'
            },
            legacy: {
                back: 'Back to projects'
            },
            about: {
                title: 'About me',
                description: 'Software developer experienced in building full-stack web applications, from user interfaces and back offices to business logic, APIs, and database and service integration. I have been programming since 2020 and working professionally as a developer since 2023.<br><br>Over these years, I have worked primarily with .NET and C#, Vue, React, Angular, and TypeScript, as well as building services and applications with technologies such as NestJS and Go. My experience includes e-commerce platforms and internal tools, along with SQL, PostgreSQL, Docker, and automated testing.<br><br>I adapt quickly to new technology stacks and product contexts, taking a practical approach to learning and applying it to real-world problems. I also integrate AI tools into my development workflow through agents, orchestration, and specification-driven development (SDD) to structure tasks, coordinate implementation, and validate results with technical rigor.'
            },
            sections: {
                other: 'Other projects',
                skills: 'Skills',
                contact: 'Contact'
            }
        }
    };
    var getBrowserLanguage = function () {
        var browserLanguage = (navigator.language || 'es').toLowerCase();
        return browserLanguage.indexOf('en') === 0 ? 'en' : 'es';
    };
    var currentLanguage = getBrowserLanguage();
    var getTranslation = function (key) {
        var value = translations[currentLanguage];
        key.split('.').forEach(function (part) {
            value = value && value[part];
        });
        return value || key;
    };
    var applyStaticTranslations = function () {
        document.documentElement.lang = currentLanguage;
        document.title = getTranslation('documentTitle');
        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            element.textContent = getTranslation(element.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
            element.innerHTML = getTranslation(element.getAttribute('data-i18n-html'));
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(function (element) {
            element.setAttribute('alt', getTranslation(element.getAttribute('data-i18n-alt')));
        });
        var languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = currentLanguage;
            languageSelect.setAttribute('aria-label', getTranslation('language.label'));
        }
    };
    var localizeData = function (value) {
        if (Array.isArray(value)) {
            return value.map(localizeData);
        }
        if (value && typeof value === 'object') {
            if (Object.prototype.hasOwnProperty.call(value, 'es') && Object.prototype.hasOwnProperty.call(value, 'en')) {
                return localizeData(value[currentLanguage] || value.es);
            }
            var localizedObject = {};
            Object.keys(value).forEach(function (key) {
                localizedObject[key] = localizeData(value[key]);
            });
            return localizedObject;
        }
        return value;
    };
    var dispatchLanguageChange = function () {
        var event = document.createEvent('Event');
        event.initEvent('languagechange', true, true);
        document.dispatchEvent(event);
    };
    var setLanguage = function (language) {
        currentLanguage = translations[language] ? language : 'es';
        applyStaticTranslations();
        dispatchLanguageChange();
    };
    var languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', function (event) {
            setLanguage(event.target.value);
        });
    }
    window.i18n = {
        localizeData: localizeData,
        getTranslation: getTranslation,
        getLanguage: function () { return currentLanguage; },
        setLanguage: setLanguage
    };
    applyStaticTranslations();
})(window, document);
