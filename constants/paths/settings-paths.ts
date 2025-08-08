export const SETTINGS_PATHS = {
    TAGS: '/nav/settings/tags',
    FIELD_BUILDER: {
        ASSET_LIBRARY_IMAGES: '/nav/settings/forms/fields/plugins_assets_images'
    },  
    SITES: {
        PRIMARY: {
            REDIRECTS: '/nav/settings/sites/primary/redirects'
        }
    },
    USERS: {
        MANAGE_USERS: '/nav/settings/users/manage',
        MANAGE_ROLES: '/nav/settings/users/roles'
    }
} as const;