// =========================
// MOBILE MENU
// =========================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
    ".service-card, .info-box"
);

const observer = new IntersectionObserver(
(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:0.15
}
);

revealElements.forEach(el=>{
    observer.observe(el);
});

// =========================
// STICKY NAVBAR EFFECT
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 100){

        navbar.style.background =
        "rgba(17,17,17,0.95)";

        navbar.style.padding =
        "18px 8%";

    }else{

        navbar.style.background =
        "rgba(0,0,0,0.35)";

        navbar.style.padding =
        "25px 8%";

    }

});

// =========================
// TRANSLATIONS
// =========================

const translations = {

en:{

navHome:"Home",
navServices:"Services",
navContact:"Contact",

heroTitle:"Authentic Catering Experiences",

heroSubtitle:
"For festivals, private events and family celebrations.",

quoteBtn:"Request A Quote",

serviceBtn:"Our Services",

servicesTitle:"Our Services",

cocktailTitle:"Cocktail Aperitif",

cocktailText:
"Elegant cocktail receptions adapted to your event. A refined selection of appetizers and quality products.",

familyTitle:"Family Meals",

familyText:
"Request an offer for your family gatherings. Various menu options are available and can be adapted to your needs.",

foodtruckTitle:"Food Truck & Giant Paella",

foodtruckText:
"Breton crêpes, galettes, burgers, fresh fries and giant paella. Every event is customized to your requirements.",

featureTitle:
"Traditional Taste. Modern Experience.",

contactTitle:"Request A Quote",

footerText:
"Authentic catering experiences across Switzerland."
},

fr:{

navHome:"Accueil",
navServices:"Services",
navContact:"Contact",

heroTitle:
"Expériences Traiteur Authentiques",

heroSubtitle:
"Pour festivals, événements privés et repas de famille.",

quoteBtn:
"Demander une Offre",

serviceBtn:
"Nos Services",

servicesTitle:
"Nos Services",

cocktailTitle:
"Cocktail Apéritif",

cocktailText:
"Cocktails apéritifs adaptés à vos événements. Une sélection raffinée de bouchées et produits de qualité.",

familyTitle:
"Repas de Famille",

familyText:
"Demandez une offre pour vos repas de famille. Divers menus variés peuvent être proposés selon vos besoins.",

foodtruckTitle:
"Food Truck & Paella Géante",

foodtruckText:
"Crêpes bretonnes, galettes de sarrasin, burgers et frites fraîches ou notre célèbre paella géante.",

featureTitle:
"Le Goût de la Tradition.",

contactTitle:
"Demander une Offre",

footerText:
"Des expériences culinaires authentiques en Suisse."
},

de:{

navHome:"Startseite",
navServices:"Leistungen",
navContact:"Kontakt",

heroTitle:
"Authentische Catering-Erlebnisse",

heroSubtitle:
"Für Festivals, private Feiern und Familienveranstaltungen.",

quoteBtn:
"Angebot Anfordern",

serviceBtn:
"Unsere Leistungen",

servicesTitle:
"Unsere Leistungen",

cocktailTitle:
"Cocktail Apéro",

cocktailText:
"Elegante Apéro-Empfänge mit hochwertigen Produkten und persönlichem Service.",

familyTitle:
"Familienessen",

familyText:
"Fordern Sie ein Angebot für Ihr Familienessen an. Verschiedene Menüs können individuell angepasst werden.",

foodtruckTitle:
"Food Truck & Riesen-Paella",

foodtruckText:
"Bretonische Crêpes, Galettes, frische Burger und Pommes oder unsere berühmte Riesen-Paella.",

featureTitle:
"Traditioneller Geschmack. Modernes Erlebnis.",

contactTitle:
"Angebot Anfordern",

footerText:
"Authentische Catering-Erlebnisse in der Schweiz."
}

};

// =========================
// LANGUAGE SWITCHER
// =========================

function changeLanguage(lang){

    localStorage.setItem(
        "preferredLanguage",
        lang
    );

    document.documentElement.lang = lang;

    document
    .querySelectorAll("[data-key]")
    .forEach(element=>{

        const key =
        element.getAttribute("data-key");

        if(translations[lang][key]){

            element.textContent =
            translations[lang][key];

        }

    });

}

// =========================
// LOAD SAVED LANGUAGE
// =========================

document.addEventListener(
"DOMContentLoaded",
()=>{

    const savedLanguage =
    localStorage.getItem(
        "preferredLanguage"
    ) || "en";

    changeLanguage(savedLanguage);

});