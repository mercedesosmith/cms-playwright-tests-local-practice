/**
 * Centralized test data and constants
 * This helps avoid hardcoding values throughout tests
 */

export const PAGE_PATHS = {
    HOME: '/nav/home',
    SITEMAP: {
        SITE_PRIMARY: {
            SECTION_MAIN: '/nav/sitemap/site_primary/section_main',
            SECTION_SECONDARY: '/nav/sitemap/site_primary/section_secondary'
        },
        SITE_MULTI: {
            SECTION_MAIN: '/nav/sitemap/site_multi/section_main'
        }
    },
    ASSET_LIBRARY: {
        DOCUMENTS: '/nav/assets/documents',
        EXTERNAL_LINKS: '/nav/assets/links',
        IMAGES: '/nav/assets/images',
        VIDEOS: '/nav/assets/videos'
    },
    MODULES: {
        ASSET_REQUEST: {
            ITEMS: '/nav/modules/asset_request/items'
        },
        COLLECTION_TYPES: {
            SLIDES: '/nav/modules/collections/custom_slides'
        }
    },
    DAM: '/nav/dam',
    SETTINGS: {
        TAGS: '/nav/settings/tags',
        OFFERS: {
            CLEAR: '/nav/settings/offers/clear'
        }
    }
} as const;

