(function () {
    var title = document.getElementById('legacy-title');
    var description = document.getElementById('legacy-description');
    var container = document.getElementById('legacy-projects-container');
    var legacyData;

    var renderProjects = function () {
        if (!legacyData) {
            return;
        }

        var data = window.i18n.localizeData(legacyData);
        title.textContent = data.sectionTitle;
        description.textContent = data.sectionDescription;
        container.innerHTML = data.items.map(function (item) {
            var tags = (item.tags || []).map(function (tag) {
                return '<span class="legacy-project-tag">' + tag.label + '</span>';
            }).join('');
            return '<article class="legacy-project-card">' +
                '<img src="../' + item.image + '" alt="' + item.alt + '">' +
                '<div class="legacy-project-card-content">' +
                '<h2>' + item.title + '</h2>' +
                '<p>' + item.description + '</p>' +
                '<div class="legacy-project-tags">' + tags + '</div>' +
                '<a class="legacy-project-link" href="' + item.url + '" target="_blank" rel="noopener noreferrer">' +
                item.linkText + ' &rarr;</a>' +
                '</div>' +
                '</article>';
        }).join('');
    };

    document.addEventListener('languagechange', renderProjects);
    fetch('../data/legacy-projects.json')
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Unable to load legacy projects');
            }
            return response.json();
        })
        .then(function (data) {
            legacyData = data;
            renderProjects();
        })
        .catch(function (error) {
            console.error(error);
            description.textContent = window.i18n.getLanguage() === 'es'
                ? 'No se han podido cargar los proyectos legacy.'
                : 'Unable to load the legacy projects.';
        });
})();
