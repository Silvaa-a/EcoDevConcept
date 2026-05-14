'use strict';
document.addEventListener('DOMContentLoaded', function () {
// Assure-toi que le lien de la feuille de style est correctement chargé
    var link = document.querySelector('link[rel="stylesheet"]');
    if (link) {
        link.onload = null;
        link.rel = 'stylesheet';
    }
// Gestion globale des erreurs
    window.onerror = function (message, source, lineno, colno, error) {
        console.error(`Error: ${message} at ${source}:${lineno}:${colno}`);
// Envoie des informations d'erreur à un serveur de log si nécessaire
        return true; // Empêche l'affichage de l'erreur par le navigateur
    };
// Ajoute d'autres initialisations de script ici si nécessaire
});
// JavaScript pour afficher ou cacher le menu mobile
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});


 

