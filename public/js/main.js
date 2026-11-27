var myDocument = document;
var i18n = window.i18n;
/*menu*/
var navMenu = myDocument.getElementById('navM');
var navToggle = myDocument.getElementById('navtoggle');
var navClose = myDocument.getElementById('navclose');
if (navToggle) {
    navToggle.addEventListener('click', function () {
        navMenu.classList.add('show-menu');
    });
}
if (navClose) {
    navClose.addEventListener('click', function () {
        navMenu.classList.remove('show-menu');
    });
}

var selectedOtherProjectTag = null;
var renderOtherProjects = function (data) {
    var container = document.getElementById('other-projects-container');
    var tagsContainer = document.getElementById('other-project-tags');
    if (!container) {
        return;
    }

    data = i18n.localizeData(data);
    var tagsById = {};
    data.items.forEach(function (item) {
        (item.tags || []).forEach(function (tag) {
            tagsById[tag.id] = tag;
        });
    });
    var tags = Object.keys(tagsById).map(function (id) { return tagsById[id]; });
    var visibleItems = selectedOtherProjectTag
        ? data.items.filter(function (item) {
            return (item.tags || []).some(function (tag) { return tag.id === selectedOtherProjectTag; });
        })
        : data.items;

    if (tagsContainer) {
        tagsContainer.setAttribute('aria-label', data.filtersLabel);
        var allFilter = "<button class=\"project-tag" + (!selectedOtherProjectTag ? " is-selected" : "") +
            "\" type=\"button\" data-tag-id=\"all\" aria-pressed=\"" + (!selectedOtherProjectTag) + "\">" +
            i18n.getTranslation('projects.allFilter') + "</button>";
        tagsContainer.innerHTML = allFilter + tags.map(function (tag) {
            var isSelected = tag.id === selectedOtherProjectTag;
            return "<button class=\"project-tag" + (isSelected ? " is-selected" : "") + "\" type=\"button\" data-tag-id=\"" + tag.id + "\" aria-pressed=\"" + isSelected + "\">" + tag.label + "</button>";
        }).join('');
        tagsContainer.querySelectorAll('.project-tag').forEach(function (tagButton) {
            tagButton.addEventListener('click', function () {
                var tagId = tagButton.getAttribute('data-tag-id');
                selectedOtherProjectTag = tagId === 'all' || selectedOtherProjectTag === tagId ? null : tagId;
                renderOtherProjects(localizedDataSources['data/other-projects.json'].data);
            });
        });
    }

    container.innerHTML = visibleItems.map(function (item) {
        var itemTags = (item.tags || []).map(function (tag) {
            return "<span class=\"project-card-tag\">" + tag.label + "</span>";
        }).join('');
        var imageMode = item.image.slice(-4) === '.svg' || item.image.indexOf('dockerino-lamborgino-icon') !== -1 || item.image.indexOf('ez-nihongo') !== -1;
        return "<article class=\"project-card" + (imageMode ? " project-card--contain" : "") + "\">\n" +
            "<div class=\"project-art\">\n" +
            "<img src=\"" + item.image + "\" alt=\"" + item.alt + "\" loading=\"lazy\">\n" +
            "</div>\n" +
            "<div class=\"project-card-content\">\n" +
            "<div class=\"project-card-heading\"><h3>" + item.title + "</h3>" +
            "<a class=\"project-visit\" href=\"" + item.url + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + item.linkText + " <span aria-hidden=\"true\">↗</span></a></div>\n" +
            "<p>" + item.description + "</p>\n" +
            "<div class=\"project-card-tags\">" + itemTags + "</div>\n" +
            "</div>\n" +
            "</article>";
    }).join('');

};

