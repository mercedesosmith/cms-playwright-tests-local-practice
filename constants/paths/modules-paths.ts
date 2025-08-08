export const MODULES_PATHS = {
    ASSET_REQUEST: {
        ITEMS: '/nav/modules/asset_request/items',
        CATEGORIES: '/nav/modules/asset_request/categories',
        TAGS: '/nav/modules/asset_request/tags',
        LICENSES: '/nav/modules/asset_request/licenses',
        REQUESTS: '/nav/modules/asset_request/requests'
    },
    AUTO_RESPONDER: {
        CONTENT: '/nav/modules/autoresponder/content',
        LINKS: '/nav/modules/autoresponder/links'
    },
    COLLECTION_TYPES: {
        SLIDES: '/nav/modules/collections/custom_slides',
        HERO_SLIDES: '/nav/modules/collections/custom_header_slides'
    },
    MAP_PUBLISHER: {
        MAP: '/nav/modules/maps/map'
    },
    MEDIA_GALLERY: {
        GALLERIES: '/nav/modules/mediagallery/galleries',
        ALBUMS: '/nav/modules/mediagallery/albums',
        ALBUM_ITEMS: '/nav/modules/mediagallery/albumitems'
    },
    PUBLIC_RELATIONS: {
        BLOG: {
            POSTS: '/nav/modules/public_relations/leisure_blog/posts'
        }
    }
} as const;