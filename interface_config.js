/* eslint-disable no-unused-vars, no-var, max-len */
/* eslint sort-keys: ["error", "asc", {"caseSensitive": false}] */

/**
 * !!!IMPORTANT!!!
 *
 * This file is considered deprecated. All options will eventually be moved to
 * config.js, and no new options should be added here.
 */

var interfaceConfig = {
    APP_NAME: 'Foroom',
    AUDIO_LEVEL_PRIMARY_COLOR: 'rgba(255,255,255,0.4)',
    AUDIO_LEVEL_SECONDARY_COLOR: 'rgba(255,255,255,0.2)',

    /**
     * A UX mode where the last screen share participant is automatically
     * pinned.
     */
    AUTO_PIN_LATEST_SCREEN_SHARE: 'remote-only',

    BRAND_WATERMARK_LINK: '',

    CLOSE_PAGE_GUEST_HINT: false,

    DEFAULT_BACKGROUND: '#474747',

    DISABLE_DOMINANT_SPEAKER_INDICATOR: false,

    DISABLE_JOIN_LEAVE_NOTIFICATIONS: false,
    DISABLE_PRESENCE_STATUS: false,
    DISABLE_TRANSCRIPTION_SUBTITLES: false,
    DISABLE_VIDEO_BACKGROUND: false,

    DISPLAY_WELCOME_FOOTER: true,
    DISPLAY_WELCOME_PAGE_ADDITIONAL_CARD: false,
    DISPLAY_WELCOME_PAGE_CONTENT: false,
    DISPLAY_WELCOME_PAGE_TOOLBAR_ADDITIONAL_CONTENT: false,

    ENABLE_DIAL_OUT: true,

    FILM_STRIP_MAX_HEIGHT: 120,

    GENERATE_ROOMNAMES_ON_WELCOME_PAGE: true,

    HIDE_INVITE_MORE_HEADER: false,

    // Yeni sürümde JITSI_WATERMARK_LINK duruyor → Foroom olarak değiştirdik
    JITSI_WATERMARK_LINK: 'https://www.foroom.io',

    LANG_DETECTION: true,

    LOCAL_THUMBNAIL_RATIO: 16 / 9,

    MAXIMUM_ZOOMING_COEFFICIENT: 1.3,

    MOBILE_APP_PROMO: true,

    // Yeni sürümde MOBILE_DOWNLOAD_LINK_* alanları deprecated → kaldırıldı

    OPTIMAL_BROWSERS: [ 'chrome', 'chromium', 'firefox', 'electron', 'safari', 'webkit' ],

    POLICY_LOGO: null,
    PROVIDER_NAME: 'Foroom',

    RECENT_LIST_ENABLED: true,
    REMOTE_THUMBNAIL_RATIO: 1,

    SETTINGS_SECTIONS: [ 'devices', 'language', 'moderator', 'profile', 'calendar', 'sounds' ],

    SHOW_BRAND_WATERMARK: false,
    SHOW_CHROME_EXTENSION_BANNER: false,

    SHOW_JITSI_WATERMARK: true,
    SHOW_POWERED_BY: false,
    SHOW_PROMOTIONAL_CLOSE_PAGE: false,

    SUPPORT_URL: 'https://www.foroom.io/',

    UNSUPPORTED_BROWSERS: [],

    VERTICAL_FILMSTRIP: true,

    VIDEO_LAYOUT_FIT: 'both',

    VIDEO_QUALITY_LABEL_DISABLED: false,

    // -----------------DEPRECATED CONFIGS BELOW THIS LINE-----------------------------

    makeJsonParserHappy: 'even if last key had a trailing comma',

    FOROOM_LOGO: 'images/watermark.png'
};

/* eslint-enable no-unused-vars, no-var, max-len */
