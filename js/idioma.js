// Cambio de idioma español / inglés.
// El HTML está escrito en español; aquí van los textos en inglés.
// Los elementos con data-i18n cambian su texto, data-i18n-alt su texto
// alternativo, data-i18n-aria su aria-label y data-i18n-content su content.
(function () {
    var en = {
        'meta.titulo': 'Manuel Dolores Cruz | Portfolio',
        'meta.descripcion': 'Portfolio of Manuel Dolores Cruz: data science, natural language processing and medical image analysis projects.',
        'saltar': 'Skip to content',
        'nav.aria': 'Main',
        'nav.sobre': 'About',
        'nav.proyectos': 'Projects',
        'nav.contacto': 'Contact',
        'foto.alt': 'Photo of Manuel Dolores Cruz',
        'hero.saludo': 'Hi, I’m',
        'hero.rol': 'Mathematician · Data science and machine learning',
        'hero.resumen': 'Graduate of the Facultad de Matemáticas at the Universidad Autónoma de Guerrero (UAGro). I’m interested in applying statistics, machine learning and natural language processing to health problems.',
        'hero.cv': 'View CV',
        'hero.proyectos': 'View projects',
        'sobre.titulo': 'About me',
        'sobre.texto': 'I work with Python and R to clean, explore and model data. I have taken part in research projects at UAGro on text classification and the analysis of public medical databases.',
        'sobre.estadistica': 'Descriptive and inferential statistics',
        'proy.titulo': 'Featured projects',
        'neria.bajo': 'Low risk',
        'neria.medio': 'Medium risk',
        'neria.alto': 'High risk',
        'neria.etiqueta': 'Natural language processing · UAGro research',
        'neria.texto': 'A system that classifies texts into different levels of suicide risk, built together with fellow researchers at UAGro. It combines emotion analysis (NRC lexicon and Plutchik’s model) with Naive Bayes, SVM, Random Forest and a convolutional neural network, and includes a graphical interface.',
        'cancer.alt': 'Original mammogram, thresholded and with edge detection',
        'cancer.etiqueta': 'Data science · Medical imaging',
        'cancer.titulo': 'Breast cancer analysis',
        'cancer.texto': 'Exploratory analysis and descriptive statistics of public mammography databases (CBIS-DDSM, MIAS and King Abdulaziz University), with DICOM image preprocessing using thresholding and edge detection.',
        'repo': 'View repository',
        'mas.github': 'More projects on GitHub',
        'mas.notas': 'Learning notes',
        'mas.reconocimientos': 'Awards',
        'contacto.titulo': 'Contact',
        'contacto.texto': 'Interested in working together? Message me on LinkedIn.'
    };

    var tipos = [
        ['data-i18n', null],
        ['data-i18n-alt', 'alt'],
        ['data-i18n-aria', 'aria-label'],
        ['data-i18n-content', 'content']
    ];

    // Guarda el texto original en español para poder regresar a él.
    var es = {};
    tipos.forEach(function (t) {
        document.querySelectorAll('[' + t[0] + ']').forEach(function (el) {
            var clave = el.getAttribute(t[0]);
            es[clave] = t[1] ? el.getAttribute(t[1]) : el.textContent;
        });
    });

    var boton = document.getElementById('cambiar-idioma');

    function aplicar(idioma) {
        var textos = idioma === 'en' ? en : es;
        tipos.forEach(function (t) {
            document.querySelectorAll('[' + t[0] + ']').forEach(function (el) {
                var valor = textos[el.getAttribute(t[0])];
                if (valor === undefined) return;
                if (t[1]) el.setAttribute(t[1], valor);
                else el.textContent = valor;
            });
        });
        document.documentElement.lang = idioma;
        // El botón muestra el idioma al que se puede cambiar.
        if (boton) {
            var otro = idioma === 'en' ? 'es' : 'en';
            boton.textContent = otro.toUpperCase();
            boton.lang = otro;
            boton.setAttribute('aria-label', otro === 'en' ? 'Read in English' : 'Leer en español');
        }
    }

    function guardado() {
        try { return localStorage.getItem('idioma'); } catch (e) { return null; }
    }

    // Prioridad: la elección guardada; si no hay, el idioma del navegador.
    var inicial = guardado();
    if (inicial !== 'es' && inicial !== 'en') {
        inicial = /^es\b/i.test(navigator.language || 'es') ? 'es' : 'en';
    }
    var actual = inicial;
    if (actual === 'en') aplicar('en');

    if (boton) {
        boton.addEventListener('click', function () {
            actual = actual === 'en' ? 'es' : 'en';
            aplicar(actual);
            try { localStorage.setItem('idioma', actual); } catch (e) {}
        });
    }
})();