var renderSkills = function (data) {
    var container = document.getElementById('skills-container');
    if (!container) {
        return;
    }

    data = i18n.localizeData(data);

    container.innerHTML = data.items.map(function (item) {
        return "<div class=\"skillsitem\">\n" +
            "<img src=\"" + item.icon + "\" alt=\"" + item.alt + "\">\n" +
            "<p>" + item.name + "</p>\n" +
            "</div>";
    }).join('');

    var sectionTitle = container.closest('section').querySelector('.sectiontitle');
    if (sectionTitle) {
        sectionTitle.textContent = data.sectionTitle;
    }
};

var renderContact = function (data) {
    var container = document.getElementById('contact-container');
    if (!container) {
        return;
    }

    data = i18n.localizeData(data);

    container.innerHTML = data.items.map(function (item) {
        return "<a href=\"" + item.url + "\" target=\"_blank\">\n" +
            "<div class=\"socialmediaitem\">\n" +
            "<img src=\"" + item.icon + "\" alt=\"" + item.alt + "\">\n" +
            "<p>" + item.name + "</p>\n" +
            "</div>\n" +
            "</a>";
    }).join('');

    var sectionTitle = container.closest('section').querySelector('.sectiontitle');
    if (sectionTitle) {
        sectionTitle.textContent = data.sectionTitle;
    }
};

var localizedDataSources = {};
var loadJsonData = function (url, renderFunction) {
    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Unable to load ' + url);
            }
            return response.json();
        })
        .then(function (data) {
            localizedDataSources[url] = {
                data: data,
                renderFunction: renderFunction
            };
            renderFunction(data);
        })
        .catch(function (error) {
            console.error(error);
        });
};

var renderLocalizedData = function () {
    Object.keys(localizedDataSources).forEach(function (url) {
        var source = localizedDataSources[url];
        source.renderFunction(source.data);
    });
};
myDocument.addEventListener('languagechange', renderLocalizedData);
loadJsonData('data/other-projects.json', renderOtherProjects);
loadJsonData('data/skills.json', renderSkills);
loadJsonData('data/contact.json', renderContact);

// Native scrolling keeps the full-screen section journey without intercepting wheel input.
var sectionIdByPosition = {
    0: 'home',
    '-100': 'about',
    '-200': 'other',
    '-300': 'skills',
    '-400': 'contact'
};
var getSectionIdFromPosition = function (position) {
    var normalizedPosition = String(position);
    return sectionIdByPosition[normalizedPosition] || 'home';
};
var updateActiveState = function (sectionId) {
    var menu = myDocument.querySelectorAll("header nav ul a");
    var dots = myDocument.querySelectorAll("main .margindots .dot");
    menu.forEach(function (element) {
        element.classList.remove('active');
    });
    dots.forEach(function (element) {
        element.classList.remove('marked');
    });

    var menuTarget = document.getElementById("section" + sectionId);
    var dotTarget = document.getElementById("dot" + sectionId);

    if (menuTarget) {
        menuTarget.classList.add('active');
    }
    if (dotTarget) {
        dotTarget.classList.add('marked');
    }
};
var scrollToSection = function (sectionId) {
    var targetSection = document.getElementById(sectionId);
    if (!targetSection) {
        return;
    }

    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
function wrapperScroll(sectionPosition) {
    var parsedPosition = parseInt(sectionPosition, 10);
    scrollToSection(getSectionIdFromPosition(parsedPosition));
}
var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            var sectionId = entry.target.id;
            updateActiveState(sectionId);
        }
    });
}, { threshold: 0.55 });
document.querySelectorAll('main section').forEach(function (section) {
    sectionObserver.observe(section);
});
//ANIMATION ON SCROLL
// Make buttons visible
var buttonsList = myDocument.querySelectorAll('.button');
buttonsList.forEach(function (element) {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visibleanimation');
            }
        });
    });
    observer.observe(element);
});
//Section titles
var titlesList = myDocument.querySelectorAll('.sectiontitle');
titlesList.forEach(function (elemento) {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('animation3s');
                entrada.target.classList.add('opacity1');
            }
        });
    });
    observer.observe(elemento);
});
