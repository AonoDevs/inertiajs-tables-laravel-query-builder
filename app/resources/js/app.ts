import "../css/app.css";
import { createInertiaApp } from "@inertiajs/vue3";
import BreezeGuestLayout from "@/Layouts/Guest.vue";
//import { Table } from "@aonodevs/inertiajs-tables-laravel-query-builder";

// use this one for development:
import { setTranslations } from "../../../js/translations";

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

setTranslations({
    next: 'Suivant',
    no_results_found: 'Aucun résultat trouvé',
    of: 'sur',
    per_page: 'par page',
    previous: 'Précédent',
    results: 'resultats',
    to: 'à',
    search: 'Recherche',
    reset: 'Réinitialiser',
    grouped_reset: 'Réinitialiser',
    add_search_fields: 'Ajouter un champ de recherche',
    show_hide_columns: 'Afficher / Masquer les colonnes',
});

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    layout: (name) => {
        return BreezeGuestLayout;
    },
    progress: {
        color: "#4B5563",
    },
});
