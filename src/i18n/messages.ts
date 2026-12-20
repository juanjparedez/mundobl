import type { SupportedLocale } from './config';

export type TranslationShape = {
  discovery: {
    viewLabel: string;
    viewList: string;
    filtersTitle: string;
    filtersHint: string;
    workFilters: string;
    libraryFilters: string;
    detailFilters: string;
  };
  titleExperience: {
    readSynopsis: string;
    watch: string;
    about: string;
    alerts: string;
    favorite: string;
    suggest: string;
    quickActions: string;
    pinPlayer: string;
    unpinPlayer: string;
  };
  reportStatus: {
    error: string;
    generated: string;
    adminScope: string;
    producerScope: string;
    pilotScope: string;
    markings: string;
    copyMarkings: string;
    copySeries: string;
  };
  postViewing: {
    quickScoreTitle: string;
    quickScoreHint: string;
    detailedCategoriesTitle: string;
    finishTitle: string;
    finishSubtitle: string;
    yourScore: string;
    rateQuick: string;
    rateByCategories: string;
    writeReview: string;
    editReview: string;
    savedScore: string;
    loginToSave: string;
    chapterPromptTitle: string;
    chapterCommentAction: string;
    chapterCommentsTitle: string;
    chapterNoteAction: string;
    dismiss: string;
    finishedBannerTitle: string;
    finishedRateAction: string;
    finishedReviewAction: string;
    communitySectionTitle: string;
    jumpToRatings: string;
    jumpToReviews: string;
    jumpToComments: string;
    statsAttractorTitle: string;
    statsAttractorBody: string;
    statsAttractorTrackCta: string;
    statsAttractorWatchCta: string;
    statsAttractorCommunityCta: string;
    statsTopRatedTitle: string;
    statsTopRatedUnit: string;
    statsRecentReviews: string;
  };
  playerRecovery: {
    browseExternal: string;
    externalNotice: string;
    vimeoConnection: string;
    cancel: string;
    title: string;
    description: string;
    review: string;
    retry: string;
    reset: string;
    resetConfirm: string;
    online: string;
    offline: string;
    localActive: string;
    localEmpty: string;
    reviewFailed: string;
    resetFailed: string;
    platformNotice: string;
  };
  episodeSource: {
    followOn: string;
    officialHint: string;
    unsupported: string;
    unverified: string;
    unavailable: string;
    notPlayable: string;
    tooShort: string;
    openOn: string;
  };
  contentCategory: {
    trailer: string;
    clip: string;
    behindScenes: string;
    ost: string;
    interview: string;
    live: string;
    serie: string;
    pelicula: string;
    corto: string;
    playlist: string;
    other: string;
  };
  welcomeEmail: {
    title: string;
    intro: string;
    library: string;
    diary: string;
    explore: string;
    consent: string;
    action: string;
    reason: string;
  };
  editorial: {
    preserveTracking: string;
    adultTitle: string;
    adultNotice: string;
    scopeNotice: string;
    accept: string;
    hide: string;
    back: string;
    preferences: string;
    error: string;
    saved: string;
    conflict: string;
    classification: string;
    authority: string;
    warnings: string;
    source: string;
    save: string;
    UNREVIEWED: string;
    GENERAL: string;
    ADULT18: string;
    SEX: string;
    NUDITY: string;
    VIOLENCE: string;
    ABUSE: string;
    SELF_HARM: string;
    pilot: string;
    pilotNotice: string;
    day: string;
    series: string;
    platforms: string;
    clicks: string;
    privacy: string;
  };
  platformGuide: {
    badge: string;
    title: string;
    intro: string;
    all: string;
    observed: string;
    consult: string;
    transparency: string;
    reviewed: string;
    country: string;
    argentina: string;
    unknownCountry: string;
    channel: string;
    web: string;
    period: string;
    taxNote: string;
    unconfirmed: string;
    source: string;
    availability: string;
    gaga: string;
    viki: string;
    iqiyi: string;
    wetv: string;
    youtube: string;
    heavenly: string;
    netflix: string;
    bilibili: string;
    crunchyroll: string;
  };
  qualitySupport: {
    introLabel: string;
    purposeLabel: string;
    thanksLabel: string;
    zoomIn: string;
    zoomOut: string;
    close: string;
    message: string;
    share: string;
    copied: string;
    copy: string;
    copyError: string;
    openImage: string;
    imageError: string;
    support: string;
    admin: string;
    intro: string;
    purpose: string;
    thanks: string;
    voluntary: string;
    demo: string;
    save: string;
    publish: string;
    hide: string;
    preview: string;
    add: string;
    remove: string;
    up: string;
    down: string;
    label: string;
    url: string;
    alias: string;
    holder: string;
    bank: string;
    currency: string;
    link: string;
    transfer: string;
    enabled: string;
    saved: string;
    error: string;
    conflict: string;
    hidden: string;
    live: string;
    reload: string;
    instructions: string;
  };
  communitySpace: {
    lists: string;
    searchLists: string;
    myLists: string;
    newList: string;
    listsIntro: string;
    emptyLists: string;
    emptyListsHint: string;
    title: string;
    description: string;
    addWork: string;
    reason: string;
    up: string;
    down: string;
    remove: string;
    save: string;
    cancel: string;
    edit: string;
    preview: string;
    private: string;
    public: string;
    publish: string;
    unpublish: string;
    publishConfirm: string;
    deleteConfirm: string;
    copyLink: string;
    copied: string;
    conflict: string;
    saved: string;
    topFive: string;
    topFiveInvite: string;
    topFiveHint: string;
    later: string;
    dismiss: string;
    profile: string;
    profileIntro: string;
    displayName: string;
    bio: string;
    showAvatar: string;
    publishProfile: string;
    profilePreview: string;
    blocks: string;
    unblock: string;
    blockHint: string;
    emptyProfile: string;
    emptyList: string;
    publicEditHint: string;
    moderated: string;
    back: string;
    follow: string;
    unfollow: string;
    notifyReplies: string;
    mute: string;
    followHint: string;
    draftHint: string;
    saveDraft: string;
    myTopics: string;
    own: string;
    drafts: string;
    following: string;
    newReplies: string;
    topicPublishConfirm: string;
    markRead: string;
    savePending: string;
    pendingSaved: string;
    alreadySaved: string;
    attachRecommendation: string;
    discussEpisode: string;
    report: string;
    reportSent: string;
    block: string;
    reportPrivacy: string;
    reportReason: string;
    reportDetail: string;
    reasonSPAM: string;
    reasonHARASSMENT: string;
    reasonSPOILERS: string;
    reasonOTHER: string;
    moderation: string;
    moderationHint: string;
    openReports: string;
    closedReports: string;
    noReports: string;
    contentUnavailable: string;
    targetTOPIC: string;
    targetREPLY: string;
    targetLIST: string;
    targetPROFILE: string;
    actionHIDE: string;
    actionRESTORE: string;
    actionRESOLVE: string;
    actionDISMISS: string;
    audit: string;
    actionReason: string;
    actionReasonHint: string;
    communitySettings: string;
    settingsHint: string;
    conversationsEnabled: string;
    listsEnabled: string;
    profilesEnabled: string;
    promptEnabled: string;
    publicParticipation: string;
    metricsHint: string;
    unansweredRequests: string;
    helpSomeone: string;
    paused: string;
    importNotice: string;
    notifyMe: string;
    publishNote: string;
  };
  writerProfile: {
    indexTitle: string;
    indexDescription: string;
    role: string;
    works: string;
    sources: string;
    creditSource: string;
    empty: string;
  };
  durationStats: { hours: string; missing: string };
  watchDateEditor: {
    title: string;
    date: string;
    unknown: string;
    save: string;
    cancel: string;
    error: string;
    conflict: string;
  };
  communityHub: {
    eyebrow: string;
    welcome: string;
    intro: string;
    DISCUSSION: string;
    REVIEW_REQUEST: string;
    RECOMMENDATION: string;
    all: string;
    reviews: string;
    unanswered: string;
    conversations: string;
    recentReviews: string;
    open: string;
    replies: string;
    noTopics: string;
    noTopicsHint: string;
    anonymous: string;
    newTopic: string;
    kind: string;
    series: string;
    searchSeries: string;
    searchHint: string;
    episode: string;
    wholeSeries: string;
    topicTitle: string;
    required: string;
    titleHint: string;
    body: string;
    bodyHint: string;
    spoilers: string;
    episodeSpoilers: string;
    publish: string;
    promptDISCUSSION: string;
    promptREVIEW_REQUEST: string;
    promptRECOMMENDATION: string;
    closed: string;
    close: string;
    reopen: string;
    delete: string;
    deleteConfirm: string;
    reply: string;
    replyPlaceholder: string;
    noReplies: string;
    showSpoilers: string;
    login: string;
    writeReview: string;
    replyNotification: string;
    error: string;
    rateLimit: string;
    episodeFormat: string;
  };
  community: {
    search: string;
    title: string;
    description: string;
    empty: string;
    read: string;
    spoilers: string;
  };
  contentMetadata: {
    catalogTitle: string;
    catalogDescription: string;
    watchTitle: string;
    watchDescription: string;
    collectionTitle: string;
    collectionDescription: string;
  };
  trackingHistory: {
    expand: string;
    collapse: string;
    loaded: string;
    title: string;
    description: string;
    search: string;
    empty: string;
    error: string;
    more: string;
    refresh: string;
    clear: string;
    clearConfirm: string;
    cancel: string;
    watchDate: string;
    previousDate: string;
    unknown: string;
    season: string;
    episode: string;
    series: string;
    recorded: string;
    changed: string;
    dateChanged: string;
    snapshot: string;
  };
  contributionMetadata: {
    policy: string;
    unresolved: string;
    search: string;
    loadError: string;
  };
  libraryWorkspace: {
    backup: string;
    title: string;
    scope: string;
    preferences: string;
    error: string;
    saving: string;
    empty: string;
  };
  trackingWorkspace: {
    gaps: string;
    title: string;
    subtitle: string;
    settings: string;
    privacy: string;
    continue: string;
    diary: string;
    stats: string;
    search: string;
    filter: string;
    all: string;
    list: string;
    grid: string;
    remaining: string;
    pin: string;
    unpin: string;
    manage: string;
    publicComment: string;
    privateNote: string;
    curated: string;
    viewing: string;
    progress: string;
    upToDate: string;
    scope: string;
    chapters: string;
    loadError: string;
    retry: string;
    noResults: string;
    preferences: string;
    season: string;
    signIn: string;
    markFinished: string;
    staleTitle: string;
    stalePause: string;
    staleDrop: string;
  };
  backup: {
    viewStatuses: string;
    seriesNotes: string;
    episodeNotes: string;
    userRatings: string;
    favorites: string;
    comments: string;
    featureRequests: string;
    featureVotes: string;
    suggestedSites: string;
    other: string;
    skipped: string;
    missing: string;
    invalid: string;
  };
  basedOnAdmin: {
    description: string;
    search: string;
    refresh: string;
    error: string;
    value: string;
    series: string;
    actions: string;
    rename: string;
    merge: string;
    remove: string;
    saved: string;
    conflict: string;
    confirm: string;
    cancel: string;
    source: string;
    target: string;
    affected: string;
    removeHelp: string;
  };
  common: {
    goBack: string;
    language: string;
    na: string;
    private: string;
    today: string;
    yesterday: string;
    daysAgo: string;
    weeksAgo: string;
    monthsAgo: string;
    neverWatched: string;
    justNow: string;
    minutesAgo: string;
    hoursAgo: string;
    backToHome: string;
  };
  seriesDetail: {
    tabInfo: string;
    tabContent: string;
    tabRatings: string;
    tabReviews: string;
    tabComments: string;
    seasonLabel: string;
    seriesSectionsAriaLabel: string;
    backToCatalog: string;
  };
  seriesHeader: {
    universe: string;
    originalTitle: string;
    formatVertical: string;
    durationMinutes: string;
    basedOn: string;
    typeSerie: string;
    typePelicula: string;
    typeCorto: string;
    typeEspecial: string;
    typeAnime: string;
    typeReality: string;
    directorSingular: string;
    directorPlural: string;
    cast: string;
    hasContent: string;
    hasReview: string;
    goToContent: string;
    goToReviews: string;
    favoritesOne: string;
    favoritesMany: string;
    favoritesTitle: string;
    watchingNow: string;
    watchingNowTitle: string;
  };
  seriesInfo: {
    fieldTitle: string;
    fieldOriginalTitle: string;
    fieldYear: string;
    fieldCountry: string;
    fieldType: string;
    fieldFormat: string;
    fieldBasedOn: string;
    fieldSeasons: string;
    universeSeasonPosition: string;
    fieldEpisodes: string;
    fieldDuration: string;
    fieldDurationPerEpisode: string;
    fieldSoundtrack: string;
    fieldProduction: string;
    fieldLanguage: string;
    fieldDubbings: string;
    fieldGenre: string;
    fieldDirectors: string;
    formatVertical: string;
    formatRegular: string;
    whereToWatch: string;
    whereToWatchUnknown: string;
    whereToWatchSuggest: string;
    newsTitle: string;
    unofficial: string;
    castSection: string;
    couplebadge: string;
    asCharacter: string;
    protagonist: string;
    synopsisSection: string;
    reviewSection: string;
    observationsSection: string;
    privateLabel: string;
    notesPrivateLabel: string;
    notesPrivateHelp: string;
    relatedSection: string;
    universeSection: string;
    carouselPrev: string;
    carouselNext: string;
  };
  comments: {
    addTitle: string;
    placeholderPrivate: string;
    placeholderPublic: string;
    placeholderEpisode: string;
    tooltipPrivate: string;
    privateLabel: string;
    savePrivateButton: string;
    addButton: string;
    privateButtonCompact: string;
    commentButton: string;
    loginPrompt: string;
    listTitle: string;
    emptyText: string;
    warningEmpty: string;
    successPrivate: string;
    successPublic: string;
    errorSave: string;
    reportModalTitle: string;
    reportModalHint: string;
    reportPlaceholder: string;
    reportButton: string;
    cancelButton: string;
    reportedSuccess: string;
    reportError: string;
  };
  seriesStats: {
    source: string;
    views: string;
    likes: string;
  };
  episodesList: {
    chaptersTitle: string;
    headerTitle: string;
    parts: string;
    extrasNote: string;
    emptyTextUser: string;
    generateButton: string;
    addButton: string;
    emptyText: string;
    selectedCount: string;
    colEpisode: string;
    colActions: string;
    adminTools: string;
    bulkWatched: string;
    bulkUnwatched: string;
    bulkDelete: string;
    tooltipWatched: string;
    tooltipUnwatched: string;
    tooltipDelete: string;
    tooltipEdit: string;
    watchedTag: string;
    deleteConfirmTitle: string;
    deleteConfirmContent: string;
    deleteBulkConfirmTitle: string;
    deleteBulkConfirmContent: string;
    confirmOk: string;
    confirmCancel: string;
    successUpdated: string;
    successCreated: string;
    successDeleted: string;
    successBulkWatched: string;
    successBulkUnwatched: string;
    errorSave: string;
    errorDelete: string;
    errorBulkDelete: string;
    errorGenerate: string;
    modalEditTitle: string;
    modalNewTitle: string;
    fieldEpisodeNumber: string;
    fieldEpisodeTitle: string;
    fieldMinutes: string;
    fieldSynopsis: string;
    hintTitle: string;
    hintSynopsis: string;
    requiredEpisodeNumber: string;
    saveButton: string;
    createButton: string;
    cancelButton: string;
    episodesUnit: string;
    bulkMarkedWatched: string;
    bulkMarkedUnwatched: string;
    tooltipComments: string;
    spoilerGateReasonEpisodeNotWatched: string;
    commentsPlaceholder: string;
    embedSectionTitle: string;
    embedHelpText: string;
    embedUrlLabel: string;
    embedUrlInvalid: string;
    embedUrlPlaceholder: string;
    embedChannelNameLabel: string;
    embedChannelNamePlaceholder: string;
    embedChannelUrlLabel: string;
    embedChannelUrlPlaceholder: string;
    errorGenerating: string;
  };
  seasonsList: {
    watchedProgress: string;
    emptyText: string;
    seasonLabel: string;
    capsTag: string;
    watchedTag: string;
    editButton: string;
    synopsisTitle: string;
    observationsTitle: string;
    commentsTitle: string;
    ratingsTitle: string;
    castTitle: string;
    protagonistTag: string;
  };
  ratingSection: {
    officialLabel: string;
    userAverageLabel: string;
    votesSingular: string;
    votesPlural: string;
    officialTitle: string;
    officialHint: string;
    saveOfficialButton: string;
    userTitle: string;
    userHint: string;
    saveUserButton: string;
    loginPrompt: string;
    userAverageTitle: string;
    successOfficial: string;
    errorOfficial: string;
    successUser: string;
    errorUser: string;
    catTrama: string;
    catCasting: string;
    catDireccion: string;
    catGuion: string;
    catProduccion: string;
    catFotografia: string;
    catBso: string;
    catQuimicaPrincipal: string;
    catQuimicaSecundaria: string;
    errorSaving: string;
  };
  viewStatus: {
    quieroVer: string;
    sinVer: string;
    viendo: string;
    vista: string;
    abandonada: string;
    cancelada: string;
    retomar: string;
    ariaLabel: string;
    tooltipEpisodes: string;
    episodesUnit: string;
    errorUpdate: string;
    statusMessage: string;
  };
  watchingDashboard: {
    loginPrompt: string;
    emptyText: string;
    exploreCatalog: string;
    removeTitle: string;
    nextLabel: string;
    openSeries: string;
    editButton: string;
    countOne: string;
    countMany: string;
    sortLabel: string;
    sortLastWatched: string;
    sortName: string;
    sortStart: string;
    sortNext: string;
    airToday: string;
    airTodayTag: string;
    airDelayed: string;
    airDelayedTag: string;
    airTooltip: string;
    markNextCode: string;
    removedMessage: string;
    errorRemove: string;
    episodeMarkedMessage: string;
    errorMarkEpisode: string;
    markEpisodeTooltip: string;
    markNextLabel: string;
    markCompleteLabel: string;
    markCompleteConfirm: string;
    completedMessage: string;
    noEpisodesHint: string;
    watchNow: string;
    recapTitle: string;
    recapSummary: string;
    recapPrevious: string;
    recapTop: string;
    recapLink: string;
  };
  appLayout: {
    skipToContent: string;
  };
  sidebar: {
    catalog: string;
    watching: string;
    novedades: string;
    feedback: string;
    sites: string;
    content: string;
    administration: string;
    collaboratorPanel: string;
    series: string;
    tags: string;
    universes: string;
    actors: string;
    directors: string;
    users: string;
    comments: string;
    reviews: string;
    productionCompanies: string;
    languages: string;
    adminStats: string;
    adminHome: string;
    groupCatalog: string;
    groupCommunity: string;
    groupSystem: string;
    info: string;
    logs: string;
    changelog: string;
    collapseMenu: string;
    expandMenu: string;
    login: string;
    logout: string;
    profile: string;
    switchToLight: string;
    switchToDark: string;
    dark: string;
    light: string;
    stats: string;
    runtime: string;
    ver: string;
    platforms: string;
    glossary: string;
    about: string;
  };
  navSections: {
    watch: string;
    follow: string;
    explore: string;
    people: string;
    community: string;
    help: string;
    manage: string;
  };
  profile: {
    loginRequired: string;
    memberSince: string;
    statWatched: string;
    statWatching: string;
    statAbandoned: string;
    statToRewatch: string;
    statFavorites: string;
    statRatings: string;
    statComments: string;
    statReviews: string;
    sectionWatching: string;
    sectionRecent: string;
    sectionFavorites: string;
    sectionMyComments: string;
    sectionMyReviews: string;
    reviewStatusDraft: string;
    reviewStatusHidden: string;
    reviewEmptyText: string;
    sectionDisputes: string;
    commentsSelectAll: string;
    commentsSelectedCount: string;
    commentsDeleteSelected: string;
    commentsDeleteSuccess: string;
    commentsDeleteError: string;
    commentsLoadError: string;
    commentsEmpty: string;
    commentsExport: string;
    diarySearchPlaceholder: string;
    diaryFilterAll: string;
    diaryFilterSeries: string;
    diaryFilterEpisodes: string;
    diaryEmpty: string;
    diaryLoadError: string;
    diaryExport: string;
    diaryEdited: string;
    commentsPublic: string;
    commentsPrivate: string;
    commentsTargetUnknown: string;
    commentsSearchPlaceholder: string;
    commentsFilterAll: string;
    commentsFilterPublic: string;
    commentsFilterPrivate: string;
    commentsFilterTargetAll: string;
    commentsFilterReported: string;
    commentsTargetSeries: string;
    commentsTargetSeason: string;
    commentsTargetEpisode: string;
    commentsSetPublic: string;
    commentsSetPrivate: string;
    commentsVisibilityUpdateError: string;
    commentsVisibilityPublicSuccess: string;
    commentsVisibilityPrivateSuccess: string;
    commentsReportCount: string;
    commentsEdit: string;
    commentsEditTitle: string;
    commentsEditPlaceholder: string;
    commentsEditSave: string;
    commentsEditCancel: string;
    commentsEditSuccess: string;
    commentsEditError: string;
    commentsOpenDispute: string;
    disputesEmpty: string;
    disputesLoadError: string;
    disputeOpenTitle: string;
    disputePlaceholder: string;
    disputeSubmit: string;
    disputeCancel: string;
    disputeSuccess: string;
    disputeError: string;
    disputeForComment: string;
    sectionStats: string;
    statsHoursWatched: string;
    statsActiveDays: string;
    statsTopGenres: string;
    statsTopCountries: string;
    statsTopActors: string;
    statsTopProductionCompanies: string;
    statsCompletedByYear: string;
    statsNoData: string;
    statsModeLabel: string;
    statsModeBasic: string;
    statsModeAdvanced: string;
    statsTopNLabel: string;
    statsTopN5: string;
    statsTopN10: string;
    statsTopN25: string;
    statsTopN50: string;
    statsTopNAll: string;
    statsRestoreWidgets: string;
    statsEpisodesLabel: string;
    statsStreakTitle: string;
    statsStreakDays: string;
    statsAvgRating: string;
    statsRatingsGiven: string;
    statsByType: string;
    statsTopRated: string;
    sectionSettings: string;
    sectionSubscriptions: string;
    sectionSubscriptionsHint: string;
    settingsAppearanceTitle: string;
    settingsAppearanceHint: string;
    settingsAppearanceOpen: string;
    settingsSessionTitle: string;
    settingsSessionHint: string;
    settingsDangerTitle: string;
    settingsDangerHint: string;
    settingsResetDataButton: string;
    settingsResetDataConfirmTitle: string;
    settingsResetDataConfirmDescription: string;
    settingsResetDataSuccess: string;
    settingsResetDataError: string;
    settingsPrivacyTitle: string;
    settingsPrivacyHint: string;
    settingsExportData: string;
    settingsImportData: string;
    settingsImportTitle: string;
    settingsImportFileLabel: string;
    settingsImportFileHint: string;
    settingsImportPreviewButton: string;
    settingsImportConfirmButton: string;
    settingsImportCancelButton: string;
    settingsImportPreviewTitle: string;
    settingsImportNothingToImport: string;
    settingsImportSuccess: string;
    settingsImportError: string;
    settingsImportInvalidFile: string;
    settingsImportSafetyNotice: string;
    settingsComingSoon: string;
    settingsIrreversible: string;
    settingsExportSuccess: string;
    settingsExportError: string;
    settingsDeleteTitle: string;
    settingsDeleteIntro: string;
    settingsDeletePolicyKeep: string;
    settingsDeletePolicyAnonymize: string;
    settingsDeletePolicyDelete: string;
    settingsDeleteEmailLabel: string;
    settingsDeleteEmailPlaceholder: string;
    settingsDeleteEmailHint: string;
    settingsDeleteConfirmButton: string;
    settingsDeleteCancelButton: string;
    settingsDeleteSuccess: string;
    settingsDeleteError: string;
    settingsDeleteMissingEmail: string;
    sectionMyStats: string;
    sectionReviewsActivity: string;
    sectionCountries: string;
    sectionYearSummary: string;
    sectionCollections: string;
    sectionFollowedTitles: string;
    sectionNotifications: string;
    sectionCases: string;
    sectionAchievements: string;
    customizeTitle: string;
    customizeHint: string;
    customizeReset: string;
    customizeButton: string;
    reviewDeletedSuccess: string;
    reviewDeletedError: string;
    reviewDeleteConfirm: string;
    reviewDeleteOk: string;
    reviewDeleteCancel: string;
    reviewDeleteAriaLabel: string;
    overviewLoadError: string;
    overviewBackToClassic: string;
    overviewDashboardLink: string;
    overviewViewAll: string;
    overviewViewLess: string;
    overviewViewAllCount: string;
    overviewCommentsEmpty: string;
    overviewCommentsFilterEmpty: string;
    overviewYearWatchedLabel: string;
    overviewLoading: string;
    overviewViewAllComments: string;
    overviewCommentsSearchPlaceholder: string;
    settingsCardNotificationsTitle: string;
    settingsCardNotificationsDesc: string;
  };
  achievements: {
    firstStepName: string;
    firstStepDesc: string;
    starterName: string;
    starterDesc: string;
    explorerName: string;
    explorerDesc: string;
    completionistName: string;
    completionistDesc: string;
    firstReviewName: string;
    firstReviewDesc: string;
    criticName: string;
    criticDesc: string;
    voiceName: string;
    voiceDesc: string;
    raterName: string;
    raterDesc: string;
    fanName: string;
    fanDesc: string;
    bingerName: string;
    bingerDesc: string;
    streak7Name: string;
    streak7Desc: string;
    streak30Name: string;
    streak30Desc: string;
    glossaryContributorName: string;
    glossaryContributorDesc: string;
    glossaryScholarName: string;
    glossaryScholarDesc: string;
    triviaMasterName: string;
    triviaMasterDesc: string;
    onARollName: string;
    onARollDesc: string;
    hookedName: string;
    hookedDesc: string;
    devoteeName: string;
    devoteeDesc: string;
    legendName: string;
    legendDesc: string;
    episodes50Name: string;
    episodes50Desc: string;
    episodes250Name: string;
    episodes250Desc: string;
    episodes1000Name: string;
    episodes1000Desc: string;
    hours10Name: string;
    hours10Desc: string;
    hours500Name: string;
    hours500Desc: string;
    countries3Name: string;
    countries3Desc: string;
    countries6Name: string;
    countries6Desc: string;
    genres10Name: string;
    genres10Desc: string;
    streak3Name: string;
    streak3Desc: string;
    activeDays7Name: string;
    activeDays7Desc: string;
    activeDays30Name: string;
    activeDays30Desc: string;
    activeDays100Name: string;
    activeDays100Desc: string;
    firstRatingName: string;
    firstRatingDesc: string;
    ratings100Name: string;
    ratings100Desc: string;
    reviews5Name: string;
    reviews5Desc: string;
    reviews25Name: string;
    reviews25Desc: string;
    helpful10Name: string;
    helpful10Desc: string;
    helpful50Name: string;
    helpful50Desc: string;
    featuredReviewName: string;
    featuredReviewDesc: string;
    firstCommentName: string;
    firstCommentDesc: string;
    comments10Name: string;
    comments10Desc: string;
    firstTopicName: string;
    firstTopicDesc: string;
    replies10Name: string;
    replies10Desc: string;
    publicListName: string;
    publicListDesc: string;
    firstShareName: string;
    firstShareDesc: string;
    shares5Name: string;
    shares5Desc: string;
    shares20Name: string;
    shares20Desc: string;
    firstSuggestionName: string;
    firstSuggestionDesc: string;
    suggestions5Name: string;
    suggestions5Desc: string;
    episodes2500Name: string;
    episodes2500Desc: string;
    hours1000Name: string;
    hours1000Desc: string;
    streak14Name: string;
    streak14Desc: string;
    activeDays365Name: string;
    activeDays365Desc: string;
    helpful100Name: string;
    helpful100Desc: string;
    comments100Name: string;
    comments100Desc: string;
    topics5Name: string;
    topics5Desc: string;
    replies50Name: string;
    replies50Desc: string;
    publicLists3Name: string;
    publicLists3Desc: string;
    seriesFacts10Name: string;
    seriesFacts10Desc: string;
    seriesFacts50Name: string;
    seriesFacts50Desc: string;
    ideaBuiltName: string;
    ideaBuiltDesc: string;
    triviaRounds10Name: string;
    triviaRounds10Desc: string;
    triviaRounds50Name: string;
    triviaRounds50Desc: string;
    triviaPerfect5Name: string;
    triviaPerfect5Desc: string;
    triviaPerfect20Name: string;
    triviaPerfect20Desc: string;
    categoryWatching: string;
    categoryHabits: string;
    categoryOpinions: string;
    categoryCommunity: string;
    categorySharing: string;
    categoryContributions: string;
    categoryLearning: string;
    boardSummary: string;
    boardHint: string;
    filterAll: string;
    filterUnlocked: string;
    filterPending: string;
    emptyFilter: string;
    patchesTitle: string;
    patchesHint: string;
    patchBronze: string;
    patchSilver: string;
    patchGold: string;
    patchNone: string;
    patchCompleted: string;
    patchNext: string;
    patchMax: string;
    viewAll: string;
    unlockedOn: string;
    unlockedNotificationTitle: string;
    unlockedNotificationTitleMany: string;
    patchUnlockedLabel: string;
  };
  profileTabs: {
    label: string;
    summary: string;
    stats: string;
    achievements: string;
    activity: string;
    settings: string;
    admin: string;
    statsAllTime: string;
    layoutHint: string;
    listsTitle: string;
  };
  socials: {
    title: string;
    emptyTitle: string;
    emptyHint: string;
    emptyCta: string;
    editTitle: string;
    editHint: string;
    editTooltip: string;
    handlePlaceholder: string;
    saveButton: string;
    cancelButton: string;
    saveSuccess: string;
    saveError: string;
  };
  novedades: {
    title: string;
    subtitle: string;
    empty: string;
    newSeriesTitle: string;
    newSeasonsTitle: string;
    seasonLabel: string;
    changelogTitle: string;
    watchHereTitle: string;
  };
  watchableCarousel: {
    watchNow: string;
    scrollPrev: string;
    scrollNext: string;
  };
  notifications: {
    title: string;
    subtitle: string;
    label: string;
    openTitle: string;
    empty: string;
    new: string;
    unread: string;
    allRead: string;
    markRead: string;
    markAllRead: string;
    delete: string;
    clearAll: string;
    cleared: string;
    loginRequired: string;
    filterAll: string;
    filterUnread: string;
    refresh: string;
    emptyUnread: string;
    bucketToday: string;
    bucketYesterday: string;
    bucketThisWeek: string;
    bucketEarlier: string;
    manage: string;
    muteSeries: string;
    mutedSeries: string;
    muteFailed: string;
    types: {
      airDay: string;
      seasonAdded: string;
      episodeAvailable: string;
      contentAdded: string;
      reviewPublished: string;
      newsPublished: string;
      commentThread: string;
      adminComment: string;
      adminSuggestion: string;
      support: string;
      communityReport: string;
      yourRequest: string;
      yourSuggestion: string;
      achievement: string;
      teamTask: string;
      test: string;
      other: string;
    };
    reasons: {
      followedSeries: string;
      staff: string;
      yourActivity: string;
      achievement: string;
      team: string;
      other: string;
    };
  };
  notificationSettings: {
    whatTitle: string;
    whatHint: string;
    seasonLabel: string;
    seasonDesc: string;
    airDayLabel: string;
    airDayDesc: string;
    contentLabel: string;
    contentDesc: string;
    reviewLabel: string;
    reviewDesc: string;
    commentReplyLabel: string;
    commentReplyDesc: string;
    achievementsLabel: string;
    achievementsDesc: string;
    followedSeriesHint: string;
    followedSeriesLink: string;
    adminTitle: string;
    adminHint: string;
    adminCommentsLabel: string;
    adminCommentsDesc: string;
    saveFailed: string;
  };
  offline: {
    message: string;
  };
  cmdk: {
    placeholder: string;
    hintMinChars: string;
    empty: string;
    groupSeries: string;
    groupActors: string;
    groupDirectors: string;
    groupTags: string;
    groupGlossary: string;
    navigate: string;
    select: string;
    close: string;
  };
  bottomNav: {
    mainNavigation: string;
    catalog: string;
    watching: string;
    feedback: string;
    admin: string;
    loading: string;
    login: string;
    logout: string;
    settings: string;
    more: string;
    watch: string;
    profile: string;
    accentColor: string;
    theme: string;
    switchToLight: string;
    switchToDark: string;
  };
  settings: {
    title: string;
    sectionAppearance: string;
    sectionTypography: string;
    sectionDensity: string;
    sectionLanguage: string;
    sectionAccessibility: string;
    sectionDataPrivacy: string;
    sectionSession: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    skinLabel: string;
    skinHint: string;
    skinDefault: string;
    skinDefaultDesc: string;
    skinPremium: string;
    skinPremiumDesc: string;
    skinSakura: string;
    skinSakuraDesc: string;
    skinMidnight: string;
    skinMidnightDesc: string;
    skinJournal: string;
    skinJournalDesc: string;
    skinNeon: string;
    skinNeonDesc: string;
    accentLabel: string;
    accentAuto: string;
    accentAutoHint: string;
    accentResetCustom: string;
    toneLabel: string;
    toneDefault: string;
    toneWarm: string;
    toneCool: string;
    toneContrast: string;
    shapeLabel: string;
    shapeHint: string;
    shapeRound: string;
    shapeSoft: string;
    shapeSquare: string;
    useSettingsPanelError: string;
    tabAppearance: string;
    tabReading: string;
    tabAccount: string;
    previewTitle: string;
    previewSeries: string;
    previewType: string;
    previewFree: string;
    previewCommunity: string;
    previewAction: string;
    fontLabel: string;
    fontSystem: string;
    fontSerif: string;
    fontMono: string;
    fontDyslexic: string;
    scaleLabel: string;
    scaleSmall: string;
    scaleMedium: string;
    scaleLarge: string;
    scaleExtraLarge: string;
    densityLabel: string;
    densityCompact: string;
    densityComfortable: string;
    densitySpacious: string;
    motionLabel: string;
    motionAuto: string;
    motionReduce: string;
    saverLabel: string;
    saverDescription: string;
    saverOff: string;
    saverOn: string;
    resetButton: string;
    resetConfirm: string;
    clearCachesButton: string;
    clearCachesDescription: string;
    clearCachesSuccess: string;
    resetSwButton: string;
    resetSwDescription: string;
    resetSwConfirm: string;
    sectionNotifications: string;
    openNotificationsCenterButton: string;
    openNotificationsCenterHint: string;
    pushLabel: string;
    pushDescription: string;
    pushUnsupported: string;
    pushDeniedHint: string;
    closeOtherSessionsButton: string;
    closeOtherSessionsDescription: string;
    closeAllSessionsButton: string;
    closeAllSessionsConfirm: string;
    deleteAccountButton: string;
    deleteAccountDescription: string;
    closeButton: string;
    sectionPreferences: string;
    defaultCommentPrivateLabel: string;
    defaultCommentPrivateHint: string;
    spoilerFreeLabel: string;
    spoilerFreeHint: string;
    startPageLabel: string;
    startPageHint: string;
    startPageLanding: string;
    startPageWatching: string;
    startPageCatalogo: string;
    startPageVer: string;
    startPageEstrenos: string;
  };
  adminComments: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsReported: string;
    statsPage: string;
    filterAll: string;
    filterSeries: string;
    filterSeasons: string;
    filterEpisodes: string;
    filterAuthorAll: string;
    filterAuthorActive: string;
    filterAuthorDeleted: string;
    searchPlaceholder: string;
    reportedOnly: string;
    columnUser: string;
    columnComment: string;
    columnAbout: string;
    columnDate: string;
    columnActions: string;
    targetEpisode: string;
    targetSeason: string;
    targetSeries: string;
    targetSeriesFallback: string;
    targetUnknown: string;
    deletedUser: string;
    unnamedUser: string;
    edited: string;
    reportsSuffixOne: string;
    reportsSuffixMany: string;
    actionView: string;
    actionIgnore: string;
    actionEdit: string;
    actionDelete: string;
    dismissReportsTitle: string;
    dismissReportsDescription: string;
    dismissReportsConfirm: string;
    cancel: string;
    deleteTitle: string;
    deleteDescription: string;
    deleteConfirm: string;
    modalEditTitle: string;
    modalEditPlaceholder: string;
    save: string;
    noReason: string;
    loadError: string;
    deleteSuccess: string;
    deleteError: string;
    dismissSuccess: string;
    dismissError: string;
    editEmptyWarning: string;
    editLengthWarning: string;
    editSuccess: string;
    editError: string;
  };
  adminActors: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    statsSelected: string;
    newItem: string;
    searchPlaceholder: string;
    mergeSelected: string;
    columnName: string;
    columnStageName: string;
    columnNationality: string;
    columnSeries: string;
    columnActions: string;
    unnamed: string;
    emptyValue: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    requiredName: string;
    fieldName: string;
    fieldStageName: string;
    fieldBirthDate: string;
    fieldNationality: string;
    fieldImageUrl: string;
    fieldBiography: string;
    fieldFunFacts: string;
    hintName: string;
    hintStageName: string;
    hintNationality: string;
    hintImageUrl: string;
    hintBiography: string;
    hintFunFacts: string;
    deleteTitle: string;
    deleteDescription: string;
    deleteBlockedDescription: string;
    mergeModalTitle: string;
    mergeSelectSurvivor: string;
    mergeWarning: string;
    participationCount: string;
    loadError: string;
    saveCreateSuccess: string;
    saveUpdateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
    mergeSuccess: string;
    mergeError: string;
  };
  adminDirectors: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    statsSelected: string;
    newItem: string;
    searchPlaceholder: string;
    mergeSelected: string;
    columnName: string;
    columnNationality: string;
    columnSeries: string;
    columnActions: string;
    emptyValue: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    requiredName: string;
    fieldName: string;
    fieldNationality: string;
    fieldImageUrl: string;
    fieldBiography: string;
    fieldAliases: string;
    fieldImdbUrl: string;
    fieldMdlUrl: string;
    fieldWikiUrl: string;
    fieldBirthYear: string;
    fieldAwards: string;
    hintName: string;
    hintNationality: string;
    hintImageUrl: string;
    hintBiography: string;
    hintAliases: string;
    hintImdbUrl: string;
    hintMdlUrl: string;
    hintWikiUrl: string;
    hintBirthYear: string;
    hintAwards: string;
    invalidUrl: string;
    deleteTitle: string;
    deleteDescription: string;
    deleteBlockedDescription: string;
    mergeModalTitle: string;
    mergeSelectSurvivor: string;
    mergeWarning: string;
    seriesCount: string;
    loadError: string;
    saveCreateSuccess: string;
    saveUpdateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
    mergeSuccess: string;
    mergeError: string;
  };
  adminTags: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    statsSelected: string;
    searchPlaceholder: string;
    newPlaceholder: string;
    create: string;
    mergeSelected: string;
    columnTag: string;
    columnCategory: string;
    columnSeries: string;
    columnActions: string;
    emptyCategory: string;
    actionEdit: string;
    actionDelete: string;
    modalEditTitle: string;
    modalMergeTitle: string;
    save: string;
    cancel: string;
    fieldName: string;
    requiredName: string;
    hintName: string;
    mergeSelectSurvivor: string;
    mergeWarning: string;
    seriesCount: string;
    deleteTitle: string;
    deleteDescription: string;
    createEmptyWarning: string;
    loadError: string;
    createSuccess: string;
    createError: string;
    updateSuccess: string;
    updateError: string;
    deleteSuccess: string;
    deleteError: string;
    mergeSuccess: string;
    mergeError: string;
  };
  adminChangelog: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsVersions: string;
    searchPlaceholder: string;
    addItem: string;
    columnVersion: string;
    columnCategory: string;
    columnBody: string;
    columnActions: string;
    actionEdit: string;
    actionDelete: string;
    modalAddTitle: string;
    modalEditTitle: string;
    fieldVersion: string;
    fieldVersionHint: string;
    fieldVersionLabel: string;
    fieldVersionLabelHint: string;
    fieldVersionLabelPlaceholder: string;
    fieldCategory: string;
    fieldBody: string;
    requiredVersion: string;
    requiredBody: string;
    save: string;
    cancel: string;
    deleteTitle: string;
    deleteDescription: string;
    loadError: string;
    aiPolish: string;
    aiSuggestCategory: string;
    aiPolished: string;
    aiCategorySuggested: string;
    aiCategoryNone: string;
    aiNeedBody: string;
    aiError: string;
    createSuccess: string;
    createError: string;
    updateSuccess: string;
    updateError: string;
    deleteSuccess: string;
    deleteError: string;
    emptyCategory: string;
    importFromFile: string;
    importSuccess: string;
    importError: string;
  };
  adminProductionCompanies: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    searchPlaceholder: string;
    newItem: string;
    columnName: string;
    columnCountry: string;
    columnSeries: string;
    columnActions: string;
    emptyValue: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    fieldName: string;
    fieldCountry: string;
    requiredName: string;
    hintName: string;
    hintCountry: string;
    deleteTitle: string;
    deleteDescription: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
  };
  adminUniverses: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    searchPlaceholder: string;
    newItem: string;
    columnName: string;
    columnDescription: string;
    columnSeries: string;
    columnActions: string;
    emptyValue: string;
    seriesCount: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    fieldName: string;
    fieldDescription: string;
    fieldImageUrl: string;
    requiredName: string;
    hintName: string;
    hintDescription: string;
    hintImageUrl: string;
    deleteTitle: string;
    deleteDescription: string;
    deleteBlockedDescription: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
  };
  adminLanguages: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    searchPlaceholder: string;
    newItem: string;
    columnName: string;
    columnCode: string;
    columnSeries: string;
    columnDubbings: string;
    columnActions: string;
    emptyValue: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    fieldName: string;
    fieldCode: string;
    requiredName: string;
    hintName: string;
    hintCode: string;
    deleteTitle: string;
    deleteDescription: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
  };
  adminSites: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    searchPlaceholder: string;
    newItem: string;
    newItemShort: string;
    columnName: string;
    columnCategory: string;
    columnLanguage: string;
    columnDescription: string;
    columnOrder: string;
    columnActions: string;
    emptyValue: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    fieldName: string;
    fieldUrl: string;
    fieldDescription: string;
    fieldCategory: string;
    fieldLanguage: string;
    fieldImageUrl: string;
    fieldOrder: string;
    requiredName: string;
    requiredUrl: string;
    invalidUrl: string;
    hintName: string;
    hintUrl: string;
    hintDescription: string;
    hintCategory: string;
    hintLanguage: string;
    hintImageUrl: string;
    deleteTitle: string;
    deleteDescription: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
  };
  adminPlatforms: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsVisible: string;
    searchPlaceholder: string;
    newItem: string;
    newItemShort: string;
    columnName: string;
    columnPrices: string;
    columnReviewed: string;
    columnVisible: string;
    columnOrder: string;
    columnActions: string;
    visibleYes: string;
    visibleNo: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    fieldName: string;
    fieldSlug: string;
    hintSlug: string;
    fieldSourceUrl: string;
    hintSourceUrl: string;
    fieldReviewedOn: string;
    hintReviewedOn: string;
    fieldCountry: string;
    countryGlobal: string;
    countryAr: string;
    fieldDescriptionKey: string;
    hintDescriptionKey: string;
    fieldDescription: string;
    fieldPricingStatus: string;
    hintPricingStatus: string;
    statusObserved: string;
    statusConsult: string;
    fieldPlanName: string;
    fieldPlanAmount: string;
    fieldPlanCurrency: string;
    fieldPlanMonths: string;
    addPlan: string;
    removePlan: string;
    planSummary: string;
    fieldOrder: string;
    fieldActive: string;
    errorName: string;
    errorSlug: string;
    errorSourceUrl: string;
    errorReviewedOn: string;
    errorCountry: string;
    errorDescriptionKey: string;
    errorPricingStatus: string;
    errorPlans: string;
    errorSlugTaken: string;
    errorNotFound: string;
    deleteTitle: string;
    deleteDescription: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
  };
  adminAnnouncements: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    searchPlaceholder: string;
    newItem: string;
    newItemShort: string;
    columnTitle: string;
    columnSurface: string;
    columnTone: string;
    columnAudience: string;
    columnPages: string;
    columnStatus: string;
    columnActions: string;
    actionEdit: string;
    actionDelete: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    cancel: string;
    fieldTitle: string;
    fieldBody: string;
    fieldTone: string;
    fieldSurface: string;
    fieldTemplate: string;
    fieldAudience: string;
    fieldRecipients: string;
    fieldPages: string;
    fieldSchedule: string;
    fieldLink: string;
    fieldLinkLabel: string;
    fieldDismissible: string;
    fieldActive: string;
    requiredTitle: string;
    requiredBody: string;
    requiredPages: string;
    requiredRecipients: string;
    hintTitle: string;
    hintUserName: string;
    hintLink: string;
    hintLinkLabel: string;
    recipientsPlaceholder: string;
    previewLabel: string;
    deleteTitle: string;
    deleteDescription: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
    toneInfo: string;
    toneSuccess: string;
    toneWarning: string;
    tonePromo: string;
    audienceEveryone: string;
    audienceMembers: string;
    audienceNotificationsEnabled: string;
    audienceSpecificUsers: string;
    statusDraft: string;
    statusScheduled: string;
    statusActive: string;
    statusExpired: string;
  };
  adminUsers: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsBanned: string;
    statsIps: string;
    searchPlaceholder: string;
    sectionUsers: string;
    sectionBannedIps: string;
    columnUser: string;
    columnRole: string;
    columnCreatedAt: string;
    columnActions: string;
    columnIp: string;
    columnReason: string;
    columnDate: string;
    tagBanned: string;
    actionBan: string;
    actionUnban: string;
    actionUnblockIp: string;
    banTitle: string;
    banDescription: string;
    unbanTitle: string;
    unbanDescription: string;
    roleAdmin: string;
    roleModerator: string;
    roleCollaborator: string;
    roleVisitor: string;
    filterAllRoles: string;
    filterOnlyAdmins: string;
    filterOnlyModerators: string;
    filterOnlyCollaborators: string;
    filterOnlyVisitors: string;
    ipPlaceholder: string;
    ipReasonPlaceholder: string;
    ipBlockButton: string;
    ipMissingWarning: string;
    ipBlockSuccess: string;
    ipBlockError: string;
    ipUnblockSuccess: string;
    ipUnblockError: string;
    loadError: string;
    roleUpdateSuccess: string;
    roleUpdateError: string;
    banSuccess: string;
    unbanSuccess: string;
    banError: string;
  };
  adminColaborador: {
    filterAllStatuses: string;
    filterAllCountries: string;
    statusVisible: string;
    statusHidden: string;
    statusPending: string;
    statusRejected: string;
    statsSectionTitle: string;
    statsWatching: string;
    statsWatched: string;
    statsFavorites: string;
    statsComments: string;
    statsReviews: string;
    statsSubscriptions: string;
    notificationsSectionTitle: string;
  };
  adminContent: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsFiltered: string;
    statsDuplicates: string;
    searchPlaceholder: string;
    newItem: string;
    newItemShort: string;
    actionImport: string;
    actionImportShort: string;
    actionShowDuplicates: string;
    columnTitle: string;
    columnPlatform: string;
    columnCategory: string;
    columnSeries: string;
    columnFeatured: string;
    columnActions: string;
    tagDuplicate: string;
    actionEdit: string;
    actionDelete: string;
    deleteTitle: string;
    cancel: string;
    modalNewTitle: string;
    modalEditTitle: string;
    save: string;
    fieldTitle: string;
    fieldUrl: string;
    fieldPlatform: string;
    fieldCategory: string;
    fieldDescription: string;
    fieldLanguage: string;
    fieldThumbnailUrl: string;
    thumbnailHint: string;
    fieldChannelName: string;
    fieldChannelUrl: string;
    fieldSeries: string;
    fieldOfficial: string;
    fieldFeatured: string;
    fieldOrder: string;
    requiredTitle: string;
    requiredUrl: string;
    requiredPlatform: string;
    invalidUrl: string;
    hintTitle: string;
    hintUrl: string;
    hintThumbnailUrl: string;
    hintChannelName: string;
    hintChannelUrl: string;
    hintSeries: string;
    previewButton: string;
    previewWarning: string;
    loadError: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
  };
  adminLogs: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsTotalUsers: string;
    statsTopEndpoints: string;
    statsActions: string;
    filterActionPlaceholder: string;
    filterUserPlaceholder: string;
    filterIpPlaceholder: string;
    filterPathPlaceholder: string;
    actionRefresh: string;
    actionCleanScanners: string;
    actionCleanOld: string;
    cleanModalTitle: string;
    cleanModalDaysLabel: string;
    cleanModalConfirmText: string;
    cleanModalOk: string;
    cleanModalCancel: string;
    anonymous: string;
    loadingText: string;
    emptyText: string;
    columnDate: string;
    columnUser: string;
    columnAction: string;
    columnPath: string;
    columnIp: string;
    columnUserAgent: string;
    columnCount: string;
    paginationPrev: string;
    paginationNext: string;
    pageInfo: string;
    showTotal: string;
    loadError: string;
    cleanError: string;
    cleanScannersError: string;
    filterByUserTooltip: string;
    filterByActionTooltip: string;
    filterByPathTooltip: string;
    filterByIpTooltip: string;
    cleanModalDaysAddon: string;
  };
  seriesForm: {
    headerCreate: string;
    headerEdit: string;
    favoriteButton: string;
    addFavoriteButton: string;
    cancelButton: string;
    unsavedTitle: string;
    unsavedContent: string;
    unsavedOk: string;
    unsavedCancel: string;
    sectionBasic: string;
    sectionFeatured: string;
    fieldFeatured: string;
    helpFeatured: string;
    fieldFeaturedOrder: string;
    sectionCast: string;
    sectionDirectors: string;
    sectionWatchLinks: string;
    sectionRelated: string;
    sectionContent: string;
    fieldTitle: string;
    fieldOriginalTitle: string;
    fieldType: string;
    fieldCountry: string;
    fieldYear: string;
    fieldDurationMinutes: string;
    fieldDurationPerEpisode: string;
    durationMinutesUnit: string;
    fieldUniverse: string;
    universeMain: string;
    universeMainHelp: string;
    fieldBasedOn: string;
    fieldFormat: string;
    fieldProduction: string;
    fieldLanguage: string;
    fieldGenres: string;
    fieldSynopsis: string;
    fieldReview: string;
    fieldSoundtrack: string;
    fieldRating: string;
    fieldObservations: string;
    fieldTags: string;
    fieldImage: string;
    fieldImagePosition: string;
    typeOption_serie: string;
    typeOption_pelicula: string;
    typeOption_corto: string;
    typeOption_especial: string;
    typeOption_anime: string;
    typeOption_reality: string;
    formatOption_regular: string;
    formatOption_vertical: string;
    requiredTitle: string;
    requiredType: string;
    requiredFormat: string;
    requiredSeasonNumber: string;
    helpBasedOn: string;
    helpProduction: string;
    helpLanguage: string;
    helpGenres: string;
    helpTags: string;
    helpImage: string;
    helpImagePosition: string;
    helpRelated: string;
    hintTitle: string;
    hintOriginalTitle: string;
    hintCountry: string;
    hintUniverse: string;
    hintBasedOn: string;
    hintProduction: string;
    hintLanguage: string;
    hintGenres: string;
    hintSynopsis: string;
    hintSoundtrack: string;
    hintRating: string;
    hintObservations: string;
    hintTags: string;
    hintImage: string;
    hintActorName: string;
    hintCharacter: string;
    hintDirectorName: string;
    hintPairingGroup: string;
    hintWatchUrl: string;
    hintRelatedSeries: string;
    castAlertTitle: string;
    castAlertDescription: string;
    castPairingHint: string;
    fieldActorName: string;
    fieldCharacter: string;
    fieldIsMain: string;
    fieldPairingGroup: string;
    addActorButton: string;
    addDirectorButton: string;
    fieldPlatform: string;
    fieldWatchUrl: string;
    fieldOfficial: string;
    addPlatformButton: string;
    seasonAlertTitle: string;
    seasonAlertEdit: string;
    seasonAlertCreate: string;
    fieldSeasonNumber: string;
    fieldEpisodeCount: string;
    editSeasonButton: string;
    addSeasonButton: string;
    relatedSearching: string;
    relatedEmpty: string;
    createButton: string;
    saveButton: string;
    universeModalTitle: string;
    universeCreateButton: string;
    universeCancelButton: string;
    universeNamePlaceholder: string;
    universeDescriptionPlaceholder: string;
    createNewUniverseTitle: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    draftAvailable: string;
    draftLocal: string;
    draftRestore: string;
    draftDiscard: string;
    draftError: string;
    draftSaved: string;
    existingWatchable: string;
    existingCatalog: string;
    openExisting: string;
    compareTitle: string;
    curateSave: string;
    compareSelectAll: string;
    compareHelp: string;
    comparePreserve: string;
    compareField: string;
    compareCurrent: string;
    compareYours: string;
    curationAirDays: string;
    curationPrivate: string;
    curationDubbing: string;
    editConflict: string;
    uploadSuccess: string;
    uploadError: string;
    uploadingLabel: string;
    uploadButton: string;
    favoriteAdded: string;
    favoriteRemoved: string;
    favoriteError: string;
    universeCreated: string;
    universeCreateError: string;
  };
  seasonForm: {
    headerTitle: string;
    backButton: string;
    cancelButton: string;
    sectionBasic: string;
    sectionCast: string;
    castDescription: string;
    fieldSeasonNumber: string;
    requiredSeasonNumber: string;
    fieldTitle: string;
    fieldEpisodeCount: string;
    fieldYear: string;
    fieldSynopsis: string;
    fieldObservations: string;
    fieldImage: string;
    helpImage: string;
    hintImage: string;
    hintTitle: string;
    hintEpisodeCount: string;
    hintSynopsis: string;
    hintObservations: string;
    hintActorName: string;
    hintCharacter: string;
    fieldIsMain: string;
    requiredActorName: string;
    addActorButton: string;
    saveButton: string;
    viewSeriesButton: string;
    uploadButton: string;
    uploadingLabel: string;
    updateSuccess: string;
    saveError: string;
    uploadSuccess: string;
    uploadError: string;
  };
  catalogo: {
    searchPlaceholder: string;
    filtersButton: string;
    alphaFilterTooltip: string;
    titlesCount: string;
    filteredCount: string;
    filterCountry: string;
    filterType: string;
    filterStatus: string;
    filterFavorites: string;
    filterTags: string;
    filterMinRating: string;
    filterFrom: string;
    filterTo: string;
    filterClear: string;
    statusWatched: string;
    statusUnwatched: string;
    favoritesOnly: string;
    universeTitles: string;
    universeExpand: string;
    filteringBy: string;
    filterCountryLabel: string;
    filterTypeLabel: string;
    filterFormatLabel: string;
    filterGenreLabel: string;
    filterLanguageLabel: string;
    filterProductionLabel: string;
    filterDirectorLabel: string;
    filterActorLabel: string;
    filterYearLabel: string;
    filterTagLabel: string;
    drawerTitle: string;
    addFavorite: string;
    removeFavorite: string;
    viewDetail: string;
    watchedTag: string;
    newButton: string;
    emptyFiltered: string;
    emptyCatalog: string;
    clearAllFilters: string;
    paginationTotal: string;
    favoriteAdded: string;
    favoriteRemoved: string;
    favoriteError: string;
    moreInfo: string;
    hideInfo: string;
    infoSeasons: string;
    infoEpisodes: string;
    infoRuntime: string;
    infoActors: string;
    infoNoActors: string;
    infoUnknown: string;
    sortLabel: string;
    sortAZ: string;
    sortZA: string;
    sortYearNew: string;
    sortYearOld: string;
    sortRatingDesc: string;
    quickFilterFeatured: string;
    pageTitle: string;
    pageSubtitle: string;
    quickFiltersLabel: string;
    quickFilterWatchable: string;
    quickFilterPopular: string;
    quickFilterRecent: string;
    quickFilterTrend: string;
    watchHere: string;
  };
  quickPreview: {
    loadError: string;
    open: string;
    close: string;
    synopsis: string;
    noSynopsis: string;
    moreInfo: string;
    fullDetail: string;
    watchNow: string;
    genres: string;
    tags: string;
    cast: string;
    directors: string;
    platforms: string;
    universe: string;
    seasons: string;
    episodes: string;
    runtime: string;
    year: string;
    country: string;
    type: string;
    rating: string;
    language: string;
    company: string;
    character: string;
    hoverHint: string;
  };
  catalogCarousel: {
    viewToggleLabel: string;
    configureButton: string;
    drawerTitle: string;
    drawerHint: string;
    resetButton: string;
    dragHandleAria: string;
    scrollPrev: string;
    scrollNext: string;
    categoryRecentlyAdded: string;
    categoryTopRated: string;
    categoryFranchises: string;
    categoryThailand: string;
    categoryKorea: string;
    categoryJapan: string;
    categoryMovies: string;
    categoryFavorites: string;
  };
  landing: {
    exploreCatalog: string;
    signIn: string;
    description: string;
    goToProfile: string;
    heroBadge: string;
    ctaPrimary: string;
    ctaGoWatching: string;
    heroChipTracking: string;
    heroChipLanguages: string;
    statSeries: string;
    statViews: string;
    statComments: string;
    statReviews: string;
    statEpisodesWeek: string;
    statEpisodesTotal: string;
    statUsersFollowing: string;
    howTitle: string;
    how1Title: string;
    how1Desc: string;
    how2Title: string;
    how2Desc: string;
    how3Title: string;
    how3Desc: string;
    novedadesEyebrow: string;
    novedadesSubtitle: string;
    novedadAiTag: string;
    novedadAiTitle: string;
    novedadAiDesc: string;
    novedadReviewsTag: string;
    novedadReviewsTitle: string;
    novedadReviewsDesc: string;
    novedadSpoilerTag: string;
    novedadSpoilerTitle: string;
    novedadSpoilerDesc: string;
    novedadNotesTag: string;
    novedadNotesTitle: string;
    novedadNotesDesc: string;
    novedadI18nTag: string;
    novedadI18nTitle: string;
    novedadI18nDesc: string;
    novedadVotesTag: string;
    novedadVotesTitle: string;
    novedadVotesDesc: string;
    latestSeriesTitle: string;
    latestSeriesCta: string;
    latestSeriesThisWeek: string;
    reviewSpotlightEyebrow: string;
    reviewSpotlightTitle: string;
    featuresTitle: string;
    featureCatalogTitle: string;
    featureCatalogDesc: string;
    featureRatingsTitle: string;
    featureRatingsDesc: string;
    featureTrackingTitle: string;
    featureTrackingDesc: string;
    featureCommentsTitle: string;
    featureCommentsDesc: string;
    featureFavoritesTitle: string;
    featureFavoritesDesc: string;
    featureStatsTitle: string;
    featureStatsDesc: string;
    footerCtaText: string;

    trackerEyebrow: string;
    trackerTitle: string;
    trackerSubtitle: string;
    trackerFeature1Title: string;
    trackerFeature1Desc: string;
    trackerFeature2Title: string;
    trackerFeature2Desc: string;
    trackerFeature3Title: string;
    trackerFeature3Desc: string;
    trackerCta: string;
    trackerMockSeries: string;
    trackerMockStatus: string;
    trackerMockProgress: string;
    trackerMockSpoiler: string;
    trackerMockNoteTitle: string;
    trackerMockNoteText: string;

    glossaryEyebrow: string;
    glossaryTitle: string;
    glossarySubtitle: string;
    glossaryTermOfTheDay: string;
    glossaryQuizCardTitle: string;
    glossaryQuizCardDesc: string;
    glossaryQuizCardCta: string;
    glossaryExploreCta: string;

    ecosystemEyebrow: string;
    ecosystemTitle: string;
    ecosystemPillar1Title: string;
    ecosystemPillar1Desc: string;
    ecosystemPillar3Title: string;
    ecosystemPillar3Desc: string;
    ecosystemCta: string;

    newsEyebrow: string;
    newsTitle: string;
    newsSubtitle: string;
    newsCta: string;
    heroSubtitle: string;
    novedadesFeaturesTitle: string;
    ecosystemIntro: string;
    ecosystemOfficialTitle: string;
    ecosystemOfficialDesc: string;
    offerTitle: string;
    offerSeriesCount: string;
    offerWatchDesc: string;
    offerWatchCta: string;
    offerFollowDesc: string;
    offerNote: string;
    statWatchable: string;
    statsExploreCta: string;
    authNoAccountTitle: string;
    authNoAccountDesc: string;
    authWithAccountTitle: string;
    authWithAccountDesc: string;
    authSignInGoogle: string;
    loggedInBadge: string;
    startPageInlineLabel: string;
    startPageInlineHint: string;
    pillarWatchBadge: string;
    pillarCatalogBadge: string;
    pillarTrackBadge: string;
    pillarTrackTitle: string;
    pillarTrackDesc: string;
    pillarTrackCta: string;
    pillarScheduleBadge: string;
    pillarScheduleTitle: string;
    pillarScheduleDesc: string;
    pillarScheduleCta: string;
    pillarReviewBadge: string;
    pillarReviewTitle: string;
    pillarReviewDesc: string;
    pillarReviewCta: string;
    pillarStatsBadge: string;
    pillarStatsTitle: string;
    pillarStatsDesc: string;
    pillarStatsCta: string;
    personalizeEyebrow: string;
    personalizeTitle: string;
    personalizeSubtitle: string;
    personalizeOpenAll: string;
    trackerFeature4Title: string;
    trackerFeature4Desc: string;
    trackerMockRatingLabel: string;
  };
  privacyBanner: {
    text: string;
    detailsLink: string;
    accept: string;
  };
  watchHereBanner: {
    own: string;
    contribution: string;
    contributions: string;
  };
  aboutContentNotice: {
    title: string;
    body: string;
    close: string;
  };
  announcementBanner: {
    dismiss: string;
  };
  header: {
    title: string;
    adminModeLabel: string;
  };
  adminShortcuts: {
    dragAria: string;
    alertWithoutReview: string;
    alertWithoutContent: string;
    alertPendingSites: string;
    alertReported: string;
    alertHiddenReviews: string;
  };
  adminNav: {
    ariaLabel: string;
    groupCatalog: string;
    groupCommunity: string;
    groupSystem: string;
    groupModeration: string;
    groupTaxonomies: string;
    groupPublishing: string;
    import: string;
    importShort: string;
    channelSweep: string;
    channelSweepShort: string;
    watchHub: string;
    watchHubShort: string;
    series: string;
    seriesShort: string;
    userEmbed: string;
    userEmbedShort: string;
    tags: string;
    tagsShort: string;
    universes: string;
    universesShort: string;
    actors: string;
    actorsShort: string;
    directors: string;
    directorsShort: string;
    productionCompanies: string;
    productionCompaniesShort: string;
    languages: string;
    languagesShort: string;
    sites: string;
    sitesShort: string;
    platforms: string;
    platformsShort: string;
    content: string;
    contentShort: string;
    comments: string;
    commentsShort: string;
    reviews: string;
    reviewsShort: string;
    news: string;
    newsShort: string;
    glossary: string;
    glossaryShort: string;
    announcements: string;
    announcementsShort: string;
    feedback: string;
    feedbackShort: string;
    suggestions: string;
    suggestionsShort: string;
    support: string;
    supportShort: string;
    info: string;
    infoShort: string;
    logs: string;
    logsShort: string;
    stats: string;
    statsShort: string;
    changelog: string;
    changelogShort: string;
    users: string;
    usersShort: string;
    runtime: string;
    runtimeShort: string;
  };
  activityStats: {
    reviews: string;
    reviewsWeek: string;
    scope: string;
    subtitle: string;
    activeScope: string;
  };
  publicStats: {
    metricScope: string;
    browserChaptersRecently: string;
    teamNote: string;
    recentTitle: string;
    recentHint: string;
    activeMembers: string;
    newMembers: string;
    completedRecently: string;
    commentsRecently: string;
    ratingsRecently: string;
    watchingNow: string;
    watchingUnit: string;
    totalMembers: string;
    trackingMembers: string;
    episodesRecently: string;
    episodesByDay: string;
    episodesLabel: string;
    allTimeTitle: string;
    monthlyRanking: string;
    anonymousWatcher: string;
    rankingUnit: string;
    rankingPosition: string;
    rankingEmpty: string;
    rankingStaff: string;
    rankingPrivacy: string;
    rankingPrivacyLink: string;
  };
  publicWatchStats: {
    sectionTitle: string;
    sectionSubtitle: string;
    playStarts: string;
    completedPlays: string;
    completionRate: string;
    completionRateHint: string;
    communityLikes: string;
    outboundClicks: string;
    outboundClicksHint: string;
    playerVisits: string;
    dailyTrendTitle: string;
    startsLabel: string;
    completionsLabel: string;
    topSeriesTitle: string;
    topSeriesEmpty: string;
    startsUnit: string;
    completionsUnit: string;
    transparencyBadge: string;
    transparencyNote: string;
    privacyLinkText: string;
  };
  adminStats: {
    pageTitle: string;
    totalUsers: string;
    currentlyWatching: string;
    completedThisWeek: string;
    commentsThisWeek: string;
    rankingWatching: string;
    rankingCompleted: string;
    rankingFavorited: string;
    rankingCommented: string;
    rankingRated: string;
    activeUsers: string;
    badgeWatching: string;
    badgeCompleted: string;
    badgeFavorited: string;
    badgeCommented: string;
    chartByTypeTitle: string;
    chartTotalSeries: string;
    chartCompletedByDayTitle: string;
    chartCompletedSeriesLabel: string;
  };
  adminTable: {
    searchPlaceholder: string;
    resultCount: string;
    deleteConfirmTitle: string;
    deleteConfirmContent: string;
    deleteConfirmOk: string;
    deleteConfirmCancel: string;
    deleteSuccess: string;
    deleteError: string;
    columnTitle: string;
    columnCountry: string;
    columnType: string;
    columnSeasons: string;
    columnEpisodes: string;
    columnYear: string;
    columnStatus: string;
    columnActions: string;
    paginationTotal: string;
  };
  editSerieModal: {
    title: string;
    save: string;
    cancel: string;
    loadError: string;
    updateSuccess: string;
    updateError: string;
    fieldTitle: string;
    requiredTitle: string;
    fieldOriginalTitle: string;
    fieldImageUrl: string;
    fieldYear: string;
    fieldType: string;
    requiredType: string;
    fieldCountry: string;
    fieldRating: string;
    fieldBasedOn: string;
    fieldFormat: string;
    requiredFormat: string;
    fieldSynopsis: string;
    fieldReview: string;
    fieldSoundtrack: string;
    fieldObservations: string;
    placeholderTitle: string;
    placeholderOriginalTitle: string;
    placeholderImageUrl: string;
    placeholderYear: string;
    placeholderType: string;
    placeholderCountry: string;
    placeholderRating: string;
    placeholderBasedOn: string;
    placeholderSynopsis: string;
    placeholderReview: string;
    placeholderSoundtrack: string;
    placeholderObservations: string;
    typeOption_serie: string;
    typeOption_pelicula: string;
    typeOption_corto: string;
    typeOption_especial: string;
    basedOnLibro: string;
    basedOnNovela: string;
    basedOnCorto: string;
    basedOnManga: string;
    basedOnAnime: string;
    formatRegular: string;
    formatVertical: string;
  };
  tagPage: {
    titleCountSingular: string;
    titleCountPlural: string;
    seriesWithTag: string;
    empty: string;
  };
  contenidoPage: {
    pageTitle: string;
    subtitle: string;
    filterPlatform: string;
    filterCategory: string;
    filterChannel: string;
    emptyNoContent: string;
    emptyFiltered: string;
    playButton: string;
    unofficialTag: string;
    modalSource: string;
    modalViewOn: string;
    modalRelatedSeries: string;
  };
  feedback: {
    pageTitle: string;
    tabRequests: string;
    tabChangelog: string;
    activeCount: string;
    filteredCount: string;
    searchPlaceholder: string;
    filterTypeLabel: string;
    filterStatusLabel: string;
    sortRecent: string;
    sortVotes: string;
    sortComments: string;
    emptyFiltered: string;
    newRequest: string;
    emptyRequests: string;
    emptyChangelog: string;
    completedSection: string;
    currentVersion: string;
    deleteButton: string;
    createButton: string;
    signInToSend: string;
    formTitle: string;
    formFieldType: string;
    formFieldTitle: string;
    formFieldDescription: string;
    formDescriptionPlaceholder: string;
    formDescriptionHint: string;
    formRequiredType: string;
    formRequiredTitle: string;
    statusPendiente: string;
    statusEnProgreso: string;
    statusCompletado: string;
    statusDescartado: string;
    statusNotificationTitle: string;
    statusNotificationBody: string;
    typeBug: string;
    typeFeature: string;
    typeIdea: string;
    successCreated: string;
    successStatusUpdated: string;
    successDeleted: string;
    errorCreate: string;
    errorVote: string;
    errorStatusUpdate: string;
    errorDelete: string;
    errorUpload: string;
    tabMySolicitudes: string;
    myRequestsEmpty: string;
    commentsCount: string;
    commentsTitle: string;
    commentsEmpty: string;
    commentPlaceholder: string;
    commentSubmit: string;
    commentSuccess: string;
    commentError: string;
    adminBadge: string;
    errorUploadImage: string;
    errorCreateRequest: string;
    imageAltAttachment: string;
    attachImage: string;
    takePhoto: string;
    dropImagesHere: string;
    errorImageType: string;
    errorImageSize: string;
    errorImageDuplicate: string;
  };
  notFound: {
    description: string;
    backLink: string;
  };
  spoilerGate: {
    label: string;
    defaultReason: string;
    reasonEpisodeNotWatched: string;
    reasonReviewSpoilers: string;
    reveal: string;
  };
  episodeNote: {
    title: string;
    privateTag: string;
    hint: string;
    placeholder: string;
    save: string;
    delete: string;
    cancel: string;
    saved: string;
    saveError: string;
    deleted: string;
    deleteError: string;
    deleteConfirm: string;
    loadError: string;
    empty: string;
    lastUpdated: string;
    tooltipOpen: string;
  };
  seriesNote: {
    title: string;
    privateTag: string;
    hint: string;
    placeholder: string;
    save: string;
    delete: string;
    cancel: string;
    saved: string;
    saveError: string;
    deleted: string;
    deleteError: string;
    deleteConfirm: string;
    loadError: string;
    empty: string;
    lastUpdated: string;
    tooltipOpen: string;
  };
  reviews: {
    subtitle: string;
    writeButton: string;
    loginPrompt: string;
    yourReview: string;
    othersTitle: string;
    empty: string;
    anonymous: string;
    edit: string;
    delete: string;
    deleteTitle: string;
    deleteConfirm: string;
    cancel: string;
    save: string;
    modalNewTitle: string;
    modalEditTitle: string;
    fieldTitle: string;
    fieldBody: string;
    fieldVerdict: string;
    fieldLanguage: string;
    fieldTranslateTo: string;
    translateToHint: string;
    translateToPlaceholder: string;
    translatedSuccess: string;
    fieldSpoilers: string;
    fieldStatus: string;
    markdownHint: string;
    verdictPlaceholder: string;
    verdictRecommended: string;
    verdictMixed: string;
    verdictSkip: string;
    statusPublished: string;
    statusDraft: string;
    statusHidden: string;
    spoilerTag: string;
    ratingPlot: string;
    ratingChemistry: string;
    ratingOst: string;
    ratingCasting: string;
    aiAssistTooltip: string;
    aiComingSoon: string;
    aiPolish: string;
    aiSuggestTitle: string;
    aiTranslate: string;
    aiSpoilerCheck: string;
    aiPoweredBy: string;
    aiThinking: string;
    aiCooldownActive: string;
    aiCooldownMessage: string;
    aiSuggestionTitle: string;
    aiSuggestionBody: string;
    aiAccept: string;
    aiDiscard: string;
    aiNeedBody: string;
    aiError: string;
    spoilerDetectedTitle: string;
    spoilerDetectedHint: string;
    spoilerNoneFound: string;
    featuredTag: string;
    voteHelpful: string;
    voteUnhelpful: string;
    spotlightReadMore: string;
    voteLoginRequired: string;
    voteError: string;
    savedDraft: string;
    publishedSuccess: string;
    saveError: string;
    deleteSuccess: string;
    deleteError: string;
    loadError: string;
  };
  adminReviews: {
    title: string;
    subtitle: string;
    statsTotal: string;
    statsPage: string;
    filterAll: string;
    statusPublished: string;
    statusDraft: string;
    statusHidden: string;
    spoilerTag: string;
    featuredTag: string;
    filterPendingSeries: string;
    statsPendingSeries: string;
    statsCoveredSeries: string;
    statsTotalSeries: string;
    searchPlaceholder: string;
    searchPlaceholderPending: string;
    actionViewSeries: string;
    actionWriteReview: string;
    columnUser: string;
    columnTitle: string;
    columnSeries: string;
    columnLanguage: string;
    columnStatus: string;
    columnDate: string;
    columnActions: string;
    actionPreview: string;
    actionView: string;
    actionPublish: string;
    actionHide: string;
    actionFeature: string;
    actionUnfeature: string;
    actionDelete: string;
    featuredOn: string;
    featuredOff: string;
    featuredError: string;
    deleteTitle: string;
    deleteDescription: string;
    deleteConfirm: string;
    cancel: string;
    unnamedUser: string;
    deletedUser: string;
    statusUpdated: string;
    statusError: string;
    deleteSuccess: string;
    deleteError: string;
    loadError: string;
  };
  seriesInfoBlocksManager: {
    title: string;
    description: string;
    addButton: string;
    labelPlaceholder: string;
    bodyPlaceholder: string;
    saveButton: string;
    cancelButton: string;
    loadingMessage: string;
    emptyDescription: string;
    deleteConfirmTitle: string;
    errorLoadingBlocks: string;
    missingFieldsWarning: string;
    blockCreatedSuccess: string;
    blockUpdatedSuccess: string;
    errorSavingBlock: string;
    blockDeletedSuccess: string;
    errorDeletingBlock: string;
    errorReorderingBlocks: string;
    labelSuggestionBasedOn: string;
    labelSuggestionCuriosities: string;
    labelSuggestionAwards: string;
    labelSuggestionControversy: string;
    labelSuggestionProductionData: string;
    labelSuggestionSoundtrack: string;
    labelSuggestionQuotes: string;
  };
  newsAdmin: {
    pageTitle: string;
    pageSubtitle: string;
    totalNewsStat: string;
    allViewOption: string;
    draftStatus: string;
    reviewStatus: string;
    approvedStatus: string;
    publishedStatus: string;
    rejectedStatus: string;
    searchPlaceholder: string;
    generateWithAiButton: string;
    newNewsButton: string;
    tableColumnId: string;
    tableColumnTitle: string;
    tableColumnStatus: string;
    tableColumnAi: string;
    tableColumnCreatedAt: string;
    tableColumnActions: string;
    aiGeneratedTooltip: string;
    deleteConfirmTitle: string;
    deleteButton: string;
    cancelButton: string;
    paginationTotal: string;
    previewModalTitle: string;
    previewSourceLabel: string;
    previewPrivateNotesLabel: string;
    viewSourceButton: string;
    closeButton: string;
    editNewsModalTitle: string;
    newNewsModalTitle: string;
    titleLabel: string;
    titleRequired: string;
    titlePlaceholder: string;
    summaryLabel: string;
    summaryRequired: string;
    summaryPlaceholder: string;
    originalUrlLabel: string;
    originalUrlRequired: string;
    sourceNameLabel: string;
    sourceNameRequired: string;
    sourceNamePlaceholder: string;
    sourceLogoUrlLabel: string;
    sourceLogoUrlPlaceholder: string;
    imageUrlLabel: string;
    imageUrlPlaceholder: string;
    publishedAtLabel: string;
    statusLabel: string;
    privateNotesLabel: string;
    relatedSeriesLabel: string;
    relatedSeriesPlaceholder: string;
    tagsLabel: string;
    publishButton: string;
    discardButton: string;
    privateNotesPlaceholder: string;
    saveChangesButton: string;
    createNewsButton: string;
    aiGeneratorModalTitle: string;
    rewrite: string;
    savedVersion: string;
    aiDisclaimer: string;
    aiUrlLabel: string;
    aiUrlRequired: string;
    aiSourceNameLabel: string;
    aiSourceNameRequired: string;
    aiArticleTextLabel: string;
    aiArticleTextRequired: string;
    aiArticleTextPlaceholder: string;
    generateSummaryButton: string;
    errorLoadingNews: string;
    errorUpdatingStatus: string;
    statusUpdatedSuccess: string;
    errorDeletingNews: string;
    newsDeletedSuccess: string;
    newsUpdatedSuccess: string;
    newsCreatedSuccess: string;
    errorSavingNews: string;
    insufficientEvidence: string;
    aiGenerationError: string;
    aiSummarySuccess: string;
  };
  seriesContentManager: {
    errorLoadingContent: string;
    enterUrlAndPlatform: string;
    contentUpdated: string;
    contentAdded: string;
    errorSaving: string;
    contentDeleted: string;
    errorDeleting: string;
    titleColumn: string;
    platformColumn: string;
    categoryColumn: string;
    actionsColumn: string;
    editButton: string;
    deleteConfirmTitle: string;
    deleteButton: string;
    cancelButton: string;
    addContentButton: string;
    editContentModalTitle: string;
    addContentModalTitle: string;
    saveButton: string;
    titleLabel: string;
    titleRequired: string;
    titlePlaceholder: string;
    urlLabel: string;
    urlRequired: string;
    invalidUrl: string;
    urlPlaceholder: string;
    platformLabel: string;
    platformRequired: string;
    selectPlatformPlaceholder: string;
    categoryLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    thumbnailUrlLabel: string;
    thumbnailUrlExtra: string;
    thumbnailUrlPlaceholder: string;
    channelNameLabel: string;
    channelNamePlaceholder: string;
    officialCheckbox: string;
    featuredCheckbox: string;
    sortOrderLabel: string;
    previewEmbedButton: string;
    previewTitle: string;
  };
  seasonEditForm: {
    editSeasonTitle: string;
    cancelButton: string;
    infoCardTitle: string;
    seasonTitleLabel: string;
    seasonTitlePlaceholder: string;
    episodeCountLabel: string;
    episodeCountPlaceholder: string;
    yearLabel: string;
    yearPlaceholder: string;
    synopsisLabel: string;
    synopsisPlaceholder: string;
    observationsLabel: string;
    observationsPlaceholder: string;
    castCardTitle: string;
    castDescription: string;
    actorNameRequired: string;
    actorNamePlaceholder: string;
    characterPlaceholder: string;
    isMainCheckbox: string;
    addActorButton: string;
    saveChangesButton: string;
    updateSeasonError: string;
    seasonUpdateSuccess: string;
    seasonUpdateError: string;
  };
  serieDetail: {
    backToCatalog: string;
    originalTitle: string;
    typeSerie: string;
    typeMovie: string;
    typeShort: string;
    typeSpecial: string;
    basedOnNovel: string;
    overallRating: string;
    generalInformationTitle: string;
    typeLabel: string;
    countryOfOriginLabel: string;
    yearLabel: string;
    seasonsLabel: string;
    totalEpisodesLabel: string;
    basedOnLabel: string;
    novelValue: string;
    seasonsTitle: string;
    seasonNumber: string;
    episodesCount: string;
    yearValue: string;
    actorsLabel: string;
    observationsTitle: string;
    synopsisTitle: string;
    personalReviewTitle: string;
    actorsCountTitle: string;
    characterNotSpecified: string;
    ratingsByCategoryTitle: string;
    ratingScore: string;
    commentsTitle: string;
    soundtrackTitle: string;
    universeTitle: string;
  };
  clientVersionInfo: {
    copySuccessMessage: string;
    copyErrorMessage: string;
    copyDiagnosticLabel: string;
    copyTooltip: string;
    clientVersionLabel: string;
    versionLine: string;
    buildLine: string;
    envLine: string;
    userAgentLine: string;
    urlLine: string;
    deployedAtLine: string;
  };
  verSerie: {
    watchableOnlyTooltip: string;
    catalogPage: string;
    userFallback: string;
    collaboratorFallback: string;
    contributedByUser: string;
    contributedByCollaborator: string;
    tagMusic: string;
    tagExtra: string;
    tagTrailer: string;
    tagPrivate: string;
    ostNumber: string;
    extraNumber: string;
    trailerNumber: string;
    trailerChapter: string;
    privateVideo: string;
    seasonShort: string;
    chapterTitle: string;
    privateVideos: string;
    play: string;
    partNumber: string;
    partLabel: string;
    splitInParts: string;
    extrasTitle: string;
    filterExtras: string;
    filterChapters: string;
    filterAll: string;
    noEpisodesAvailable: string;
    inMyPersonalCatalogTooltip: string;
    inMyCatalogTag: string;
    watchableOnlyTag: string;
    viewFullDetailsButton: string;
    moveToMyCatalogButton: string;
    seriesMovedToPersonalCatalogSuccess: string;
    couldNotMoveSeriesToCatalogError: string;
    officialPlaybackNote: string;
    creditsLink: string;
    legalNoticeLink: string;
    copyLinkButton: string;
    linkCopiedLabel: string;
    linkCopiedSuccess: string;
    linkCopyError: string;
    previousButton: string;
    nextButton: string;
    nextChapterButton: string;
    autoMarkedChapter: string;
    undoAutoMark: string;
    subtitlesTitle: string;
    subtitlesBody: string;
    regionTitle: string;
    regionBody: string;
    whereToWatchLink: string;
    markChapter: string;
    chapterWatched: string;
    unmarkChapter: string;
    availabilityBlockedHere: string;
    availabilityBlockedSomewhere: string;
    availabilityPlatformOnly: string;
    availabilityAgeRestricted: string;
    availabilityAgeRestrictedSignIn: string;
    signInToWatch: string;
    availabilityRemoved: string;
    openOnYoutube: string;
    episodeSynopsisTitle: string;
    aboutTheSeriesTitle: string;
    episodesTitle: string;
    seasonTitle: string;
    episodeDefaultTitle: string;
  };
  shareButton: {
    shareError: string;
    linkCopied: string;
    copyLinkError: string;
    copyLink: string;
    whatsapp: string;
    shareOption: string;
    share: string;
  };
  noticiasList: {
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    searchResultsLabel: string;
    emptyDescription: string;
    aiBadge: string;
    viewOriginalSource: string;
    loadMoreButton: string;
    fetchError: string;
  };
  sitiosPage: {
    breadcrumbsHome: string;
    breadcrumbsSitios: string;
    pageTitle: string;
    emptySitesDescription: string;
    siteLogoAlt: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    categoryPlaceholder: string;
    noSitesWithFilters: string;
    clearFiltersButton: string;
  };
  seriesSubscribeButton: {
    signInTooltip: string;
    subscribeFailedError: string;
    subscribeSuccessMessage: string;
    unsubscribeSuccessMessage: string;
    updateSubscriptionErrorMessage: string;
    subscribedTooltip: string;
    unsubscribedTooltip: string;
  };
  adminInfo: {
    teamMemberJuanName: string;
    teamMemberJuanRole: string;
    teamMemberJuanBio: string;
    teamMemberFlorName: string;
    teamMemberFlorRole: string;
    teamMemberFlorBio: string;
    linkConfigGithubLabel: string;
    linkConfigVercelLabel: string;
    linkConfigSupabaseLabel: string;
    platformsCardTitle: string;
    noLinksConfiguredDescription: string;
    teamCardTitle: string;
  };
  profileSettings: {
    saveError: string;
    nicknameUpdated: string;
    publicNameTitle: string;
    publicNameHint: string;
    nicknamePlaceholder: string;
    saveButton: string;
    deleteConfirmOk: string;
    deleteAccountButton: string;
    deleteIntro: string;
    deletePolicyKeep: string;
    deletePolicyAnonymize: string;
    deletePolicyDelete: string;
    deleteEmailLabel: string;
    deleteEmailPlaceholder: string;
    deleteEmailHint: string;
    openNotifications: string;
  };
  commentsList: {
    errorMissingId: string;
    warningEmpty: string;
    errorSaving: string;
    successPrivate: string;
    successPublic: string;
    errorSave: string;
    errorReporting: string;
    reportedSuccess: string;
    reportError: string;
    reportModalTitle: string;
    reportModalHint: string;
    reportPlaceholder: string;
    reportButton: string;
    cancelButton: string;
    tooltipPrivate: string;
    privateButtonCompact: string;
    commentButton: string;
    listTitle: string;
    addTitle: string;
    privateLabel: string;
    savePrivateButton: string;
    addButton: string;
    emptyText: string;
    placeholderPublic: string;
    placeholderPrivate: string;
  };
  statWidget: {
    hideWidgetTooltip: string;
    hideWidgetAriaLabel: string;
  };
  notificationsWidget: {
    seasonAddedLabel: string;
    contentAddedLabel: string;
    reviewPublishedLabel: string;
    commentThreadLabel: string;
    seriesApprovedLabel: string;
    seriesRejectedLabel: string;
    testLabel: string;
    defaultNotificationLabel: string;
    timeAgoRecent: string;
    timeAgoMinutes: string;
    timeAgoHours: string;
    timeAgoDays: string;
    emptyDescription: string;
    emptyLink: string;
    unreadCount: string;
    allCaughtUp: string;
    markAllReadButton: string;
    seeAllLink: string;
  };
  embedAttribution: {
    via: string;
    openInOriginalPlatform: string;
    subscribeButton: string;
  };
  liveRegion: {
    useLiveAnnouncerError: string;
  };
  searchBar: {
    placeholder: string;
  };
  accentPicker: {
    colorThemeLabel: string;
  };
  viewStatusToggle: {
    quieroVer: string;
    sinVer: string;
    viendo: string;
    vista: string;
    abandonada: string;
    cancelada: string;
    retomar: string;
    errorUpdating: string;
    statusUpdateSuccess: string;
    errorUpdate: string;
    episodesUnit: string;
    ariaLabel: string;
    tooltipEpisodes: string;
  };
  progressStepper: {
    chapterShort: string;
    at: string;
    epAbbr: string;
    none: string;
    nextUp: string;
    allWatched: string;
    next: string;
    prev: string;
    jumpTo: string;
    error: string;
    finishedTitle: string;
    markComplete: string;
    notYet: string;
    ariaNext: string;
    ariaPrev: string;
    milestone: string;
    changeChapter: string;
  };
  trackCta: {
    applied: string;
    chooseEpisode: string;
  };
  trackingPanel: {
    title: string;
    markWatched: string;
    markUnwatched: string;
    markedWatched: string;
    notesTitle: string;
    episodeNote: string;
    seriesNote: string;
    notesHintNoEpisode: string;
    episodesAfterLast: string;
    followAgain: string;
    localImportOffer: string;
    localImportButton: string;
    localImportSuccess: string;
    changeStatus: string;
    progressTitle: string;
    resume: string;
    publicCommentHint: string;
  };
  posterPlaceholder: {
    noImage: string;
  };
  spoilerFreeProvider: {
    useSpoilerFreeError: string;
  };
  themeProvider: {
    useThemeError: string;
  };
  dashboard: {
    dragHandleAria: string;
    removeWidgetAria: string;
    autofitHeight: string;
    editLayout: string;
    doneEditing: string;
    addWidget: string;
    resetLayout: string;
    resetConfirmTitle: string;
    resetConfirmDescription: string;
    resetConfirmOk: string;
    resetConfirmCancel: string;
    pickerTitle: string;
    pickerEmpty: string;
    pickerAlreadyAdded: string;
  };
  insightDistribution: {
    title: string;
    scope: string;
    country: string;
    genre: string;
    type: string;
    format: string;
    unknown: string;
    more: string;
    clear: string;
  };
  trackingInsights: {
    title: string;
    library: string;
    profile: string;
    scope: string;
    period: string;
    days: string;
    comparison: string;
    previous: string;
    chapters: string;
    series: string;
    minutes: string;
    coverage: string;
    unknownDates: string;
    unknownDurations: string;
    method: string;
    bySeries: string;
    empty: string;
    row: string;
    completed: string;
    signIn: string;
    error: string;
    retry: string;
  };
  profileDashboard: {
    listCount: string;
    listCountHint: string;
    title: string;
    subtitle: string;
    fromClassicLink: string;
    backToClassic: string;
    avgRating: string;
    hoursWatched: string;
    widgetRecentlyCompleted: string;
    widgetRecentlyCompletedDesc: string;
    recentlyCompletedEmpty: string;
    widgetNotifications: string;
    widgetNotificationsDesc: string;
    widgetMyCases: string;
    widgetMyCasesDesc: string;
    widgetMyCasesEmpty: string;
    widgetStatsStrip: string;
    widgetStatsStripDesc: string;
    statsStripConfigTitle: string;
    statsStripConfigHint: string;
    statsStripAllHidden: string;
    widgetHeatmap: string;
    widgetHeatmapDesc: string;
    widgetGenres: string;
    widgetGenresDesc: string;
    genresEmpty: string;
    genresTotalLabel: string;
    widgetCompletedByYear: string;
    widgetCompletedByYearDesc: string;
    completedByYearEmpty: string;
    completedByYearLabel: string;
    editProfile: string;
    preferencesButton: string;
    editLayout: string;
    editLayoutDone: string;
    addWidget: string;
    resetLayout: string;
    streak: string;
    totalEpisodes: string;
    widgetTopGenresList: string;
    widgetTopGenresListDesc: string;
    widgetTopCountries: string;
    widgetTopCountriesDesc: string;
    topCountriesEmpty: string;
    widgetCurrentlyWatching: string;
    widgetCurrentlyWatchingDesc: string;
    currentlyWatchingEmpty: string;
    currentlyWatchingNext: string;
    currentlyWatchingProgress: string;
    widgetTopActors: string;
    widgetTopActorsDesc: string;
    topActorsEmpty: string;
    widgetTopCompanies: string;
    widgetTopCompaniesDesc: string;
    topCompaniesEmpty: string;
    widgetTopRated: string;
    widgetTopRatedDesc: string;
    topRatedEmpty: string;
    widgetFavorites: string;
    widgetFavoritesDesc: string;
    favoritesEmpty: string;
    widgetMyReviews: string;
    widgetMyReviewsDesc: string;
    myReviewsEmpty: string;
    widgetMyDisputes: string;
    widgetMyDisputesDesc: string;
    widgetMyComments: string;
    widgetMyCommentsDesc: string;
    widgetMyDiary: string;
    widgetMyDiaryDesc: string;
    loadError: string;
  };
  serieDashboard: {
    title: string;
    subtitle: string;
    fromClassicLink: string;
    backToClassic: string;
    actorsEmpty: string;
    ratingsEmpty: string;
    widgetHero: string;
    widgetHeroDesc: string;
    widgetInfo: string;
    widgetInfoDesc: string;
    widgetActors: string;
    widgetActorsDesc: string;
    widgetRatings: string;
    widgetRatingsDesc: string;
  };
  catalogoDashboard: {
    title: string;
    subtitle: string;
    fromClassicLink: string;
    backToClassic: string;
    totalSeries: string;
    totalSeasons: string;
    totalEpisodes: string;
    totalActors: string;
    totalCountries: string;
    recentlyAddedTitle: string;
    recentlyAddedEmpty: string;
    widgetStats: string;
    widgetStatsDesc: string;
    widgetRecentlyAdded: string;
    widgetRecentlyAddedDesc: string;
  };
  adminDashboard: {
    title: string;
    subtitle: string;
    backToClassic: string;
    fromClassicLink: string;
    kpiSeries: string;
    kpiReviews: string;
    kpiComments: string;
    kpiUsers: string;
    alertsTitle: string;
    alertsEmpty: string;
    alertSeriesWithoutReview: string;
    alertSeriesWithoutContent: string;
    alertCommentsReported: string;
    alertSuggestedSitesPending: string;
    widgetKPIs: string;
    widgetKPIsDesc: string;
    widgetAlerts: string;
    widgetAlertsDesc: string;
  };
  quickAdmin: {
    title: string;
    moderateComments: string;
    manageContent: string;
    reviewUsers: string;
    reports: string;
    auditLog: string;
    news: string;
  };
  adminHero: {
    greeting: string;
    title: string;
    subtitle: string;
    actionInsights: string;
    actionAuditLog: string;
    actionChangelog: string;
    actionUsers: string;
  };
  runtimeJobs: {
    task: string;
    playability: string;
    news: string;
    daily: string;
    playabilityHint: string;
    newsHint: string;
    dailyHint: string;
    review: string;
    reviewHint: string;
    busy: string;
    done: string;
    failed: string;
    newsDetail: string;
  };
  adminRuntime: {
    pageTitle: string;
    pageSubtitle: string;
    statusSection: string;
    controlsSection: string;
    errorsSection: string;
    refresh: string;
    loading: string;
    updatedAt: string;
    stateEnabled: string;
    stateForced: string;
    stateAuto: string;
    stateOn: string;
    stateOff: string;
    hitsInWindow: string;
    freezeRemaining: string;
    manualForce: string;
    manualAi: string;
    manualLogging: string;
    manualAnonLogging: string;
    minutesLabel: string;
    applyOn: string;
    applyOff: string;
    noErrors: string;
    errorWhen: string;
    errorPath: string;
    errorDetails: string;
    saveSuccess: string;
    saveError: string;
    loadError: string;
    healthTitle: string;
    healthSubtitle: string;
    healthRefresh: string;
    healthLoadError: string;
    cronTitle: string;
    cronHint: string;
    cronNext: string;
    cronRunNow: string;
    cronRunNowConfirm: string;
    cronRunNowDone: string;
    cronRunNowError: string;
    cronEmpty: string;
    cronColDate: string;
    cronColResult: string;
    cronColTrigger: string;
    cronColDuration: string;
    cronColDetail: string;
    cronOk: string;
    cronFailed: string;
    cronTriggerManual: string;
    cronTriggerSchedule: string;
    cronDetail: string;
    cronDetailLogs: string;
    cronDetailNews: string;
    cronBacklog: string;
    workflowsTitle: string;
    workflowBackup: string;
    workflowSmoke: string;
    runSuccess: string;
    runFailure: string;
    runSkipped: string;
    runCancelled: string;
    runInProgress: string;
    noData: string;
    depsTitle: string;
    depDatabase: string;
    depDatabaseDown: string;
    statusOperational: string;
    statusMinor: string;
    statusMajor: string;
    deployTitle: string;
    deployEnv: string;
    deployRegion: string;
    deployCommit: string;
    integrationsTitle: string;
    integrationCron: string;
    integrationYoutube: string;
    integrationGemini: string;
    integrationEmail: string;
    integrationPush: string;
    integrationStorage: string;
    integrationConfigured: string;
    integrationMissing: string;
  };
  adminActivity: {
    title: string;
    empty: string;
    anonymous: string;
    actionCreate: string;
    actionUpdate: string;
    actionDelete: string;
    viewInLogs: string;
  };
  topCommenters: {
    title: string;
    empty: string;
    roleAdmin: string;
    roleModerator: string;
  };
  activityChart: {
    title: string;
    empty: string;
    seriesViews: string;
    seriesActions: string;
    rangeWeek: string;
    rangeMonth: string;
    rangeYear: string;
    rangeAria: string;
    captionWeek: string;
    captionMonth: string;
    captionYear: string;
    viewFullLog: string;
  };
  worldMap: {
    title: string;
    empty: string;
    serieSingular: string;
    seriePlural: string;
  };
  profileMode: {
    label: string;
    basic: string;
    advanced: string;
    admin: string;
  };
  workspace: {
    backToCatalog: string;
    viewPublic: string;
    metaSeasons: string;
    metaEpisodes: string;
    metaReviews: string;
    metaPrivateNotes: string;
    actionEdit: string;
    tabOverview: string;
    tabOverviewPlaceholder: string;
    tabAnalysis: string;
    tabAnalysisPlaceholder: string;
    tabNotes: string;
    tabNotesPlaceholder: string;
    tabData: string;
    tabDataPlaceholder: string;
    tabReviews: string;
    tabReviewsPlaceholder: string;
    overviewSynopsis: string;
    overviewObservations: string;
    overviewReview: string;
    overviewSoundtrack: string;
    overviewUniverse: string;
    dataType: string;
    dataFormat: string;
    dataBasedOn: string;
    dataCatalogScope: string;
    dataRating: string;
    dataCreatedAt: string;
    dataUpdatedAt: string;
    tableColEpisode: string;
    tableColDuration: string;
    tableColTitle: string;
    tableColTone: string;
    tableColToneHint: string;
    tableColSubplots: string;
    tableColSubplotsHint: string;
    tableColSynopsis: string;
    tableColNotes: string;
    tableCellPending: string;
    tableEmpty: string;
    rightRailLinkedReviews: string;
    rightRailEmpty: string;
    rightRailAnonymous: string;
    footerPublicReviewsTitle: string;
    footerPublicReviewsHint: string;
    footerPublicReviewsAction: string;
    footerPrivateNotesTitle: string;
    footerPrivateNotesHint: string;
    footerTeamActivityTitle: string;
    footerTeamActivityHint: string;
    footerAdminToolsTitle: string;
    footerAdminToolsEdit: string;
    footerAdminToolsView: string;
    footerAdminToolsList: string;
    footerPending: string;
  };
  completeness: {
    title: string;
    missingLabel: string;
    tier: {
      low: string;
      mid: string;
      high: string;
    };
    field: {
      synopsis: string;
      imageUrl: string;
      directors: string;
      country: string;
      year: string;
      originalTitle: string;
      review: string;
      tags: string;
      soundtrack: string;
      airDays: string;
      cast: string;
    };
  };
  directorProfile: {
    aliasesLabel: string;
    linksLabel: string;
    linkImdb: string;
    linkMdl: string;
    linkWiki: string;
    birthYear: string;
    awardsTitle: string;
    featuredWorksTitle: string;
    biographyTitle: string;
    filmographyTitle: string;
    filmographyEmpty: string;
    seriesDirected: string;
    backToIndex: string;
    alsoActed: string;
  };
  ver: {
    searchPlaceholder: string;
    searchShowTooltip: string;
    searchHideTooltip: string;
    countryPlaceholder: string;
    platformPlaceholder: string;
    onlyCuratedLabel: string;
    viewStreaming: string;
    viewGrid: string;
    contributeButton: string;
    deleteSuccess: string;
    deleteError: string;
    deleteConfirmTitle: string;
    deleteConfirmDescription: string;
    deleteConfirmOk: string;
    deleteConfirmCancel: string;
    deleteAriaLabel: string;
    removeConfirmTitle: string;
    removeConfirmDescription: string;
    removeConfirmOk: string;
    removeAriaLabel: string;
    removeSuccess: string;
    removeError: string;
    heroSpotlightBadge: string;
    heroYoutubeTag: string;
    heroVimeoTag: string;
    heroEpisodesBadge: string;
    heroPlayButton: string;
    heroInfoButton: string;
    heroCollapseTooltip: string;
    heroExpandTooltip: string;
    configureButton: string;
    drawerTitle: string;
    drawerHint: string;
    resetButton: string;
    dragHandleAria: string;
    scrollPrev: string;
    scrollNext: string;
    categoryRecentlyAdded: string;
    categoryThailand: string;
    categoryKorea: string;
    categoryCommunity: string;
    categoryIndieVimeo: string;
    resultsTitle: string;
    clearFilters: string;
    emptyDescription: string;
    cardEpisodesBadge: string;
    cardPlayButton: string;
    geoRestrictedBadge: string;
    partiallyUnavailableBadge: string;
    unavailableHereBadge: string;
    pageTitle: string;
    pageSubtitle: string;
    allWatchableTitle: string;
  };
  actorProfile: {
    funFactsTitle: string;
    biographyTitle: string;
    filmographyTitle: string;
    filmographyEmpty: string;
    participations: string;
    mainRole: string;
    backToIndex: string;
    externalLinksTitle: string;
    aliasesTitle: string;
    alsoDirected: string;
  };
  companyProfile: {
    catalogTitle: string;
    catalogEmpty: string;
    seriesCount: string;
    websiteLabel: string;
    youtubeLabel: string;
    foundedLabel: string;
    countryLabel: string;
    backToIndex: string;
  };
  peopleIndex: {
    actorsTitle: string;
    actorsSubtitle: string;
    directorsTitle: string;
    directorsSubtitle: string;
    companiesTitle: string;
    companiesSubtitle: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortCredits: string;
    sortAZ: string;
    sortZA: string;
    nationalityAll: string;
    creditsCount: string;
    seriesCount: string;
    resultsCount: string;
    emptyTitle: string;
    emptyDescription: string;
    clearFilters: string;
    prevPage: string;
    nextPage: string;
    pageIndicator: string;
    incompleteBadge: string;
  };
  glosario: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    countryAll: string;
    countryThailand: string;
    countryKorea: string;
    countryJapan: string;
    countryChina: string;
    countryGeneral: string;
    categoryAll: string;
    categoryHonorifics: string;
    categoryRelationships: string;
    categoryGenreConcepts: string;
    categoryUniversity: string;
    categoryFandom: string;
    tagsLabel: string;
    viewDictionary: string;
    viewTrivia: string;
    sectionResources: string;
    sectionContribute: string;
    resourcesTitle: string;
    resourcesDescription: string;
    resourcesEmptyTitle: string;
    resourcesEmptyDescription: string;
    resourceThaiDescription: string;
    resourceJapaneseDescription: string;
    resourceKoreanDescription: string;
    contributeTitle: string;
    contributeDescription: string;
    pendingReview: string;
    approvedTerms: string;
    fieldTerm: string;
    fieldTransliteration: string;
    fieldMeaning: string;
    fieldContext: string;
    fieldExamples: string;
    fieldCommonMistake: string;
    fieldSourceName: string;
    fieldSourceUrl: string;
    fieldNotes: string;
    submitSuggestion: string;
    reviewQueue: string;
    emptyQueue: string;
    statusPending: string;
    statusApproved: string;
    statusRejected: string;
    approveAction: string;
    rejectAction: string;
    meaningLabel: string;
    examplesLabel: string;
    commonMistakeLabel: string;
    sourceLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    backToGlossary: string;
    relatedSeriesTitle: string;
    relatedTermsTitle: string;
    viewTermDetail: string;
  };
  glosarioQuiz: {
    promptTemplate: string;
    questionCounter: string;
    scoreLabel: string;
    correctFeedback: string;
    incorrectFeedbackPrefix: string;
    nextButton: string;
    finishButton: string;
    finishTitle: string;
    playAgainButton: string;
    bestScoreLabel: string;
    promptTermTemplate: string;
    promptOriginTemplate: string;
    promptScriptTemplate: string;
    learnMore: string;
  };
  airDayStatus: {
    today: string;
    delayed1: string;
    delayed2: string;
    delayedMany: string;
    tagToday: string;
    tagDelayed: string;
    airDaysTooltip: string;
    upToDate: string;
    tagUpToDate: string;
  };
  estrenos: {
    title: string;
    subtitle: string;
    disclaimer: string;
    seeAll: string;
    today: string;
    moreCount: string;
    emptyDay: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyAction: string;
    dayMonday: string;
    dayTuesday: string;
    dayWednesday: string;
    dayThursday: string;
    dayFriday: string;
    daySaturday: string;
    daySunday: string;
    subscribeTooltip: string;
    unsubscribeTooltip: string;
  };
  recommendations: {
    similarTitle: string;
    similarSubtitle: string;
    forYouTitle: string;
    forYouSubtitle: string;
    popularTitle: string;
    popularSubtitle: string;
    similarTo: string;
    seeSimilar: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    limit: string;
    picked: string;
    episodeLabel: string;
    justStarting: string;
    episodeOption: string;
    seasonEpisodeOption: string;
    follow: string;
    skip: string;
    saved: string;
    error: string;
    browseCatalog: string;
  };
  tracking: {
    summaryFinished: string;
    summaryWantToWatch: string;
    summaryDropped: string;
    summaryPausedAt: string;
    summaryPaused: string;
    summaryAt: string;
    summaryEmpty: string;
    summaryEmptyNoEpisodes: string;
    wantToWatch: string;
    inWantList: string;
    startWatching: string;
    markAllWatched: string;
    pause: string;
    drop: string;
    clearIntent: string;
    intentCleared: string;
    moreOptions: string;
    unwatchConfirm: string;
    signupTitle: string;
    signupBody: string;
    signupAction: string;
    signupDismiss: string;
    localFooter: string;
    localFooterAction: string;
    freeNoAccountTitle: string;
    freeNoAccountBody: string;
    markChapterShort: string;
    activityThisWeek: string;
    pageViews: string;
    quickSaved: string;
    quickTrigger: string;
    quickWatching: string;
    quickWatched: string;
    quickClear: string;
    filterWantList: string;
  };
  localLibrary: {
    title: string;
    intro: string;
    emptyTitle: string;
    emptyBody: string;
    loadFailed: string;
    progress: string;
    watchChapter: string;
    seeAll: string;
  };
  activityPrivacy: {
    toggleLabel: string;
    countedHint: string;
    notCountedHint: string;
    browserSignal: string;
  };
  communityAlias: {
    appearsAs: string;
    change: string;
    cooldown: string;
    firstWords: string;
    secondWords: string;
    template: string;
    optInLabel: string;
    optInHintOn: string;
    optInHintOff: string;
    yourAlias: string;
    visitorBadge: string;
    accountBadge: string;
  };
  producerReport: {
    title: string;
    short: string;
    intro: string;
    window: string;
    copy: string;
    copied: string;
    copyFailed: string;
    copyHeader: string;
    copyAccounts: string;
    copyChapters: string;
    copySeries: string;
    accounts: string;
    activeAccounts: string;
    chapters: string;
    chaptersHint: string;
    views: string;
    wants: string;
    finishes: string;
    trackers: string;
    privacy: string;
    bySeries: string;
    byChannel: string;
    byCountry: string;
    outbound: string;
    series: string;
    channel: string;
    seriesCount: string;
    country: string;
    unknownCountry: string;
    platform: string;
    clicks: string;
    verFunnelTitle: string;
    verFunnelHint: string;
    openVer: string;
    playStarts: string;
    likes: string;
    outboundClicks: string;
    trafficSectionTitle: string;
    trafficSection: string;
    trafficViews: string;
    copyVerFunnel: string;
  };
  airingAlert: {
    schedule: string;
    body: string;
    action: string;
    loginHint: string;
    done: string;
    emailOffer: string;
    emailAction: string;
    emailSkip: string;
    emailDone: string;
    error: string;
    notificationTitle: string;
    notificationBody: string;
    digestSubject: string;
    digestIntro: string;
    digestAiring: string;
    digestWatching: string;
    digestAction: string;
    digestReason: string;
    digestUnsubscribe: string;
    funnelTitle: string;
    funnelOffers: string;
    funnelClicks: string;
    funnelActivated: string;
    funnelHint: string;
  };
  reactions: {
    groupLabel: string;
    addLabel: string;
    removeLabel: string;
    names: {
      laugh: string;
      love: string;
      fire: string;
      cry: string;
      mindblown: string;
      clap: string;
      wow: string;
      hot: string;
      smirk: string;
      kiss: string;
    };
    choose: string;
    hint: string;
    emptyHint: string;
    saveError: string;
  };
  seriesFacts: {
    title: string;
    subtitle: string;
    empty: string;
    staffSource: string;
    communitySource: string;
    contribute: string;
    modalTitle: string;
    modalHint: string;
    unknown: string;
    official: string;
    officialHint: string;
    done: string;
    saveError: string;
    facts: {
      kiss: string;
      intimacy: string;
      together: string;
      ending: string;
      drama: string;
      sidecouple: string;
      triangle: string;
    };
    values: {
      kiss: { none: string; yes: string; several: string };
      intimacy: { none: string; implied: string; shown: string };
      together: { yes: string; no: string; open: string };
      ending: { happy: string; sad: string; bittersweet: string };
      drama: { light: string; medium: string; heavy: string };
      sidecouple: { yes: string; no: string };
      triangle: { yes: string; no: string };
    };
    spoilerWarning: string;
    communityAnswers: string;
    clearOfficial: string;
  };
  teamTasks: {
    title: string;
    subtitle: string;
    viewBoard: string;
    viewTable: string;
    newTask: string;
    statMine: string;
    loadError: string;
    moveSuccess: string;
    moveError: string;
    columnEmpty: string;
    dragInstructions: string;
    stageBacklog: string;
    stageReady: string;
    stageInProgress: string;
    stageInReview: string;
    stageDone: string;
    stageDiscarded: string;
    stageBacklogHint: string;
    stageReadyHint: string;
    stageInProgressHint: string;
    stageInReviewHint: string;
    stageDoneHint: string;
    stageDiscardedHint: string;
    priorityLow: string;
    priorityMedium: string;
    priorityHigh: string;
    priorityCritical: string;
    typeBug: string;
    typeFeature: string;
    typeIdea: string;
    typeTask: string;
    typeDecision: string;
    typeEpic: string;
    fieldParent: string;
    noParent: string;
    parentLocked: string;
    partOf: string;
    sectionSubtasks: string;
    subtasksEmpty: string;
    newSubtask: string;
    subtaskProgress: string;
    handOffTo: string;
    activityParent: string;
    teamAuthor: string;
    parentError: string;
    disciplineQa: string;
    disciplineDesign: string;
    disciplineProduct: string;
    disciplineDev: string;
    categoryGeneral: string;
    categoryFrontend: string;
    categoryBackend: string;
    categoryCatalog: string;
    categoryUi: string;
    categoryInfra: string;
    fromCommunity: string;
    fromTeam: string;
    unassigned: string;
    githubLinked: string;
    searchPlaceholder: string;
    filterAnyone: string;
    filterMine: string;
    filterAllDisciplines: string;
    filterAllTypes: string;
    filterAllCategories: string;
    filterOrigin: string;
    filterAllOrigins: string;
    filterActive: string;
    filterAll: string;
    tableEmpty: string;
    columnKey: string;
    columnUpdated: string;
    fieldTitle: string;
    fieldTitlePlaceholder: string;
    fieldType: string;
    fieldStage: string;
    fieldPriority: string;
    fieldDiscipline: string;
    fieldCategory: string;
    fieldAssignee: string;
    noDiscipline: string;
    fieldDescription: string;
    fieldDescriptionHint: string;
    fieldCriteria: string;
    fieldCriteriaHint: string;
    fieldAiContext: string;
    fieldAiContextHint: string;
    fieldGithub: string;
    fieldGithubHint: string;
    fieldGithubInvalid: string;
    createTitle: string;
    createConfirm: string;
    createSuccess: string;
    createError: string;
    cancel: string;
    save: string;
    edit: string;
    saveSuccess: string;
    saveError: string;
    backToBoard: string;
    sectionDetails: string;
    sectionImages: string;
    imageAlt: string;
    sectionConversation: string;
    sectionConversationHint: string;
    sectionActivity: string;
    sectionTracking: string;
    sectionAi: string;
    emptyDescription: string;
    emptyCriteria: string;
    emptyAiContext: string;
    commentsEmpty: string;
    commentsEmptyHint: string;
    internalNote: string;
    commentPlaceholder: string;
    commentInternalOn: string;
    commentPublic: string;
    commentPublicReporter: string;
    commentSend: string;
    commentError: string;
    activityEmpty: string;
    activityNone: string;
    someone: string;
    activityCreated: string;
    activityStage: string;
    activityPriority: string;
    activityAssignee: string;
    activityDiscipline: string;
    activityType: string;
    activityCategory: string;
    activityDetails: string;
    reportedBy: string;
    createdAt: string;
    votes: string;
    aiBriefHint: string;
    aiBriefCopy: string;
    aiBriefCopied: string;
    branchCopy: string;
    branchCopied: string;
    copyError: string;
    notifyAssignedTitle: string;
    notifyCommentTitle: string;
  };
  catalogLanding: {
    exploreInCatalog: string;
    exploreByCountry: string;
    exploreCollections: string;
    titleCountSingular: string;
    titleCountPlural: string;
    emptyTitle: string;
    emptyDescription: string;
    viewFullCatalog: string;
  };
};

const es: TranslationShape = {
  discovery: {
    viewLabel: 'Cómo querés explorar',
    viewList: 'Lista',
    filtersTitle: 'Encontrá tu próxima historia',
    filtersHint: 'Combiná filtros y ajustalos cuando quieras.',
    workFilters: 'La historia',
    libraryFilters: 'Tu biblioteca',
    detailFilters: 'Afinar la búsqueda',
  },
  titleExperience: {
    readSynopsis: 'Leer sinopsis completa',
    watch: 'Mirar',
    about: 'Sobre esta historia',
    alerts: 'Avisos',
    favorite: 'Favorito',
    suggest: 'Sugerir una corrección',
    quickActions: 'Acciones del título',
    pinPlayer: 'Fijar reproductor',
    unpinPlayer: 'Soltar reproductor',
  },
  reportStatus: {
    error: 'No se pudo cargar el informe. Reintentá la consulta.',
    generated: 'Consultado:',
    adminScope:
      'Actividad de la comunidad y obras públicas; equipo y cuentas bloqueadas excluidos. Fechas de visualización en UTC; sin fecha, se usa la de registro.',
    producerScope:
      'Eventos en días UTC, no personas únicas. Las marcaciones pueden ser partes o lotes. Las finalizaciones son videos al 80% o al terminar. Seguidores: estado actual. Tablas: hasta 30 series/canales y 20 países/plataformas; cada obra se atribuye al canal con más videos.',
    pilotScope:
      'Clics registrados de los últimos 60 días UTC, no visitas ni conversiones. El equipo y las cuentas bloqueadas no suman. El navegador limita clics repetidos durante 30 segundos.',
    markings: 'Acciones de marcado',
    copyMarkings: '{chapters} acciones de marcado ({browser} sin cuenta)',
    copySeries:
      '- {title}: {chapters} acciones de marcado, {trackers} cuentas la siguen',
  },
  postViewing: {
    quickScoreTitle: 'Puntaje rápido (1–10)',
    quickScoreHint:
      'Elegí un puntaje general o detallá categoría por categoría más abajo.',
    detailedCategoriesTitle: 'Valoración detallada por categoría',
    finishTitle: '¿Qué te pareció la serie?',
    finishSubtitle:
      'Tu valoración y reseña ayudan a la comunidad a elegir qué ver después.',
    yourScore: 'Tu puntaje',
    rateQuick: 'Puntuar (1–10)',
    rateByCategories: 'Detallar por categoría',
    writeReview: 'Escribir reseña',
    editReview: 'Ver o editar tu reseña',
    savedScore: 'Puntaje guardado',
    loginToSave:
      'Iniciá sesión para guardar tu valoración y reseña en tu cuenta.',
    chapterPromptTitle: '¿Qué te dejó el {code}?',
    chapterCommentAction: 'Comentar {code}',
    chapterCommentsTitle: 'Comentarios de {code}',
    chapterNoteAction: 'Nota privada de {code}',
    dismiss: 'Ocultar',
    finishedBannerTitle: '¡Terminaste {title}!',
    finishedRateAction: 'Puntuar serie',
    finishedReviewAction: 'Dejar reseña',
    communitySectionTitle: 'Valoraciones, reseñas y comentarios',
    jumpToRatings: 'Valorar',
    jumpToReviews: 'Reseñas',
    jumpToComments: 'Comentarios',
    statsAttractorTitle: 'Cada capítulo y valoración suma',
    statsAttractorBody:
      'Seguí tus series, puntuá lo que terminás y dejá tu reseña: las métricas anónimas nos ayudan a pedir más series oficiales en nuestra región.',
    statsAttractorTrackCta: 'Ir a Mi seguimiento',
    statsAttractorWatchCta: 'Ver series gratis',
    statsAttractorCommunityCta: 'Reseñas y comunidad',
    statsTopRatedTitle: 'Series mejor valoradas por la comunidad',
    statsTopRatedUnit: 'pts',
    statsRecentReviews: 'Reseñas publicadas (30d)',
  },
  playerRecovery: {
    browseExternal: 'Explorá el catálogo por plataforma',
    externalNotice:
      'También en otras plataformas. El acceso depende de tu país y puede requerir una suscripción.',
    vimeoConnection:
      'Si Vimeo no puede verificar tu conexión, abrí el video en Vimeo y completá la verificación allí.',
    cancel: 'Cancelar',
    title: '¿No se ve el video?',
    description:
      'Probá recargar el reproductor. Si sigue vacío, revisá los datos locales o reiniciá la reproducción.',
    review: 'Revisar datos locales',
    retry: 'Recargar reproductor',
    reset: 'Reiniciar reproducción',
    resetConfirm:
      'Limpia la caché de este sitio, reinicia su funcionamiento local y recarga esta ficha. Conserva tu sesión, preferencias y progreso guardado.',
    online:
      'El navegador informa que hay conexión; esto no comprueba el acceso a la plataforma.',
    offline:
      'El navegador está sin conexión. Reconectate antes de reiniciar la reproducción.',
    localActive:
      'Hay datos locales de MundoBL. Su presencia es normal y no indica un error.',
    localEmpty: 'No se encontraron cachés ni una instalación local del sitio.',
    reviewFailed:
      'No se pudieron revisar los datos locales. Podés volver a intentarlo.',
    resetFailed:
      'No se pudo completar el reinicio. Probá de nuevo o abrí el video en la plataforma.',
    platformNotice:
      'Esta revisión no verifica el acceso al video. Las restricciones por país, membresía o videos retirados dependen de la plataforma y no se resuelven con un reinicio.',
  },

  episodeSource: {
    followOn: 'Seguir a {channelName} en {platform}',
    officialHint:
      'Solo aceptamos obras de fuentes oficiales verificadas que permiten reproducirse aquí.',
    unsupported: 'Pegá un video oficial de YouTube, Vimeo o Dailymotion.',
    unverified: 'Esta obra todavía no tiene una fuente oficial verificada.',
    unavailable: 'No pudimos verificar el video. Intentá nuevamente más tarde.',
    notPlayable: 'Este video no está disponible para reproducir aquí.',
    tooShort: 'El video es demasiado corto para publicarse como episodio.',
    openOn: 'Abrir en {platform}',
  },
  contentCategory: {
    trailer: 'Tráiler',
    clip: 'Clip',
    behindScenes: 'Behind the scenes',
    ost: 'OST / Música',
    interview: 'Entrevista',
    live: 'En vivo',
    serie: 'Serie completa',
    pelicula: 'Película',
    corto: 'Corto',
    playlist: 'Lista de reproducción',
    other: 'Otro',
  },
  welcomeEmail: {
    title: 'Te damos la bienvenida a MundoBL',
    intro:
      'Un catálogo de series BL, GL y otros dramas asiáticos con curaduría humana.',
    library:
      'Organizá tu biblioteca, marcá capítulos y partes, y ajustá estados y fechas de visionado.',
    diary:
      'Consultá tu historial, escribí notas privadas en tu diario y exportá un respaldo desde tu perfil.',
    explore:
      'Encontrá plataformas oficiales, reseñas, conversaciones y un glosario cultural. La disponibilidad depende de cada plataforma y región.',
    consent:
      'Los anuncios por correo requieren que actives los avisos en tus preferencias. Crear una cuenta no te suscribe a campañas.',
    action: 'Abrir mi biblioteca',
    reason: 'Te llega este correo porque acabás de crear tu cuenta en MundoBL.',
  },
  editorial: {
    preserveTracking:
      'Esta operación requiere reconciliar el seguimiento o la clasificación editorial. No se borraron datos.',
    adultTitle: 'Contenido para mayores de 18',
    adultNotice:
      'Confirmá que tenés 18 años o más para abrir esta ficha. Recordamos tu elección durante 30 días en este navegador.',
    scopeNotice:
      'Este aviso se aplica a las fichas clasificadas por el equipo. El catálogo conserva títulos y portadas; las obras sin revisar no se consideran aptas para todo público.',
    accept: 'Tengo 18 años o más y quiero continuar',
    hide: 'Volver a pedir confirmación',
    back: 'Volver al catálogo',
    preferences: 'Preferencias de contenido',
    error: 'No se pudo guardar. Intentá de nuevo.',
    saved: 'Preferencia guardada.',
    conflict:
      'La ficha cambió. Recargá esta página para comparar antes de guardar.',
    classification: 'Clasificación editorial',
    authority:
      'La revisión del equipo tiene prioridad. Los importadores no cambian esta decisión. Clasificamos el contenido, nunca la orientación de sus personajes.',
    warnings: 'Avisos de contenido',
    source: 'Fuente o criterio editorial',
    save: 'Guardar clasificación',
    UNREVIEWED: 'Sin revisar',
    GENERAL: 'Sin restricción +18 identificada',
    ADULT18: 'Mayores de 18',
    SEX: 'Contenido sexual',
    NUDITY: 'Desnudez',
    VIOLENCE: 'Violencia',
    ABUSE: 'Abuso',
    SELF_HARM: 'Autolesiones',
    pilot: 'Piloto GagaOOLala',
    pilotNotice:
      'Clics registrados en los últimos 60 días (UTC). No son personas únicas ni suscripciones. Se excluye al equipo autenticado; el bloqueo de medición, las repeticiones y los bots pueden afectar los totales.',
    day: 'Día (UTC)',
    series: 'Fichas',
    platforms: 'Guía de plataformas',
    clicks: 'Clics',
    privacy:
      'El piloto cuenta clics diarios por sección, sin guardar cuentas, IP ni historial de visionado. La preferencia +18 usa una cookie firmada durante 30 días y no verifica tu identidad.',
  },

  platformGuide: {
    badge: 'Fuentes oficiales',
    title: 'Plataformas y suscripciones',
    intro:
      'Precios observados en las webs oficiales. Pueden variar según país, cuenta y canal de compra.',
    all: 'Todas',
    observed: 'Precio observado',
    consult: 'Consultar precio',
    transparency:
      'Enlaces a fuentes oficiales, sin afiliación confirmada. Cualquier patrocinio futuro se identificará y no decidirá la curaduría.',
    reviewed: 'Fuente consultada',
    country: 'País de la tarifa',
    argentina: 'Argentina',
    unknownCountry: 'No confirmado por la fuente',
    channel: 'Canal consultado',
    web: 'Web',
    period: 'Meses incluidos: {months}',
    taxNote:
      'Importe de referencia. Confirmá impuestos, renovación y precio final antes de contratar. Las tiendas de apps pueden mostrar otra oferta.',
    unconfirmed:
      'No confirmamos una tarifa para tu país. Consultá el precio y las condiciones en la fuente oficial.',
    source: 'Consultar fuente oficial',
    availability:
      'Antes de pagar, comprobá el título, la versión y los subtítulos en tu país. Una suscripción no elimina las restricciones regionales.',
    gaga: 'Catálogo LGBTQ+, BL y GL.',
    viki: 'Dramas asiáticos y planes Viki Pass.',
    iqiyi: 'Series asiáticas y opciones VIP.',
    wetv: 'Series, películas y opciones VIP.',
    youtube: 'Canales oficiales y membresías opcionales por canal.',
    heavenly: 'Contenido BL con membresías y compras individuales.',
    netflix: 'Planes mensuales publicados para Argentina.',
    bilibili: 'Anime y videos; oferta sujeta a la región.',
    crunchyroll: 'Anime, incluidos títulos BL, con planes pagos sin anuncios.',
  },

  qualitySupport: {
    introLabel: 'Presentación',
    purposeLabel: 'Destino de los aportes',
    thanksLabel: 'Agradecimiento',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    close: 'Cerrar',
    message:
      'Te comparto “{title}”, que pienso que te puede interesar. Encontrala en MundoBL.',
    share: 'Compartir',
    copied: 'Enlace copiado',
    copy: 'Copiar enlace',
    copyError: 'No se pudo copiar el enlace.',
    openImage: 'Ampliar imagen',
    imageError: 'No se pudo cargar la imagen original.',
    support: 'Apoyar MundoBL',
    admin: 'Patrocinio',
    intro: 'Un espacio para compartir lo que nos gusta',
    purpose: 'Los aportes ayudan a sostener la infraestructura de MundoBL.',
    thanks: 'Gracias por acompañarnos.',
    voluntary:
      'Disfrutar del sitio, aportar información o dejar palabras de apoyo también tiene valor. Aportar dinero no es obligatorio.',
    demo: 'Vista previa de demostración. Los medios de ejemplo no aceptan aportes.',
    save: 'Guardar borrador',
    publish: 'Publicar / Actualizar publicación',
    hide: 'Ocultar página',
    preview: 'Vista previa',
    add: 'Agregar medio',
    remove: 'Eliminar',
    up: 'Subir',
    down: 'Bajar',
    label: 'Nombre',
    url: 'Enlace HTTPS',
    alias: 'Alias',
    holder: 'Titular',
    bank: 'Entidad',
    currency: 'Moneda',
    link: 'Enlace externo',
    transfer: 'Transferencia',
    enabled: 'Habilitado',
    saved: 'Guardado',
    error: 'No se pudo completar. Revisá los campos y volvé a intentar.',
    conflict:
      'Otra persona modificó la configuración. Recargá antes de continuar.',
    hidden: 'Oculta al público',
    live: 'Publicada',
    reload: 'Recargar',
    instructions:
      'Completá la presentación, el destino de los aportes y al menos un medio real habilitado. Guardá el borrador y revisá la vista previa antes de publicar. Los cambios no afectan lo publicado hasta actualizar la publicación.',
  },
  communitySpace: {
    lists: 'Listas para descubrir',
    searchLists: 'Buscar listas',
    myLists: 'Mis listas',
    newList: 'Crear una lista',
    listsIntro:
      'Historias elegidas por personas. Encontrá tu próxima favorita.',
    emptyLists: 'La próxima recomendación puede ser tuya',
    emptyListsHint:
      'Armá una lista a tu ritmo. Solo vos la ves hasta que decidas publicarla.',
    title: 'Nombre de la lista',
    description: '¿Qué une estas historias?',
    addWork: 'Agregar una obra',
    reason: 'Por qué la recomendás (opcional)',
    up: 'Subir',
    down: 'Bajar',
    remove: 'Quitar',
    save: 'Guardar',
    cancel: 'Cancelar',
    edit: 'Editar',
    preview: 'Vista previa',
    private: 'Privada · solo vos',
    public: 'Pública',
    publish: 'Publicar',
    unpublish: 'Volver a privado',
    publishConfirm:
      'Cualquier persona podrá verla y compartir el enlace. Podés retirarla cuando quieras.',
    deleteConfirm: '¿Eliminar esta lista y sus recomendaciones?',
    copyLink: 'Copiar enlace público',
    copied: 'Enlace copiado',
    conflict:
      'Hay cambios más recientes. Recargá antes de guardar para no sobrescribirlos.',
    saved: 'Cambios guardados',
    topFive: 'Mi Top 5',
    topFiveInvite: '¿Qué historias recomendarías para empezar?',
    topFiveHint:
      'Elegí hasta cinco, a tu ritmo. Se guardan en privado y vos decidís si publicarlas.',
    later: 'Más adelante',
    dismiss: 'No volver a mostrar',
    profile: 'Mi espacio de comunidad',
    profileIntro:
      'Elegí qué mostrar. Tu historial, notas y preferencias personales siguen siendo privados.',
    displayName: 'Nombre público',
    bio: 'Una presentación breve',
    showAvatar: 'Mostrar mi foto de cuenta en el perfil público',
    publishProfile: 'Publicar mi perfil',
    profilePreview: 'Ver mi perfil público',
    blocks: 'Cuentas bloqueadas',
    unblock: 'Desbloquear',
    blockHint:
      'El bloqueo evita interacciones entre cuentas dentro de Comunidad. Lo que publiques sigue visible sin iniciar sesión.',
    emptyProfile: 'Todavía no hay listas publicadas',
    emptyList: 'Agregá tu primera historia',
    publicEditHint:
      'Esta lista es pública. Los cambios guardados serán visibles para todos.',
    moderated: 'Oculto por moderación',
    back: 'Volver a las listas',
    follow: 'Seguir conversación',
    unfollow: 'Dejar de seguir',
    notifyReplies: 'Avisarme de nuevas respuestas',
    mute: 'Silenciar avisos',
    followHint:
      'Seguir no activa avisos. Podés activarlos, silenciarlos o dejar de seguir cuando quieras.',
    draftHint:
      'Guardá tu conversación en privado. Solo vos la ves hasta que decidas publicarla.',
    saveDraft: 'Guardar borrador',
    myTopics: 'Mis conversaciones',
    own: 'Mis publicaciones',
    drafts: 'Borradores',
    following: 'Seguidas',
    newReplies: 'Respuestas nuevas',
    topicPublishConfirm:
      '¿Publicar esta conversación? Cualquiera podrá leerla y compartir su enlace. Podés retirarla cuando quieras.',
    markRead: 'Marcar esta página como leída',
    savePending: 'Agregar a pendientes',
    pendingSaved: 'Guardada en pendientes',
    alreadySaved: 'Ya está en tu seguimiento',
    attachRecommendation: 'Recomendar una obra (opcional)',
    discussEpisode: 'Conversar sobre este capítulo',
    report: 'Denunciar',
    reportSent: 'Denuncia enviada para revisión.',
    block: 'Bloquear usuario',
    reportPrivacy:
      'Tu identidad no se muestra a la persona denunciada. El equipo revisará el contenido público.',
    reportReason: 'Motivo de la denuncia',
    reportDetail: 'Detalles (opcionales)',
    reasonSPAM: 'Spam',
    reasonHARASSMENT: 'Acoso',
    reasonSPOILERS: 'Spoilers sin aviso',
    reasonOTHER: 'Otro motivo',
    moderation: 'Moderación de comunidad',
    moderationHint:
      'Revisá contenido público y registrá cada decisión. Los borradores privados no están disponibles.',
    openReports: 'Pendientes',
    closedReports: 'Revisadas',
    noReports: 'No hay denuncias en esta vista',
    contentUnavailable:
      'Contenido retirado, privado o no disponible. No se puede inspeccionar.',
    targetTOPIC: 'Conversación',
    targetREPLY: 'Respuesta',
    targetLIST: 'Lista',
    targetPROFILE: 'Perfil',
    actionHIDE: 'Ocultar contenido',
    actionRESTORE: 'Quitar restricción',
    actionRESOLVE: 'Resolver',
    actionDISMISS: 'Desestimar',
    audit: 'Historial de decisiones',
    actionReason: 'Motivo de la decisión',
    actionReasonHint: 'Escribí entre 5 y 1000 caracteres.',
    communitySettings: 'Disponibilidad de comunidad',
    settingsHint:
      'Pausar una función limita nuevas publicaciones. No vuelve privados los contenidos ya publicados ni impide retirarlos.',
    conversationsEnabled: 'Conversaciones habilitadas',
    listsEnabled: 'Listas habilitadas',
    profilesEnabled: 'Perfiles públicos habilitados',
    promptEnabled: 'Invitación opcional al Top 5',
    publicParticipation: 'Participación pública',
    metricsHint: 'Lo que se publicó en la comunidad. No cuenta visitas.',
    unansweredRequests: 'Pedidos sin respuestas',
    helpSomeone: 'Sumate a una conversación',
    paused:
      'Esta función está pausada temporalmente. Podés volver a intentarlo más adelante.',
    importNotice:
      'Comunidad: las listas, conversaciones y la presentación del perfil se recuperan en privado, sin reemplazar datos existentes. Las respuestas, seguimientos, bloqueos y denuncias se conservan en el archivo exportado, pero no se reactivan al importar. No se publicará contenido ni se activarán avisos.',
    notifyMe: 'Avisarme cuando respondan',
    publishNote:
      'Cualquiera va a poder leerla. La podés retirar cuando quieras.',
  },
  writerProfile: {
    indexTitle: 'Guionistas',
    indexDescription:
      'Personas con créditos de guion en obras públicas del catálogo o disponibles para ver.',
    role: 'Guionista',
    works: 'Obras acreditadas',
    sources: 'Fuentes',
    creditSource: 'Fuente del crédito',
    empty: 'No hay obras públicas acreditadas.',
  },

  durationStats: {
    hours: 'Horas con duración registrada',
    missing: '{n} videos vistos sin duración: no incluidos.',
  },

  watchDateEditor: {
    title: 'Corregir fecha de visionado',
    date: 'Fecha de visionado (UTC)',
    unknown: 'Fecha desconocida',
    save: 'Guardar',
    cancel: 'Cancelar',
    error: 'No se pudo cargar o guardar la fecha.',
    conflict:
      'El seguimiento cambió. Cerrá y volvé a abrir para revisar la fecha actual.',
  },

  communityHub: {
    eyebrow: 'Comunidad MundoBL',
    welcome: 'Las historias siguen acá',
    intro:
      'Conversá sobre lo que estás viendo, compartí una mirada y encontrá tu próxima historia con otras personas.',
    DISCUSSION: 'Conversar sobre una serie',
    REVIEW_REQUEST: 'Pedir una reseña',
    RECOMMENDATION: 'Pedir recomendaciones',
    all: 'Todo',
    reviews: 'Reseñas',
    unanswered: 'Sin respuesta',
    conversations: 'Conversaciones de la comunidad',
    recentReviews: 'Reseñas recientes',
    open: 'Entrar a la conversación',
    replies: 'respuestas',
    noTopics: 'Todavía no hay conversaciones acá',
    noTopicsHint:
      'Contá qué estás viendo o qué te gustaría descubrir. Tu pregunta puede iniciar la próxima conversación.',
    anonymous: 'Cuenta eliminada',
    newTopic: 'Nueva conversación',
    kind: '¿Qué querés compartir?',
    series: 'Serie o película',
    searchSeries: 'Buscá una obra por su nombre',
    searchHint: 'Escribí al menos 2 letras para buscar',
    episode: 'Capítulo (opcional)',
    wholeSeries: 'Sobre toda la serie',
    topicTitle: 'Título',
    required: 'Elegí una obra',
    titleHint: 'Usá entre 5 y 140 caracteres',
    body: 'Tu mensaje',
    bodyHint: 'Escribí entre 10 y 5000 caracteres',
    spoilers: 'Contiene spoilers',
    episodeSpoilers:
      'Las conversaciones de capítulos se marcan con spoilers automáticamente.',
    publish: 'Publicar',
    promptDISCUSSION: '¿Qué te pareció esta historia?',
    promptREVIEW_REQUEST: '¿Alguien puede reseñar esta serie?',
    promptRECOMMENDATION: 'Busco una historia que…',
    closed: 'Conversación cerrada',
    close: 'Cerrar conversación',
    reopen: 'Reabrir',
    delete: 'Eliminar',
    deleteConfirm:
      '¿Eliminar esta publicación? Esta acción no se puede deshacer.',
    reply: 'Responder',
    replyPlaceholder: 'Compartí tu opinión o una recomendación…',
    noReplies: 'Sé la primera persona en responder',
    showSpoilers: 'Mostrar spoilers',
    login: 'Iniciar sesión para participar',
    writeReview: 'Escribir una reseña',
    replyNotification: 'Respondieron a tu conversación',
    error:
      'No pudimos completar la acción. Revisá los datos e intentá de nuevo.',
    rateLimit:
      'Publicaste varias veces seguidas. Esperá un momento antes de continuar.',
    episodeFormat: 'Temporada {season} · Capítulo {episode}',
  },
  community: {
    search: 'Buscar una serie',
    title: 'Comunidad',
    description:
      'Últimas reseñas públicas. Abrí una ficha para leer, responder o compartir tu opinión.',
    empty: 'Todavía no hay reseñas públicas.',
    read: 'Leer y conversar',
    spoilers: 'Título oculto por spoilers',
  },

  contentMetadata: {
    catalogTitle: 'Ficha y seguimiento',
    catalogDescription:
      'Ficha del catálogo para consultar información y llevar tu seguimiento personal.',
    watchTitle: 'Episodios para ver',
    watchDescription:
      'Explorá los episodios enlazados desde esta página. La disponibilidad y los subtítulos dependen de cada fuente.',
    collectionTitle: 'Series BL y GL para ver',
    collectionDescription:
      'Explorá series BL y GL con episodios enlazados para ver. La disponibilidad, los idiomas y la cantidad de episodios varían según la fuente.',
  },

  trackingHistory: {
    expand: 'Ver {count} movimientos más',
    collapse: 'Ver menos',
    loaded: '{count} movimientos cargados',

    title: 'Historial',
    description:
      'Cambios de seguimiento, solo para vos. Los estados previos no reconstruyen acciones pasadas.',
    search: 'Buscar una serie en el historial',
    empty: 'Todavía no hay cambios en tu historial',
    error: 'No se pudo actualizar el historial',
    more: 'Cargar más',
    refresh: 'Actualizar',
    clear: 'Borrar historial',
    clearConfirm:
      '¿Borrar todo el historial? Tus marcas de progreso y notas se conservarán.',
    cancel: 'Cancelar',
    watchDate: 'Fecha de visionado',
    previousDate: 'Fecha anterior',
    unknown: 'Desconocida',
    season: 'Temporada {n}',
    episode: 'T{season} · cap. {episode}',
    series: 'Serie',
    recorded: 'Estado registrado',
    changed: 'Estado modificado',
    dateChanged: 'Fecha corregida',
    snapshot: 'Estado previo al historial',
  },
  contributionMetadata: {
    search: 'Buscar un nombre existente',
    loadError: 'No se pudieron cargar los nombres.',
    policy:
      'Los aportes usan actores, productoras, países, idiomas, etiquetas y géneros existentes. Los nombres nuevos requieren incorporación editorial de Flor.',
    unresolved:
      'No se guardó ningún cambio. Estos nombres no existen o son ambiguos: {names}. Revisalos o pedí su incorporación a Flor.',
  },
  libraryWorkspace: {
    backup: 'Preferencias de biblioteca',
    title: 'Mi biblioteca',
    scope: 'En toda tu biblioteca',
    preferences:
      'La vista, el orden y los fijados se sincronizan al abrir esta pantalla o volver a ella en tus dispositivos.',
    error:
      'No pudimos sincronizar tus preferencias. Reintentá antes de cambiarlas.',
    saving: 'Guardando preferencias…',
    empty: 'Todavía no agregaste series a tu seguimiento.',
  },
  trackingWorkspace: {
    gaps: 'Hay capítulos anteriores sin marcar',
    title: 'Mi seguimiento',
    subtitle:
      'Retomá tus series, registrá lo que viste y guardá lo que te pasó.',
    settings: 'Mi perfil y mis datos',
    privacy:
      'Tu seguimiento y tus notas son privados. Los comentarios que publiques son públicos.',
    continue: 'En curso',
    diary: 'Diario privado',
    stats: 'Mis estadísticas',
    search: 'Buscar en mis series',
    filter: 'Filtrar por estado',
    all: 'Todas',
    list: 'Lista',
    grid: 'Tarjetas',
    remaining: 'Menos capítulos pendientes',
    pin: 'Fijar serie',
    unpin: 'Desfijar serie',
    manage: 'Capítulos y notas',
    publicComment: 'Conversación pública',
    privateNote: 'Nota privada',
    curated: 'Catálogo de Flor',
    viewing: 'Contenido para ver',
    progress: '{watched} de {total} capítulos vistos',
    upToDate: 'Viste todos los capítulos registrados',
    scope: 'En tus series en curso',
    chapters: 'Capítulos vistos',
    loadError: 'No pudimos cargar tu seguimiento.',
    retry: 'Reintentar',
    noResults: 'No hay series con estos filtros.',
    preferences:
      'La vista, el orden y las series fijadas se guardan en este dispositivo para tu cuenta.',
    season: 'Temporada {n}',
    signIn: 'Iniciar sesión',
    markFinished: 'Marcar como terminada',
    staleTitle: 'Sin actividad hace {days} días. ¿La seguís viendo?',
    stalePause: 'Pausarla',
    staleDrop: 'Abandonarla',
  },
  backup: {
    viewStatuses: 'Seguimiento',
    seriesNotes: 'Notas privadas de series',
    episodeNotes: 'Notas privadas de episodios',
    userRatings: 'Calificaciones',
    favorites: 'Favoritos',
    comments: 'Comentarios',
    featureRequests: 'Propuestas',
    featureVotes: 'Votos',
    suggestedSites: 'Sitios sugeridos',
    other: 'Otros datos',
    skipped: '{n} omitidos',
    missing: '{n} referencias no encontradas; no se importarán.',
    invalid:
      '{n} registros o secciones no válidos; revisá el archivo antes de importar.',
  },
  basedOnAdmin: {
    description:
      'Gestioná los valores de Basado en y las fichas que los usan. Para crear un valor nuevo, escribilo al editar una ficha.',
    search: 'Buscar valor',
    refresh: 'Actualizar',
    error: 'No se pudieron cargar los valores.',
    value: 'Valor exacto',
    series: 'Fichas',
    actions: 'Acciones',
    rename: 'Renombrar',
    merge: 'Fusionar',
    remove: 'Quitar clasificación',
    saved: 'Cambios guardados.',
    conflict:
      'No se pudo guardar. Actualizá la lista: las fichas o el destino pueden haber cambiado. Para un destino existente, usá Fusionar.',
    confirm: 'Aplicar',
    cancel: 'Cancelar',
    source: 'Origen',
    target: 'Valor de destino',
    affected: 'Fichas que cambiarán',
    removeHelp:
      'Se vaciará Basado en en estas fichas. Las fichas no se eliminan.',
  },
  common: {
    goBack: 'Volver',
    language: 'Idioma',
    na: 'N/A',
    private: 'Privado',
    today: 'Hoy',
    yesterday: 'Ayer',
    daysAgo: 'Hace {n} días',
    weeksAgo: 'Hace {n} semanas',
    monthsAgo: 'Hace {n} meses',
    neverWatched: 'Nunca',
    justNow: 'Justo ahora',
    minutesAgo: 'Hace {n} min',
    hoursAgo: 'Hace {n}h',
    backToHome: 'Volver al inicio',
  },
  seriesDetail: {
    tabInfo: 'Información',
    tabContent: 'Contenido',
    tabRatings: 'Puntuación',
    tabReviews: 'Reseñas',
    tabComments: 'Comentarios',
    seasonLabel: 'Temporadas',
    seriesSectionsAriaLabel: 'Secciones de la serie',
    backToCatalog: 'Volver al catálogo',
  },
  seriesHeader: {
    universe: 'Universo',
    originalTitle: 'Título original',
    formatVertical: 'Formato Vertical',
    durationMinutes: '{minutes} min',
    basedOn: 'Basado en {label}',
    typeSerie: 'Serie',
    typePelicula: 'Película',
    typeCorto: 'Corto',
    typeEspecial: 'Especial',
    typeAnime: 'Animé',
    typeReality: 'Reality',
    directorSingular: 'Director',
    directorPlural: 'Directores',
    cast: 'Reparto',
    hasContent: 'Con contenido',
    hasReview: 'Con reseña',
    goToContent: 'Ir a contenido',
    goToReviews: 'Ir a reseñas',
    favoritesOne: '1 favorito',
    favoritesMany: '{n} favoritos',
    favoritesTitle: 'Personas que la tienen en favoritos',
    watchingNow: '{n} viendo ahora',
    watchingNowTitle: 'Personas que la están viendo ahora',
  },
  seriesInfo: {
    fieldTitle: 'Título',
    fieldOriginalTitle: 'Título Original',
    fieldYear: 'Año',
    fieldCountry: 'País',
    fieldType: 'Tipo',
    fieldFormat: 'Formato',
    fieldBasedOn: 'Basado en',
    fieldSeasons: 'Temporadas',
    universeSeasonPosition: 'Temporada {current} de {total}',
    fieldEpisodes: 'Episodios',
    fieldDuration: 'Duración',
    fieldDurationPerEpisode: 'Duración por episodio',
    fieldSoundtrack: 'BSO',
    fieldProduction: 'Productora',
    fieldLanguage: 'Idioma Original',
    fieldDubbings: 'Doblajes',
    fieldGenre: 'Género',
    fieldDirectors: 'Director(es)',
    formatVertical: 'Vertical',
    formatRegular: 'Regular',
    whereToWatch: 'Donde Ver',
    whereToWatchUnknown: 'Todavía no sabemos dónde verla legalmente.',
    whereToWatchSuggest: '¿Sabés dónde? Contanos',
    newsTitle: 'Noticias de la serie',
    unofficial: ' (no oficial)',
    castSection: 'Reparto',
    couplebadge: 'Pareja',
    asCharacter: 'como {character}',
    protagonist: 'Protagonista',
    synopsisSection: 'Sinopsis',
    reviewSection: 'Reseña Personal',
    observationsSection: 'Observaciones',
    privateLabel: 'Solo administradores',
    notesPrivateLabel: 'Reseña y observaciones privadas',
    notesPrivateHelp:
      'Si está activado, sólo los administradores pueden ver la reseña y las observaciones de esta serie.',
    relatedSection: 'Series Relacionadas',
    universeSection: 'Más contenido de este universo',
    carouselPrev: 'Desplazar a la izquierda',
    carouselNext: 'Desplazar a la derecha',
  },
  comments: {
    addTitle: 'Agregar Comentario',
    placeholderPrivate: 'Escribe una nota privada (solo vos la verás)...',
    placeholderPublic:
      'Escribe tus impresiones, opiniones o notas sobre esta serie...',
    placeholderEpisode:
      '¿Qué te pareció este capítulo? Escenas, momentos clave…',
    tooltipPrivate: 'Los comentarios privados solo son visibles para vos',
    privateLabel: 'Privado',
    savePrivateButton: 'Guardar Nota Privada',
    addButton: 'Agregar Comentario',
    privateButtonCompact: 'Nota Privada',
    commentButton: 'Comentar',
    loginPrompt: 'Inicia sesión para dejar un comentario',
    listTitle: 'Comentarios ({n})',
    emptyText: 'No hay comentarios aún',
    warningEmpty: 'Escribe un comentario primero',
    successPrivate: 'Nota privada agregada',
    successPublic: 'Comentario agregado',
    errorSave: 'Error al guardar el comentario',
    reportModalTitle: 'Reportar comentario',
    reportModalHint:
      'Contanos brevemente por qué (opcional). Un admin lo va a revisar.',
    reportPlaceholder: 'Spam, contenido fuera de tema, datos personales...',
    reportButton: 'Reportar',
    cancelButton: 'Cancelar',
    reportedSuccess: 'Comentario reportado. Gracias por avisar.',
    reportError: 'No se pudo reportar',
  },
  seriesStats: {
    source:
      'Reproducciones y me gusta de los videos oficiales en YouTube, según el propio YouTube.',
    views: '{n} reproducciones en YouTube',
    likes: '{n} me gusta en YouTube',
  },
  episodesList: {
    chaptersTitle: 'Capítulos ({n})',
    headerTitle: 'Episodios ({n})',
    parts: '{n} partes',
    extrasNote: 'Y {n} videos más: avances y extras.',
    emptyTextUser: 'Todavía no hay episodios cargados.',
    generateButton: 'Generar',
    addButton: 'Agregar',
    emptyText:
      'No hay episodios registrados. Usa "Generar" o "Agregar" para comenzar.',
    selectedCount: 'Selección: {n}',
    colEpisode: 'Episodio',
    colActions: 'Acciones',
    adminTools: 'Herramientas de edición',
    bulkWatched: 'Vistos',
    bulkUnwatched: 'No vistos',
    bulkDelete: 'Eliminar',
    tooltipWatched: 'Marcar como vistos',
    tooltipUnwatched: 'Marcar como no vistos',
    tooltipDelete: 'Eliminar',
    tooltipEdit: 'Editar',
    watchedTag: 'Visto',
    deleteConfirmTitle: '¿Eliminar episodio?',
    deleteConfirmContent: '¿Estás seguro de eliminar el episodio {n}?',
    deleteBulkConfirmTitle: '¿Eliminar episodios seleccionados?',
    deleteBulkConfirmContent:
      'Se eliminarán {n} episodio(s) con sus comentarios y estados de visualización.',
    confirmOk: 'Sí, eliminar',
    confirmCancel: 'Cancelar',
    successUpdated: 'Episodio actualizado',
    successCreated: 'Episodio creado',
    successDeleted: 'Episodio eliminado',
    successBulkWatched: '{n} episodio(s) marcado(s) como vistos',
    successBulkUnwatched: '{n} episodio(s) marcado(s) como no vistos',
    errorSave: 'Error al guardar el episodio',
    errorDelete: 'Error al eliminar el episodio',
    errorBulkDelete: 'Error al eliminar los episodios',
    errorGenerate: 'Error al generar episodios',
    modalEditTitle: 'Editar Episodio',
    modalNewTitle: 'Nuevo Episodio',
    fieldEpisodeNumber: 'Número de Episodio',
    fieldEpisodeTitle: 'Título (opcional)',
    fieldMinutes: 'Minutos',
    fieldSynopsis: 'Sinopsis',
    hintTitle: 'Ej: The Beginning',
    hintSynopsis: 'Breve descripción de lo que sucede en este episodio...',
    requiredEpisodeNumber: 'Requerido',
    saveButton: 'Guardar',
    createButton: 'Crear',
    cancelButton: 'Cancelar',
    episodesUnit: '{watched}/{total} episodios',
    bulkMarkedWatched: '{n} episodio(s) marcado(s) como vistos',
    bulkMarkedUnwatched: '{n} episodio(s) marcado(s) como no vistos',
    tooltipComments: 'Comentarios ({n})',
    spoilerGateReasonEpisodeNotWatched:
      'Puede tener spoilers. Marcá el capítulo como visto para verlo.',
    commentsPlaceholder:
      '¿Qué te pareció este capítulo? Escenas, momentos clave…',
    embedSectionTitle: '📺 Reproducción oficial (opcional)',
    embedHelpText:
      'Pegá la URL de YouTube/Vimeo del canal oficial. Solo si la plataforma permite embeber legalmente. La plataforma se detecta automáticamente.',
    embedUrlLabel: 'URL del video',
    embedUrlInvalid: 'URL inválida',
    embedUrlPlaceholder: 'https://www.youtube.com/watch?v=...',
    embedChannelNameLabel: 'Canal / Productora',
    embedChannelNamePlaceholder: 'Ej: GMMTV',
    embedChannelUrlLabel: 'URL del canal',
    embedChannelUrlPlaceholder: 'https://www.youtube.com/@GMMTV',
    errorGenerating: 'Error al generar',
  },
  seasonsList: {
    watchedProgress: '{watched} de {total} vistos',
    emptyText: 'No hay temporadas registradas',
    seasonLabel: 'Temporada {n}',
    capsTag: '{n} caps',
    watchedTag: 'Vista',
    editButton: 'Editar',
    synopsisTitle: 'Sinopsis de esta temporada',
    observationsTitle: 'Observaciones',
    commentsTitle: 'Comentarios de esta temporada',
    ratingsTitle: 'Puntuación de esta temporada',
    castTitle: 'Reparto de esta temporada ({n})',
    protagonistTag: 'Protagonista',
  },
  ratingSection: {
    officialLabel: 'Puntuación oficial',
    userAverageLabel: 'Puntuación de usuarios',
    votesSingular: '{n} voto',
    votesPlural: '{n} votos',
    officialTitle: 'Puntuación Oficial',
    officialHint: 'Evalúa cada aspecto de la serie del 1 al 10',
    saveOfficialButton: 'Guardar Puntuación Oficial',
    userTitle: 'Tu Puntuación',
    userHint:
      'Tu puntuación será pública y contribuirá al promedio de usuarios',
    saveUserButton: 'Guardar Mi Puntuación',
    loginPrompt: 'Inicia sesión para puntuar esta serie',
    userAverageTitle: 'Promedio de Usuarios por Categoría',
    successOfficial: 'Puntuaciones oficiales guardadas',
    errorOfficial: 'Error al guardar las puntuaciones',
    successUser: 'Tu puntuación fue guardada',
    errorUser: 'Error al guardar tu puntuación',
    catTrama: 'Trama',
    catCasting: 'Casting',
    catDireccion: 'Dirección',
    catGuion: 'Guión',
    catProduccion: 'Producción',
    catFotografia: 'Fotografía',
    catBso: 'Banda Sonora',
    catQuimicaPrincipal: 'Química de pareja principal',
    catQuimicaSecundaria: 'Química de pareja secundaria',
    errorSaving: 'Error al guardar',
  },
  viewStatus: {
    quieroVer: 'Quiero verla',
    sinVer: 'Sin ver',
    viendo: 'Viendo ahora',
    vista: 'Vista',
    abandonada: 'Abandonada',
    cancelada: 'Serie cancelada',
    retomar: 'En pausa',
    ariaLabel: 'Estado de visualización',
    tooltipEpisodes: '{watched} de {total} episodios vistos',
    episodesUnit: '{watched}/{total} episodios',
    errorUpdate: 'Error al actualizar el estado',
    statusMessage: 'Estado: {label}',
  },
  watchingDashboard: {
    loginPrompt: 'Iniciá sesión para ver tu lista de series',
    emptyText: 'No estás viendo ninguna serie actualmente',
    exploreCatalog: 'Explorar Catálogo',
    removeTitle: 'Remover de viendo ahora',
    nextLabel: 'Siguiente',
    openSeries: 'Ver ficha',
    editButton: 'Editar',
    countOne: 'Viendo 1 serie',
    countMany: 'Viendo {n} series',
    sortLabel: 'Ordenar por:',
    sortLastWatched: 'Última actividad',
    sortName: 'Nombre (A-Z)',
    sortStart: 'Fecha de estreno',
    sortNext: 'Próxima por ver',
    airToday: 'Hoy sale capítulo',
    airTodayTag: 'Hoy',
    airDelayed: 'Salió hace {n} días y todavía no lo marcaste',
    airDelayedTag: '+{n}d',
    airTooltip: 'Se emite: {days} · {status}',
    markNextCode: 'Vi el {code}',
    removedMessage: '"\{title}" removida de "Viendo ahora"',
    errorRemove: 'Error al remover de la lista',
    episodeMarkedMessage: 'Capítulo {ep} marcado como visto',
    errorMarkEpisode: 'No se pudo marcar el capítulo',
    markEpisodeTooltip: 'Marcar {ep} como visto',
    markNextLabel: 'Vi el ep. {n}',
    markCompleteLabel: 'Terminé la serie',
    markCompleteConfirm: '¿Marcar "{title}" como terminada?',
    completedMessage: 'Marcaste "{title}" como terminada',
    noEpisodesHint: 'Sin capítulos cargados: se marca completa de una vez',
    watchNow: 'Seguir viendo',
    recapTitle: 'Tus últimos 30 días',
    recapSummary:
      '{chapters} capítulos · {hours} h · {finished} series terminadas',
    recapPrevious: 'Los 30 días anteriores: {chapters} capítulos',
    recapTop: 'Lo que más viste: {title}',
    recapLink: 'Ver mis estadísticas',
  },
  appLayout: {
    skipToContent: 'Saltar al contenido principal',
  },
  sidebar: {
    catalog: 'Catálogo',
    watching: 'Viendo Ahora',
    novedades: 'Novedades',
    feedback: 'Feedback',
    sites: 'Sitios de Interés',
    content: 'Contenido',
    administration: 'Administración',
    collaboratorPanel: 'Mi panel de colaborador',
    series: 'Series',
    tags: 'Tags',
    universes: 'Universos',
    actors: 'Actores',
    directors: 'Directores',
    users: 'Usuarios',
    comments: 'Comentarios',
    reviews: 'Reseñas',
    productionCompanies: 'Productoras',
    languages: 'Idiomas',
    adminStats: 'Estadísticas',
    adminHome: 'Panel principal',
    groupCatalog: 'Catálogo',
    groupCommunity: 'Comunidad',
    groupSystem: 'Sistema',
    info: 'Info',
    logs: 'Logs',
    changelog: 'Novedades',
    collapseMenu: 'Colapsar menu',
    expandMenu: 'Expandir menu',
    login: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    switchToLight: 'Cambiar a modo claro',
    switchToDark: 'Cambiar a modo oscuro',
    dark: 'Oscuro',
    light: 'Claro',
    profile: 'Mi Perfil',
    stats: 'Estad\u00edsticas',
    runtime: 'Runtime',
    ver: 'Ver series',
    platforms: 'Plataformas y planes',
    glossary: 'Glosario cultural',
    about: 'Acerca de MundoBL',
  },
  navSections: {
    watch: 'Para ver acá',
    follow: 'Para seguir',
    explore: 'Explorar',
    people: 'Personas y productoras',
    community: 'Comunidad',
    help: 'Ayuda y proyecto',
    manage: 'Administración',
  },
  profile: {
    loginRequired: 'Inicia sesión para ver tu perfil',
    memberSince: 'Miembro desde',
    statWatched: 'Vistas',
    statWatching: 'Viendo',
    statAbandoned: 'Abandonadas',
    statToRewatch: 'En pausa',
    statFavorites: 'Favoritos',
    statRatings: 'Ratings',
    statComments: 'Comentarios',
    statReviews: 'Reseñas',
    sectionWatching: 'Viendo ahora',
    sectionRecent: 'Completadas recientemente',
    sectionFavorites: 'Mis favoritos',
    sectionMyComments: 'Mis comentarios',
    sectionMyReviews: 'Mis reseñas',
    reviewStatusDraft: 'Borrador',
    reviewStatusHidden: 'Oculta',
    reviewEmptyText:
      'Aún no escribiste reseñas. Cuando termines una serie, vení a contar qué te pareció.',
    sectionDisputes: 'Mis disputas',
    commentsSelectAll: 'Seleccionar todo',
    commentsSelectedCount: '{n} seleccionados',
    commentsDeleteSelected: 'Eliminar seleccionados',
    commentsDeleteSuccess: 'Se eliminaron {n} comentarios',
    commentsDeleteError: 'No se pudieron eliminar los comentarios',
    commentsLoadError: 'No se pudieron cargar los comentarios',
    commentsEmpty: 'Todavía no tienes comentarios',
    commentsExport: 'Descargar JSON',
    diarySearchPlaceholder: 'Buscar en tus notas...',
    diaryFilterAll: 'Todas',
    diaryFilterSeries: 'Series',
    diaryFilterEpisodes: 'Capítulos',
    diaryEmpty: 'Todavía no escribiste ninguna nota',
    diaryLoadError: 'No se pudieron cargar tus notas',
    diaryExport: 'Descargar JSON',
    diaryEdited: 'editada',
    commentsPublic: 'Público',
    commentsPrivate: 'Privado',
    commentsTargetUnknown: 'Sin referencia',
    commentsSearchPlaceholder: 'Buscar en mis comentarios...',
    commentsFilterAll: 'Todo',
    commentsFilterPublic: 'Públicos',
    commentsFilterPrivate: 'Privados',
    commentsFilterTargetAll: 'Todos los tipos',
    commentsFilterReported: 'Solo reportados',
    commentsTargetSeries: 'Serie',
    commentsTargetSeason: 'Temporada',
    commentsTargetEpisode: 'Episodio',
    commentsSetPublic: 'Marcar públicos',
    commentsSetPrivate: 'Marcar privados',
    commentsVisibilityUpdateError: 'No se pudo actualizar la visibilidad',
    commentsVisibilityPublicSuccess: 'Comentarios marcados como públicos',
    commentsVisibilityPrivateSuccess: 'Comentarios marcados como privados',
    commentsReportCount: '{n} reportes',
    commentsEdit: 'Editar',
    commentsEditTitle: 'Editar comentario',
    commentsEditPlaceholder: 'Actualiza el contenido del comentario',
    commentsEditSave: 'Guardar',
    commentsEditCancel: 'Cancelar',
    commentsEditSuccess: 'Comentario actualizado',
    commentsEditError: 'No se pudo actualizar el comentario',
    commentsOpenDispute: 'Abrir disputa',
    disputesEmpty: 'No has creado disputas',
    disputesLoadError: 'No se pudieron cargar las disputas',
    disputeOpenTitle: 'Nuevo descargo',
    disputePlaceholder:
      'Explica por que consideras que este comentario no incumple reglas',
    disputeSubmit: 'Enviar descargo',
    disputeCancel: 'Cancelar',
    disputeSuccess: 'Descargo enviado correctamente',
    disputeError: 'No se pudo crear la disputa',
    disputeForComment: 'Comentario #{n}',
    sectionStats: 'Estadísticas detalladas',
    statsHoursWatched: 'Horas vistas',
    statsActiveDays: 'Días activos esta semana',
    statsTopGenres: 'Géneros más vistos',
    statsTopCountries: 'Países más vistos',
    statsTopActors: 'Actores más vistos',
    statsTopProductionCompanies: 'Productoras más vistas',
    statsCompletedByYear: 'Completadas por año',
    statsNoData: 'Sin datos aún',
    statsModeLabel: 'Vista',
    statsModeBasic: 'Básica',
    statsModeAdvanced: 'Avanzada',
    statsTopNLabel: 'Top N',
    statsTopN5: '5',
    statsTopN10: '10',
    statsTopN25: '25',
    statsTopN50: '50',
    statsTopNAll: 'Todos',
    statsRestoreWidgets: 'Widgets ocultos:',
    statsEpisodesLabel: 'episodios',
    statsStreakTitle: 'Racha máxima (12 sem.)',
    statsStreakDays: 'días consecutivos',
    statsAvgRating: 'Calificación promedio',
    statsRatingsGiven: 'calificaciones dadas',
    statsByType: 'Por tipo de contenido',
    statsTopRated: 'Series mejor calificadas',
    sectionSettings: 'Configuración',
    sectionSubscriptions: 'Suscripciones a novedades',
    sectionSubscriptionsHint:
      'Series que vas siguiendo. Te avisamos cuando hay nuevos episodios.',
    settingsAppearanceTitle: 'Apariencia y accesibilidad',
    settingsAppearanceHint:
      'Tema, color de acento, tono base, fuente, tamaño de texto, densidad y animaciones. Estas preferencias viven en este navegador.',
    settingsAppearanceOpen: 'Abrir preferencias',
    settingsSessionTitle: 'Sesión y caché',
    settingsSessionHint:
      'Soluciona problemas raros: limpiá el caché local, reseteá el Service Worker o cerrá sesión en todos los dispositivos.',
    settingsDangerTitle: 'Zona peligrosa',
    settingsDangerHint:
      'Eliminá tu cuenta con confirmación por email. Esta acción es irreversible.',
    settingsResetDataButton: 'Borrar mi historial y stats',
    settingsResetDataConfirmTitle: '¿Borrar todo tu historial de seguimiento?',
    settingsResetDataConfirmDescription:
      'Se elimina lo que viste, tus calificaciones, favoritos y notas privadas. Tu cuenta y comentarios públicos NO se tocan. Los gráficos de tu perfil y los logros de ver, calificar y favoritos vuelven a cero. No se puede deshacer.',
    settingsResetDataSuccess: 'Historial y estadísticas borrados',
    settingsResetDataError: 'Error al borrar el historial',
    settingsPrivacyTitle: 'Privacidad y datos',
    settingsPrivacyHint:
      'Descargá una copia completa de tus datos personales (comentarios, ratings, view-status, favoritos, votos, notificaciones). También podés restaurar datos desde un JSON exportado.',
    settingsExportData: 'Exportar mis datos',
    settingsImportData: 'Importar datos',
    settingsImportTitle: 'Importar datos desde JSON',
    settingsImportFileLabel: 'Archivo JSON',
    settingsImportFileHint:
      'Subí un archivo exportado previamente (máximo 5MB). El import nunca borra datos existentes, solo agrega lo que falta.',
    settingsImportPreviewButton: 'Vista previa (sin guardar)',
    settingsImportConfirmButton: 'Confirmar importación',
    settingsImportCancelButton: 'Cancelar',
    settingsImportPreviewTitle: 'Vista previa',
    settingsImportNothingToImport: 'No hay nada nuevo para importar.',
    settingsImportSuccess: 'Importación completada.',
    settingsImportError: 'No se pudo procesar el archivo.',
    settingsImportInvalidFile:
      'El archivo no es un JSON válido o no tiene el formato esperado.',
    settingsImportSafetyNotice:
      'Tu rol, email y identidad nunca se modifican via import. Solo se importan tus propios contenidos (ratings, comentarios, etc.). Items que ya existen se omiten.',
    settingsComingSoon: 'Próximamente',
    settingsIrreversible: 'Irreversible',
    settingsExportSuccess: 'Tu archivo JSON se descargó correctamente.',
    settingsExportError: 'No se pudo exportar tu cuenta en este momento.',
    settingsDeleteTitle: 'Eliminar cuenta',
    settingsDeleteIntro:
      'Esta acción elimina tu cuenta y datos personales. Elegí qué hacer con tus comentarios públicos.',
    settingsDeletePolicyKeep:
      'Conservar comentarios públicos (la autoría puede anonimizarse)',
    settingsDeletePolicyAnonymize:
      'Anonimizar comentarios públicos (recomendado)',
    settingsDeletePolicyDelete: 'Eliminar todos mis comentarios públicos',
    settingsDeleteEmailLabel:
      'Escribe tu email para confirmar la eliminación de la cuenta',
    settingsDeleteEmailPlaceholder: 'tu-email@ejemplo.com',
    settingsDeleteEmailHint: 'Email esperado:',
    settingsDeleteConfirmButton: 'Eliminar cuenta',
    settingsDeleteCancelButton: 'Cancelar',
    settingsDeleteSuccess: 'Tu cuenta fue eliminada.',
    settingsDeleteError: 'No se pudo eliminar tu cuenta.',
    settingsDeleteMissingEmail:
      'No encontramos tu email de sesión para confirmar la acción.',
    sectionMyStats: 'Mis estadísticas',
    sectionReviewsActivity: 'Actividad de reseñas',
    sectionCountries: 'Países favoritos',
    sectionYearSummary: 'Resumen anual',
    sectionCollections: 'Mis listas',
    sectionFollowedTitles: 'Títulos seguidos',
    sectionNotifications: 'Notificaciones',
    sectionCases: 'Mis casos de feedback',
    sectionAchievements: 'Logros y hitos',
    customizeTitle: 'Personalizar mi perfil',
    customizeHint:
      'Mostrá u ocultá los paneles de tu perfil. Tus preferencias se guardan en este dispositivo.',
    customizeReset: 'Restaurar todos',
    customizeButton: 'Personalizar',
    reviewDeletedSuccess: 'Reseña eliminada',
    reviewDeletedError: 'No pudimos eliminar la reseña',
    reviewDeleteConfirm: '¿Eliminar esta reseña?',
    reviewDeleteOk: 'Eliminar',
    reviewDeleteCancel: 'Cancelar',
    reviewDeleteAriaLabel: 'Eliminar reseña',
    overviewLoadError: 'No pudimos cargar tu perfil.',
    overviewBackToClassic: 'Volver a la vista clásica',
    overviewDashboardLink:
      '¿Querés reordenar los paneles? Abrí la vista configurable →',
    overviewViewAll: 'Ver todos',
    overviewViewLess: 'Ver menos',
    overviewViewAllCount: 'Ver todos ({count})',
    overviewCommentsEmpty: 'Aún no comentaste en ninguna serie.',
    overviewCommentsFilterEmpty:
      'No hay comentarios que coincidan con el filtro.',
    overviewYearWatchedLabel: 'Vistos en {year}',
    overviewLoading: 'Cargando...',
    overviewViewAllComments: 'Ver todos los comentarios ({count})',
    overviewCommentsSearchPlaceholder: 'Buscar en comentarios...',
    settingsCardNotificationsTitle: 'Notificaciones',
    settingsCardNotificationsDesc: 'Email, push y preferencias',
  },
  achievements: {
    firstStepName: 'Primer paso',
    firstStepDesc: 'Marcá tu primera serie como vista',
    starterName: 'Iniciante',
    starterDesc: 'Ver 10 series diferentes',
    explorerName: 'Explorador',
    explorerDesc: 'Ver 50 series diferentes',
    completionistName: 'Coleccionista',
    completionistDesc: 'Ver 100 series diferentes',
    firstReviewName: 'Primera reseña',
    firstReviewDesc: 'Publicar tu primera reseña',
    criticName: 'Crítico',
    criticDesc: 'Publicar 10 reseñas',
    voiceName: 'Comunidad',
    voiceDesc: 'Publicar 50 comentarios',
    raterName: 'Puntuador',
    raterDesc: 'Valorar 25 series',
    fanName: 'Fan de corazón',
    fanDesc: 'Agregar 25 títulos a favoritos',
    bingerName: 'Maratoneador',
    bingerDesc: 'Acumular 100 horas vistas',
    streak7Name: 'Racha semanal',
    streak7Desc: 'Lograr una racha de 7 días',
    streak30Name: 'Mes constante',
    streak30Desc: 'Lograr una racha de 30 días',
    glossaryContributorName: 'Voz cultural',
    glossaryContributorDesc: 'Sumar un término aprobado al Glosario Cultural',
    glossaryScholarName: 'Colaborador cultural',
    glossaryScholarDesc: 'Sumar 5 términos aprobados al Glosario Cultural',
    triviaMasterName: 'Sabelotodo cultural',
    triviaMasterDesc:
      'Sacar puntaje perfecto en la trivia del Glosario Cultural',
    onARollName: 'En racha',
    onARollDesc: 'Terminar 3 series',
    hookedName: 'Enganche total',
    hookedDesc: 'Terminar 5 series',
    devoteeName: 'Devoción',
    devoteeDesc: 'Terminar 25 series',
    legendName: 'Leyenda',
    legendDesc: 'Terminar 250 series',
    episodes50Name: 'Cincuenta capítulos',
    episodes50Desc: 'Marcar 50 capítulos como vistos',
    episodes250Name: 'Maratón largo',
    episodes250Desc: 'Marcar 250 capítulos como vistos',
    episodes1000Name: 'Mil capítulos',
    episodes1000Desc: 'Marcar 1000 capítulos como vistos',
    hours10Name: 'Primeras horas',
    hours10Desc: 'Acumular 10 horas vistas',
    hours500Name: 'Quinientas horas',
    hours500Desc: 'Acumular 500 horas vistas',
    countries3Name: 'Pasaporte',
    countries3Desc: 'Terminar series de 3 países',
    countries6Name: 'Vuelta al mapa',
    countries6Desc: 'Terminar series de 6 países',
    genres10Name: 'Paladar amplio',
    genres10Desc: 'Terminar series de 10 géneros distintos',
    streak3Name: 'Tres al hilo',
    streak3Desc: 'Marcar capítulos 3 días seguidos',
    activeDays7Name: 'Visita frecuente',
    activeDays7Desc: 'Entrar a MundoBL 7 días distintos',
    activeDays30Name: 'De la casa',
    activeDays30Desc: 'Entrar a MundoBL 30 días distintos',
    activeDays100Name: 'Cien días',
    activeDays100Desc: 'Entrar a MundoBL 100 días distintos',
    firstRatingName: 'Primera nota',
    firstRatingDesc: 'Valorar tu primera serie',
    ratings100Name: 'Jurado',
    ratings100Desc: 'Valorar 100 series',
    reviews5Name: 'Pluma activa',
    reviews5Desc: 'Publicar 5 reseñas',
    reviews25Name: 'Columna propia',
    reviews25Desc: 'Publicar 25 reseñas',
    helpful10Name: 'Reseña útil',
    helpful10Desc: 'Recibir 10 votos de "útil" en tus reseñas',
    helpful50Name: 'Voz de referencia',
    helpful50Desc: 'Recibir 50 votos de "útil" en tus reseñas',
    featuredReviewName: 'Destacada',
    featuredReviewDesc: 'Que una reseña tuya quede destacada',
    firstCommentName: 'Primera palabra',
    firstCommentDesc: 'Publicar tu primer comentario',
    comments10Name: 'Conversación',
    comments10Desc: 'Publicar 10 comentarios',
    firstTopicName: 'Abrir el debate',
    firstTopicDesc: 'Crear tu primer tema en la comunidad',
    replies10Name: 'Buena compañía',
    replies10Desc: 'Responder 10 veces en la comunidad',
    publicListName: 'Curaduría',
    publicListDesc: 'Publicar una lista de recomendaciones',
    firstShareName: 'Pasala',
    firstShareDesc: 'Compartir una serie',
    shares5Name: 'Boca a boca',
    shares5Desc: 'Compartir 5 series distintas',
    shares20Name: 'Embajada BL',
    shares20Desc: 'Compartir 20 series distintas',
    firstSuggestionName: 'Ojo atento',
    firstSuggestionDesc: 'Que aprueben tu primera sugerencia a una ficha',
    suggestions5Name: 'Mano en el catálogo',
    suggestions5Desc: 'Que aprueben 5 sugerencias a fichas',
    episodes2500Name: 'Dos mil quinientos',
    episodes2500Desc: 'Marcar 2500 capítulos como vistos',
    hours1000Name: 'Mil horas',
    hours1000Desc: 'Acumular 1000 horas vistas',
    streak14Name: 'Dos semanas',
    streak14Desc: 'Marcar capítulos 14 días seguidos',
    activeDays365Name: 'Un año en MundoBL',
    activeDays365Desc: 'Entrar a MundoBL 365 días distintos',
    helpful100Name: 'Referente',
    helpful100Desc: 'Recibir 100 votos de "útil" en tus reseñas',
    comments100Name: 'Charla infinita',
    comments100Desc: 'Publicar 100 comentarios',
    topics5Name: 'Anfitrión',
    topics5Desc: 'Crear 5 temas en la comunidad',
    replies50Name: 'Pilar de la comunidad',
    replies50Desc: 'Responder 50 veces en la comunidad',
    publicLists3Name: 'Curaduría fina',
    publicLists3Desc: 'Publicar 3 listas de recomendaciones',
    seriesFacts10Name: 'Dato certero',
    seriesFacts10Desc: 'Completar "Datos de la serie" en 10 series',
    seriesFacts50Name: 'Enciclopedia BL',
    seriesFacts50Desc: 'Completar "Datos de la serie" en 50 series',
    ideaBuiltName: 'Idea hecha realidad',
    ideaBuiltDesc: 'Que el equipo haga realidad un pedido tuyo de Feedback',
    triviaRounds10Name: 'Repaso constante',
    triviaRounds10Desc: 'Terminar 10 rondas de la trivia del glosario',
    triviaRounds50Name: 'Estudioso',
    triviaRounds50Desc: 'Terminar 50 rondas de la trivia del glosario',
    triviaPerfect5Name: 'Sin errores',
    triviaPerfect5Desc: 'Hacer 5 rondas perfectas en la trivia del glosario',
    triviaPerfect20Name: 'Erudito cultural',
    triviaPerfect20Desc: 'Hacer 20 rondas perfectas en la trivia del glosario',
    categoryWatching: 'Ver series',
    categoryHabits: 'Constancia',
    categoryOpinions: 'Opiniones',
    categoryCommunity: 'Comunidad',
    categorySharing: 'Compartir',
    categoryContributions: 'Aportes',
    categoryLearning: 'Aprender',
    boardSummary: '{unlocked} de {total} logros obtenidos',
    boardHint:
      'Todo sale de lo que hacés en MundoBL: series y capítulos marcados, opiniones publicadas, comunidad y aportes aprobados.',
    filterAll: 'Todos',
    filterUnlocked: 'Obtenidos',
    filterPending: 'Pendientes',
    emptyFilter: 'No hay logros en este filtro.',
    patchesTitle: 'Parches de plataforma',
    patchesHint:
      'Se ganan terminando series que tienen link oficial en cada plataforma: bronce con 1, plata con 5 y oro con 15. El diseño es nuestro, no el logo de la plataforma.',
    patchBronze: 'Bronce',
    patchSilver: 'Plata',
    patchGold: 'Oro',
    patchNone: 'Sin parche',
    patchCompleted: '{count} terminadas',
    patchNext: 'Siguiente nivel: {goal}',
    patchMax: 'Nivel máximo',
    viewAll: 'Ver todos los logros',
    unlockedOn: 'Obtenido el {date}',
    unlockedNotificationTitle: 'Logro obtenido: {name}',
    unlockedNotificationTitleMany: 'Obtuviste {count} logros',
    patchUnlockedLabel: 'Parche {platform} ({tier})',
  },
  profileTabs: {
    label: 'Secciones del perfil',
    summary: 'Resumen',
    stats: 'Estadísticas',
    achievements: 'Logros',
    activity: 'Actividad',
    settings: 'Ajustes',
    admin: 'Admin',
    statsAllTime: 'Todo tu historial',
    layoutHint:
      'Podés mover, agrandar, quitar y sumar paneles en cada pestaña con el botón de diseño.',
    listsTitle: 'Listas del perfil',
  },
  socials: {
    title: 'Mis perfiles',
    emptyTitle: 'Sin perfiles configurados',
    emptyHint:
      'Agregá tu usuario de Letterboxd, MyAnimeList o MyDramaList para que otros usuarios puedan encontrarte.',
    emptyCta: 'Configurar',
    editTitle: 'Mis perfiles',
    editHint:
      'Ingresá solo el usuario (sin URL completa). Dejá vacío para quitar un perfil.',
    editTooltip: 'Editar perfiles',
    handlePlaceholder: 'tu_usuario',
    saveButton: 'Guardar',
    cancelButton: 'Cancelar',
    saveSuccess: 'Perfiles actualizados',
    saveError: 'No se pudieron guardar tus perfiles',
  },
  novedades: {
    title: 'Novedades',
    subtitle:
      'Series recién agregadas, nuevas temporadas y los últimos cambios en MundoBL.',
    empty: 'Por ahora no hay novedades. Volvé en unos días.',
    newSeriesTitle: 'Series recién agregadas',
    newSeasonsTitle: 'Nuevas temporadas',
    seasonLabel: 'Temporada',
    changelogTitle: 'Cambios recientes',
    watchHereTitle: 'Para ver acá',
  },
  watchableCarousel: {
    watchNow: 'Ver ahora',
    scrollPrev: 'Anterior',
    scrollNext: 'Siguiente',
  },
  notifications: {
    title: 'Notificaciones',
    subtitle: 'Tus avisos personales en MundoBL.',
    label: 'Notificaciones',
    openTitle: 'Ver notificaciones',
    empty: 'No tenés notificaciones por ahora.',
    new: 'Nueva',
    unread: 'sin leer',
    allRead: 'Estás al día',
    markRead: 'Marcar como leída',
    markAllRead: 'Marcar todas como leídas',
    delete: 'Eliminar',
    clearAll: 'Borrar todas',
    cleared: 'Notificaciones borradas.',
    loginRequired: 'Iniciá sesión para ver tus notificaciones personales.',
    filterAll: 'Todas ({count})',
    filterUnread: 'Sin leer ({count})',
    refresh: 'Refrescar',
    emptyUnread: 'No tenés notificaciones sin leer.',
    bucketToday: 'Hoy',
    bucketYesterday: 'Ayer',
    bucketThisWeek: 'Esta semana',
    bucketEarlier: 'Antes',
    manage: 'Elegir qué avisos recibir',
    muteSeries: 'No avisarme más de esta serie',
    mutedSeries: 'Listo: no te avisamos más de esa serie.',
    muteFailed: 'No pudimos quitar los avisos de esa serie. Probá de nuevo.',
    types: {
      airDay: 'Día de estreno',
      seasonAdded: 'Nueva temporada',
      episodeAvailable: 'Video nuevo',
      contentAdded: 'Nuevo contenido',
      reviewPublished: 'Reseña',
      newsPublished: 'Noticia',
      commentThread: 'Respuesta',
      adminComment: 'Moderación',
      adminSuggestion: 'Sugerencia',
      support: 'Soporte',
      communityReport: 'Reporte',
      yourRequest: 'Tu pedido',
      yourSuggestion: 'Tu sugerencia',
      achievement: 'Logro',
      teamTask: 'Equipo',
      test: 'Prueba',
      other: 'Aviso',
    },
    reasons: {
      followedSeries: 'Te llega porque seguís esta serie (campanita activada).',
      staff: 'Te llega por ser parte de la moderación.',
      yourActivity: 'Te llega por algo que publicaste o pediste.',
      achievement: 'Te llega porque desbloqueaste un logro.',
      team: 'Te llega por una tarea del equipo.',
      other: 'Aviso general de MundoBL.',
    },
  },
  notificationSettings: {
    whatTitle: 'Qué avisos recibir',
    whatHint: 'Aplica a la campana y al push del navegador',
    seasonLabel: 'Nuevas temporadas y videos',
    seasonDesc: 'Cuando una serie que seguís suma temporada o videos para ver',
    airDayLabel: 'Día de estreno',
    airDayDesc:
      '"Hoy sale capítulo" de cada serie que seguís, una vez por semana',
    contentLabel: 'Nuevo contenido',
    contentDesc: 'Trailers, detrás de escena y links de series que seguís',
    reviewLabel: 'Reseñas publicadas',
    reviewDesc: 'Cuando alguien publica una reseña de una serie que seguís',
    commentReplyLabel: 'Respuestas a comentarios',
    commentReplyDesc:
      'Cuando alguien responde en un hilo en el que participaste',
    achievementsLabel: 'Logros',
    achievementsDesc: 'Cuando desbloqueás un logro',
    followedSeriesHint:
      'Las series que seguís (campanita activada) se ven y se quitan en tu perfil.',
    followedSeriesLink: 'Ver las series que sigo',
    adminTitle: 'Administración',
    adminHint: 'Alertas de moderación y actividad global',
    adminCommentsLabel: 'Comentarios en la plataforma',
    adminCommentsDesc:
      'Cada comentario o respuesta pública de cualquier usuario',
    saveFailed: 'No pudimos guardar la preferencia',
  },
  offline: {
    message: 'Estás sin conexión. Algunas funciones pueden no funcionar.',
  },
  cmdk: {
    placeholder: 'Buscar series, actores, directores, tags, glosario...',
    hintMinChars: 'Escribí al menos 2 caracteres para buscar.',
    empty: 'Sin resultados.',
    groupSeries: 'Series',
    groupActors: 'Actores',
    groupDirectors: 'Directores',
    groupTags: 'Tags',
    groupGlossary: 'Glosario',
    navigate: 'Navegar',
    select: 'Seleccionar',
    close: 'Cerrar',
  },
  bottomNav: {
    mainNavigation: 'Navegación principal',
    catalog: 'Catálogo',
    watching: 'Viendo',
    feedback: 'Feedback',
    admin: 'Admin',
    loading: 'Cargando',
    login: 'Entrar',
    logout: 'Salir',
    settings: 'Ajustes',
    more: 'Más',
    watch: 'Ver series',
    profile: 'Perfil',
    accentColor: 'Color',
    theme: 'Tema',
    switchToLight: 'Cambiar a modo claro',
    switchToDark: 'Cambiar a modo oscuro',
  },
  settings: {
    title: 'Preferencias',
    sectionAppearance: 'Apariencia',
    sectionTypography: 'Tipografía',
    sectionDensity: 'Densidad',
    sectionLanguage: 'Idioma',
    sectionAccessibility: 'Accesibilidad',
    sectionDataPrivacy: 'Datos y privacidad',
    sectionSession: 'Sesión',
    themeLabel: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    skinLabel: 'Skin (atmósfera visual)',
    skinHint:
      'Cambia solo la atmósfera visual: colores, bordes y sombras. No modifica tu modo claro/oscuro ni el resto de tus ajustes.',
    skinDefault: 'Predeterminado',
    skinDefaultDesc: 'Paleta base de MundoBL, equilibrada y neutra.',
    skinPremium: 'Dark Obsidian',
    skinPremiumDesc: 'Obsidiana y violeta profundo, con acabado premium.',
    skinSakura: 'Sakura',
    skinSakuraDesc: 'Marfil y rosa flor de cerezo; ciruela en modo oscuro.',
    skinMidnight: 'Midnight AMOLED',
    skinMidnightDesc: 'Contraste puro: negro real en oscuro, blanco en claro.',
    skinJournal: 'Retro Journal',
    skinJournalDesc: 'Papel pergamino y bronce, con aire editorial.',
    skinNeon: 'Neón Bangkok',
    skinNeonDesc: 'Noche eléctrica de ciudad: fucsia y cian.',
    accentLabel: 'Color de acento',
    accentAuto: 'Automatico',
    accentAutoHint:
      'Se usa el acento que sugiere la skin activa. Elegí un color para fijar el tuyo.',
    accentResetCustom: 'Restaurar',
    toneLabel: 'Tono base',
    toneDefault: 'Predeterminado',
    toneWarm: 'Cálido',
    toneCool: 'Frío',
    toneContrast: 'Alto contraste',
    shapeLabel: 'Forma',
    shapeHint: 'Bordes de botones, campos, tarjetas y etiquetas.',
    shapeRound: 'Redondeada',
    shapeSoft: 'Suave',
    shapeSquare: 'Cuadrada',
    useSettingsPanelError:
      'useSettingsPanel tiene que usarse dentro de SettingsPanelProvider',
    tabAppearance: 'Aspecto',
    tabReading: 'Lectura',
    tabAccount: 'Cuenta',
    previewTitle: 'Así se ve',
    previewSeries: 'Tu próxima serie',
    previewType: 'Serie',
    previewFree: 'Gratis acá',
    previewCommunity: 'Comunidad',
    previewAction: 'Marcar capítulo',
    fontLabel: 'Fuente',
    fontSystem: 'Sistema',
    fontSerif: 'Serif',
    fontMono: 'Monoespaciada',
    fontDyslexic: 'Para dislexia',
    scaleLabel: 'Tamaño del texto',
    scaleSmall: 'Pequeno',
    scaleMedium: 'Mediano',
    scaleLarge: 'Grande',
    scaleExtraLarge: 'Muy grande',
    densityLabel: 'Densidad',
    densityCompact: 'Compacta',
    densityComfortable: 'Comoda',
    densitySpacious: 'Amplia',
    motionLabel: 'Animaciones',
    motionAuto: 'Automatico (sigue al sistema)',
    motionReduce: 'Reducidas',
    saverLabel: 'Ahorrar datos',
    saverDescription:
      'Oculta fondos decorativos y reduce la calidad de imagen en planes con poco tráfico.',
    saverOff: 'Desactivado',
    saverOn: 'Activado',
    resetButton: 'Restaurar valores por defecto',
    resetConfirm: 'Esto restablecera todas tus preferencias visuales.',
    clearCachesButton: 'Limpiar caché local',
    clearCachesDescription:
      'Borra imágenes y datos guardados por el navegador. No cierra sesión.',
    clearCachesSuccess: 'Caché local limpiada.',
    resetSwButton: 'Resetear Service Worker',
    resetSwDescription:
      'Desinstala el worker, limpia cachés y recarga. Útil si la app quedó en un estado raro tras un deploy.',
    resetSwConfirm:
      'Esto desinstalará el Service Worker y recargará la página. ¿Continuar?',
    sectionNotifications: 'Notificaciones',
    openNotificationsCenterButton: 'Abrir bandeja de notificaciones',
    openNotificationsCenterHint:
      'Revisá tus notificaciones recientes y marcá elementos como leídos.',
    pushLabel: 'Notificaciones del navegador',
    pushDescription:
      'Recibí notificaciones del navegador cuando hay novedades. No vamos a pedir permiso a menos que actives esto.',
    pushUnsupported: 'Tu navegador no soporta notificaciones del navegador.',
    pushDeniedHint:
      'Bloqueaste las notificaciones para este sitio. Habilitalas en la configuración del navegador para activarlas.',
    closeOtherSessionsButton: 'Cerrar otras sesiones',
    closeOtherSessionsDescription:
      'Cierra cualquier otra sesión abierta en otros dispositivos.',
    closeAllSessionsButton: 'Cerrar sesión en todos los dispositivos',
    closeAllSessionsConfirm:
      '¿Cerrar sesión en todos los dispositivos? Tendrás que volver a iniciar sesión.',
    deleteAccountButton: 'Eliminar mi cuenta',
    deleteAccountDescription:
      'Elimina permanentemente tu cuenta y datos personales. Disponible próximamente.',
    closeButton: 'Cerrar',
    sectionPreferences: 'Preferencias',
    defaultCommentPrivateLabel: 'Notas privadas por defecto',
    defaultCommentPrivateHint:
      'Tus nuevos comentarios se marcarán como privados al escribirlos.',
    spoilerFreeLabel: 'Modo sin spoilers',
    spoilerFreeHint:
      'Oculta sinopsis de episodios no vistos y reseñas marcadas con spoilers de series que no terminaste.',
    startPageLabel: 'Página de inicio al abrir MundoBL',
    startPageHint:
      'Elegí qué página querés ver cuando entrás a la dirección principal del sitio con tu cuenta iniciada.',
    startPageLanding: 'Portada de presentación (por defecto)',
    startPageWatching: 'Mis series en curso (/watching)',
    startPageCatalogo: 'Catálogo completo (/catalogo)',
    startPageVer: 'Ver series gratis acá (/ver)',
    startPageEstrenos: 'Calendario de estrenos (/estrenos)',
  },
  adminComments: {
    title: 'Comentarios públicos',
    subtitle:
      'Moderación y curaduría editorial de comentarios de la comunidad.',
    statsTotal: 'Total',
    statsReported: 'Reportados',
    statsPage: 'En página',
    filterAll: 'Todos',
    filterSeries: 'Series',
    filterSeasons: 'Temporadas',
    filterEpisodes: 'Episodios',
    filterAuthorAll: 'Todos los usuarios',
    filterAuthorActive: 'Con usuario activo',
    filterAuthorDeleted: 'Usuario eliminado',
    searchPlaceholder: 'Buscar contenido...',
    reportedOnly: 'Solo reportados',
    columnUser: 'Usuario',
    columnComment: 'Comentario',
    columnAbout: 'Sobre',
    columnDate: 'Fecha',
    columnActions: 'Acciones',
    targetEpisode: 'Episodio',
    targetSeason: 'Temporada',
    targetSeries: 'Serie',
    targetSeriesFallback: 'Serie',
    targetUnknown: 'Sin objetivo',
    deletedUser: 'Usuario eliminado',
    unnamedUser: 'Sin nombre',
    edited: 'Editado',
    reportsSuffixOne: 'reporte',
    reportsSuffixMany: 'reportes',
    actionView: 'Ver',
    actionIgnore: 'Ignorar',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    dismissReportsTitle: 'Descartar reportes?',
    dismissReportsDescription:
      'Se eliminan los reportes y el contador vuelve a cero',
    dismissReportsConfirm: 'Descartar',
    cancel: 'Cancelar',
    deleteTitle: 'Eliminar comentario?',
    deleteDescription: 'Esta acción no se puede deshacer',
    deleteConfirm: 'Eliminar',
    modalEditTitle: 'Editar comentario',
    modalEditPlaceholder: 'Edita el comentario...',
    save: 'Guardar',
    noReason: 'Sin razon',
    loadError: 'Error al cargar comentarios',
    deleteSuccess: 'Comentario eliminado',
    deleteError: 'Error al eliminar comentario',
    dismissSuccess: 'Reportes descartados',
    dismissError: 'Error al descartar reportes',
    editEmptyWarning: 'El contenido no puede estar vacío',
    editLengthWarning: 'El comentario no puede superar 2000 caracteres',
    editSuccess: 'Comentario editado',
    editError: 'Error al editar comentario',
  },
  adminActors: {
    title: 'Administración de Actores',
    subtitle: 'Gestiona ficha, fusión y limpieza de actores del catálogo.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    statsSelected: 'Seleccionados',
    newItem: 'Nuevo Actor',
    searchPlaceholder: 'Buscar por nombre, nombre artistico o nacionalidad...',
    mergeSelected: 'Fusionar seleccionados',
    columnName: 'Nombre',
    columnStageName: 'Nombre Artistico',
    columnNationality: 'Nacionalidad',
    columnSeries: 'Series',
    columnActions: 'Acciones',
    unnamed: 'Sin nombre',
    emptyValue: '-',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nuevo Actor',
    modalEditTitle: 'Editar Actor',
    save: 'Guardar',
    cancel: 'Cancelar',
    requiredName: 'El nombre es requerido',
    fieldName: 'Nombre',
    fieldStageName: 'Nombre Artistico',
    fieldBirthDate: 'Fecha de Nacimiento',
    fieldNationality: 'Nacionalidad',
    fieldImageUrl: 'URL de Imagen',
    fieldBiography: 'Biografía',
    fieldFunFacts: 'Datos Curiosos',
    hintName: 'Nombre del actor',
    hintStageName: 'Nombre artistico (opcional)',
    hintNationality: 'Ej: Tailandia, Corea del Sur',
    hintImageUrl: 'URL de la foto del actor (opcional)',
    hintBiography: 'Breve biografía del actor (opcional)',
    hintFunFacts:
      'Un dato por línea o separados por ";". Se muestran en el perfil público.',
    deleteTitle: 'Eliminar actor?',
    deleteDescription: 'Estas seguro de eliminar este actor?',
    deleteBlockedDescription:
      'Este actor tiene {count} participaciones. Primero desvinculalo.',
    mergeModalTitle: 'Fusionar Actores',
    mergeSelectSurvivor: 'Selecciona que actor debe sobrevivir:',
    mergeWarning:
      'El actor no seleccionado será eliminado y todas sus referencias se moverán al actor que sobreviva.',
    participationCount: '{count} participaciones',
    loadError: 'Error al cargar los actores',
    saveCreateSuccess: 'Actor creado exitosamente',
    saveUpdateSuccess: 'Actor actualizado exitosamente',
    saveError: 'Error al guardar el actor',
    deleteSuccess: 'Actor eliminado correctamente',
    deleteError: 'Error al eliminar el actor',
    mergeSuccess: 'Actores fusionados exitosamente',
    mergeError: 'Error al fusionar actores',
  },
  adminDirectors: {
    title: 'Administración de Directores',
    subtitle: 'Gestiona ficha, fusión y limpieza de directores del catálogo.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    statsSelected: 'Seleccionados',
    newItem: 'Nuevo Director',
    searchPlaceholder: 'Buscar por nombre o nacionalidad...',
    mergeSelected: 'Fusionar seleccionados',
    columnName: 'Nombre',
    columnNationality: 'Nacionalidad',
    columnSeries: 'Series',
    columnActions: 'Acciones',
    emptyValue: '-',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nuevo Director',
    modalEditTitle: 'Editar Director',
    save: 'Guardar',
    cancel: 'Cancelar',
    requiredName: 'El nombre es requerido',
    fieldName: 'Nombre',
    fieldNationality: 'Nacionalidad',
    fieldImageUrl: 'URL de Imagen',
    fieldBiography: 'Biografía',
    fieldAliases: 'Alias / nombres alternativos',
    fieldImdbUrl: 'URL de IMDb',
    fieldMdlUrl: 'URL de MyDramaList',
    fieldWikiUrl: 'URL de Wikipedia',
    fieldBirthYear: 'Año de nacimiento',
    fieldAwards: 'Premios',
    hintName: 'Nombre del director',
    hintNationality: 'Ej: Tailandia, Corea del Sur',
    hintImageUrl: 'URL de la foto del director (opcional)',
    hintBiography: 'Breve biografía del director (opcional)',
    hintAliases: 'Ingresa cada alias y presiona Enter o coma',
    hintImdbUrl: 'https://www.imdb.com/name/nm...',
    hintMdlUrl: 'https://mydramalist.com/people/...',
    hintWikiUrl: 'https://es.wikipedia.org/wiki/...',
    hintBirthYear: 'Ej: 1985',
    hintAwards: 'Ingresa cada premio y presiona Enter o ; (punto y coma)',
    invalidUrl: 'URL invalida',
    deleteTitle: 'Eliminar director?',
    deleteDescription: 'Estas seguro de eliminar este director?',
    deleteBlockedDescription:
      'Este director tiene {count} series. Primero desvinculalo.',
    mergeModalTitle: 'Fusionar Directores',
    mergeSelectSurvivor: 'Selecciona que director debe sobrevivir:',
    mergeWarning:
      'El director no seleccionado será eliminado y todas sus referencias se moverán al director que sobreviva.',
    seriesCount: '{count} series',
    loadError: 'Error al cargar los directores',
    saveCreateSuccess: 'Director creado exitosamente',
    saveUpdateSuccess: 'Director actualizado exitosamente',
    saveError: 'Error al guardar el director',
    deleteSuccess: 'Director eliminado correctamente',
    deleteError: 'Error al eliminar el director',
    mergeSuccess: 'Directores fusionados exitosamente',
    mergeError: 'Error al fusionar directores',
  },
  adminTags: {
    title: 'Administración de Tags',
    subtitle: 'Crea, corrige y fusiona tags para mantener un catálogo limpio.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    statsSelected: 'Seleccionados',
    searchPlaceholder: 'Buscar tags por nombre o categoría...',
    newPlaceholder: 'Nombre del nuevo tag (ej: Enemy to Lovers)',
    create: 'Crear Tag',
    mergeSelected: 'Fusionar seleccionados',
    columnTag: 'Tag',
    columnCategory: 'Categoría',
    columnSeries: 'Series',
    columnActions: 'Acciones',
    emptyCategory: 'Sin categoría',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalEditTitle: 'Editar Tag',
    modalMergeTitle: 'Fusionar Tags',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldName: 'Nombre',
    requiredName: 'El nombre es requerido',
    hintName: 'Nombre del tag',
    mergeSelectSurvivor: 'Selecciona que tag debe sobrevivir:',
    mergeWarning:
      'El tag no seleccionado será eliminado y todas las series que lo tenían pasarán a usar el tag que sobreviva.',
    seriesCount: '{count} series',
    deleteTitle: 'Eliminar tag?',
    deleteDescription: 'Esto eliminará el tag de {count} series',
    createEmptyWarning: 'Escribe un nombre para el tag',
    loadError: 'Error al cargar los tags',
    createSuccess: 'Tag creado exitosamente',
    createError: 'Error al crear el tag',
    updateSuccess: 'Tag actualizado exitosamente',
    updateError: 'Error al actualizar el tag',
    deleteSuccess: 'Tag eliminado correctamente',
    deleteError: 'Error al eliminar el tag',
    mergeSuccess: 'Tags fusionados exitosamente',
    mergeError: 'Error al fusionar tags',
  },
  adminChangelog: {
    title: 'Administración de Changelog',
    subtitle:
      'Gestioná las entradas del changelog que se muestran en Novedades.',
    statsTotal: 'Total items',
    statsVersions: 'Versiones',
    searchPlaceholder: 'Buscar por versión, categoría o descripción...',
    addItem: 'Agregar item',
    columnVersion: 'Versión',
    columnCategory: 'Categoría',
    columnBody: 'Descripción',
    columnActions: 'Acciones',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalAddTitle: 'Nuevo item de changelog',
    modalEditTitle: 'Editar item',
    fieldVersion: 'Versión',
    fieldVersionHint:
      'Etiqueta o hash que identifica este grupo de cambios (ej: "Próximo deploy", "v1.2.3", "137c773").',
    fieldVersionLabel: 'Título legible (opcional)',
    fieldVersionLabelHint:
      'Nombre amigable que se muestra a los usuarios en lugar del hash. Si lo cambias, se aplica a todos los items de la misma versión.',
    fieldVersionLabelPlaceholder:
      'ej: "Página de contenido y sitios recomendados"',
    fieldCategory: 'Categoría (opcional)',
    fieldBody: 'Descripción',
    requiredVersion: 'La versión es requerida',
    requiredBody: 'La descripción es requerida',
    save: 'Guardar',
    cancel: 'Cancelar',
    deleteTitle: 'Eliminar item?',
    deleteDescription: 'Esta acción no se puede deshacer.',
    loadError: 'Error al cargar el changelog',
    aiPolish: 'Pulir descripción',
    aiSuggestCategory: 'Sugerir categoría',
    aiPolished: 'Descripción pulida',
    aiCategorySuggested: 'Categoría sugerida',
    aiCategoryNone: 'No se pudo sugerir una categoría.',
    aiNeedBody: 'Escribí una descripción primero.',
    aiError: 'Error del asistente IA',
    createSuccess: 'Item creado exitosamente',
    createError: 'Error al crear el item',
    updateSuccess: 'Item actualizado exitosamente',
    updateError: 'Error al actualizar el item',
    deleteSuccess: 'Item eliminado correctamente',
    deleteError: 'Error al eliminar el item',
    emptyCategory: 'Sin categoría',
    importFromFile: 'Importar desde CHANGELOG.md',
    importSuccess: 'Changelog importado exitosamente',
    importError: 'Error al importar el changelog',
  },
  adminProductionCompanies: {
    title: 'Administración de Productoras',
    subtitle: 'Gestiona productoras y normaliza su información en catálogo.',
    statsTotal: 'Total',
    statsFiltered: 'Filtradas',
    searchPlaceholder: 'Buscar por nombre o país...',
    newItem: 'Nueva Productora',
    columnName: 'Nombre',
    columnCountry: 'País',
    columnSeries: 'Series',
    columnActions: 'Acciones',
    emptyValue: '-',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nueva Productora',
    modalEditTitle: 'Editar Productora',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldName: 'Nombre',
    fieldCountry: 'País',
    requiredName: 'El nombre es requerido',
    hintName: 'Nombre de la productora',
    hintCountry: 'País de la productora (opcional)',
    deleteTitle: 'Eliminar productora?',
    deleteDescription: 'Esto eliminará la productora "{name}"',
    loadError: 'Error al cargar las productoras',
    createSuccess: 'Productora creada exitosamente',
    updateSuccess: 'Productora actualizada exitosamente',
    saveError: 'Error al guardar la productora',
    deleteSuccess: 'Productora eliminada correctamente',
    deleteError: 'Error al eliminar la productora',
  },
  adminUniverses: {
    title: 'Administración de Universos',
    subtitle: 'Gestiona universos narrativos y su relación con las series.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    searchPlaceholder: 'Buscar por nombre o descripción...',
    newItem: 'Nuevo Universo',
    columnName: 'Nombre',
    columnDescription: 'Descripción',
    columnSeries: 'Series',
    columnActions: 'Acciones',
    emptyValue: '-',
    seriesCount: '{count} series',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nuevo Universo',
    modalEditTitle: 'Editar Universo',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldName: 'Nombre',
    fieldDescription: 'Descripción',
    fieldImageUrl: 'URL de Imagen',
    requiredName: 'El nombre es requerido',
    hintName: 'Ej: 2 Moons Universe',
    hintDescription: 'Descripción del universo (opcional)',
    hintImageUrl: 'URL de la imagen del universo (opcional)',
    deleteTitle: 'Eliminar universo?',
    deleteDescription: 'Estas seguro de eliminar este universo?',
    deleteBlockedDescription:
      'Este universo tiene {count} series. Primero desvinculalas.',
    loadError: 'Error al cargar los universos',
    createSuccess: 'Universo creado exitosamente',
    updateSuccess: 'Universo actualizado exitosamente',
    saveError: 'Error al guardar el universo',
    deleteSuccess: 'Universo eliminado correctamente',
    deleteError: 'Error al eliminar el universo',
  },
  adminLanguages: {
    title: 'Administración de Idiomas',
    subtitle: 'Gestiona idiomas originales y doblajes disponibles en catálogo.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    searchPlaceholder: 'Buscar por nombre o código...',
    newItem: 'Nuevo Idioma',
    columnName: 'Idioma',
    columnCode: 'Código',
    columnSeries: 'Series',
    columnDubbings: 'Doblajes',
    columnActions: 'Acciones',
    emptyValue: '-',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nuevo Idioma',
    modalEditTitle: 'Editar Idioma',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldName: 'Nombre',
    fieldCode: 'Código',
    requiredName: 'El nombre es requerido',
    hintName: 'Nombre del idioma (ej: Coreano)',
    hintCode: 'Código ISO (ej: ko, th, ja)',
    deleteTitle: 'Eliminar idioma?',
    deleteDescription: 'Esto eliminará el idioma "{name}"',
    loadError: 'Error al cargar los idiomas',
    createSuccess: 'Idioma creado exitosamente',
    updateSuccess: 'Idioma actualizado exitosamente',
    saveError: 'Error al guardar el idioma',
    deleteSuccess: 'Idioma eliminado correctamente',
    deleteError: 'Error al eliminar el idioma',
  },
  adminSites: {
    title: 'Administración de Sitios',
    subtitle: 'Gestiona el directorio de sitios de interés recomendados.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    searchPlaceholder: 'Buscar por nombre, categoría o descripción...',
    newItem: 'Nuevo Sitio',
    newItemShort: 'Nuevo',
    columnName: 'Nombre',
    columnCategory: 'Categoría',
    columnLanguage: 'Idioma',
    columnDescription: 'Descripción',
    columnOrder: 'Orden',
    columnActions: 'Acciones',
    emptyValue: '-',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nuevo Sitio',
    modalEditTitle: 'Editar Sitio',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldName: 'Nombre',
    fieldUrl: 'URL',
    fieldDescription: 'Descripción',
    fieldCategory: 'Categoría',
    fieldLanguage: 'Idioma',
    fieldImageUrl: 'URL de imagen',
    fieldOrder: 'Orden',
    requiredName: 'El nombre es requerido',
    requiredUrl: 'La URL es requerida',
    invalidUrl: 'Ingresa una URL valida',
    hintName: 'Nombre del sitio',
    hintUrl: 'https://ejemplo.com',
    hintDescription: 'Breve descripción del sitio',
    hintCategory: 'Seleccionar categoría',
    hintLanguage: 'Idioma del sitio',
    hintImageUrl: 'https://ejemplo.com/logo.png',
    deleteTitle: 'Eliminar sitio?',
    deleteDescription: 'Esto eliminará "{name}"',
    loadError: 'Error al cargar los sitios',
    createSuccess: 'Sitio creado exitosamente',
    updateSuccess: 'Sitio actualizado exitosamente',
    saveError: 'Error al guardar el sitio',
    deleteSuccess: 'Sitio eliminado correctamente',
    deleteError: 'Error al eliminar el sitio',
  },
  adminPlatforms: {
    title: 'Plataformas',
    subtitle:
      'Guía de /plataformas: precios, fuente oficial y fecha de revisión',
    statsTotal: 'Total',
    statsVisible: 'Visibles',
    searchPlaceholder: 'Buscar plataforma...',
    newItem: 'Nueva plataforma',
    newItemShort: 'Nueva',
    columnName: 'Plataforma',
    columnPrices: 'Precios',
    columnReviewed: 'Revisado',
    columnVisible: 'Visible',
    columnOrder: 'Orden',
    columnActions: 'Acciones',
    visibleYes: 'Sí',
    visibleNo: 'Oculta',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nueva plataforma',
    modalEditTitle: 'Editar plataforma',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldName: 'Nombre',
    fieldSlug: 'Identificador',
    hintSlug: 'Minúsculas, números y guiones. Ej: gagaoolala',
    fieldSourceUrl: 'Página oficial de precios',
    hintSourceUrl: 'Solo https. Es el enlace que ve el público como fuente.',
    fieldReviewedOn: 'Revisado el',
    hintReviewedOn: 'Fecha en que verificaste el precio en la página oficial.',
    fieldCountry: 'Región del precio',
    countryGlobal: 'Global',
    countryAr: 'Argentina',
    fieldDescriptionKey: 'Descripción traducida',
    hintDescriptionKey:
      'Si elegís una, se muestra en los 10 idiomas y reemplaza el texto libre.',
    fieldDescription: 'Descripción libre',
    fieldPricingStatus: 'Estado del precio',
    hintPricingStatus:
      'Si no pudiste confirmar el precio en la página oficial, usá "Consultar". Nunca cargues un importe estimado.',
    statusObserved: 'Precio verificado',
    statusConsult: 'Consultar en la plataforma',
    fieldPlanName: 'Plan',
    fieldPlanAmount: 'Importe',
    fieldPlanCurrency: 'Moneda',
    fieldPlanMonths: 'Meses',
    addPlan: 'Agregar plan',
    removePlan: 'Quitar plan',
    planSummary: '{name}: {currency} {amount} / {months} m',
    fieldOrder: 'Orden',
    fieldActive: 'Visible en /plataformas',
    errorName: 'El nombre es obligatorio (máx. 80 caracteres)',
    errorSlug: 'Identificador inválido: usá minúsculas, números y guiones',
    errorSourceUrl: 'La fuente debe ser una URL https',
    errorReviewedOn: 'Fecha inválida: usá AAAA-MM-DD',
    errorCountry: 'Región inválida',
    errorDescriptionKey: 'Descripción traducida inválida',
    errorPricingStatus: 'Estado de precio inválido',
    errorPlans:
      'Revisá los planes: un precio verificado necesita al menos uno, completo (máx. 12)',
    errorSlugTaken: 'Ya existe una plataforma con ese identificador',
    errorNotFound: 'La plataforma ya no existe',
    deleteTitle: '¿Eliminar plataforma?',
    deleteDescription: 'Esto eliminará "{name}" de /plataformas',
    loadError: 'No se pudieron cargar las plataformas',
    createSuccess: 'Plataforma creada',
    updateSuccess: 'Plataforma actualizada',
    saveError: 'No se pudo guardar la plataforma',
    deleteSuccess: 'Plataforma eliminada',
    deleteError: 'No se pudo eliminar la plataforma',
  },
  adminAnnouncements: {
    title: 'Anuncios',
    subtitle:
      'Mensajes en banner que aparecen al entrar a ciertas páginas de la app.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    searchPlaceholder: 'Buscar por título...',
    newItem: 'Nuevo Anuncio',
    newItemShort: 'Nuevo',
    columnTitle: 'Título',
    columnSurface: 'Superficie',
    columnTone: 'Tono',
    columnAudience: 'Audiencia',
    columnPages: 'Páginas',
    columnStatus: 'Estado',
    columnActions: 'Acciones',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    modalNewTitle: 'Nuevo Anuncio',
    modalEditTitle: 'Editar Anuncio',
    save: 'Guardar',
    cancel: 'Cancelar',
    fieldTitle: 'Título',
    fieldBody: 'Mensaje',
    fieldTone: 'Tono',
    fieldSurface: 'Superficie',
    fieldTemplate: 'Template',
    fieldAudience: 'Audiencia',
    fieldRecipients: 'Destinatarios',
    fieldPages: 'Páginas donde aparece',
    fieldSchedule: 'Vigencia (opcional)',
    fieldLink: 'Link (opcional)',
    fieldLinkLabel: 'Texto del link',
    fieldDismissible: 'Se puede cerrar',
    fieldActive: 'Publicado',
    requiredTitle: 'El título es requerido',
    requiredBody: 'El mensaje es requerido',
    requiredPages: 'Elegí al menos una página',
    requiredRecipients: 'Elegí al menos un destinatario',
    hintTitle: 'Título breve del anuncio',
    hintUserName:
      'Podés usar {userName} en el título o el cuerpo — se reemplaza por el primer nombre de quien lo ve.',
    hintLink: 'https://ejemplo.com o /una-ruta',
    hintLinkLabel: 'Ej: Ver más',
    recipientsPlaceholder: 'Buscar por nombre o email...',
    previewLabel: 'Vista previa',
    deleteTitle: '¿Eliminar anuncio?',
    deleteDescription: 'Esto eliminará "{title}"',
    loadError: 'Error al cargar los anuncios',
    createSuccess: 'Anuncio creado exitosamente',
    updateSuccess: 'Anuncio actualizado exitosamente',
    saveError: 'Error al guardar el anuncio',
    deleteSuccess: 'Anuncio eliminado correctamente',
    deleteError: 'Error al eliminar el anuncio',
    toneInfo: 'Info',
    toneSuccess: 'Éxito',
    toneWarning: 'Advertencia',
    tonePromo: 'Promo',
    audienceEveryone: 'Todos',
    audienceMembers: 'Miembros',
    audienceNotificationsEnabled: 'Con notificaciones activadas',
    audienceSpecificUsers: 'Usuarios específicos',
    statusDraft: 'Borrador',
    statusScheduled: 'Programado',
    statusActive: 'Activo',
    statusExpired: 'Vencido',
  },
  adminUsers: {
    title: 'Administración de Usuarios',
    subtitle: 'Gestión de usuarios, roles y IPs bloqueadas.',
    statsTotal: 'Total usuarios',
    statsBanned: 'Baneados',
    statsIps: 'IPs bloqueadas',
    searchPlaceholder: 'Buscar por nombre o email...',
    sectionUsers: 'Usuarios',
    sectionBannedIps: 'IPs Bloqueadas',
    columnUser: 'Usuario',
    columnRole: 'Rol',
    columnCreatedAt: 'Registro',
    columnActions: 'Acciones',
    columnIp: 'IP',
    columnReason: 'Razon',
    columnDate: 'Fecha',
    tagBanned: 'Baneado',
    actionBan: 'Banear',
    actionUnban: 'Desbanear',
    actionUnblockIp: 'Desbloquear',
    banTitle: 'Banear usuario?',
    banDescription: 'El usuario no podrá acceder al sitio',
    unbanTitle: 'Desbanear usuario?',
    unbanDescription: 'El usuario podrá acceder nuevamente',
    roleAdmin: 'Administrador',
    roleModerator: 'Moderador',
    roleCollaborator: 'Colaborador externo',
    roleVisitor: 'Visitante',
    filterAllRoles: 'Todos los roles',
    filterOnlyAdmins: 'Solo administradores',
    filterOnlyModerators: 'Solo moderadores',
    filterOnlyCollaborators: 'Solo colaboradores externos',
    filterOnlyVisitors: 'Solo visitantes',
    ipPlaceholder: 'IP (ej: 192.168.1.1)',
    ipReasonPlaceholder: 'Razon (opcional)',
    ipBlockButton: 'Bloquear',
    ipMissingWarning: 'Ingresa una IP',
    ipBlockSuccess: 'IP bloqueada',
    ipBlockError: 'Error al bloquear IP',
    ipUnblockSuccess: 'IP desbloqueada',
    ipUnblockError: 'Error al desbloquear IP',
    loadError: 'Error al cargar usuarios',
    roleUpdateSuccess: 'Rol actualizado',
    roleUpdateError: 'Error al cambiar rol',
    banSuccess: 'Usuario baneado',
    unbanSuccess: 'Usuario desbaneado',
    banError: 'Error al banear usuario',
  },
  adminColaborador: {
    filterAllStatuses: 'Todos los estados',
    filterAllCountries: 'Todos los países',
    statusVisible: 'Publicada en /ver',
    statusHidden: 'Oculta por un admin',
    statusPending: 'En revisión',
    statusRejected: 'Rechazada',
    statsSectionTitle: 'Estadísticas de tus aportes',
    statsWatching: 'Viendo ahora',
    statsWatched: 'Vistas completas',
    statsFavorites: 'Favoritos',
    statsComments: 'Comentarios',
    statsReviews: 'Reseñas',
    statsSubscriptions: 'Suscriptores',
    notificationsSectionTitle: 'Notificaciones sobre tus aportes',
  },
  adminContent: {
    title: 'Administración de Contenido',
    subtitle: 'Gestión de videos y embeds para series y catálogo.',
    statsTotal: 'Total',
    statsFiltered: 'Filtrados',
    statsDuplicates: 'Duplicados',
    searchPlaceholder: 'Buscar por título, canal o serie...',
    newItem: 'Nuevo Contenido',
    newItemShort: 'Nuevo',
    actionImport: 'Importar Canal',
    actionImportShort: 'Importar',
    actionShowDuplicates: 'Duplicados ({count})',
    columnTitle: 'Título',
    columnPlatform: 'Plataforma',
    columnCategory: 'Categoría',
    columnSeries: 'Serie',
    columnFeatured: 'Dest.',
    columnActions: 'Acciones',
    tagDuplicate: 'Duplicado',
    actionEdit: 'Editar',
    actionDelete: 'Eliminar',
    deleteTitle: 'Eliminar este contenido?',
    cancel: 'Cancelar',
    modalNewTitle: 'Nuevo Contenido',
    modalEditTitle: 'Editar Contenido',
    save: 'Guardar',
    fieldTitle: 'Título',
    fieldUrl: 'URL',
    fieldPlatform: 'Plataforma',
    fieldCategory: 'Categoría',
    fieldDescription: 'Descripción',
    fieldLanguage: 'Idioma',
    fieldThumbnailUrl: 'URL de miniatura',
    thumbnailHint: 'Se genera automáticamente para YouTube al ingresar la URL',
    fieldChannelName: 'Canal / Creador',
    fieldChannelUrl: 'URL del canal',
    fieldSeries: 'Serie relacionada (opcional)',
    fieldOfficial: 'Oficial',
    fieldFeatured: 'Destacado',
    fieldOrder: 'Orden',
    requiredTitle: 'El título es requerido',
    requiredUrl: 'La URL es requerida',
    requiredPlatform: 'La plataforma es requerida',
    invalidUrl: 'Ingresa una URL valida',
    hintTitle: 'Título del contenido',
    hintUrl: 'https://www.youtube.com/watch?v=...',
    hintThumbnailUrl: 'https://...',
    hintChannelName: 'Nombre del canal',
    hintChannelUrl: 'https://...',
    hintSeries: 'Buscar serie...',
    previewButton: 'Previsualizar embed',
    previewWarning: 'Ingresa una URL y plataforma para previsualizar',
    loadError: 'Error al cargar el contenido',
    createSuccess: 'Contenido creado',
    updateSuccess: 'Contenido actualizado',
    saveError: 'Error al guardar',
    deleteSuccess: 'Contenido eliminado',
    deleteError: 'Error al eliminar el contenido',
  },
  adminLogs: {
    title: 'Access Logs',
    subtitle: 'Registro de accesos y acciones del sistema.',
    statsTotal: 'Total logs',
    statsTotalUsers: 'Usuarios registrados',
    statsTopEndpoints: 'Top rutas',
    statsActions: 'Por acción',
    filterActionPlaceholder: 'Acción',
    filterUserPlaceholder: 'Usuario',
    filterIpPlaceholder: 'Buscar IP',
    filterPathPlaceholder: 'Buscar ruta',
    actionRefresh: 'Refrescar',
    actionCleanScanners: 'Limpiar scanners',
    actionCleanOld: 'Limpiar logs...',
    cleanModalTitle: 'Limpiar logs antiguos',
    cleanModalDaysLabel: 'Eliminar logs de mas de N días',
    cleanModalConfirmText:
      'Se eliminarán todos los logs con más de {days} días. Esta acción no se puede deshacer.',
    cleanModalOk: 'Eliminar',
    cleanModalCancel: 'Cancelar',
    anonymous: 'Anónimo',
    loadingText: 'Cargando...',
    emptyText: 'Sin resultados',
    columnDate: 'Fecha',
    columnUser: 'Usuario',
    columnAction: 'Acción',
    columnPath: 'Ruta',
    columnIp: 'IP',
    columnUserAgent: 'User Agent',
    columnCount: 'Cantidad',
    paginationPrev: 'Anterior',
    paginationNext: 'Siguiente',
    pageInfo: '{page} / {total}',
    showTotal: '{total} logs',
    loadError: 'Error al cargar logs',
    cleanError: 'Error al limpiar logs',
    cleanScannersError: 'Error al limpiar logs de scanners',
    filterByUserTooltip: 'Filtrar por este usuario',
    filterByActionTooltip: 'Filtrar por esta acción',
    filterByPathTooltip: 'Filtrar por esta ruta',
    filterByIpTooltip: 'Filtrar por esta IP',
    cleanModalDaysAddon: 'días',
  },
  seriesForm: {
    headerCreate: 'Nueva Serie/Película',
    headerEdit: 'Editar Serie/Película',
    favoriteButton: 'Favorito',
    addFavoriteButton: 'Agregar a Favoritos',
    cancelButton: 'Cancelar',
    unsavedTitle: 'Hay cambios sin guardar',
    unsavedContent:
      'Si sales ahora, perderas los cambios que no hayas guardado. Deseas continuar?',
    unsavedOk: 'Salir sin guardar',
    unsavedCancel: 'Seguir editando',
    sectionBasic: 'Información Básica',
    sectionFeatured: 'Curaduría editorial',
    fieldFeatured: 'Destacar esta serie en el catálogo',
    helpFeatured:
      'Aparece en el filtro "Destacadas" de /catalogo, visible para todos los visitantes — a diferencia de favoritos, que son personales de cada usuario.',
    fieldFeaturedOrder: 'Orden (menor = primero)',
    sectionCast: 'Reparto',
    sectionDirectors: 'Directores',
    sectionWatchLinks: 'Donde Ver',
    sectionRelated: 'Series Relacionadas',
    sectionContent: 'Contenido Relacionado',
    fieldTitle: 'Título',
    fieldOriginalTitle: 'Título Original',
    fieldType: 'Tipo',
    fieldCountry: 'País',
    fieldYear: 'Anio',
    fieldDurationMinutes: 'Duración',
    fieldDurationPerEpisode: 'Duración por episodio',
    durationMinutesUnit: 'min',
    fieldUniverse: 'Universo (opcional)',
    universeMain: 'Historia principal y portada',
    universeMainHelp:
      'Al marcarla, esta serie reemplaza a la historia principal anterior del universo.',
    fieldBasedOn: 'Basada en',
    fieldFormat: 'Formato de Pantalla',
    fieldProduction: 'Productora',
    fieldLanguage: 'Idioma Original',
    fieldGenres: 'Género',
    fieldSynopsis: 'Sinopsis',
    fieldReview: 'Reseña editorial',
    fieldSoundtrack: 'Banda Sonora (BSO)',
    fieldRating: 'Puntuación General (1-10)',
    fieldObservations: 'Observaciones',
    fieldTags: 'Tags / Etiquetas',
    fieldImage: 'Imagen / Portada',
    fieldImagePosition: 'Posicion de imagen en catálogo',
    typeOption_serie: 'Serie',
    typeOption_pelicula: 'Película',
    typeOption_corto: 'Cortometraje',
    typeOption_especial: 'Especial',
    typeOption_anime: 'Anime',
    typeOption_reality: 'Reality',
    formatOption_regular: 'Regular (Horizontal)',
    formatOption_vertical: 'Vertical (Para móvil)',
    requiredTitle: 'El título es obligatorio',
    requiredType: 'Selecciona un tipo',
    requiredFormat: 'Selecciona un formato',
    requiredSeasonNumber: 'Número requerido',
    helpBasedOn:
      'Elegí una opción o escribí una propia. Los valores existentes se conservan.',
    helpProduction: 'Escribe para buscar o crear una nueva productora',
    helpLanguage: 'Escribe para buscar o crear un nuevo idioma',
    helpGenres:
      'Escribe y presiona Enter para crear nuevos géneros. Ej: Drama, Romance, Comedia',
    helpTags:
      'Escribe y presiona Enter para crear nuevos tags. Ej: Enemy to Lovers, Rico-Pobre, Escuela',
    helpImage: 'Pega una URL o sube un archivo desde tu computadora',
    helpImagePosition: 'Selecciona que parte de la imagen se ve en las cards',
    helpRelated:
      'Busca por título para vincular series que comparten personajes o historia',
    hintTitle: 'Ej: 2 Moons',
    hintOriginalTitle: 'Título en idioma original',
    hintCountry: 'Selecciona un país',
    hintUniverse: 'Pertenece a algun universo/franquicia?',
    hintBasedOn: 'Ej.: Novela, Libro, Webtoon',
    hintProduction: 'Ej: GMMTV',
    hintLanguage: 'Ej: Tailandés',
    hintGenres: 'Agrega géneros como Drama, Romance, etc.',
    hintSynopsis: 'Breve descripción de la serie/película',
    hintSoundtrack: 'Compositor o información de la BSO',
    hintRating: '8',
    hintObservations: 'Notas personales, comentarios, etc.',
    hintTags: 'Agrega tags como Enemy to Lovers, Escuela, etc.',
    hintImage: 'https://example.com/imagen.jpg',
    hintActorName: 'Nombre del actor',
    hintCharacter: 'Personaje',
    hintDirectorName: 'Nombre del director',
    hintPairingGroup: 'Pareja',
    hintWatchUrl: 'URL del contenido',
    hintRelatedSeries: 'Busca y selecciona series relacionadas...',
    castAlertTitle: 'Reparto principal de la serie',
    castAlertDescription:
      'Este es el reparto que aparece en todas las temporadas. Para agregar reparto especifico de cada temporada, usa el botón Editar junto a cada temporada abajo.',
    castPairingHint:
      'Para emparejar personajes, asigna el mismo número en Pareja (ej: 1 y 1 = primera pareja)',
    fieldActorName: 'Actor',
    fieldCharacter: 'Personaje',
    fieldIsMain: 'Protagonista',
    fieldPairingGroup: 'Pareja',
    addActorButton: 'Agregar Actor',
    addDirectorButton: 'Agregar Director',
    fieldPlatform: 'Plataforma',
    fieldWatchUrl: 'URL',
    fieldOfficial: 'Oficial',
    addPlatformButton: 'Agregar Plataforma',
    seasonAlertTitle: 'Información básica de temporadas',
    seasonAlertEdit:
      'Usa el botón Editar junto a cada temporada para agregar reparto especifico, sinopsis, episodios, comentarios y ratings.',
    seasonAlertCreate:
      'Primero guarda la serie, luego podrás editar cada temporada en detalle para agregar reparto, sinopsis, episodios, etc.',
    fieldSeasonNumber: 'Temporada',
    fieldEpisodeCount: 'Capítulos',
    editSeasonButton: 'Editar',
    addSeasonButton: 'Agregar Temporada',
    relatedSearching: 'Buscando...',
    relatedEmpty: 'Escribe para buscar',
    createButton: 'Crear Serie',
    saveButton: 'Guardar Cambios',
    universeModalTitle: 'Crear nuevo universo',
    universeCreateButton: 'Crear',
    universeCancelButton: 'Cancelar',
    universeNamePlaceholder: 'Nombre del universo',
    universeDescriptionPlaceholder: 'Descripción (opcional)',
    createNewUniverseTitle: 'Crear nuevo universo',
    createSuccess: 'Serie creada exitosamente',
    updateSuccess: 'Serie actualizada exitosamente',
    saveError: 'Error al guardar la serie',
    draftAvailable: 'Tenés un borrador para recuperar',
    draftLocal:
      'Queda en este navegador y esta cuenta. No se comparte entre dispositivos.',
    draftRestore: 'Recuperar',
    draftDiscard: 'Descartar borrador',
    draftError: 'No se pudo guardar el borrador en este navegador.',
    draftSaved: 'Borrador guardado en este navegador',
    existingWatchable:
      'Esta serie ya está en Ver completo. Compará tu carga para incorporarla al catálogo curado.',
    existingCatalog:
      'Esta serie ya existe. Compará antes de reemplazar su información.',
    openExisting: 'Abrir ficha existente',
    compareTitle: 'Comparar datos',
    curateSave: 'Guardar en la ficha existente',
    compareSelectAll: 'Seleccionar todos los cambios',
    compareHelp:
      'Elegí los campos que querés reemplazar con tu carga. Los demás conservan su valor actual.',
    comparePreserve:
      'Se incorporará al catálogo curado. Se conservan episodios, enlaces y seguimiento. Tus temporadas, enlaces y contenidos nuevos se agregan a los existentes.',
    compareField: 'Campo',
    compareCurrent: 'Ficha existente',
    compareYours: 'Tu carga',
    curationAirDays: 'Días de emisión',
    curationPrivate: 'Notas privadas',
    curationDubbing: 'Doblajes',
    editConflict:
      'La ficha cambió desde que la abriste. Recargá la página para no pisar esos cambios.',
    uploadSuccess: 'Imagen subida exitosamente',
    uploadError: 'Error al subir la imagen',
    uploadingLabel: 'Subiendo...',
    uploadButton: 'Subir',
    favoriteAdded: 'Agregado a favoritos',
    favoriteRemoved: 'Removido de favoritos',
    favoriteError: 'Error al actualizar favorito',
    universeCreated: 'Universo "{name}" creado',
    universeCreateError: 'Error al crear universo',
  },
  seasonForm: {
    headerTitle: 'Editar Temporada {number}',
    backButton: 'Volver a {title}',
    cancelButton: 'Cancelar',
    sectionBasic: 'Información Básica de la Temporada',
    sectionCast: 'Reparto de esta Temporada',
    castDescription:
      'Agrega actores específicos de esta temporada. El reparto principal de la serie se muestra automáticamente.',
    fieldSeasonNumber: 'Número de Temporada',
    requiredSeasonNumber: 'Requerido',
    fieldTitle: 'Título (opcional)',
    fieldEpisodeCount: 'Número de Capítulos',
    fieldYear: 'Anio',
    fieldSynopsis: 'Sinopsis de esta Temporada',
    fieldObservations: 'Observaciones',
    fieldImage: 'Imagen de la Temporada',
    helpImage: 'Pega una URL o sube un archivo desde tu computadora',
    hintImage: 'https://example.com/season-image.jpg',
    hintTitle: 'Ej: The Beginning',
    hintEpisodeCount: '12',
    hintSynopsis: 'Descripción de lo que sucede en esta temporada...',
    hintObservations: 'Notas personales sobre esta temporada...',
    hintActorName: 'Nombre del actor',
    hintCharacter: 'Personaje',
    fieldIsMain: 'Protagonista',
    requiredActorName: 'Nombre requerido',
    addActorButton: 'Agregar Actor a esta Temporada',
    saveButton: 'Guardar Cambios',
    viewSeriesButton: 'Ver Serie',
    uploadButton: 'Subir',
    uploadingLabel: 'Subiendo...',
    updateSuccess: 'Temporada actualizada exitosamente',
    saveError: 'Error al guardar la temporada',
    uploadSuccess: 'Imagen subida exitosamente',
    uploadError: 'Error al subir la imagen',
  },
  catalogo: {
    searchPlaceholder: 'Buscar por título, país o tipo...',
    filtersButton: 'Filtros',
    alphaFilterTooltip: 'Filtro alfabético',
    titlesCount: '{n} títulos',
    filteredCount: '{from} de {total}',
    filterCountry: 'País',
    filterType: 'Tipo',
    filterStatus: 'Estado',
    filterFavorites: 'Favoritos',
    filterTags: 'Tags',
    filterMinRating: 'Rating mín.',
    filterFrom: 'Desde',
    filterTo: 'Hasta',
    filterClear: 'Limpiar',
    statusWatched: 'Vistas',
    statusUnwatched: 'No vistas',
    favoritesOnly: 'Favoritos',
    universeTitles: '{n} títulos',
    universeExpand: 'Ver series',
    filteringBy: 'Filtrando por:',
    filterCountryLabel: 'País: {value}',
    filterTypeLabel: 'Tipo: {value}',
    filterFormatLabel: 'Formato: {value}',
    filterGenreLabel: 'Género: {value}',
    filterLanguageLabel: 'Idioma: {value}',
    filterProductionLabel: 'Productora: {value}',
    filterDirectorLabel: 'Director: {value}',
    filterActorLabel: 'Actor: {value}',
    filterYearLabel: 'Año: {year}',
    filterTagLabel: 'Tag: {name}',
    drawerTitle: 'Filtros',
    addFavorite: 'Agregar a favoritos',
    removeFavorite: 'Quitar de favoritos',
    viewDetail: 'Ver detalle',
    watchedTag: 'Vista',
    newButton: 'Nueva',
    emptyFiltered: 'No se encontraron series con estos filtros',
    emptyCatalog: 'No hay series en el catálogo',
    clearAllFilters: 'Limpiar todos los filtros',
    paginationTotal: '{from}-{to} de {total}',
    favoriteAdded: 'Agregado a favoritos',
    favoriteRemoved: 'Removido de favoritos',
    favoriteError: 'Error al actualizar favorito',
    moreInfo: '+ info',
    hideInfo: 'Ocultar info',
    infoSeasons: 'Temporadas',
    infoEpisodes: 'Episodios',
    infoRuntime: 'Horas aprox.',
    infoActors: 'Actores',
    infoNoActors: 'Sin actores cargados',
    infoUnknown: 'Sin dato',
    sortLabel: 'Ordenar',
    sortAZ: 'A-Z',
    sortZA: 'Z-A',
    sortYearNew: 'Más nuevo',
    sortYearOld: 'Más antiguo',
    sortRatingDesc: 'Mejor valorado',
    quickFilterFeatured: 'Destacadas',
    pageTitle: 'Catálogo',
    pageSubtitle:
      'Todas las series que seguimos. Marcá por qué capítulo vas aunque la veas en otra plataforma.',
    quickFiltersLabel: 'Filtros rápidos',
    quickFilterWatchable: 'Para ver acá',
    quickFilterPopular: 'Populares',
    quickFilterRecent: 'Estrenos recientes',
    quickFilterTrend: 'Tendencia',
    watchHere: 'Se ve acá',
  },
  quickPreview: {
    loadError: 'No pudimos cargar la sinopsis.',
    open: 'Vista rápida',
    close: 'Cerrar',
    synopsis: 'Sinopsis',
    noSynopsis: 'Sin sinopsis cargada',
    moreInfo: 'Más info',
    fullDetail: 'Ficha completa',
    watchNow: 'Ver ahora',
    genres: 'Géneros',
    tags: 'Tags',
    cast: 'Elenco',
    directors: 'Dirección',
    platforms: 'Plataformas',
    universe: 'Universo',
    seasons: 'Temporadas',
    episodes: 'Episodios',
    runtime: 'Duración',
    year: 'Año',
    country: 'País',
    type: 'Tipo',
    rating: 'Puntaje',
    language: 'Idioma',
    company: 'Productora',
    character: 'Personaje',
    hoverHint: 'Dejá el mouse sobre una card para ver más',
  },
  catalogCarousel: {
    viewToggleLabel: 'Vista carrusel',
    configureButton: 'Configurar categorías',
    drawerTitle: 'Categorías del carrusel',
    drawerHint:
      'Elegí qué categorías ver y en qué orden. Arrastrá para reordenar.',
    resetButton: 'Restablecer',
    dragHandleAria: 'Arrastrar para reordenar',
    scrollPrev: 'Anterior',
    scrollNext: 'Siguiente',
    categoryRecentlyAdded: 'Recién agregadas',
    categoryTopRated: 'Mejor valoradas',
    categoryFranchises: 'Sagas y universos',
    categoryThailand: 'Tailandia',
    categoryKorea: 'Corea del Sur',
    categoryJapan: 'Japón',
    categoryMovies: 'Películas',
    categoryFavorites: 'Favoritas',
  },
  landing: {
    exploreCatalog: 'Explorar el catálogo',
    signIn: 'Iniciar Sesión',
    description:
      'Mirás capítulos completos gratis desde canales oficiales, llevás al día por qué capítulo vas, calificás tus favoritas y compartís reseñas sin spoilers.',
    goToProfile: 'Mi Perfil',
    heroBadge: 'Catálogo · Streaming oficial · Seguimiento y Comunidad',
    ctaPrimary: 'Ir a mi seguimiento',
    ctaGoWatching: 'Ir a mis series',
    heroChipTracking: 'Marcá tu progreso',
    heroChipLanguages: '10 idiomas',
    statSeries: 'series en catálogo',
    statViews: 'veces vistas',
    statComments: 'comentarios',
    statReviews: 'reseñas publicadas',
    statEpisodesWeek: 'episodios marcados esta semana',
    statEpisodesTotal: 'episodios marcados',
    statUsersFollowing: 'siguiendo series ahora',
    howTitle: 'Cómo funciona',
    how1Title: 'Buscá la serie',
    how1Desc:
      'Está en el catálogo, con su ficha, sus temporadas y sus capítulos.',
    how2Title: 'Marcá por qué episodio vas',
    how2Desc: 'Un toque y queda guardado. La serie pasa sola a "viendo".',
    how3Title: 'Volvé cuando salga el siguiente',
    how3Desc:
      'Tu lista te espera con lo que te falta y el día que sale cada capítulo.',
    novedadesEyebrow: 'Lo nuevo',
    novedadesSubtitle:
      'Las últimas mejoras pensadas para que disfrutes y compartas tus series como nunca.',
    novedadAiTag: 'Nuevo',
    novedadAiTitle: 'Asistente IA en tus reseñas',
    novedadAiDesc:
      'Pulí redacción, sugerí título, traducí a otros idiomas y detectá spoilers con un click. Gratis vía Gemini.',
    novedadReviewsTag: 'Estrenado',
    novedadReviewsTitle: 'Reseñas largas con veredicto',
    novedadReviewsDesc:
      'Escribí reseñas estructuradas con sub-puntuaciones de trama, química, OST y casting. Votos útil/no útil incluidos.',
    novedadSpoilerTag: 'Modo seguro',
    novedadSpoilerTitle: 'Modo sin spoilers',
    novedadSpoilerDesc:
      'Activá el toggle y oculta sinopsis de episodios no vistos y reseñas con spoilers de series que no terminaste.',
    novedadNotesTag: 'Privado',
    novedadNotesTitle: 'Notas privadas por episodio',
    novedadNotesDesc:
      'Anotá tus reacciones y momentos para volver, solo vos las ves. Ideal para acordarte de esa escena.',
    novedadI18nTag: 'Multi-idioma',
    novedadI18nTitle: '10 idiomas soportados',
    novedadI18nDesc:
      'Español, inglés, italiano, alemán, francés, japonés, coreano, chino simplificado/tradicional y tailandés.',
    novedadVotesTag: 'Comunidad',
    novedadVotesTitle: 'Votos útil / no útil',
    novedadVotesDesc:
      'Las reseñas más valoradas suben primero y el staff puede destacar una por serie como recomendación oficial.',
    latestSeriesTitle: 'Series recién agregadas',
    latestSeriesCta: 'Ver todas las novedades',
    latestSeriesThisWeek: '{n} series nuevas esta semana',
    reviewSpotlightEyebrow: 'De la comunidad',
    reviewSpotlightTitle: 'Una reseña que te recomendamos',
    featuresTitle: '¿Qué podés hacer?',
    featureCatalogTitle: 'Catálogo completo',
    featureCatalogDesc:
      'Explorá cientos de series organizadas por género, país, año y tipo de contenido.',
    featureRatingsTitle: 'Calificaciones por categoría',
    featureRatingsDesc:
      'Puntuá cada serie en trama, acting, OST y más. Tenés tu propia puntuación.',
    featureTrackingTitle: 'Seguimiento de episodios',
    featureTrackingDesc:
      'Registrá tu progreso episodio a episodio. Sabé siempre dónde quedás.',
    featureCommentsTitle: 'Comentarios y reseñas',
    featureCommentsDesc:
      'Dejá tus reflexiones por serie, temporada o episodio. Públicás o guardás privado.',
    featureFavoritesTitle: 'Favoritos',
    featureFavoritesDesc:
      'Armá tu lista de series favoritas para volver a ellas siempre que quieras.',
    featureStatsTitle: 'Estadísticas personales',
    featureStatsDesc:
      'Descubrí cuántas horas viste, tus géneros preferidos y tus rachas de actividad.',
    footerCtaText: 'Empezá a explorar el catálogo ahora.',

    trackerEyebrow: 'Tu Espacio Personal',
    trackerTitle: 'Llevá el control exacto de lo que ves, a tu ritmo',
    trackerSubtitle:
      'Tu progreso, tus notas y tus momentos favoritos en un solo lugar, sin desorden ni spoilers accidentales.',
    trackerFeature1Title: 'Progreso episodio a episodio',
    trackerFeature1Desc:
      'Registrá cada capítulo visto con un click y retomá exactamente donde lo dejaste en cualquier dispositivo.',
    trackerFeature2Title: 'Modo seguro anti-spoilers',
    trackerFeature2Desc:
      'Ocultá descripciones de episodios futuros y reseñas con spoilers de series que aún no terminaste.',
    trackerFeature3Title: 'Diario y notas privadas fechadas',
    trackerFeature3Desc:
      'Anotá reflexiones y timestamps de tus escenas favoritas. Solo vos podés verlas.',
    trackerCta: 'Empezar a seguir mis series',
    trackerMockSeries: 'KinnPorsche The Series',
    trackerMockStatus: 'Viendo',
    trackerMockProgress: 'Episodio 7 de 14 · 50%',
    trackerMockSpoiler: 'Filtro Anti-Spoilers activo',
    trackerMockNoteTitle: 'Nota privada · Ep. 7 (24:15)',
    trackerMockNoteText:
      '«La escena en el búnker resignifica toda la dinámica entre ambos. Volver a ver.»',

    glossaryEyebrow: 'Cultura & Lenguaje',
    glossaryTitle: 'Entendé los matices detrás de cada historia',
    glossarySubtitle:
      'El BL asiático está lleno de códigos culturales propios: honoríficos familiares, jerga romántica y tradiciones que merecen entenderse bien.',
    glossaryTermOfTheDay: 'Término destacado',
    glossaryQuizCardTitle: '¿Cuánto sabés de tropos y cultura BL?',
    glossaryQuizCardDesc:
      'Poné a prueba tus conocimientos sobre honoríficos, dinámicas clásicas y sutilezas en un desafío rápido.',
    glossaryQuizCardCta: 'Jugar al Mini-Quiz',
    glossaryExploreCta: 'Explorar glosario completo',

    ecosystemEyebrow: 'Comunidad Abierta',
    ecosystemTitle: 'Una plataforma construida por y para fans',
    ecosystemPillar1Title: 'Canales Oficiales Primero',
    ecosystemPillar1Desc:
      'Priorizamos enlaces a YouTube oficial, GagaOOLala, Viki y iQIYI para apoyar directamente a las productoras.',
    ecosystemPillar3Title: 'Curaduría y Moderación Colectiva',
    ecosystemPillar3Desc:
      'Reportá links caídos, proponé títulos faltantes y votá reseñas útiles para que la comunidad destaque lo mejor.',
    ecosystemCta: 'Quiero colaborar con la comunidad',

    newsEyebrow: 'Actualidad & Rodajes',
    newsTitle: 'Noticias del género curadas sin relleno',
    newsSubtitle:
      'Enterate de nuevos rodajes, trailers oficiales, cancelaciones y adaptaciones de novelas sin clickbaits.',
    newsCta: 'Ver todas las noticias',
    heroSubtitle:
      'Mirás series completas gratis de canales oficiales, marcás por qué capítulo vas y opinás en comunidad.',
    novedadesFeaturesTitle: 'Funciones que cambian cómo seguís tus series',
    ecosystemIntro:
      'MundoBL no es una productora ni un sitio con publicidad abusiva. Es un espacio transparente para celebrar el género y apoyar a quienes hacen las series.',
    ecosystemOfficialTitle: 'Sin re-subidas',
    ecosystemOfficialDesc:
      'No subimos videos ni enlazamos re-subidas. Si no hay una fuente oficial, te decimos dónde verla legalmente.',
    offerTitle: 'Todo lo que podés hacer en MundoBL',
    offerSeriesCount: '{n} series',
    offerWatchDesc:
      'Capítulos completos desde los canales oficiales de sus productoras, gratis y sin cuenta. Si hay bloqueo por país, te avisamos antes del play.',
    offerWatchCta: 'Ver series gratis acá',
    offerFollowDesc:
      'Explorá fichas por país, año, tags/tropes, actores y universo, con enlaces legales a dónde ver cada serie.',
    offerNote:
      'Vamos sumando series a medida que las productoras las publican. No subimos videos ni enlazamos re-subidas: lo que mirás le suma a quien hizo la serie.',
    statWatchable: 'series para ver gratis acá',
    statsExploreCta: 'Ver estadísticas abiertas de la comunidad →',
    authNoAccountTitle: 'Sin cuenta',
    authNoAccountDesc:
      'Mirás series gratis en /ver, explorás el catálogo y estrenos, y marcás capítulos en este navegador.',
    authWithAccountTitle: 'Con tu cuenta gratis (Google en 1 click)',
    authWithAccountDesc:
      'Sincronizás entre celular y PC, guardás notas privadas en tu diario, puntuás del 1 al 10, reseñás y recibís avisos de estreno.',
    authSignInGoogle: 'Iniciar sesión con Google',
    loggedInBadge: 'Sesión activa',
    startPageInlineLabel: 'Al abrir MundoBL mostrar:',
    startPageInlineHint:
      'La portada no se cierra sola a menos que elijas abrir directo otra sección.',
    pillarWatchBadge: 'Gratis · Sin cuenta',
    pillarCatalogBadge: 'Catálogo curado',
    pillarTrackBadge: 'En tu navegador o cuenta',
    pillarTrackTitle: 'Seguir tu progreso y diario',
    pillarTrackDesc:
      'Marcá por qué capítulo vas con un toque, activá el modo seguro anti-spoilers y guardá notas privadas con minuto exacto.',
    pillarTrackCta: 'Abrir mi seguimiento',
    pillarScheduleBadge: 'En emisión',
    pillarScheduleTitle: 'Calendario semanal de estrenos',
    pillarScheduleDesc:
      'Consultá qué series estrenan capítulo cada día de la semana y activá avisos para no perderte el siguiente.',
    pillarScheduleCta: 'Ver calendario semanal',
    pillarReviewBadge: 'Comunidad sin spoilers',
    pillarReviewTitle: 'Puntuar, reseñar y comentar',
    pillarReviewDesc:
      'Dejá tu puntaje rápido de 1 a 10 o en 9 categorías, comentá cada capítulo al terminarlo y publicá reseñas con veredicto.',
    pillarReviewCta: 'Ir a Comunidad',
    pillarStatsBadge: 'Datos abiertos',
    pillarStatsTitle: 'Glosario cultural y estadísticas',
    pillarStatsDesc:
      'Aprendé términos culturales BL con mini-quiz y sumá tu actividad anónima en estadísticas públicas para pedir más series oficiales.',
    pillarStatsCta: 'Ver estadísticas públicas',
    personalizeEyebrow: 'A tu medida',
    personalizeTitle:
      'Probá en vivo los temas, skins, colores y el modo sin spoilers',
    personalizeSubtitle:
      'Personalizá cómo se ve y se siente MundoBL ahora mismo: alterná entre modo oscuro o claro, 6 atmósferas visuales (skins), colores de acento y 10 idiomas.',
    personalizeOpenAll: 'Abrir todos los ajustes visuales y tipográficos',
    trackerFeature4Title: 'Cerrá el círculo al terminar cada serie o capítulo',
    trackerFeature4Desc:
      'Al marcar un capítulo o completar una serie, puntuá del 1 al 10, dejá tu reseña con veredicto y sumá al pulso de la comunidad.',
    trackerMockRatingLabel: 'Tu valoración: ★ 9/10 · Recomendada',
  },
  privacyBanner: {
    text: 'Guardamos algunos datos para que la app funcione (sesión, preferencias, actividad).',
    detailsLink: 'Ver qué guardamos y cómo borrarlo',
    accept: 'Ok, entendido',
  },
  watchHereBanner: {
    own: 'Ver los capítulos acá, gratis y sin cuenta, desde el canal oficial',
    contribution: 'También se ve acá, en un aporte de la comunidad',
    contributions: 'También se ve acá, en {n} aportes de la comunidad',
  },
  aboutContentNotice: {
    title: 'No todo se ve acá',
    body: 'Solo mostramos lo que las productoras suben a sus canales oficiales, y muchas series tienen restricciones por país. Para el resto, te decimos dónde verla legalmente.',
    close: 'Cerrar aviso',
  },
  announcementBanner: {
    dismiss: 'Cerrar aviso',
  },
  header: {
    title: 'MundoBL - Catálogo de Series',
    adminModeLabel: 'Modo: Admin',
  },
  adminShortcuts: {
    dragAria: 'Arrastrar para reordenar atajos',
    alertWithoutReview: '{count} sin reseña',
    alertWithoutContent: '{count} series sin contenido',
    alertPendingSites: '{count} sugeridos pendientes',
    alertReported: '{count} reportados',
    alertHiddenReviews: '{count} ocultas',
  },
  adminNav: {
    ariaLabel: 'Navegación admin',
    groupCatalog: 'Catálogo',
    groupCommunity: 'Comunidad',
    groupSystem: 'Sistema',
    groupModeration: 'Moderación',
    groupTaxonomies: 'Taxonomías',
    groupPublishing: 'Publicación',
    import: 'Importar serie (YouTube)',
    importShort: 'Importar',
    channelSweep: 'Barrido de canal',
    channelSweepShort: 'Barrido',
    watchHub: 'Administrar /ver',
    watchHubShort: 'Ver',
    series: 'Series',
    seriesShort: 'Series',
    userEmbed: 'Aportes',
    userEmbedShort: 'Aportes',
    tags: 'Tags',
    tagsShort: 'Tags',
    universes: 'Universos',
    universesShort: 'Univ.',
    actors: 'Actores',
    actorsShort: 'Actor.',
    directors: 'Directores',
    directorsShort: 'Direct.',
    productionCompanies: 'Productoras',
    productionCompaniesShort: 'Prod.',
    languages: 'Idiomas',
    languagesShort: 'Idiom.',
    sites: 'Sitios',
    sitesShort: 'Sitios',
    platforms: 'Plataformas y precios',
    platformsShort: 'Plataf.',
    content: 'Contenido',
    contentShort: 'Cont.',
    comments: 'Comentarios',
    commentsShort: 'Coment.',
    reviews: 'Reseñas',
    reviewsShort: 'Reseñ.',
    news: 'Noticias',
    newsShort: 'Notic.',
    glossary: 'Glosario',
    glossaryShort: 'Glos.',
    announcements: 'Anuncios',
    announcementsShort: 'Anunc.',
    feedback: 'Tareas',
    feedbackShort: 'Tareas',
    suggestions: 'Sugerencias',
    suggestionsShort: 'Suger.',
    support: 'Soporte colaboradores',
    supportShort: 'Soporte',
    info: 'Info',
    infoShort: 'Info',
    logs: 'Logs',
    logsShort: 'Logs',
    stats: 'Estadísticas',
    statsShort: 'Stats',
    changelog: 'Changelog',
    changelogShort: 'CL',
    users: 'Usuarios',
    usersShort: 'Usuarios',
    runtime: 'Runtime',
    runtimeShort: 'Run',
  },
  activityStats: {
    reviews: 'Reseñas publicadas',
    reviewsWeek: 'Reseñas publicadas en los últimos 7 días',
    scope:
      'Las reseñas incluyen el catálogo y los aportes accesibles para ver. Se excluyen borradores, contenido oculto y cuentas administradoras. Cada versión en otro idioma cuenta por separado.',
    subtitle:
      'Métricas anónimas de la comunidad. Los datos se renuevan al visitar la página después de 15 minutos; la actualización puede tardar unos instantes.',
    activeScope:
      'Hasta 20 usuarios con seguimiento, reseñas publicadas, comentarios públicos, calificaciones o favoritos en los últimos 30 días.',
  },
  publicStats: {
    metricScope:
      'Seguimiento y favoritos: cuentas sin bloqueo, excluyendo administradores, moderadores y colaboradores; incluye catálogo y obras accesibles en /ver. Un capítulo cuenta al completar todas sus partes. Cada persona aporta un voto por obra: nota general o promedio de categorías. Los períodos usan días UTC. Las series completadas son estados actuales, no reproducciones.',
    browserChaptersRecently: 'Marcaciones sin cuenta (7 días)',
    teamNote:
      'Estas cifras son sólo de la comunidad. El equipo de curaduría vio además {n} series del catálogo: no las sumamos para no inflar los números.',
    recentTitle: 'Actividad reciente',
    recentHint:
      'Lo que la comunidad hizo en los últimos días. Sólo contamos cuentas de la comunidad (sin el equipo) y nunca mostramos quién hizo qué.',
    activeMembers: 'Miembros activos (30 días)',
    newMembers: 'Miembros nuevos (30 días)',
    completedRecently: 'Series terminadas (30 días)',
    commentsRecently: 'Comentarios públicos (7 días)',
    ratingsRecently: 'Calificaciones (7 días)',
    watchingNow: 'Lo que se está viendo ahora',
    watchingUnit: 'viendo',
    allTimeTitle: 'Totales históricos de la comunidad',
    totalMembers: 'Miembros de la comunidad',
    trackingMembers: 'Siguen su progreso en MundoBL',
    episodesRecently: 'Episodios vistos (7 días)',
    episodesByDay: 'Episodios vistos por día (30 días)',
    episodesLabel: 'Episodios',
    monthlyRanking: 'Ranking del mes: capítulos vistos',
    anonymousWatcher: 'Miembro anónimo {n}',
    rankingUnit: 'cap.',
    rankingPosition: 'Este mes vas #{rank} de {ranked} con {count} capítulos.',
    rankingEmpty: 'Marcá capítulos vistos este mes para entrar al ranking.',
    rankingStaff: 'El equipo no entra en el ranking.',
    rankingPrivacy:
      'El ranking es anónimo. Solo se ve tu nombre si publicás tu perfil de comunidad.',
    rankingPrivacyLink: 'Mi espacio',
  },
  publicWatchStats: {
    sectionTitle: 'Pulso de streaming y reproductor (/ver)',
    sectionSubtitle:
      'Últimos 30 días UTC. Eventos del reproductor, separados del seguimiento manual. Actualización cada 15 minutos al visitar.',
    playStarts: 'Reproducciones iniciadas',
    completedPlays: 'Finalizaciones registradas',
    completionRate: 'Finalizaciones / inicios',
    completionRateHint:
      'Videos que llegaron al 80% o al final; incluye partes.',
    communityLikes: 'Me gusta comunitarios',
    outboundClicks: 'Visitas a productoras',
    outboundClicksHint: 'Clics derivados a canales y sitios oficiales',
    playerVisits: 'Aperturas del reproductor',
    dailyTrendTitle: 'Evolución de reproducciones (30 días)',
    startsLabel: 'Iniciadas',
    completionsLabel: 'Finalizaciones',
    topSeriesTitle: 'Series con más inicios en el reproductor',
    topSeriesEmpty: 'Sin reproducciones registradas todavía',
    startsUnit: 'inicios',
    completionsUnit: 'completadas',
    transparencyBadge: 'Transparencia y Privacidad Operativa',
    transparencyNote:
      'YouTube y Vimeo notifican inicios y finalizaciones; otras plataformas pueden no hacerlo. No son personas únicas ni sesiones vinculadas. «—» indica que el cociente no se puede calcular de forma consistente. Se excluye al equipo. Aperturas, me gusta y clics son eventos, no visitas externas confirmadas.',
    privacyLinkText: 'Configurar privacidad y alias',
  },
  adminStats: {
    pageTitle: 'Estadísticas de actividad',
    totalUsers: 'Usuarios registrados',
    currentlyWatching: 'Series en curso (únicas)',
    completedThisWeek: 'Completadas esta semana',
    commentsThisWeek: 'Comentarios esta semana',
    rankingWatching: 'Más viendo ahora',
    rankingCompleted: 'Más completadas',
    rankingFavorited: 'Más en favoritos',
    rankingCommented: 'Más comentadas',
    rankingRated: 'Mejor calificadas por usuarios',
    activeUsers: 'Usuarios activos (últimos 30 días)',
    badgeWatching: '{n} viendo',
    badgeCompleted: '{n} vistas',
    badgeFavorited: '{n} favs',
    badgeCommented: '{n} comentarios',
    chartByTypeTitle: 'Series por tipo',
    chartTotalSeries: 'series totales',
    chartCompletedByDayTitle: 'Series completadas (ult. 30 días)',
    chartCompletedSeriesLabel: 'Completadas',
  },
  adminTable: {
    searchPlaceholder: 'Buscar por título, país o tipo...',
    resultCount: '{n} de {total} series',
    deleteConfirmTitle: '¿Estás seguro?',
    deleteConfirmContent:
      '¿Deseas eliminar la serie "{title}"? Esta acción no se puede deshacer.',
    deleteConfirmOk: 'Sí, eliminar',
    deleteConfirmCancel: 'Cancelar',
    deleteSuccess: 'Serie eliminada correctamente',
    deleteError: 'Error al eliminar la serie',
    columnTitle: 'Título',
    columnCountry: 'País',
    columnType: 'Tipo',
    columnSeasons: 'Temporadas',
    columnEpisodes: 'Episodios',
    columnYear: 'Año',
    columnStatus: 'Estado',
    columnActions: 'Acciones',
    paginationTotal: '{from}-{to} de {total} series',
  },
  editSerieModal: {
    title: 'Editar Serie',
    save: 'Guardar',
    cancel: 'Cancelar',
    loadError: 'Error al cargar los datos de la serie',
    updateSuccess: 'Serie actualizada correctamente',
    updateError: 'Error al actualizar la serie',
    fieldTitle: 'Título',
    requiredTitle: 'El título es requerido',
    fieldOriginalTitle: 'Título Original',
    fieldImageUrl: 'URL de Imagen',
    fieldYear: 'Año',
    fieldType: 'Tipo',
    requiredType: 'El tipo es requerido',
    fieldCountry: 'País de Origen',
    fieldRating: 'Rating General',
    fieldBasedOn: 'Basado en',
    fieldFormat: 'Formato de Pantalla',
    requiredFormat: 'Selecciona un formato',
    fieldSynopsis: 'Sinopsis',
    fieldReview: 'Reseña Personal',
    fieldSoundtrack: 'Banda Sonora',
    fieldObservations: 'Observaciones',
    placeholderTitle: 'Título de la serie',
    placeholderOriginalTitle: 'Título original (opcional)',
    placeholderImageUrl: 'URL de la imagen de portada',
    placeholderYear: 'Año de estreno',
    placeholderType: 'Selecciona el tipo',
    placeholderCountry: 'Selecciona el país',
    placeholderRating: 'Rating (1-10)',
    placeholderBasedOn: 'Selecciona si está basado en algo',
    placeholderSynopsis: 'Sinopsis de la serie...',
    placeholderReview: 'Tu reseña personal, opinión, crítica...',
    placeholderSoundtrack: 'Información sobre la banda sonora',
    placeholderObservations: 'Observaciones, comentarios, reseña personal...',
    typeOption_serie: 'Serie',
    typeOption_pelicula: 'Película',
    typeOption_corto: 'Corto',
    typeOption_especial: 'Especial',
    basedOnLibro: '📖 Libro',
    basedOnNovela: '📚 Novela',
    basedOnCorto: '📄 Cuento/Relato Corto',
    basedOnManga: '🎌 Manga',
    basedOnAnime: '🎨 Anime',
    formatRegular: '📱 Regular (Horizontal)',
    formatVertical: '📲 Vertical (Para móvil)',
  },
  tagPage: {
    titleCountSingular: '1 título',
    titleCountPlural: '{n} títulos',
    seriesWithTag: 'Series con este tag ({n})',
    empty: 'No hay series con este tag',
  },
  contenidoPage: {
    pageTitle: 'Contenido',
    subtitle: 'Trailers, OSTs, entrevistas y más desde plataformas oficiales',
    filterPlatform: 'Plataforma',
    filterCategory: 'Categoría',
    filterChannel: 'Canal / Fuente',
    emptyNoContent: 'Aún no hay contenido disponible',
    emptyFiltered: 'No hay contenido con estos filtros',
    playButton: 'Ver',
    unofficialTag: 'No oficial',
    modalSource: 'Fuente: {platform}',
    modalViewOn: 'Ver en {platform}',
    modalRelatedSeries: 'Serie relacionada:',
  },
  feedback: {
    pageTitle: 'Feedback',
    tabRequests: 'Ideas y Bugs',
    tabChangelog: 'Changelog',
    activeCount: '{n} solicitudes activas',
    filteredCount: 'Mostrando {shown} de {total}',
    searchPlaceholder: 'Buscar por título o descripción…',
    filterTypeLabel: 'Tipo',
    filterStatusLabel: 'Estado',
    sortRecent: 'Más recientes',
    sortVotes: 'Más votadas',
    sortComments: 'Más comentadas',
    emptyFiltered: 'No hay solicitudes que coincidan con el filtro',
    newRequest: 'Nueva solicitud',
    emptyRequests: 'No hay solicitudes activas',
    emptyChangelog: 'No hay cambios registrados',
    completedSection: 'Solicitudes completadas',
    currentVersion: 'Versión actual: {versión}',
    deleteButton: 'Eliminar',
    createButton: 'Crear',
    signInToSend: 'Iniciá sesión para enviarla',
    formTitle: 'Nueva solicitud',
    formFieldType: 'Tipo',
    formFieldTitle: 'Título',
    formFieldDescription: 'Descripción',
    formDescriptionPlaceholder:
      'Escribí la descripción... Podés pegar imágenes del clipboard (Ctrl+V)',
    formDescriptionHint: 'Pegá imágenes del clipboard en la descripción',
    formRequiredType: 'Seleccioná un tipo',
    formRequiredTitle: 'Ingresá un título',
    statusPendiente: 'Pendiente',
    statusEnProgreso: 'En progreso',
    statusCompletado: 'Completado',
    statusDescartado: 'Descartado',
    statusNotificationTitle: 'Cambio en tu solicitud: "{title}"',
    statusNotificationBody: 'El estado pasó a "{status}".',
    typeBug: 'Bug',
    typeFeature: 'Feature',
    typeIdea: 'Idea',
    successCreated: 'Solicitud creada',
    successStatusUpdated: 'Estado actualizado',
    successDeleted: 'Solicitud eliminada',
    errorCreate: 'Error al crear la solicitud',
    errorVote: 'Error al votar',
    errorStatusUpdate: 'Error al actualizar',
    errorDelete: 'Error al eliminar',
    errorUpload: 'Error al subir imagen',
    tabMySolicitudes: 'Mis solicitudes',
    myRequestsEmpty: 'No tenés solicitudes enviadas',
    commentsCount: '{n} comentarios',
    commentsTitle: 'Comentarios',
    commentsEmpty: 'No hay comentarios aún',
    commentPlaceholder: 'Escribí un comentario...',
    commentSubmit: 'Enviar',
    commentSuccess: 'Comentario enviado',
    commentError: 'Error al enviar el comentario',
    adminBadge: 'Admin',
    errorUploadImage: 'Error al subir imagen',
    errorCreateRequest: 'Error al crear la solicitud',
    imageAltAttachment: 'Adjunto',
    attachImage: 'Adjuntar imagen',
    takePhoto: 'Tomar foto',
    dropImagesHere: 'Soltá las imágenes aquí',
    errorImageType: '{name} no es una imagen válida',
    errorImageSize: '{name} pesa más de 5MB',
    errorImageDuplicate: '{name} ya está en la lista',
  },
  notFound: {
    description: 'La página que buscas no existe o fue movida.',
    backLink: 'Volver al catálogo',
  },
  spoilerGate: {
    label: 'Contenido oculto por modo sin spoilers',
    defaultReason: 'Contenido marcado como posible spoiler.',
    reasonEpisodeNotWatched: 'No marcaste este capítulo como visto.',
    reasonReviewSpoilers:
      'Esta reseña tiene spoilers y no terminaste la serie.',
    reveal: 'Mostrar igual',
  },
  episodeNote: {
    title: 'Nota privada del capítulo',
    privateTag: 'Privado',
    hint: 'Solo vos podés ver esta nota. Ideal para anotar reacciones, escenas o momentos para volver.',
    placeholder:
      'Acá lloré, este intercambio me destruyó, rever el minuto 32...',
    save: 'Guardar nota',
    delete: 'Eliminar',
    cancel: 'Cancelar',
    saved: 'Nota guardada',
    saveError: 'Error al guardar la nota',
    deleted: 'Nota eliminada',
    deleteError: 'Error al eliminar',
    deleteConfirm: '¿Eliminar esta nota?',
    loadError: 'Error al cargar la nota',
    empty: 'Escribí algo antes de guardar.',
    lastUpdated: 'Última edición:',
    tooltipOpen: 'Mi nota privada',
  },
  seriesNote: {
    title: 'Nota privada de la serie',
    privateTag: 'Privado',
    hint: 'Solo vos podés ver esta nota. Ideal para anotar dónde la ves si no es en una plataforma legal (ej. un canal de Telegram) u otro recordatorio personal.',
    placeholder:
      'La veo por el canal de Telegram de fulano, temporada 2 sale los jueves...',
    save: 'Guardar nota',
    delete: 'Eliminar',
    cancel: 'Cancelar',
    saved: 'Nota guardada',
    saveError: 'Error al guardar la nota',
    deleted: 'Nota eliminada',
    deleteError: 'Error al eliminar',
    deleteConfirm: '¿Eliminar esta nota?',
    loadError: 'Error al cargar la nota',
    empty: 'Escribí algo antes de guardar.',
    lastUpdated: 'Última edición:',
    tooltipOpen: 'Mi nota privada',
  },
  reviews: {
    subtitle:
      'Reseñas escritas por la comunidad. Compartí la tuya y ayudá a otros a decidir qué ver.',
    writeButton: 'Escribir reseña',
    loginPrompt: 'Iniciá sesión para escribir tu reseña.',
    yourReview: 'Tu reseña',
    othersTitle: 'Reseñas de la comunidad',
    empty: 'Aún no hay reseñas. Sé el primero.',
    anonymous: 'Anónimo',
    edit: 'Editar',
    delete: 'Eliminar',
    deleteTitle: '¿Eliminar tu reseña?',
    deleteConfirm: 'Eliminar',
    cancel: 'Cancelar',
    save: 'Guardar',
    modalNewTitle: 'Nueva reseña',
    modalEditTitle: 'Editar reseña',
    fieldTitle: 'Título',
    fieldBody: 'Reseña',
    fieldVerdict: 'Veredicto',
    fieldLanguage: 'Idioma',
    fieldTranslateTo: 'Traducir también a (IA)',
    translateToHint:
      'Al guardar, la IA traduce la reseña a estos idiomas y crea una copia para cada uno (máximo 3).',
    translateToPlaceholder: 'Elegí 1 a 3 idiomas',
    translatedSuccess: '{n} traducción(es) generada(s) con IA.',
    fieldSpoilers: 'Contiene spoilers',
    fieldStatus: 'Estado',
    markdownHint: 'Podés usar Markdown (negrita, listas, links).',
    verdictPlaceholder: 'Sin veredicto',
    verdictRecommended: 'Recomendada',
    verdictMixed: 'Mixta',
    verdictSkip: 'Saltala',
    statusPublished: 'Publicada',
    statusDraft: 'Borrador',
    statusHidden: 'Oculta',
    spoilerTag: 'Spoilers',
    ratingPlot: 'Trama',
    ratingChemistry: 'Química',
    ratingOst: 'BSO',
    ratingCasting: 'Casting',
    aiAssistTooltip:
      'Asistente IA: pulir el texto, sugerir título, traducir y detectar spoilers.',
    aiComingSoon: '',
    aiPolish: 'Pulir redacción',
    aiSuggestTitle: 'Sugerir título',
    aiTranslate: 'Traducir',
    aiSpoilerCheck: 'Detectar spoilers',
    aiPoweredBy: 'Asistido por Gemini',
    aiThinking: 'El asistente está pensando…',
    aiCooldownActive: 'Esperá unos segundos antes de reintentar.',
    aiCooldownMessage: 'Reintentá en {s}s',
    aiSuggestionTitle: 'Título sugerido',
    aiSuggestionBody: 'Versión sugerida',
    aiAccept: 'Usar esta versión',
    aiDiscard: 'Descartar',
    aiNeedBody: 'Escribí algo en la reseña primero.',
    aiError: 'Error del asistente IA',
    spoilerDetectedTitle: 'Posibles spoilers detectados',
    spoilerDetectedHint:
      'Considerá activar el toggle "Contiene spoilers" para avisar a los demás.',
    spoilerNoneFound: 'No se detectaron spoilers obvios.',
    featuredTag: 'Destacada',
    voteHelpful: 'Útil',
    voteUnhelpful: 'No útil',
    spotlightReadMore: 'Ver todas las reseñas',
    voteLoginRequired: 'Iniciá sesión para votar.',
    voteError: 'Error al votar',
    savedDraft: 'Borrador guardado',
    publishedSuccess: 'Reseña publicada',
    saveError: 'Error al guardar la reseña',
    deleteSuccess: 'Reseña eliminada',
    deleteError: 'Error al eliminar',
    loadError: 'Error al cargar reseñas',
  },
  adminReviews: {
    title: 'Reseñas',
    subtitle: 'Moderá las reseñas escritas por la comunidad.',
    statsTotal: 'Total',
    statsPage: 'En esta página',
    filterAll: 'Todas',
    statusPublished: 'Publicadas',
    statusDraft: 'Borradores',
    statusHidden: 'Ocultas',
    spoilerTag: 'Spoilers',
    featuredTag: 'Destacada',
    filterPendingSeries: 'Por reseñar',
    statsPendingSeries: 'Sin reseña',
    statsCoveredSeries: 'Con reseña',
    statsTotalSeries: 'Total series',
    searchPlaceholder: 'Buscar por título, contenido, autor o serie',
    searchPlaceholderPending: 'Buscar serie por título',
    actionViewSeries: 'Ver serie',
    actionWriteReview: 'Escribir reseña',
    columnUser: 'Autor',
    columnTitle: 'Reseña',
    columnSeries: 'Serie',
    columnLanguage: 'Idioma',
    columnStatus: 'Estado',
    columnDate: 'Actualizada',
    columnActions: 'Acciones',
    actionPreview: 'Vista previa',
    actionView: 'Ver serie',
    actionPublish: 'Publicar',
    actionHide: 'Ocultar',
    actionFeature: 'Destacar',
    actionUnfeature: 'Quitar destacado',
    actionDelete: 'Borrar',
    featuredOn: 'Reseña destacada',
    featuredOff: 'Destacado removido',
    featuredError: 'Error al destacar',
    deleteTitle: '¿Eliminar reseña?',
    deleteDescription: 'Esta acción no se puede deshacer.',
    deleteConfirm: 'Eliminar',
    cancel: 'Cancelar',
    unnamedUser: 'Sin nombre',
    deletedUser: 'Usuario eliminado',
    statusUpdated: 'Estado actualizado',
    statusError: 'Error al actualizar el estado',
    deleteSuccess: 'Reseña eliminada',
    deleteError: 'Error al eliminar',
    loadError: 'Error al cargar reseñas',
  },
  seriesInfoBlocksManager: {
    title: 'Bloques de información adicional',
    description:
      'Cards libres que aparecen en la página pública de la serie. Solo se muestran las que tienen contenido. Sirve para "Basado en", "Curiosidades", "Premios", o lo que se te ocurra.',
    addButton: 'Agregar bloque',
    labelPlaceholder: 'Label (ej. Basado en, Curiosidades, Premios)',
    bodyPlaceholder: 'Contenido del bloque (saltos de línea preservados)',
    saveButton: 'Guardar',
    cancelButton: 'Cancelar',
    loadingMessage: 'Cargando...',
    emptyDescription: 'Aún no hay bloques. Agregá uno con el botón arriba.',
    deleteConfirmTitle: '¿Eliminar este bloque?',
    errorLoadingBlocks: 'Error al cargar bloques',
    missingFieldsWarning: 'Faltan campos: label y contenido son requeridos',
    blockCreatedSuccess: 'Bloque creado',
    blockUpdatedSuccess: 'Bloque actualizado',
    errorSavingBlock: 'Error al guardar',
    blockDeletedSuccess: 'Bloque eliminado',
    errorDeletingBlock: 'Error al eliminar',
    errorReorderingBlocks: 'Error al reordenar',
    labelSuggestionBasedOn: 'Basado en',
    labelSuggestionCuriosities: 'Curiosidades',
    labelSuggestionAwards: 'Premios',
    labelSuggestionControversy: 'Polémica',
    labelSuggestionProductionData: 'Datos de producción',
    labelSuggestionSoundtrack: 'Banda sonora',
    labelSuggestionQuotes: 'Citas / Frases',
  },
  newsAdmin: {
    pageTitle: 'Noticias BL/GL',
    pageSubtitle: 'Gestión de noticias curadas con asistencia de IA',
    totalNewsStat: 'Total',
    allViewOption: 'Todas',
    draftStatus: 'Borrador',
    reviewStatus: 'En revisión',
    approvedStatus: 'Aprobada',
    publishedStatus: 'Publicada',
    rejectedStatus: 'Rechazada',
    searchPlaceholder: 'Buscar por título, fuente…',
    generateWithAiButton: 'Generar con IA',
    newNewsButton: 'Nueva noticia',
    tableColumnId: 'ID',
    tableColumnTitle: 'Título',
    tableColumnStatus: 'Estado',
    tableColumnAi: 'IA',
    tableColumnCreatedAt: 'Creada',
    tableColumnActions: 'Acciones',
    aiGeneratedTooltip: 'Generado con IA',
    deleteConfirmTitle: '¿Eliminar esta noticia?',
    deleteButton: 'Eliminar',
    cancelButton: 'Cancelar',
    paginationTotal: '{total} noticias',
    previewModalTitle: 'Vista previa',
    previewSourceLabel: 'Fuente:',
    previewPrivateNotesLabel: 'Notas privadas:',
    viewSourceButton: 'Ver fuente →',
    closeButton: 'Cerrar',
    editNewsModalTitle: 'Editar noticia #{id}',
    newNewsModalTitle: 'Nueva noticia',
    titleLabel: 'Título',
    titleRequired: 'El título es requerido',
    titlePlaceholder: 'Título de la noticia',
    summaryLabel: 'Resumen',
    summaryRequired: 'El resumen es requerido',
    summaryPlaceholder: 'Resumen de la noticia (soporta Markdown básico)',
    originalUrlLabel: 'URL original',
    originalUrlRequired: 'La URL original es requerida',
    sourceNameLabel: 'Nombre de la fuente',
    sourceNameRequired: 'El nombre de la fuente es requerido',
    sourceNamePlaceholder: 'Ej: Anime News Network',
    sourceLogoUrlLabel: 'Logo de la fuente (URL)',
    sourceLogoUrlPlaceholder: 'https://…/favicon.ico',
    imageUrlLabel: 'Imagen de portada (URL)',
    imageUrlPlaceholder: 'https://…/imagen.jpg',
    publishedAtLabel: 'Fecha de publicación original',
    statusLabel: 'Estado',
    privateNotesLabel: 'Notas privadas (no visibles al público)',
    relatedSeriesLabel: 'Serie relacionada',
    relatedSeriesPlaceholder: 'Buscá la serie',
    tagsLabel: 'Tags',
    publishButton: 'Publicar',
    discardButton: 'Descartar',
    privateNotesPlaceholder: 'Notas internas…',
    saveChangesButton: 'Guardar cambios',
    createNewsButton: 'Crear noticia',
    aiGeneratorModalTitle: 'Generar noticia con IA',
    rewrite: 'Reescribir desde la fuente',
    savedVersion: 'Versión guardada',
    aiDisclaimer:
      'La IA genera un resumen basado en el texto que pegues. El resultado siempre incluye el crédito a la fuente original. Revisá antes de publicar.',
    aiUrlLabel: 'URL del artículo original',
    aiUrlRequired: 'La URL es requerida',
    aiSourceNameLabel: 'Nombre del sitio fuente',
    aiSourceNameRequired: 'El nombre de la fuente es requerido',
    aiArticleTextLabel: 'Texto del artículo (pegá el contenido principal)',
    aiArticleTextRequired: 'El texto del artículo es requerido',
    aiArticleTextPlaceholder: 'Copiá y pegá el texto del artículo acá…',
    generateSummaryButton: 'Generar resumen',
    errorLoadingNews: 'Error al cargar noticias',
    errorUpdatingStatus: 'Error al actualizar',
    statusUpdatedSuccess: 'Estado actualizado',
    errorDeletingNews: 'Error al eliminar noticia',
    newsDeletedSuccess: 'Noticia eliminada',
    newsUpdatedSuccess: 'Noticia actualizada',
    newsCreatedSuccess: 'Noticia creada',
    errorSavingNews: 'Error al guardar',
    insufficientEvidence:
      'La nota no pasó la revisión. Agregá más detalles de la fuente y volvé a intentar.',
    aiGenerationError: 'Error de IA',
    aiSummarySuccess: 'Resumen generado — revisá antes de publicar',
  },
  seriesContentManager: {
    errorLoadingContent: 'Error al cargar el contenido',
    enterUrlAndPlatform: 'Ingresa una URL y plataforma primero',
    contentUpdated: 'Contenido actualizado',
    contentAdded: 'Contenido agregado',
    errorSaving: 'Error al guardar',
    contentDeleted: 'Contenido eliminado',
    errorDeleting: 'Error al eliminar',
    titleColumn: 'Título',
    platformColumn: 'Plataforma',
    categoryColumn: 'Categoría',
    actionsColumn: 'Acciones',
    editButton: 'Editar',
    deleteConfirmTitle: '¿Eliminar este contenido?',
    deleteButton: 'Eliminar',
    cancelButton: 'Cancelar',
    addContentButton: 'Agregar contenido',
    editContentModalTitle: 'Editar contenido',
    addContentModalTitle: 'Agregar contenido',
    saveButton: 'Guardar',
    titleLabel: 'Título',
    titleRequired: 'El título es requerido',
    titlePlaceholder: 'Ej: Tráiler oficial',
    urlLabel: 'URL',
    urlRequired: 'La URL es requerida',
    invalidUrl: 'URL inválida',
    urlPlaceholder: 'https://www.youtube.com/watch?v=...',
    platformLabel: 'Plataforma',
    platformRequired: 'La plataforma es requerida',
    selectPlatformPlaceholder: 'Seleccionar plataforma',
    categoryLabel: 'Categoría',
    descriptionLabel: 'Descripción',
    descriptionPlaceholder: 'Descripción opcional',
    thumbnailUrlLabel: 'Miniatura (URL)',
    thumbnailUrlExtra: 'Se detecta automáticamente para YouTube',
    thumbnailUrlPlaceholder: 'https://...',
    channelNameLabel: 'Canal / Fuente',
    channelNamePlaceholder: 'Nombre del canal',
    officialCheckbox: 'Oficial',
    featuredCheckbox: 'Destacado',
    sortOrderLabel: 'Orden',
    previewEmbedButton: 'Vista previa del embed',
    previewTitle: 'Vista previa',
  },
  seasonEditForm: {
    editSeasonTitle: 'Editar Temporada {seasonNumber} - {seriesTitle}',
    cancelButton: 'Cancelar',
    infoCardTitle: '📝 Información de la Temporada',
    seasonTitleLabel: 'Título de la Temporada (opcional)',
    seasonTitlePlaceholder: 'Ej: The Ambassador',
    episodeCountLabel: 'Número de Capítulos',
    episodeCountPlaceholder: '12',
    yearLabel: 'Año',
    yearPlaceholder: '2024',
    synopsisLabel: 'Sinopsis',
    synopsisPlaceholder: 'Sinopsis de esta temporada específica...',
    observationsLabel: 'Observaciones',
    observationsPlaceholder: 'Notas personales sobre esta temporada...',
    castCardTitle: '👥 Reparto de esta Temporada',
    castDescription:
      'Actores específicos de esta temporada (si difieren de la serie general)',
    actorNameRequired: 'Nombre requerido',
    actorNamePlaceholder: 'Nombre del actor',
    characterPlaceholder: 'Personaje',
    isMainCheckbox: 'Protagonista',
    addActorButton: 'Agregar Actor',
    saveChangesButton: 'Guardar Cambios',
    updateSeasonError: 'Error al actualizar temporada',
    seasonUpdateSuccess: 'Temporada actualizada exitosamente',
    seasonUpdateError: 'Error al actualizar la temporada',
  },
  serieDetail: {
    backToCatalog: 'Volver al catálogo',
    originalTitle: 'Título original:',
    typeSerie: 'SERIE',
    typeMovie: 'PELÍCULA',
    typeShort: 'CORTO',
    typeSpecial: 'ESPECIAL',
    basedOnNovel: 'Basado en novela',
    overallRating: '{rating}/10',
    generalInformationTitle: 'Información General',
    typeLabel: 'Tipo',
    countryOfOriginLabel: 'País de origen',
    yearLabel: 'Año',
    seasonsLabel: 'Temporadas',
    totalEpisodesLabel: 'Total de episodios',
    basedOnLabel: 'Basado en',
    novelValue: 'Novela',
    seasonsTitle: 'Temporadas',
    seasonNumber: 'Temporada {number}',
    episodesCount: 'Episodios: {count}',
    yearValue: 'Año: {year}',
    actorsLabel: 'Actores:',
    observationsTitle: 'Observaciones',
    synopsisTitle: 'Sinopsis',
    personalReviewTitle: 'Reseña Personal',
    actorsCountTitle: 'Actores ({count})',
    characterNotSpecified: 'Personaje no especificado',
    ratingsByCategoryTitle: 'Ratings por Categoría',
    ratingScore: '{score}/10',
    commentsTitle: 'Comentarios',
    soundtrackTitle: 'Banda Sonora',
    universeTitle: 'Universo',
  },
  clientVersionInfo: {
    copySuccessMessage: 'Copiado: pegalo en tu reporte de feedback',
    copyErrorMessage: 'No pudimos copiar al portapapeles',
    copyDiagnosticLabel: 'Copiar diagnostico de versión',
    copyTooltip:
      'Click para copiar versión + dispositivo. Útil para reportes de feedback.',
    clientVersionLabel: 'Versión del cliente',
    versionLine: 'Versión: {versión}',
    buildLine: 'Build: {buildId}',
    envLine: 'Env: {env}',
    userAgentLine: 'User-Agent: {userAgent}',
    urlLine: 'URL: {url}',
    deployedAtLine: 'Desplegado: {date}',
  },
  verSerie: {
    watchableOnlyTooltip:
      'Todavía no está en el catálogo: la podés ver y seguir desde acá.',
    catalogPage: 'Ficha completa en catálogo',
    userFallback: 'usuario',
    collaboratorFallback: 'colaborador',
    contributedByUser: 'Aporte de @{name}',
    contributedByCollaborator: 'Contenido de {name}',
    tagMusic: 'Música',
    tagExtra: 'Extra',
    tagTrailer: 'Tráiler',
    tagPrivate: 'Privado',
    ostNumber: 'OST #{n}',
    extraNumber: 'Extra #{n}',
    trailerNumber: 'Tráiler #{n}',
    trailerChapter: 'Tráiler · cap. {n}',
    privateVideo: 'Video privado #{n}',
    seasonShort: 'T{n}',
    chapterTitle: 'Capítulo {n}',
    privateVideos:
      '{n} videos privados o retirados de YouTube por la productora',
    play: 'Reproducir',
    partNumber: 'Parte {n}',
    partLabel: 'Parte {n}/{total}',
    splitInParts: 'Dividido en {n} partes',
    extrasTitle: 'Tráilers y material adicional',
    filterExtras: 'Extras y tráilers ({n})',
    filterChapters: 'Capítulos ({n})',
    filterAll: 'Todo',
    noEpisodesAvailable: 'No hay episodios disponibles',
    inMyPersonalCatalogTooltip: 'También tiene ficha en el catálogo',
    inMyCatalogTag: 'En el catálogo',
    watchableOnlyTag: 'Solo para ver acá',
    viewFullDetailsButton: 'Ver ficha completa',
    moveToMyCatalogButton: 'Pasar a mi catálogo',
    seriesMovedToPersonalCatalogSuccess: 'Serie movida a tu catálogo personal',
    couldNotMoveSeriesToCatalogError: 'No se pudo mover la serie al catálogo',
    officialPlaybackNote:
      'Reproducción oficial. Los derechos pertenecen a sus titulares.',
    creditsLink: 'Créditos',
    legalNoticeLink: 'Aviso legal',
    copyLinkButton: 'Copiar link',
    linkCopiedLabel: '¡Copiado!',
    linkCopiedSuccess: '¡Link copiado al portapapeles!',
    linkCopyError: 'No se pudo copiar el link.',
    previousButton: 'Anterior',
    nextButton: 'Siguiente',
    nextChapterButton: 'Siguiente capítulo',
    autoMarkedChapter: 'Marcamos el cap. {n}',
    undoAutoMark: 'Deshacer',
    subtitlesTitle: 'Subtítulos',
    subtitlesBody:
      'Si el video tiene subtítulos, podés elegirlos desde los controles del reproductor.',
    regionTitle: 'No se ve en tu país.',
    regionBody:
      'La productora limita este video por región. Consultá las opciones legales disponibles para la serie.',
    whereToWatchLink: 'Dónde verla',
    markChapter: 'Vi el capítulo {n}',
    chapterWatched: 'Visto',
    unmarkChapter: 'Desmarcar el capítulo {n}',
    availabilityBlockedHere: 'Este video no está disponible en tu país.',
    availabilityBlockedSomewhere:
      'Este video no está disponible en algunos países.',
    availabilityPlatformOnly:
      'No se puede reproducir acá. Miralo en {platform} y seguí tu avance desde MundoBL.',
    availabilityAgeRestricted:
      '{platform} restringe este capítulo por edad: se ve allá con una cuenta mayor de 18. Tu avance lo seguís acá.',
    availabilityAgeRestrictedSignIn:
      '{platform} restringe este capítulo por edad. Iniciá sesión para ver el enlace; tu avance lo seguís acá.',
    signInToWatch: 'Iniciar sesión',
    availabilityRemoved: 'La productora sacó este video de {platform}.',
    openOnYoutube: 'Abrir en YouTube',
    episodeSynopsisTitle: 'Sinopsis del episodio',
    aboutTheSeriesTitle: 'Sobre la serie',
    episodesTitle: 'Capítulos',
    seasonTitle: 'Temporada {seasonNumber}',
    episodeDefaultTitle: 'Episodio {episodeNumber}',
  },
  shareButton: {
    shareError: 'No se pudo compartir',
    linkCopied: 'Link copiado',
    copyLinkError: 'No se pudo copiar el link',
    copyLink: 'Copiar link',
    whatsapp: 'WhatsApp',
    shareOption: 'Compartir...',
    share: 'Compartir',
  },
  noticiasList: {
    pageTitle: 'Noticias BL/GL',
    pageSubtitle:
      'Las últimas novedades del mundo Boys Love y Girls Love, curadas para la comunidad.',
    searchPlaceholder: 'Buscar noticias…',
    searchButton: 'Buscar',
    searchResultsLabel: 'Resultados para «{activeSearch}»: {total}',
    emptyDescription: 'No hay noticias todavía',
    aiBadge: 'IA',
    viewOriginalSource: 'Ver fuente original',
    loadMoreButton: 'Cargar más',
    fetchError: 'Error al cargar noticias',
  },
  sitiosPage: {
    breadcrumbsHome: 'Inicio',
    breadcrumbsSitios: 'Sitios',
    pageTitle: 'Sitios de Interés',
    emptySitesDescription: 'Aún no hay sitios recomendados',
    siteLogoAlt: 'Logo de {siteName}',
    pageSubtitle: 'Sitios recomendados relacionados con el mundo BL',
    searchPlaceholder: 'Buscar sitio...',
    categoryPlaceholder: 'Categoría',
    noSitesWithFilters: 'No hay sitios con estos filtros',
    clearFiltersButton: 'Limpiar filtros',
  },
  seriesSubscribeButton: {
    signInTooltip: 'Iniciá sesión para recibir avisos de MundoBL',
    subscribeFailedError: 'subscribe-failed',
    subscribeSuccessMessage: 'Te avisaremos en MundoBL cuando haya novedades',
    unsubscribeSuccessMessage: 'Avisos de MundoBL desactivados',
    updateSubscriptionErrorMessage:
      'No pudimos actualizar los avisos de MundoBL',
    subscribedTooltip: 'Desactivar avisos de esta serie en MundoBL',
    unsubscribedTooltip: 'Recibir avisos de esta serie en MundoBL',
  },
  adminInfo: {
    teamMemberJuanName: 'Juan',
    teamMemberJuanRole: 'Desarrollador',
    teamMemberJuanBio:
      'Full-stack developer. Responsable del desarrollo y mantenimiento de MundoBL.',
    teamMemberFlorName: 'Flor',
    teamMemberFlorRole: 'Product Owner',
    teamMemberFlorBio:
      'Responsable de las ideas, el contenido y la dirección del sitio. La verdadera experta en BLs.',
    linkConfigGithubLabel: 'GitHub',
    linkConfigVercelLabel: 'Vercel',
    linkConfigSupabaseLabel: 'Supabase',
    platformsCardTitle: 'Plataformas',
    noLinksConfiguredDescription:
      'No hay links configurados. Agregá las variables PROJECT_GITHUB_URL, PROJECT_VERCEL_URL, PROJECT_SUPABASE_URL en tu .env',
    teamCardTitle: 'Equipo',
  },
  profileSettings: {
    saveError: 'Error al guardar',
    nicknameUpdated: 'Nickname actualizado',
    publicNameTitle: 'Nombre público',
    publicNameHint:
      'Es lo que ven otros usuarios en tus comentarios y reseñas. Si lo dejas vacío se muestra tu nombre con apellido abreviado (ej. {exampleName}).',
    nicknamePlaceholder: 'Sin nickname (usar nombre + inicial)',
    saveButton: 'Guardar',
    deleteConfirmOk: 'OK',
    deleteAccountButton: 'Eliminar cuenta',
    deleteIntro:
      'Estás a punto de eliminar tu cuenta. Por favor, selecciona cómo quieres manejar tus comentarios y reseñas existentes:',
    deletePolicyKeep:
      'Mantener mis comentarios y reseñas asociados a mi nombre de usuario.',
    deletePolicyAnonymize:
      'Anonimizar mis comentarios y reseñas (se mostrarán como de un usuario anónimo).',
    deletePolicyDelete: 'Eliminar todos mis comentarios y reseñas.',
    deleteEmailLabel:
      'Para confirmar, escribe tu dirección de correo electrónico:',
    deleteEmailPlaceholder: 'Tu correo electrónico',
    deleteEmailHint: 'Tu correo electrónico actual es:',
    openNotifications: 'Abrir notificaciones',
  },
  commentsList: {
    errorMissingId: 'Debe proporcionar seriesId, seasonId o episodeId',
    warningEmpty: 'El comentario no puede estar vacío.',
    errorSaving: 'Error al guardar el comentario.',
    successPrivate: 'Comentario privado guardado con éxito.',
    successPublic: 'Comentario público guardado con éxito.',
    errorSave: 'Error al guardar el comentario.',
    errorReporting: 'No se pudo reportar el comentario.',
    reportedSuccess: 'Comentario reportado con éxito.',
    reportError: 'Error al reportar el comentario.',
    reportModalTitle: 'Reportar comentario',
    reportModalHint:
      'Por favor, describe brevemente por qué estás reportando este comentario. Tu reporte nos ayuda a mantener un ambiente seguro y respetuoso.',
    reportPlaceholder:
      '¿Por qué reportas este comentario? (ej. spam, contenido ofensivo, información falsa)',
    reportButton: 'Reportar',
    cancelButton: 'Cancelar',
    tooltipPrivate:
      'Marcar como comentario privado (solo visible para ti y administradores)',
    privateButtonCompact: 'Comentar (Privado)',
    commentButton: 'Comentar',
    listTitle: 'Comentarios ({n})',
    addTitle: 'Agregar un comentario',
    privateLabel: 'Privado',
    savePrivateButton: 'Guardar (Privado)',
    addButton: 'Agregar',
    emptyText: 'No hay comentarios aún. ¡Sé el primero en comentar!',
    placeholderPublic: 'Escribe un comentario público...',
    placeholderPrivate:
      'Escribe un comentario privado (solo tú y los administradores lo verán)...',
  },
  statWidget: {
    hideWidgetTooltip: 'Ocultar widget',
    hideWidgetAriaLabel: 'Ocultar {title}',
  },
  notificationsWidget: {
    seasonAddedLabel: 'Temporada',
    contentAddedLabel: 'Contenido',
    reviewPublishedLabel: 'Reseña',
    commentThreadLabel: 'Comentario',
    seriesApprovedLabel: 'Aporte aprobado',
    seriesRejectedLabel: 'Aporte rechazado',
    testLabel: 'Prueba',
    defaultNotificationLabel: 'Aviso',
    timeAgoRecent: 'recien',
    timeAgoMinutes: 'hace {min} min',
    timeAgoHours: 'hace {h} h',
    timeAgoDays: 'hace {days} d',
    emptyDescription: 'No tenés notificaciones recientes',
    emptyLink: 'Ir al centro de notificaciones',
    unreadCount: '{unreadTotal} sin leer',
    allCaughtUp: 'Estas al día',
    markAllReadButton: 'Marcar todas',
    seeAllLink: 'Ver todas',
  },
  embedAttribution: {
    via: 'Via',
    openInOriginalPlatform: 'Abrir en la plataforma original',
    subscribeButton: 'Suscribite a {channelName}',
  },
  liveRegion: {
    useLiveAnnouncerError:
      'useLiveAnnouncer debe usarse dentro de <LiveRegion>',
  },
  searchBar: {
    placeholder: 'Buscar...',
  },
  accentPicker: {
    colorThemeLabel: 'Tema de color',
  },
  viewStatusToggle: {
    quieroVer: 'Quiero verla',
    sinVer: 'Sin ver',
    viendo: 'Viendo',
    vista: 'Vista',
    abandonada: 'Abandonada',
    cancelada: 'Serie cancelada',
    retomar: 'En pausa',
    errorUpdating: 'Error al actualizar',
    statusUpdateSuccess: 'Estado actualizado a: {label}',
    errorUpdate: 'Error al actualizar el estado de la serie.',
    episodesUnit: '{watched} de {total} episodios',
    ariaLabel: 'Seleccionar estado de visualización de la serie',
    tooltipEpisodes: '{watched} de {total} episodios vistos',
  },
  progressStepper: {
    chapterShort: 'T{season} · cap. {n}',
    at: 'Voy por el {current} de {total}',
    epAbbr: 'Cap.',
    none: 'Ninguno todavía',
    nextUp: 'Siguiente: {label}',
    allWatched: 'Viste todos los capítulos',
    next: 'Vi el siguiente',
    prev: 'Deshacer el último',
    jumpTo: 'Saltar a un capítulo',
    error: 'No se pudo actualizar el progreso.',
    finishedTitle: '¿Terminaste {title}?',
    markComplete: 'Sí, la terminé',
    notYet: 'Todavía no',
    ariaNext: 'Marcar el siguiente capítulo como visto',
    ariaPrev: 'Desmarcar el último capítulo visto',
    milestone: '¡Ya viste el {percent}% de {title}!',
    changeChapter: 'Cambiar capítulo',
  },
  trackCta: {
    applied: 'Listo, ya estás siguiendo {title}',
    chooseEpisode: '¿Por qué capítulo vas?',
  },
  trackingPanel: {
    title: 'Mi seguimiento',
    markWatched: 'Ya la vi',
    markUnwatched: 'Marcar como no vista',
    markedWatched: 'Marcaste "{title}" como vista',
    notesTitle: 'Notas privadas',
    episodeNote: 'Nota del {code}',
    seriesNote: 'Nota de la serie',
    notesHintNoEpisode: 'Marcá un capítulo como visto para anotarlo.',
    episodesAfterLast:
      'Hay capítulos después del último que marcaste como visto.',
    followAgain: 'Volver a seguirla',
    localImportOffer:
      'No pudimos pasar {n} series a tu cuenta. Siguen en este navegador.',
    localImportButton: 'Reintentar',
    localImportSuccess: 'Pasamos {n} series de este navegador a tu cuenta.',
    changeStatus: 'Cambiar estado',
    progressTitle: 'Tu progreso',
    resume: 'Retomar seguimiento',
    publicCommentHint: 'Los comentarios se comparten con la comunidad.',
  },
  posterPlaceholder: {
    noImage: 'Sin imagen',
  },
  spoilerFreeProvider: {
    useSpoilerFreeError:
      'useSpoilerFree debe usarse dentro de SpoilerFreeProvider',
  },
  themeProvider: {
    useThemeError: 'useTheme debe usarse dentro de ThemeProvider',
  },
  dashboard: {
    dragHandleAria: 'Arrastrar widget',
    removeWidgetAria: 'Quitar widget',
    autofitHeight: 'Ajustar alto al contenido',
    editLayout: 'Editar layout',
    doneEditing: 'Listo',
    addWidget: 'Agregar widget',
    resetLayout: 'Restablecer',
    resetConfirmTitle: '¿Restablecer el layout por defecto?',
    resetConfirmDescription:
      'Vas a perder los cambios de posicion y tamaño que hayas hecho.',
    resetConfirmOk: 'Restablecer',
    resetConfirmCancel: 'Cancelar',
    pickerTitle: 'Agregar widget',
    pickerEmpty: 'No hay widgets disponibles para agregar.',
    pickerAlreadyAdded: 'Ya esta en tu dashboard',
  },
  insightDistribution: {
    title: 'Tu actividad en contexto',
    scope:
      '{count} obras con actividad en este período. Cada obra cuenta una vez por categoría; puede tener varios géneros, por eso sus porcentajes pueden sumar más de 100 %. Elegí una categoría para filtrar la lista de abajo.',
    country: 'País de la obra',
    genre: 'Género',
    type: 'Tipo de obra',
    format: 'Formato',
    unknown: 'Sin dato',
    more: 'Ver más categorías',
    clear: 'Quitar filtro',
  },
  trackingInsights: {
    title: 'Mis estadísticas',
    library: 'Mi seguimiento',
    profile: 'Mi perfil',
    scope:
      'Solo vos podés ver estos datos. Se calculan con tus marcas actuales, no cuentan revisiones repetidas.',
    period: 'Período',
    days: 'Últimos {count} días',
    comparison: 'Comparado con {start} — {end}',
    previous: 'Anterior: {count} · Diferencia: {delta}',
    chapters: 'Capítulos completos',
    series: 'Series terminadas',
    minutes: 'Minutos registrados',
    coverage: 'Qué incluyen estos números',
    unknownDates:
      'Marcas de series o videos sin fecha válida en toda tu biblioteca: {count}. No entran en los períodos.',
    unknownDurations:
      'Videos vistos en este período sin duración conocida: {count}. No suman minutos.',
    method:
      'Un capítulo cuenta al completar todas sus partes registradas, en la fecha de la última. Los minutos suman las partes vistas con duración conocida, incluso de capítulos incompletos. Fechas en UTC; hoy todavía está en curso.',
    bySeries: 'Tu actividad por serie',
    empty: 'No hay actividad con fecha válida en este período.',
    row: '{chapters} capítulos completos · {minutes} minutos',
    completed: 'Terminada en este período',
    signIn: 'Entrá a tu cuenta para ver tus estadísticas.',
    error: 'No pudimos cargar tus estadísticas. Podés volver a intentarlo.',
    retry: 'Reintentar',
  },
  profileDashboard: {
    listCount: 'Elementos por lista',
    listCountHint: 'Resúmenes del perfil. Se guarda en este navegador.',
    title: 'Mi dashboard',
    subtitle: 'Personaliza tu vista de perfil con widgets reordenables.',
    fromClassicLink: 'Probar vista dashboard',
    backToClassic: 'Vista clásica',
    avgRating: 'Rating promedio',
    hoursWatched: 'Horas vistas',
    widgetRecentlyCompleted: 'Recientemente completadas',
    widgetRecentlyCompletedDesc: 'Las últimas series que terminaste de ver.',
    recentlyCompletedEmpty: 'Aun no completaste ninguna serie.',
    widgetNotifications: 'Notificaciones recientes',
    widgetNotificationsDesc: 'Tus últimas notificaciones sin leer.',
    widgetMyCases: 'Mis feedbacks',
    widgetMyCasesDesc:
      'Bugs, ideas y solicitudes que reportaste. Tocá para abrir el detalle.',
    widgetMyCasesEmpty: 'Aún no reportaste feedback. Probá desde /feedback.',
    widgetStatsStrip: 'Mis estadísticas',
    widgetStatsStripDesc: 'KPIs principales en una fila configurable.',
    statsStripConfigTitle: 'Configurar estadísticas',
    statsStripConfigHint: 'Elegí cuáles mostrar:',
    statsStripAllHidden:
      'Todas las estadísticas están ocultas. Tocá el engranaje para activar alguna.',
    widgetHeatmap: 'Actividad reciente',
    widgetHeatmapDesc: 'Heatmap de tus días activos en los últimos 6 meses.',
    widgetGenres: 'Géneros favoritos',
    widgetGenresDesc: 'Distribucion de los géneros que mas ves.',
    genresEmpty: 'Aun no hay géneros registrados.',
    genresTotalLabel: 'series totales',
    widgetCompletedByYear: 'Series completadas por año',
    widgetCompletedByYearDesc: 'Curva temporal de tus series completadas.',
    completedByYearEmpty: 'Aun no completaste ninguna serie.',
    completedByYearLabel: 'Completadas',
    editProfile: 'Editar perfil',
    preferencesButton: 'Preferencias',
    editLayout: 'Editar layout',
    editLayoutDone: 'Listo',
    addWidget: 'Agregar widget',
    resetLayout: 'Restablecer',
    streak: 'Días seguidos',
    totalEpisodes: 'Episodios',
    widgetTopGenresList: 'Géneros mas vistos',
    widgetTopGenresListDesc: 'Lista compacta con barras de progreso.',
    widgetTopCountries: 'Países mas vistos',
    widgetTopCountriesDesc: 'Top 8 países de las series que ves.',
    topCountriesEmpty: 'Aun no hay países registrados.',
    widgetCurrentlyWatching: 'Seguir viendo',
    widgetCurrentlyWatchingDesc: 'Series que estas viendo actualmente.',
    currentlyWatchingEmpty: 'No estás viendo ninguna serie ahora mismo.',
    currentlyWatchingNext: 'Próximo: T{season} · cap. {episode}',
    currentlyWatchingProgress: '{watched} de {total} capítulos',
    widgetTopActors: 'Actores mas vistos',
    widgetTopActorsDesc: 'Top 8 actores que mas aparecen en tu catálogo.',
    topActorsEmpty: 'Aun no hay actores registrados.',
    widgetTopCompanies: 'Productoras mas vistas',
    widgetTopCompaniesDesc: 'Top 8 productoras de tus series.',
    topCompaniesEmpty: 'Aun no hay productoras registradas.',
    widgetTopRated: 'Mejor calificadas',
    widgetTopRatedDesc: 'Las series que mejor puntuaste.',
    topRatedEmpty: 'Aun no calificaste series.',
    widgetFavorites: 'Favoritas',
    widgetFavoritesDesc: 'Grid visual con tus series favoritas.',
    favoritesEmpty: 'No agregaste series a favoritas todavía.',
    widgetMyReviews: 'Mis reseñas',
    widgetMyReviewsDesc:
      'Tus reseñas escritas, con badges de status y verdict.',
    myReviewsEmpty: 'Aun no escribiste reseñas.',
    widgetMyDisputes: 'Mis disputas',
    widgetMyDisputesDesc:
      'Disputas que abriste contra reportes en tus comentarios.',
    widgetMyComments: 'Mis comentarios',
    widgetMyCommentsDesc:
      'Gestión completa de tus comentarios: filtros, bulk ops, edit, disputa, export.',
    widgetMyDiary: 'Mi Diario BL',
    widgetMyDiaryDesc:
      'Todas tus notas privadas de series y capítulos, en orden cronologico.',
    loadError: 'Error al cargar tu perfil. Refresca la página.',
  },
  serieDashboard: {
    title: 'Vista dashboard',
    subtitle: 'Personaliza la ficha de este título con widgets reordenables.',
    fromClassicLink: 'Probar vista dashboard',
    backToClassic: 'Vista clásica',
    actorsEmpty: 'No hay actores cargados.',
    ratingsEmpty: 'Aun no hay ratings por categoría.',
    widgetHero: 'Cabecera',
    widgetHeroDesc: 'Imagen, título, tags principales y sinopsis.',
    widgetInfo: 'Información general',
    widgetInfoDesc: 'Metadata: tipo, año, temporadas, episodios, novela.',
    widgetActors: 'Reparto',
    widgetActorsDesc: 'Lista de actores principales con sus personajes.',
    widgetRatings: 'Ratings por categoría',
    widgetRatingsDesc:
      'Tus puntuaciones por categoría (trama, casting, BSO, etc).',
  },
  catalogoDashboard: {
    title: 'Dashboard del catálogo',
    subtitle: 'Estadísticas globales y novedades del catálogo personal.',
    fromClassicLink: 'Ver dashboard',
    backToClassic: 'Vista clásica',
    totalSeries: 'Series totales',
    totalSeasons: 'Temporadas',
    totalEpisodes: 'Episodios',
    totalActors: 'Actores',
    totalCountries: 'Países',
    recentlyAddedTitle: 'Agregadas recientemente',
    recentlyAddedEmpty: 'Aun no hay series agregadas.',
    widgetStats: 'Estadísticas globales',
    widgetStatsDesc: 'Contadores totales del catálogo.',
    widgetRecentlyAdded: 'Agregadas recientemente',
    widgetRecentlyAddedDesc: 'Las últimas series sumadas al catálogo.',
  },
  adminDashboard: {
    title: 'Panel de admin',
    subtitle: 'KPIs y alertas activas para tu rol de administrador.',
    backToClassic: 'Volver al panel clasico',
    fromClassicLink: 'Ver dashboard',
    kpiSeries: 'Series',
    kpiReviews: 'Reseñas',
    kpiComments: 'Comentarios públicos',
    kpiUsers: 'Usuarios',
    alertsTitle: 'Alertas activas',
    alertsEmpty: 'Sin alertas pendientes. Buen trabajo!',
    alertSeriesWithoutReview: '{count} serie(s) sin reseña publicada',
    alertSeriesWithoutContent: '{count} serie(s) sin contenido embebible',
    alertCommentsReported: '{count} comentario(s) reportado(s)',
    alertSuggestedSitesPending: '{count} sitio(s) sugerido(s) pendientes',
    widgetKPIs: 'KPIs principales',
    widgetKPIsDesc:
      'Contadores agregados de series, reviews, comentarios y usuarios.',
    widgetAlerts: 'Alertas',
    widgetAlertsDesc:
      'Items que requieren acción: moderación, faltantes, sugerencias.',
  },
  quickAdmin: {
    title: 'Acciones rapidas',
    moderateComments: 'Moderar comentarios',
    manageContent: 'Gestionar contenido',
    reviewUsers: 'Revisar usuarios',
    reports: 'Reportes',
    auditLog: 'Audit log',
    news: 'Noticias',
  },
  adminHero: {
    greeting: 'Hola, {name}',
    title: 'Panel de administración',
    subtitle: 'Atajos a todas las herramientas de gestión.',
    actionInsights: 'Insights',
    actionAuditLog: 'Audit',
    actionChangelog: 'Versiones',
    actionUsers: 'Usuarios',
  },
  runtimeJobs: {
    task: 'Tarea',
    playability: 'Videos y estadísticas',
    news: 'Buscar noticias',
    daily: 'Flujo diario completo',
    playabilityHint: 'Revisa disponibilidad y estadísticas de YouTube.',
    newsHint:
      'Busca novedades y las guarda en Noticias para revisión. No publica automáticamente.',
    dailyHint: 'Ejecuta videos, noticias y limpieza de registros vencidos.',
    review: 'Revisar noticias pendientes',
    reviewHint:
      'Las propuestas automáticas van a Noticias, no a Anuncios. Publicarlas requiere revisión.',
    busy: 'Ya hay una tarea en ejecución. Intentá nuevamente cuando termine.',
    done: 'Tarea terminada. Consultá el resultado en el historial.',
    failed:
      'La tarea no se completó. Consultá el historial antes de reintentar.',
    newsDetail:
      'Noticias: {created} nuevas · {candidates} candidatas · {sources} fuentes · {failed} fuentes fallidas',
  },
  adminRuntime: {
    pageTitle: 'Control de runtime',
    pageSubtitle: 'Estado de freeze y guardrails de ahorro en tiempo real.',
    statusSection: 'Estado actual',
    controlsSection: 'Controles manuales',
    errorsSection: 'Errores críticos recientes',
    refresh: 'Refrescar',
    loading: 'Cargando estado de runtime...',
    updatedAt: 'Actualizado',
    stateEnabled: 'Freeze activo',
    stateForced: 'Freeze forzado por env',
    stateAuto: 'Auto-freeze habilitado',
    stateOn: 'Sí',
    stateOff: 'No',
    hitsInWindow: 'Presión en ventana',
    freezeRemaining: 'Freeze restante',
    manualForce: 'Forzar freeze global',
    manualAi: 'Desactivar IA no crítica',
    manualLogging: 'Desactivar logging normal',
    manualAnonLogging: 'Desactivar logging anónimo',
    minutesLabel: 'Minutos',
    applyOn: 'ON',
    applyOff: 'OFF',
    noErrors: 'No hay errores críticos recientes.',
    errorWhen: 'Cuándo',
    errorPath: 'Ruta',
    errorDetails: 'Detalle',
    saveSuccess: 'Override aplicado correctamente',
    saveError: 'No se pudo aplicar el override',
    loadError: 'No se pudo cargar el estado de runtime',
    healthTitle: 'Salud del sistema',
    healthSubtitle: 'Los crons y los servicios de los que depende la página.',
    healthRefresh: 'Actualizar',
    healthLoadError: 'No se pudo cargar la salud del sistema',
    cronTitle: 'Cron diario',
    cronHint:
      'Corre todos los días: revisa qué videos se pueden ver en cada país, trae sus reproducciones de YouTube, busca noticias nuevas y borra los registros vencidos.',
    cronNext: 'Próxima corrida',
    cronRunNow: 'Correr ahora',
    cronRunNowConfirm:
      'Corre el sondeo ahora, sin esperar al horario. Tarda hasta un minuto y usa cuota de la API de YouTube.',
    cronRunNowDone: 'Listo: {probed} de {scanned} videos revisados',
    cronRunNowError: 'El sondeo falló',
    cronEmpty:
      'Todavía no hay corridas registradas. Queda anotada la próxima, programada o manual.',
    cronColDate: 'Fecha',
    cronColResult: 'Resultado',
    cronColTrigger: 'Origen',
    cronColDuration: 'Duración',
    cronColDetail: 'Detalle',
    cronOk: 'OK',
    cronFailed: 'Error',
    cronTriggerManual: 'Manual',
    cronTriggerSchedule: 'Programada',
    cronDetail: '{probed} de {scanned} revisados · {changed} cambios',
    cronDetailLogs: 'Limpieza: {deleted} registros vencidos borrados',
    cronDetailNews: 'Noticias: {created} nuevas para revisar',
    cronBacklog: 'quedaron pendientes para la próxima',
    workflowsTitle: 'GitHub Actions',
    workflowBackup: 'Backup de la base',
    workflowSmoke: 'Smoke test',
    runSuccess: 'OK',
    runFailure: 'Falló',
    runSkipped: 'Salteado',
    runCancelled: 'Cancelado',
    runInProgress: 'Corriendo',
    noData: 'Sin datos',
    depsTitle: 'Dependencias',
    depDatabase: 'Base de datos',
    depDatabaseDown: 'No responde',
    statusOperational: 'Operativo',
    statusMinor: 'Degradado',
    statusMajor: 'Caído',
    deployTitle: 'Deploy actual',
    deployEnv: 'Entorno',
    deployRegion: 'Región',
    deployCommit: 'Commit',
    integrationsTitle: 'Integraciones',
    integrationCron: 'Cron',
    integrationYoutube: 'YouTube Data API',
    integrationGemini: 'Gemini',
    integrationEmail: 'Email (Resend)',
    integrationPush: 'Push',
    integrationStorage: 'Almacenamiento (R2)',
    integrationConfigured: 'Configurada',
    integrationMissing: 'Falta',
  },
  adminActivity: {
    title: 'Actividad del equipo',
    empty: 'Sin actividad reciente.',
    anonymous: 'Anónimo',
    actionCreate: 'Creó',
    actionUpdate: 'Editó',
    actionDelete: 'Eliminó',
    viewInLogs: 'Ver en el registro completo',
  },
  topCommenters: {
    title: 'Comunidad destacada',
    empty: 'Sin comentarios recientes.',
    roleAdmin: 'Admin',
    roleModerator: 'Mod',
  },
  activityChart: {
    title: 'Recursos de actividad',
    empty: 'Sin actividad reciente.',
    seriesViews: 'Visitas',
    seriesActions: 'Acciones admin',
    rangeWeek: 'Semana',
    rangeMonth: 'Mes',
    rangeYear: 'Año',
    rangeAria: 'Período del gráfico',
    captionWeek: 'Últimos 7 días',
    captionMonth: 'Últimos 30 días',
    captionYear: 'Últimos 12 meses',
    viewFullLog: 'Ver registro completo',
  },
  worldMap: {
    title: 'Países visitados',
    empty: 'Aún no hay países en tu catálogo.',
    serieSingular: 'serie',
    seriePlural: 'series',
  },
  profileMode: {
    label: 'Modo',
    basic: 'Básica',
    advanced: 'Avanzada',
    admin: 'Admin',
  },
  workspace: {
    backToCatalog: 'Volver al catálogo',
    viewPublic: 'Vista pública',
    metaSeasons: 'temporadas',
    metaEpisodes: 'episodios',
    metaReviews: 'reseñas',
    metaPrivateNotes: 'Notas privadas',
    actionEdit: 'Editar',
    tabOverview: 'Resumen',
    tabOverviewPlaceholder: 'Resumen de la serie. Próximamente.',
    tabAnalysis: 'Análisis por episodio',
    tabAnalysisPlaceholder:
      'Tabla densa con tono, subtramas, personajes, tags y notas por episodio. Próximamente.',
    tabNotes: 'Notas privadas',
    tabNotesPlaceholder: 'Notas privadas del equipo sobre esta serie.',
    tabData: 'Datos',
    tabDataPlaceholder: 'Metadatos crudos editables de la serie.',
    tabReviews: 'Reseñas',
    tabReviewsPlaceholder: 'Reseñas vinculadas a esta serie.',
    overviewSynopsis: 'Sinopsis',
    overviewObservations: 'Observaciones',
    overviewReview: 'Reseña personal',
    overviewSoundtrack: 'Banda sonora',
    overviewUniverse: 'Universo',
    dataType: 'Tipo',
    dataFormat: 'Formato',
    dataBasedOn: 'Basado en',
    dataCatalogScope: 'Scope del catálogo',
    dataRating: 'Rating',
    dataCreatedAt: 'Creado',
    dataUpdatedAt: 'Actualizado',
    tableColEpisode: 'Episodio',
    tableColDuration: 'Duración',
    tableColTitle: 'Título',
    tableColTone: 'Tono',
    tableColToneHint: 'Tono dominante del episodio. Pendiente de implementar.',
    tableColSubplots: 'Subtramas',
    tableColSubplotsHint:
      'Subtramas que avanzan en este episodio. Pendiente de implementar.',
    tableColSynopsis: 'Sinopsis',
    tableColNotes: 'Mis notas',
    tableCellPending: 'pendiente',
    tableEmpty: 'Esta serie aún no tiene episodios cargados.',
    rightRailLinkedReviews: 'Reseñas vinculadas',
    rightRailEmpty: 'Aún no hay reseñas para esta serie.',
    rightRailAnonymous: 'Anónimo',
    footerPublicReviewsTitle: 'Reseñas públicas',
    footerPublicReviewsHint:
      'Reseñas publicadas por la comunidad sobre esta serie.',
    footerPublicReviewsAction: 'Ver todas',
    footerPrivateNotesTitle: 'Notas privadas',
    footerPrivateNotesHint:
      'Notas del equipo no visibles al público. Editables por episodio en el tab Análisis.',
    footerTeamActivityTitle: 'Actividad del equipo',
    footerTeamActivityHint:
      'Cambios recientes de admins/moderadores sobre esta serie.',
    footerAdminToolsTitle: 'Herramientas',
    footerAdminToolsEdit: 'Editar serie',
    footerAdminToolsView: 'Ver pública',
    footerAdminToolsList: 'Volver al listado',
    footerPending: 'Próximamente',
  },
  completeness: {
    title: 'Completitud',
    missingLabel: 'Faltan',
    tier: {
      low: 'Incompleta',
      mid: 'En progreso',
      high: 'Completa',
    },
    field: {
      synopsis: 'Sinopsis',
      imageUrl: 'Poster',
      directors: 'Director',
      country: 'País',
      year: 'Año',
      originalTitle: 'Título original',
      review: 'Reseña',
      tags: 'Tags (≥3)',
      soundtrack: 'Banda sonora',
      airDays: 'Días de emisión',
      cast: 'Cast',
    },
  },
  directorProfile: {
    aliasesLabel: 'Alias',
    linksLabel: 'Links externos',
    linkImdb: 'IMDb',
    linkMdl: 'MyDramaList',
    linkWiki: 'Wikipedia',
    birthYear: 'n. {year}',
    awardsTitle: 'Premios',
    featuredWorksTitle: 'Obras destacadas',
    biographyTitle: 'Biografía',
    filmographyTitle: 'Filmografía',
    filmographyEmpty: 'Todavía no hay series registradas.',
    seriesDirected: '{n} series dirigidas',
    backToIndex: 'Ver todos los directores',
    alsoActed: 'También actuó',
  },
  ver: {
    searchPlaceholder: 'Buscar series, productoras o títulos oficiales...',
    searchShowTooltip: 'Mostrar buscador',
    searchHideTooltip: 'Ocultar buscador',
    countryPlaceholder: '🌍 Todos los países',
    platformPlaceholder: '🎬 Plataforma',
    onlyCuratedLabel: 'Solo curadas',
    viewStreaming: 'Carruseles',
    viewGrid: 'Rejilla',
    contributeButton: 'Aportar Serie',
    deleteSuccess: 'Serie eliminada',
    deleteError: 'Error al eliminar la serie',
    deleteConfirmTitle: '¿Eliminar serie?',
    deleteConfirmDescription:
      'Se borrará la serie y todos sus episodios embebidos.',
    deleteConfirmOk: 'Sí, eliminar',
    deleteConfirmCancel: 'Cancelar',
    deleteAriaLabel: 'Eliminar serie',
    removeConfirmTitle: '¿Sacar esta serie de /ver?',
    removeConfirmDescription:
      'Se vacían los embeds de sus episodios, así deja de aparecer acá. La ficha, los episodios y el progreso de los usuarios quedan intactos.',
    removeConfirmOk: 'Sacar de /ver',
    removeAriaLabel: 'Sacar la serie de /ver',
    removeSuccess: 'La serie salió de /ver. Su ficha quedó intacta.',
    removeError: 'No se pudo sacar la serie de /ver.',
    heroSpotlightBadge: 'Serie Destacada de la Semana',
    heroYoutubeTag: 'Emisión Oficial YouTube',
    heroVimeoTag: 'Vimeo On Demand',
    heroEpisodesBadge: '{count} videos oficiales',
    heroPlayButton: 'Reproducir Ahora',
    heroInfoButton: 'Ficha & Reparto',
    heroCollapseTooltip: 'Minimizar destacado',
    heroExpandTooltip: 'Mostrar destacado',
    configureButton: 'Configurar categorías',
    drawerTitle: 'Categorías del carrusel',
    drawerHint:
      'Elegí qué categorías ver y en qué orden. Arrastrá para reordenar.',
    resetButton: 'Restablecer',
    dragHandleAria: 'Arrastrar para reordenar',
    scrollPrev: 'Anterior',
    scrollNext: 'Siguiente',
    categoryRecentlyAdded: 'Recién agregadas',
    categoryThailand: 'Tailandia',
    categoryKorea: 'Corea del Sur',
    categoryCommunity: 'Aportadas por la comunidad',
    categoryIndieVimeo: 'Vimeo e independientes',
    resultsTitle: 'Resultados de Búsqueda',
    clearFilters: 'Limpiar filtros',
    emptyDescription:
      'No encontramos series con esos filtros. Probá buscando por otro país o título.',
    cardEpisodesBadge: '{count} videos',
    cardPlayButton: 'Reproducir',
    geoRestrictedBadge: 'Restringido en tu región',
    partiallyUnavailableBadge: '{count} de {total} disponibles acá',
    unavailableHereBadge: 'No disponible en tu país',
    pageTitle: 'Para ver acá',
    pageSubtitle:
      'Episodios desde los canales oficiales de sus productoras. Gratis, sin cuenta.',
    allWatchableTitle: 'Todo lo que se ve acá',
  },
  actorProfile: {
    funFactsTitle: 'Datos curiosos',
    biographyTitle: 'Biografía',
    filmographyTitle: 'Filmografía',
    filmographyEmpty: 'Todavía no hay participaciones registradas.',
    participations: '{n} participaciones',
    mainRole: 'Protagonista',
    backToIndex: 'Ver todos los actores',
    externalLinksTitle: 'Enlaces',
    aliasesTitle: 'También conocido como',
    alsoDirected: 'También dirigió',
  },
  companyProfile: {
    catalogTitle: 'Series producidas',
    catalogEmpty: 'Todavía no hay series asociadas a esta productora.',
    seriesCount: '{n} series',
    websiteLabel: 'Sitio web',
    youtubeLabel: 'Canal de YouTube',
    foundedLabel: 'Fundada en',
    countryLabel: 'País',
    backToIndex: 'Ver todas las productoras',
  },
  peopleIndex: {
    actorsTitle: 'Actores',
    actorsSubtitle:
      'Todo el reparto del catálogo, ordenado por cantidad de títulos.',
    directorsTitle: 'Directores',
    directorsSubtitle: 'Quiénes dirigen las series del catálogo.',
    companiesTitle: 'Productoras',
    companiesSubtitle: 'Los estudios detrás de las series del catálogo.',
    searchPlaceholder: 'Buscar por nombre...',
    sortLabel: 'Ordenar',
    sortCredits: 'Más títulos',
    sortAZ: 'A-Z',
    sortZA: 'Z-A',
    nationalityAll: 'Todas las nacionalidades',
    creditsCount: '{n} títulos',
    seriesCount: '{n} series',
    resultsCount: '{n} resultados',
    emptyTitle: 'Sin resultados',
    emptyDescription: 'Probá con otro nombre o quitá los filtros.',
    clearFilters: 'Limpiar filtros',
    prevPage: 'Anterior',
    nextPage: 'Siguiente',
    pageIndicator: 'Página {current} de {total}',
    incompleteBadge: 'Ficha incompleta',
  },
  glosario: {
    heroBadge: 'Cultura & Traducción Ética',
    heroTitle: 'Glosario Cultural BL & GL',
    heroSubtitle:
      'Los dramas asiáticos tienen códigos culturales únicos. Acá podés consultar el significado real de los honoríficos tailandeses (P’, N’, Khun), coreanos (Oppa, Hyung) y japoneses (Senpai, -kun), términos afectivos (Faen, Ti-lak) y evitar los errores típicos de la traducción automática.',
    searchPlaceholder: 'Buscar término (ej: P’, Faen, SOTUS, Oppa, Senpai)...',
    countryAll: 'Todos los países',
    countryThailand: 'Tailandia',
    countryKorea: 'Corea del Sur',
    countryJapan: 'Japón',
    countryChina: 'China',
    countryGeneral: 'General / Fandom',
    categoryAll: 'Todas',
    categoryHonorifics: 'Honoríficos',
    categoryRelationships: 'Relaciones & Pareja',
    categoryGenreConcepts: 'Géneros y Conceptos',
    categoryUniversity: 'Cultura Universitaria',
    categoryFandom: 'Fandom',
    tagsLabel: 'Tags:',
    viewDictionary: 'Diccionario',
    viewTrivia: 'Trivia',
    sectionResources: 'Recursos',
    sectionContribute: 'Contribuir',
    resourcesTitle: 'Recursos externos recomendados',
    resourcesDescription:
      'Usamos fuentes externas como referencia complementaria y siempre con crédito claro, sin reemplazar la edición editorial propia del glosario.',
    resourcesEmptyTitle: 'Todavía no hay recursos cargados',
    resourcesEmptyDescription:
      'Se administran desde /admin/sitios con la categoría "Glosario Cultural".',
    resourceThaiDescription:
      'Guías de lectura, pronunciación y contexto cultural para tailandés y honoríficos.',
    resourceJapaneseDescription:
      'Referencia para honoríficos, frases cotidianas y tonalidades de trato en japonés.',
    resourceKoreanDescription:
      'Material práctico sobre honoríficos, etiquetas y uso social en coreano.',
    contributeTitle: 'Contribuir al glosario',
    contributeDescription:
      'Proponé un término nuevo o una aclaración. Las sugerencias quedan en revisión antes de publicarse.',
    pendingReview: 'Pendientes',
    approvedTerms: 'Aprobados',
    fieldTerm: 'Término',
    fieldTransliteration: 'Transliteración',
    fieldMeaning: 'Significado',
    fieldContext: 'Contexto cultural',
    fieldExamples: 'Ejemplos de uso (opcional)',
    fieldCommonMistake: 'Error común de traducción (opcional)',
    fieldSourceName: 'Fuente / sitio',
    fieldSourceUrl: 'URL de la fuente',
    fieldNotes: 'Notas de edición',
    submitSuggestion: 'Enviar sugerencia',
    reviewQueue: 'Cola de revisión',
    emptyQueue: 'Todavía no hay sugerencias.',
    statusPending: 'Pendiente',
    statusApproved: 'Aprobado',
    statusRejected: 'Rechazado',
    approveAction: 'Aprobar',
    rejectAction: 'Rechazar',
    meaningLabel: 'Significado:',
    examplesLabel: 'Ejemplos:',
    commonMistakeLabel: 'Error de traducción común:',
    sourceLabel: 'Fuente:',
    emptyTitle: 'No encontramos términos',
    emptyDescription:
      'Probá con otra búsqueda o cambiá los filtros de país/categoría.',
    backToGlossary: 'Volver al glosario',
    relatedSeriesTitle: 'Series relacionadas',
    relatedTermsTitle: 'Otros términos del glosario',
    viewTermDetail: 'Ver ficha del término',
  },
  glosarioQuiz: {
    promptTemplate: '¿Qué significa "{term}"?',
    questionCounter: 'Pregunta {current} de {total}',
    scoreLabel: 'Acertaste {score} de {total}',
    correctFeedback: '¡Correcto!',
    incorrectFeedbackPrefix: 'Incorrecto. La respuesta correcta era:',
    nextButton: 'Siguiente',
    finishButton: 'Finalizar',
    finishTitle: '¡Trivia completa!',
    playAgainButton: 'Jugar de nuevo',
    bestScoreLabel: 'Tu mejor puntaje: {score} de {total}',
    promptTermTemplate: '¿Qué término significa "{meaning}"?',
    promptOriginTemplate: '¿De qué país viene "{term}"?',
    promptScriptTemplate: '¿Cómo se escribe "{term}" en su idioma original?',
    learnMore: 'Ver en el glosario',
  },
  airDayStatus: {
    today: 'Hoy toca capítulo',
    delayed1: 'Ayer emitió (1d atrasado)',
    delayed2: '2 días atrasado',
    delayedMany: '{days} días atrasado',
    tagToday: 'Hoy',
    tagDelayed: '+{days}d',
    airDaysTooltip: 'Día(s) de emisión: {days} ({status})',
    upToDate: 'Estás al día',
    tagUpToDate: 'Al día',
  },
  estrenos: {
    title: 'Qué sale esta semana',
    subtitle:
      'Según el día de emisión que tenemos cargado. No confirmamos horarios ni que el capítulo ya esté subido.',
    disclaimer:
      'La parrilla muestra series en emisión del catálogo curado. Cada una aparece durante 16 semanas desde que la cargamos: más de lo que dura una temporada.',
    seeAll: 'Ver la semana completa',
    today: 'Hoy',
    moreCount: '+{count} más',
    emptyDay: 'Nada este día',
    emptyTitle: 'No hay series en emisión',
    emptyDescription:
      'Ahora mismo no tenemos ninguna serie del catálogo con día de emisión cargado. Cuando arranque una temporada nueva, aparece acá.',
    emptyAction: 'Ir al catálogo',
    dayMonday: 'Lunes',
    dayTuesday: 'Martes',
    dayWednesday: 'Miércoles',
    dayThursday: 'Jueves',
    dayFriday: 'Viernes',
    daySaturday: 'Sábado',
    daySunday: 'Domingo',
    subscribeTooltip: 'Avisarme de esta serie',
    unsubscribeTooltip: 'Dejar de avisarme',
  },
  recommendations: {
    similarTitle: 'Si te gustó esta',
    similarSubtitle: 'Series con temas, elenco o géneros en común',
    forYouTitle: 'Para vos',
    forYouSubtitle: 'Según lo que seguís, viste y marcaste como favorita',
    popularTitle: 'Lo más seguido en MundoBL',
    popularSubtitle:
      'Cuando sigas o termines series, acá vas a ver sugerencias pensadas para vos',
    similarTo: 'Parecida a {title}',
    seeSimilar: 'Ver series parecidas',
  },
  onboarding: {
    title: '¿Qué estás viendo ahora?',
    subtitle:
      'Elegí hasta {n} series que están saliendo y por qué capítulo vas. Te quedan en tu lista y te avisamos cuando haya novedades.',
    limit: 'Podés elegir hasta {n} series',
    picked: 'Elegida',
    episodeLabel: 'Por qué capítulo vas',
    justStarting: 'Recién empiezo',
    episodeOption: 'Voy por el {n}',
    seasonEpisodeOption: 'T{season} · voy por el {n}',
    follow: 'Seguir ({n})',
    skip: 'Ahora no',
    saved: 'Listo, ya están en tu lista',
    error: 'No se pudo guardar. Probá de nuevo.',
    browseCatalog: '¿No está? Buscala en el catálogo',
  },
  tracking: {
    summaryFinished: 'La terminaste.',
    summaryWantToWatch: 'Está en tu lista para ver.',
    summaryDropped: 'La dejaste.',
    summaryPausedAt: 'En pausa: viste {current} de {total} capítulos.',
    summaryPaused: 'En pausa.',
    summaryAt: 'Viste {current} de {total} capítulos.',
    summaryEmpty: 'Todavía no marcaste capítulos.',
    summaryEmptyNoEpisodes: '¿La viste? Marcala y queda en tu historial.',
    wantToWatch: 'Quiero verla',
    inWantList: 'En mi lista',
    startWatching: 'La estoy viendo',
    markAllWatched: 'Ya la vi toda',
    pause: 'Ponerla en pausa',
    drop: 'La dejé',
    clearIntent: 'Quitar «{label}»',
    intentCleared: 'Listo, lo quitamos.',
    moreOptions: 'Más opciones',
    unwatchConfirm: '¿Desmarcar como vista?',
    signupTitle: 'Esto vive solo en este navegador',
    signupBody:
      'Con una cuenta gratis lo tenés en el celu y en la compu, y no se pierde si borrás los datos del navegador. Además, cada cuenta suma cuando les pedimos series a las plataformas.',
    signupAction: 'Guardarlo en una cuenta',
    signupDismiss: 'Ahora no',
    localFooter: 'Se guarda en este navegador.',
    localFooterAction: 'Entrá para tenerlo en todos lados',
    freeNoAccountTitle: 'Se ve gratis y sin cuenta',
    freeNoAccountBody:
      'Los capítulos vienen de canales oficiales. Tu progreso queda en este navegador; si entrás, se guarda en tu cuenta.',
    markChapterShort: 'Marcar',
    activityThisWeek: '{n} capítulos vistos esta semana',
    pageViews: '{n} visitas',
    quickSaved: '«{title}»: {label}',
    quickTrigger: 'Agregar a mi lista',
    quickWatching: 'La estoy viendo…',
    quickWatched: 'Ya la vi',
    quickClear: 'Quitar de mi lista',
    filterWantList: 'Quiero verla',
  },
  localLibrary: {
    title: 'Lo que seguís',
    intro: 'Guardado en este navegador, sin cuenta.',
    emptyTitle: 'Todavía no seguís ninguna serie',
    emptyBody:
      'Marcá capítulos o tocá «Quiero verla» en cualquier serie y aparece acá. No hace falta cuenta.',
    loadFailed: 'No pudimos cargar algunas series. Tu progreso sigue guardado.',
    progress: '{watched} de {total} capítulos',
    watchChapter: 'Ver {code}',
    seeAll: 'Ver todo',
  },
  activityPrivacy: {
    toggleLabel: 'Sumar mi actividad a los contadores anónimos',
    countedHint:
      'Activado: cada capítulo que ves suma uno a su serie, sin decir quién fue.',
    notCountedHint: 'Apagado en este navegador: no sumamos nada.',
    browserSignal:
      'Tu navegador pide no ser medido (Global Privacy Control o Do Not Track): no contamos nada.',
  },
  communityAlias: {
    appearsAs: 'En el ranking aparecés como «{alias}».',
    change: 'Cambiar',
    cooldown: 'Podés cambiarlo de nuevo en unos minutos.',
    firstWords:
      'Luna|Estrella|Brisa|Lluvia|Nube|Ola|Flor|Llama|Sombra|Chispa|Pluma|Perla|Rosa|Niebla|Aurora|Marea|Hoja|Nieve|Brasa|Seda|Gema|Vela|Melodía|Canción',
    secondWords:
      'Septiembre|Abril|Medianoche|Verano|Otoño|Invierno|Primavera|Tokio|Bangkok|Seúl|Taipéi|Shanghái|Cristal|Jade|Miel|Lavanda|Canela|Coral|Marfil|Ámbar|Cerezo|Bambú|Loto|Sakura',
    template: '{first} de {second}',
    optInLabel: 'Participar en la comunidad con mi Alias seudónimo',
    optInHintOn:
      'Activado: tus Me gusta y participaciones se asocian a «{alias}». Cero datos personales, no revelamos tu cuenta de Google ni tu IP.',
    optInHintOff:
      'Desactivado (por defecto): tu actividad solo suma a contadores de servidores sin asociarse a ningún seudónimo.',
    yourAlias: 'Tu alias seudónimo:',
    visitorBadge: 'Navegador actual',
    accountBadge: 'Tu cuenta',
  },
  producerReport: {
    title: 'Informe para productoras',
    short: 'Números anónimos para pedir series',
    intro:
      'Actividad agregada y anónima, lista para mostrar a productoras y plataformas.',
    window: '{days} días',
    copy: 'Copiar resumen',
    copied: 'Resumen copiado',
    copyFailed: 'No se pudo copiar',
    copyHeader: 'MundoBL: últimos {days} días ({from} a {to})',
    copyAccounts:
      '{accounts} cuentas registradas, {active} activas en el período',
    copyChapters: '{chapters} capítulos vistos ({browser} sin cuenta)',
    copySeries:
      '- {title}: {chapters} capítulos vistos, {trackers} cuentas la siguen',
    accounts: 'Cuentas registradas',
    activeAccounts: 'Cuentas activas',
    chapters: 'Capítulos vistos',
    chaptersHint: '{account} con cuenta · {browser} sin cuenta',
    views: 'Reproducciones',
    wants: 'Quiero verla',
    finishes: 'Terminadas',
    trackers: 'Cuentas que la siguen',
    privacy:
      'Sin datos personales: contadores por día, sin usuario, IP ni cookie. El equipo no suma.',
    bySeries: 'Por serie',
    byChannel: 'Por canal oficial',
    byCountry: 'Por país',
    outbound: 'Clics a plataformas',
    series: 'Serie',
    channel: 'Canal',
    seriesCount: 'Series',
    country: 'País',
    unknownCountry: 'Sin dato',
    platform: 'Plataforma',
    clicks: 'Clics',
    verFunnelTitle: 'Embudo de reproducción en /ver',
    verFunnelHint:
      'Medición operativa de primera parte: entradas a /ver, inicios de reproducción, vistas completadas (80%), Me gusta y clics derivados al canal oficial.',
    openVer: 'Entradas a /ver',
    playStarts: 'Inicios de video',
    likes: 'Me gusta en MundoBL',
    outboundClicks: 'Clics a canales',
    trafficSectionTitle: 'Tráfico por sección (dimensionamiento)',
    trafficSection: 'Sección',
    trafficViews: 'Visitas',
    copyVerFunnel:
      'MundoBL /ver: {openVer} entradas, {playStarts} inicios de reproducción, {views} capítulos completados, {likes} Me gusta y {outboundClicks} clics derivados al canal oficial.',
  },
  airingAlert: {
    schedule: 'Estrena: {days}',
    body: 'Te avisamos el día de estreno para que no te pierdas el capítulo nuevo.',
    action: 'Avisame cuando salga el próximo capítulo',
    loginHint: 'Entrás con Google. No publicamos nada.',
    done: 'Listo: te avisamos cada {days}.',
    emailOffer:
      '¿También por mail? Un resumen los lunes con lo que sale esa semana. Te das de baja con un clic.',
    emailAction: 'Sí, por mail también',
    emailSkip: 'Ahora no',
    emailDone: 'Listo, te llega los lunes.',
    error: 'No se pudo activar el aviso. Probá de nuevo.',
    notificationTitle: 'Hoy sale capítulo de {title}',
    notificationBody: 'Es su día de estreno. En la ficha ves dónde mirarlo.',
    digestSubject: 'Tus series de esta semana',
    digestIntro: 'Esto es lo que sale y lo que tenés a medio ver.',
    digestAiring: 'Salen esta semana',
    digestWatching: 'Seguís viendo',
    digestAction: 'Abrir mis series',
    digestReason: 'Te llega porque activaste el resumen por mail en MundoBL.',
    digestUnsubscribe: 'Darme de baja',
    funnelTitle: 'Avisos de estreno',
    funnelOffers: 'Botón mostrado',
    funnelClicks: 'Tocado',
    funnelActivated: 'Aviso activado',
    funnelHint:
      'Cuántas veces se mostró el botón "Avisame" en series en emisión, cuántas se tocó y cuántas terminó en aviso activado (con el login incluido). Anónimo y sin el equipo.',
  },
  reactions: {
    groupLabel: 'Reacciones',
    addLabel: 'Reaccionar con {name} ({n})',
    removeLabel: 'Quitar tu reacción {name} ({n})',
    names: {
      laugh: 'Risa',
      love: 'Me encanta',
      fire: 'Fuego',
      cry: 'Llorando',
      mindblown: 'Me voló la cabeza',
      clap: 'Aplausos',
      wow: 'Sorpresa',
      hot: 'Qué calor',
      smirk: 'Pícaro',
      kiss: 'Beso',
    },
    choose: 'Elegir reacciones',
    hint: '¿Qué te dejó esta historia? Podés elegir más de una reacción y cambiarlas cuando quieras.',
    emptyHint: 'Todavía no hay reacciones. Podés dejar la primera.',
    saveError: 'No se pudo guardar tu reacción. Volvé a intentarlo.',
  },
  seriesFacts: {
    title: 'Datos de la serie',
    subtitle: 'Lo que cuenta la comunidad antes de que la empieces.',
    empty: 'Sin datos todavía',
    staffSource: 'Dato confirmado por el equipo',
    communitySource: 'Votado por {n} personas',
    contribute: 'Completar datos',
    modalTitle: '¿Qué pasa en esta serie?',
    modalHint:
      'Votá solo lo que sabés. Un dato se muestra cuando al menos 3 personas coinciden.',
    unknown: 'No sé',
    official: 'Guardar como dato oficial',
    officialHint:
      'Se publica de inmediato y tiene prioridad sobre el consenso. La comunidad puede confirmar o aportar otra respuesta.',
    done: 'Listo',
    saveError: 'No se pudo guardar. Probá de nuevo.',
    facts: {
      kiss: '¿Se besan?',
      intimacy: 'Escenas íntimas',
      together: '¿La pareja termina junta?',
      ending: 'Final',
      drama: 'Nivel de drama',
      sidecouple: 'Pareja secundaria',
      triangle: 'Triángulo o infidelidad',
    },
    values: {
      kiss: {
        none: 'No se besan',
        yes: 'Sí',
        several: 'Varios besos',
      },
      intimacy: {
        none: 'No hay',
        implied: 'Insinuadas',
        shown: 'Se muestran',
      },
      together: {
        yes: 'Sí',
        no: 'No',
        open: 'Final abierto',
      },
      ending: {
        happy: 'Feliz',
        sad: 'Triste',
        bittersweet: 'Agridulce',
      },
      drama: {
        light: 'Ligero',
        medium: 'Medio',
        heavy: 'Intenso',
      },
      sidecouple: {
        yes: 'Sí',
        no: 'No',
      },
      triangle: {
        yes: 'Sí',
        no: 'No',
      },
    },
    spoilerWarning:
      'Puede contener spoilers sobre la historia y su final. Vos elegís si querés verlos.',
    communityAnswers: 'Respuestas de la comunidad',
    clearOfficial: 'Quitar dato curado y usar consenso',
  },
  teamTasks: {
    title: 'Tareas del equipo',
    subtitle:
      'Todo lo que estamos haciendo: reportes de la comunidad, tareas, diseño y decisiones, en un solo tablero.',
    viewBoard: 'Tablero',
    viewTable: 'Lista',
    newTask: 'Nueva tarea',
    statMine: 'Mías abiertas',
    loadError: 'No se pudieron cargar las tareas',
    moveSuccess: 'Movida a {stage}',
    moveError: 'No se pudo mover la tarea',
    columnEmpty: 'Nada por acá',
    dragInstructions:
      'Para mover una tarea con el teclado: espacio para tomarla, flechas para elegir columna y espacio para soltarla. Escape cancela.',
    stageBacklog: 'Pendiente',
    stageReady: 'Lista para hacer',
    stageInProgress: 'En curso',
    stageInReview: 'En revisión',
    stageDone: 'Hecha',
    stageDiscarded: 'Descartada',
    stageBacklogHint: 'Anotada, todavía sin definir ni priorizar.',
    stageReadyHint: 'Bien definida y con criterios: se puede empezar.',
    stageInProgressHint: 'Alguien la está haciendo ahora.',
    stageInReviewHint: 'Lista para revisar: código, diseño o prueba de QA.',
    stageDoneHint: 'Terminada y publicada. Queda acá 30 días.',
    stageDiscardedHint:
      'No se va a hacer. Conviene dejar el porqué en un comentario.',
    priorityLow: 'Baja',
    priorityMedium: 'Media',
    priorityHigh: 'Alta',
    priorityCritical: 'Crítica',
    typeBug: 'Bug',
    typeFeature: 'Mejora',
    typeIdea: 'Idea',
    typeTask: 'Tarea',
    typeDecision: 'Decisión',
    typeEpic: 'Épica',
    fieldParent: 'Épica',
    noParent: 'Sin épica',
    parentLocked:
      'Esta tarea tiene subtareas, así que no puede estar dentro de otra épica.',
    partOf: 'Parte de {key}',
    sectionSubtasks: 'Subtareas',
    subtasksEmpty:
      'Todavía no tiene subtareas. Dividí la épica en pasos chicos, cada uno con su responsable.',
    newSubtask: 'Nueva subtarea',
    subtaskProgress: '{done} de {total} hechas',
    handOffTo: 'Pasar a {name}',
    activityParent: '{who} cambió la épica: {from} → {to}',
    teamAuthor: 'Equipo MundoBL',
    parentError:
      'No se pudo mover a esa épica. Una épica no puede estar dentro de otra.',
    disciplineQa: 'QA',
    disciplineDesign: 'Diseño',
    disciplineProduct: 'Producto',
    disciplineDev: 'Desarrollo',
    categoryGeneral: 'General',
    categoryFrontend: 'Frontend',
    categoryBackend: 'Backend',
    categoryCatalog: 'Catálogo',
    categoryUi: 'UI / UX',
    categoryInfra: 'Infraestructura',
    fromCommunity: 'De la comunidad',
    fromTeam: 'Del equipo',
    unassigned: 'Sin asignar',
    githubLinked: 'Vinculada a GitHub',
    searchPlaceholder: 'Buscar por título o descripción',
    filterAnyone: 'Cualquier persona',
    filterMine: 'Asignadas a mí',
    filterAllDisciplines: 'Todos los roles',
    filterAllTypes: 'Todos los tipos',
    filterAllCategories: 'Todas las áreas',
    filterOrigin: 'Origen',
    filterAllOrigins: 'Equipo y comunidad',
    filterActive: 'Abiertas',
    filterAll: 'Todas',
    tableEmpty: 'No hay tareas con estos filtros',
    columnKey: 'Clave',
    columnUpdated: 'Último movimiento',
    fieldTitle: 'Título',
    fieldTitlePlaceholder: 'Qué hay que hacer, en una línea',
    fieldType: 'Tipo',
    fieldStage: 'Columna',
    fieldPriority: 'Prioridad',
    fieldDiscipline: 'Rol',
    fieldCategory: 'Área',
    fieldAssignee: 'Responsable',
    noDiscipline: 'Sin rol',
    fieldDescription: 'Descripción',
    fieldDescriptionHint:
      'Para un bug: pasos para reproducirlo, qué esperabas, qué pasó y en qué dispositivo.',
    fieldCriteria: 'Criterios de aceptación',
    fieldCriteriaHint:
      'Cómo sabemos que está terminada. Una línea por criterio.',
    fieldAiContext: 'Contexto para IA',
    fieldAiContextHint:
      'Páginas, archivos, tablas de la base y decisiones relacionadas. Va dentro del brief para la IA.',
    fieldGithub: 'Enlace de GitHub',
    fieldGithubHint: 'Opcional: el PR, issue o rama de esta tarea.',
    fieldGithubInvalid: 'Tiene que ser un enlace https://github.com/…',
    createTitle: 'Nueva tarea',
    createConfirm: 'Crear tarea',
    createSuccess: 'Tarea creada',
    createError: 'No se pudo crear la tarea',
    cancel: 'Cancelar',
    save: 'Guardar',
    edit: 'Editar',
    saveSuccess: 'Guardado',
    saveError: 'No se pudo guardar',
    backToBoard: 'Volver al tablero',
    sectionDetails: 'Definición',
    sectionImages: 'Capturas',
    imageAlt: 'Captura de {key}',
    sectionConversation: 'Conversación',
    sectionConversationHint:
      'Preguntas, avances y acuerdos. Las notas internas solo las ve el equipo.',
    sectionActivity: 'Historial',
    sectionTracking: 'Seguimiento',
    sectionAi: 'Trabajar con IA',
    emptyDescription: 'Sin descripción todavía.',
    emptyCriteria:
      'Sin criterios: definilos antes de pasarla a «Lista para hacer».',
    emptyAiContext: 'Sin contexto para IA todavía.',
    commentsEmpty: 'Todavía no hay comentarios',
    commentsEmptyHint: 'Dejá una pregunta, un avance o una decisión.',
    internalNote: 'Nota interna',
    commentPlaceholder: 'Escribí un comentario (Ctrl + Enter para enviar)',
    commentInternalOn: 'Nota interna: solo la ve el equipo',
    commentPublic: 'Comentario visible en /feedback',
    commentPublicReporter:
      'Respuesta pública: le llega aviso a quien lo reportó',
    commentSend: 'Comentar',
    commentError: 'No se pudo enviar el comentario',
    activityEmpty: 'Sin movimientos todavía.',
    activityNone: 'ninguno',
    someone: 'Alguien',
    activityCreated: '{who} creó la tarea en {to}',
    activityStage: '{who} la movió de {from} a {to}',
    activityPriority: '{who} cambió la prioridad de {from} a {to}',
    activityAssignee: '{who} cambió responsable: {from} → {to}',
    activityDiscipline: '{who} cambió el rol de {from} a {to}',
    activityType: '{who} cambió el tipo de {from} a {to}',
    activityCategory: '{who} cambió el área de {from} a {to}',
    activityDetails: '{who} editó: {fields}',
    reportedBy: 'Reportada por',
    createdAt: 'Creada',
    votes: 'Votos',
    aiBriefHint:
      'Copiá el brief y pegalo en Claude: lleva la definición, los criterios, el contexto, la conversación y las reglas del repo.',
    aiBriefCopy: 'Copiar brief para IA',
    aiBriefCopied: 'Brief copiado: pegalo en Claude',
    branchCopy: 'Copiar nombre de rama',
    branchCopied: 'Nombre de rama copiado',
    copyError: 'No se pudo copiar',
    notifyAssignedTitle: 'Te asignaron {key}',
    notifyCommentTitle: 'Nuevo comentario en {key}',
  },
  catalogLanding: {
    exploreInCatalog: 'Filtrar en el catálogo completo',
    exploreByCountry: 'Explorar por país',
    exploreCollections: 'Colecciones destacadas',
    titleCountSingular: '1 título',
    titleCountPlural: '{n} títulos',
    emptyTitle: 'Todavía no hay títulos en esta colección',
    emptyDescription:
      'Explorá el catálogo completo para descubrir más series y películas.',
    viewFullCatalog: 'Ver catálogo completo',
  },
};

const en: TranslationShape = {
  discovery: {
    viewLabel: 'How you want to explore',
    viewList: 'List',
    filtersTitle: 'Find your next story',
    filtersHint: 'Combine filters and adjust them whenever you like.',
    workFilters: 'The story',
    libraryFilters: 'Your library',
    detailFilters: 'Refine your search',
  },
  titleExperience: {
    readSynopsis: 'Read full synopsis',
    watch: 'Watch',
    about: 'About this story',
    alerts: 'Notifications',
    favorite: 'Favorite',
    suggest: 'Suggest a correction',
    quickActions: 'Title actions',
    pinPlayer: 'Pin player',
    unpinPlayer: 'Unpin player',
  },
  reportStatus: {
    error: 'The report could not be loaded. Retry the request.',
    generated: 'Fetched:',
    adminScope:
      'Community activity on public works; staff and banned accounts excluded. Watch dates use UTC; recording date is used if missing.',
    producerScope:
      'Events by UTC day, not unique people. Marks may represent parts or batches. Completions are videos reaching 80% or ending. Followers: current status. Tables: up to 30 series/channels and 20 countries/platforms; each work is attributed to its largest video channel.',
    pilotScope:
      'Recorded clicks over the last 60 UTC days, not visits or conversions. Staff and banned accounts are excluded. The browser limits repeated clicks for 30 seconds.',
    markings: 'Watch-mark actions',
    copyMarkings:
      '{chapters} watch-mark actions ({browser} without an account)',
    copySeries:
      '- {title}: {chapters} watch-mark actions, {trackers} following accounts',
  },
  postViewing: {
    quickScoreTitle: 'Quick score (1–10)',
    quickScoreHint: 'Pick an overall score or rate category by category below.',
    detailedCategoriesTitle: 'Detailed rating by category',
    finishTitle: 'What did you think of the series?',
    finishSubtitle:
      'Your rating and review help the community choose what to watch next.',
    yourScore: 'Your score',
    rateQuick: 'Rate (1–10)',
    rateByCategories: 'Rate by category',
    writeReview: 'Write a review',
    editReview: 'View or edit your review',
    savedScore: 'Score saved',
    loginToSave: 'Sign in to save your rating and review to your account.',
    chapterPromptTitle: 'Thoughts on {code}?',
    chapterCommentAction: 'Comment on {code}',
    chapterCommentsTitle: 'Comments on {code}',
    chapterNoteAction: 'Private note for {code}',
    dismiss: 'Dismiss',
    finishedBannerTitle: 'You finished {title}!',
    finishedRateAction: 'Rate series',
    finishedReviewAction: 'Leave a review',
    communitySectionTitle: 'Ratings, reviews, and comments',
    jumpToRatings: 'Rate',
    jumpToReviews: 'Reviews',
    jumpToComments: 'Comments',
    statsAttractorTitle: 'Every chapter and rating counts',
    statsAttractorBody:
      'Track your series, rate what you finish, and leave a review: anonymous metrics help us request more official series in our region.',
    statsAttractorTrackCta: 'Go to My tracking',
    statsAttractorWatchCta: 'Watch free series',
    statsAttractorCommunityCta: 'Reviews & community',
    statsTopRatedTitle: 'Highest-rated series by the community',
    statsTopRatedUnit: 'pts',
    statsRecentReviews: 'Published reviews (30d)',
  },
  playerRecovery: {
    browseExternal: 'Browse the catalog by platform',
    externalNotice:
      'Also on other platforms. Access depends on your region and may require a subscription.',
    vimeoConnection:
      'If Vimeo cannot verify your connection, open the video on Vimeo and complete verification there.',
    cancel: 'Cancel',
    title: 'Video not showing?',
    description:
      'Try reloading the player. If it stays blank, check local data or reset playback.',
    review: 'Check local data',
    retry: 'Reload player',
    reset: 'Reset playback',
    resetConfirm:
      'Clears this site’s cache, resets its local installation and reloads this page. Keeps your session, preferences and saved progress.',
    online:
      'The browser reports a connection; this does not check access to the platform.',
    offline: 'The browser is offline. Reconnect before resetting playback.',
    localActive:
      'MundoBL has local data. This is normal and does not indicate an error.',
    localEmpty: 'No caches or local site installation were found.',
    reviewFailed: 'Local data could not be checked. You can try again.',
    resetFailed:
      'The reset could not be completed. Try again or open the video on the platform.',
    platformNotice:
      'This check does not verify video access. Country restrictions, memberships and removed videos depend on the platform and cannot be fixed by resetting.',
  },

  episodeSource: {
    followOn: 'Follow {channelName} on {platform}',
    officialHint:
      'We only accept works from verified official sources that allow playback here.',
    unsupported: 'Paste an official YouTube, Vimeo or Dailymotion video.',
    unverified: 'This work does not yet have a verified official source.',
    unavailable: 'We could not verify the video. Please try again later.',
    notPlayable: 'This video is not available to play here.',
    tooShort: 'The video is too short to publish as an episode.',
    openOn: 'Open on {platform}',
  },
  contentCategory: {
    trailer: 'Trailer',
    clip: 'Clip',
    behindScenes: 'Behind the scenes',
    ost: 'OST / Music',
    interview: 'Interview',
    live: 'Live',
    serie: 'Full series',
    pelicula: 'Movie',
    corto: 'Short film',
    playlist: 'Playlist',
    other: 'Other',
  },
  welcomeEmail: {
    title: 'Welcome to MundoBL',
    intro: 'A catalog of BL, GL and other Asian dramas curated by people.',
    library:
      'Organize your library, mark chapters and parts, and adjust viewing statuses and dates.',
    diary:
      'Browse your history, write private diary notes and export a backup from your profile.',
    explore:
      'Find official platforms, reviews, conversations and a cultural glossary. Availability depends on each platform and region.',
    consent:
      'Email announcements require you to enable them in your preferences. Creating an account does not subscribe you to campaigns.',
    action: 'Open my library',
    reason:
      'You received this email because you just created your MundoBL account.',
  },
  editorial: {
    preserveTracking:
      'This operation requires reconciling tracking or editorial classification. No data was deleted.',
    adultTitle: 'Content for adults 18+',
    adultNotice:
      'Confirm that you are at least 18 to open this page. We remember your choice for 30 days in this browser.',
    scopeNotice:
      'This notice covers works rated by our team. Catalog titles and posters remain visible; unreviewed works are not considered suitable for all ages.',
    accept: 'I am 18 or older and wish to continue',
    hide: 'Ask for confirmation again',
    back: 'Back to catalog',
    preferences: 'Content preferences',
    error: 'Could not save. Please try again.',
    saved: 'Preference saved.',
    conflict: 'This entry changed. Reload this page to compare before saving.',
    classification: 'Editorial classification',
    authority:
      'The editorial team has the final say. Importers cannot change this decision. We rate content, never the orientation of its characters.',
    warnings: 'Content warnings',
    source: 'Source or editorial rationale',
    save: 'Save classification',
    UNREVIEWED: 'Unreviewed',
    GENERAL: 'No 18+ restriction identified',
    ADULT18: 'Adults 18+',
    SEX: 'Sexual content',
    NUDITY: 'Nudity',
    VIOLENCE: 'Violence',
    ABUSE: 'Abuse',
    SELF_HARM: 'Self-harm',
    pilot: 'GagaOOLala pilot',
    pilotNotice:
      'Recorded clicks over the last 60 days (UTC). These are not unique people or subscriptions. Signed-in staff are excluded; blocked measurement, repeat clicks and bots can affect totals.',
    day: 'Day (UTC)',
    series: 'Series pages',
    platforms: 'Platform guide',
    clicks: 'Clicks',
    privacy:
      'The pilot counts daily clicks by section without storing accounts, IP addresses or viewing history. The 18+ preference uses a signed cookie for 30 days and does not verify identity.',
  },

  platformGuide: {
    badge: 'Official sources',
    title: 'Platforms and subscriptions',
    intro:
      'Prices observed on official websites. They may vary by country, account and purchase channel.',
    all: 'All',
    observed: 'Observed price',
    consult: 'Check price',
    transparency:
      'Links to official sources, with no confirmed affiliation. Any future sponsorship will be disclosed and will not determine editorial curation.',
    reviewed: 'Source checked',
    country: 'Price country',
    argentina: 'Argentina',
    unknownCountry: 'Not confirmed by the source',
    channel: 'Purchase channel',
    web: 'Web',
    period: 'Months included: {months}',
    taxNote:
      'Reference amount. Check taxes, renewal and the final price before subscribing. App stores may show a different offer.',
    unconfirmed:
      'We have not confirmed a price for your country. Check prices and terms at the official source.',
    source: 'View official source',
    availability:
      'Before paying, check the title, version and subtitles in your country. A subscription does not remove regional restrictions.',
    gaga: 'LGBTQ+, BL and GL catalogue.',
    viki: 'Asian dramas and Viki Pass plans.',
    iqiyi: 'Asian series and VIP options.',
    wetv: 'Series, films and VIP options.',
    youtube: 'Official channels and optional channel memberships.',
    heavenly: 'BL content with memberships and individual purchases.',
    netflix: 'Monthly plans published for Argentina.',
    bilibili: 'Anime and videos; availability varies by region.',
    crunchyroll: 'Anime, including BL titles, with paid ad-free plans.',
  },

  qualitySupport: {
    introLabel: 'Introduction',
    purposeLabel: 'Use of contributions',
    thanksLabel: 'Thank-you message',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    close: 'Close',
    message:
      'I’m sharing “{title}”, which I think you might enjoy. Find it on MundoBL.',
    share: 'Share',
    copied: 'Link copied',
    copy: 'Copy link',
    copyError: 'Could not copy the link.',
    openImage: 'Enlarge image',
    imageError: 'The original image could not be loaded.',
    support: 'Support MundoBL',
    admin: 'Sponsorship',
    intro: 'A space to share what we enjoy',
    purpose: 'Contributions help sustain MundoBL infrastructure.',
    thanks: 'Thank you for being here.',
    voluntary:
      'Enjoying the site, contributing information or leaving kind words also matters. Financial contributions are optional.',
    demo: 'Demo preview. Example methods do not accept contributions.',
    save: 'Save draft',
    publish: 'Publish / Update publication',
    hide: 'Hide page',
    preview: 'Preview',
    add: 'Add method',
    remove: 'Remove',
    up: 'Move up',
    down: 'Move down',
    label: 'Name',
    url: 'HTTPS link',
    alias: 'Account alias',
    holder: 'Account holder',
    bank: 'Institution',
    currency: 'Currency',
    link: 'External link',
    transfer: 'Bank transfer',
    enabled: 'Enabled',
    saved: 'Saved',
    error: 'Could not complete. Check the fields and try again.',
    conflict: 'Someone else changed these settings. Reload before continuing.',
    hidden: 'Hidden from public',
    live: 'Published',
    reload: 'Reload',
    instructions:
      'Complete the introduction, purpose and at least one real enabled method. Save the draft and review the preview before publishing. Changes do not affect the published version until you update it.',
  },
  communitySpace: {
    lists: 'Lists to discover',
    searchLists: 'Search lists',
    myLists: 'My lists',
    newList: 'Create a list',
    listsIntro: 'Stories chosen by people. Find your next favorite.',
    emptyLists: 'The next recommendation could be yours',
    emptyListsHint:
      'Build a list at your own pace. Only you can see it until you publish it.',
    title: 'List name',
    description: 'What connects these stories?',
    addWork: 'Add a title',
    reason: 'Why you recommend it (optional)',
    up: 'Move up',
    down: 'Move down',
    remove: 'Remove',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    preview: 'Preview',
    private: 'Private · only you',
    public: 'Public',
    publish: 'Publish',
    unpublish: 'Make private',
    publishConfirm:
      'Anyone will be able to view it and share the link. You can make it private anytime.',
    deleteConfirm: 'Delete this list and its recommendations?',
    copyLink: 'Copy public link',
    copied: 'Link copied',
    conflict:
      'There are newer changes. Reload before saving to avoid overwriting them.',
    saved: 'Changes saved',
    topFive: 'My Top 5',
    topFiveInvite: 'Which stories would you recommend to start with?',
    topFiveHint:
      'Choose up to five, at your own pace. They stay private until you decide to publish.',
    later: 'Later',
    dismiss: 'Don’t show again',
    profile: 'My community space',
    profileIntro:
      'Choose what to show. Your history, notes and personal preferences stay private.',
    displayName: 'Public name',
    bio: 'A short introduction',
    showAvatar: 'Show my account photo on my public profile',
    publishProfile: 'Publish my profile',
    profilePreview: 'View my public profile',
    blocks: 'Blocked accounts',
    unblock: 'Unblock',
    blockHint:
      'Blocking prevents interactions between accounts in Community. Public posts remain visible when signed out.',
    emptyProfile: 'No published lists yet',
    emptyList: 'Add your first story',
    publicEditHint:
      'This list is public. Saved changes will be visible to everyone.',
    moderated: 'Hidden by moderation',
    back: 'Back to lists',
    follow: 'Follow conversation',
    unfollow: 'Unfollow',
    notifyReplies: 'Notify me of new replies',
    mute: 'Mute notifications',
    followHint:
      'Following does not enable notifications. You can enable them, mute them or unfollow at any time.',
    draftHint:
      'Save your conversation privately. Only you can see it until you choose to publish.',
    saveDraft: 'Save draft',
    myTopics: 'My conversations',
    own: 'My posts',
    drafts: 'Drafts',
    following: 'Following',
    newReplies: 'New replies',
    topicPublishConfirm:
      'Publish this conversation? Anyone can read it and share its link. You can make it private again at any time.',
    markRead: 'Mark this page as read',
    savePending: 'Save to watch',
    pendingSaved: 'Saved to watch',
    alreadySaved: 'Already in your watchlist',
    attachRecommendation: 'Recommend a work (optional)',
    discussEpisode: 'Discuss this episode',
    report: 'Report',
    reportSent: 'Report submitted for review.',
    block: 'Block user',
    reportPrivacy:
      'Your identity is not shown to the reported person. The team will review the public content.',
    reportReason: 'Report reason',
    reportDetail: 'Details (optional)',
    reasonSPAM: 'Spam',
    reasonHARASSMENT: 'Harassment',
    reasonSPOILERS: 'Unmarked spoilers',
    reasonOTHER: 'Other reason',
    moderation: 'Community moderation',
    moderationHint:
      'Review public content and record each decision. Private drafts are not available.',
    openReports: 'Pending reports',
    closedReports: 'Reviewed reports',
    noReports: 'No reports in this view',
    contentUnavailable:
      'Content withdrawn, private or unavailable. It cannot be inspected.',
    targetTOPIC: 'Conversation',
    targetREPLY: 'Reply',
    targetLIST: 'List',
    targetPROFILE: 'Profile',
    actionHIDE: 'Hide content',
    actionRESTORE: 'Remove restriction',
    actionRESOLVE: 'Resolve',
    actionDISMISS: 'Dismiss',
    audit: 'Decision history',
    actionReason: 'Decision reason',
    actionReasonHint: 'Enter 5 to 1000 characters.',
    communitySettings: 'Community availability',
    settingsHint:
      'Pausing a feature limits new publications. It does not make existing public content private or prevent withdrawal.',
    conversationsEnabled: 'Conversations enabled',
    listsEnabled: 'Lists enabled',
    profilesEnabled: 'Public profiles enabled',
    promptEnabled: 'Optional Top 5 invitation',
    publicParticipation: 'Public participation',
    metricsHint:
      'What has been published in the community. Visits are not counted.',
    unansweredRequests: 'Unanswered requests',
    helpSomeone: 'Join a conversation',
    paused: 'This feature is temporarily paused. You can try again later.',
    importNotice:
      'Community lists, conversations and profile text are restored privately without replacing existing data. Replies, follows, blocks and reports remain in the export file but are not restored. Nothing is published and notifications are not enabled.',
    notifyMe: 'Notify me when someone replies',
    publishNote:
      'Anyone will be able to read it. You can take it down anytime.',
  },
  writerProfile: {
    indexTitle: 'Screenwriters',
    indexDescription:
      'People with writing credits in public catalog works or works available to watch.',
    role: 'Screenwriter',
    works: 'Credited works',
    sources: 'Sources',
    creditSource: 'Credit source',
    empty: 'No credited public works.',
  },

  durationStats: {
    hours: 'Hours with recorded duration',
    missing: '{n} watched videos have no duration and are excluded.',
  },

  watchDateEditor: {
    title: 'Correct watch date',
    date: 'Watch date (UTC)',
    unknown: 'Unknown date',
    save: 'Save',
    cancel: 'Cancel',
    error: 'Could not load or save the date.',
    conflict: 'Tracking changed. Close and reopen to review the current date.',
  },

  communityHub: {
    eyebrow: 'MundoBL community',
    welcome: 'The stories continue here',
    intro:
      'Talk about what you are watching, share your perspective and discover your next story together.',
    DISCUSSION: 'Discuss a series',
    REVIEW_REQUEST: 'Request a review',
    RECOMMENDATION: 'Ask for recommendations',
    all: 'All',
    reviews: 'Reviews',
    unanswered: 'Unanswered',
    conversations: 'Community conversations',
    recentReviews: 'Recent reviews',
    open: 'Join the conversation',
    replies: 'replies',
    noTopics: 'No conversations here yet',
    noTopicsHint:
      'Tell us what you are watching or hoping to discover. Your question could start the next conversation.',
    anonymous: 'Deleted account',
    newTopic: 'New conversation',
    kind: 'What would you like to share?',
    series: 'Series or movie',
    searchSeries: 'Search for a title',
    searchHint: 'Type at least 2 letters to search',
    episode: 'Episode (optional)',
    wholeSeries: 'About the whole series',
    topicTitle: 'Title',
    required: 'Choose a title',
    titleHint: 'Use 5 to 140 characters',
    body: 'Your message',
    bodyHint: 'Write 10 to 5000 characters',
    spoilers: 'Contains spoilers',
    episodeSpoilers:
      'Episode conversations are automatically marked as spoilers.',
    publish: 'Publish',
    promptDISCUSSION: 'What did you think of this story?',
    promptREVIEW_REQUEST: 'Could someone review this series?',
    promptRECOMMENDATION: 'I am looking for a story that…',
    closed: 'Conversation closed',
    close: 'Close conversation',
    reopen: 'Reopen',
    delete: 'Delete',
    deleteConfirm: 'Delete this post? This cannot be undone.',
    reply: 'Reply',
    replyPlaceholder: 'Share your thoughts or a recommendation…',
    noReplies: 'Be the first to reply',
    showSpoilers: 'Show spoilers',
    login: 'Sign in to participate',
    writeReview: 'Write a review',
    replyNotification: 'Someone replied to your conversation',
    error: 'We could not complete the action. Check your input and try again.',
    rateLimit:
      'You have posted several times in a row. Please wait before continuing.',
    episodeFormat: 'Season {season} · Episode {episode}',
  },
  community: {
    search: 'Search for a series',
    title: 'Community',
    description:
      'Latest public reviews. Open a title to read, reply or share your opinion.',
    empty: 'No public reviews yet.',
    read: 'Read and discuss',
    spoilers: 'Title hidden for spoilers',
  },

  contentMetadata: {
    catalogTitle: 'Details and tracking',
    catalogDescription: 'Catalog entry with information and personal tracking.',
    watchTitle: 'Episodes to watch',
    watchDescription:
      'Explore the episodes linked from this page. Availability and subtitles depend on each source.',
    collectionTitle: 'BL and GL series to watch',
    collectionDescription:
      'Explore BL and GL series with linked episodes to watch. Availability, languages and episode counts vary by source.',
  },

  trackingHistory: {
    expand: 'Show {count} more events',
    collapse: 'Show less',
    loaded: '{count} loaded events',

    title: 'History',
    description:
      'Tracking changes, visible only to you. Previous states do not reconstruct past actions.',
    search: 'Search history by series',
    empty: 'No tracking changes yet',
    error: 'Could not update history',
    more: 'Load more',
    refresh: 'Refresh',
    clear: 'Clear history',
    clearConfirm: 'Clear all history? Your progress and notes will be kept.',
    cancel: 'Cancel',
    watchDate: 'Watch date',
    previousDate: 'Previous date',
    unknown: 'Unknown',
    season: 'Season {n}',
    episode: 'S{season} · E{episode}',
    series: 'Series',
    recorded: 'State recorded',
    changed: 'State changed',
    dateChanged: 'Date corrected',
    snapshot: 'State before history began',
  },
  contributionMetadata: {
    search: 'Search existing names',
    loadError: 'Names could not be loaded.',
    policy:
      'Contributions use existing actors, production companies, countries, languages, tags and genres. New names require editorial addition by Flor.',
    unresolved:
      'No changes were saved. These names are missing or ambiguous: {names}. Check them or ask Flor to add them.',
  },
  libraryWorkspace: {
    backup: 'Library preferences',
    title: 'My library',
    scope: 'Across your library',
    preferences:
      'View, order and pins sync when you open or return to this screen on your devices.',
    error: 'We could not sync your preferences. Retry before changing them.',
    saving: 'Saving preferences…',
    empty: 'You have not added any series to your tracking yet.',
  },
  trackingWorkspace: {
    gaps: 'Some earlier chapters are not marked as watched',
    title: 'My tracking',
    subtitle:
      'Resume your series, record what you watched and keep your thoughts.',
    settings: 'My profile and data',
    privacy:
      'Your tracking and notes are private. Comments you publish are public.',
    continue: 'In progress',
    diary: 'Private diary',
    stats: 'My statistics',
    search: 'Search my series',
    filter: 'Filter by status',
    all: 'All',
    list: 'List',
    grid: 'Cards',
    remaining: 'Fewest chapters remaining',
    pin: 'Pin series',
    unpin: 'Unpin series',
    manage: 'Episodes and notes',
    publicComment: 'Public discussion',
    privateNote: 'Private note',
    curated: 'Flor’s catalog',
    viewing: 'Content to watch',
    progress: '{watched} of {total} chapters watched',
    upToDate: 'You watched all recorded chapters',
    scope: 'Across your ongoing series',
    chapters: 'Chapters watched',
    loadError: 'We could not load your tracking.',
    retry: 'Retry',
    noResults: 'No series match these filters.',
    preferences:
      'View, order and pinned series are saved on this device for your account.',
    season: 'Season {n}',
    signIn: 'Sign in',
    markFinished: 'Mark as finished',
    staleTitle: 'No activity for {days} days. Still watching?',
    stalePause: 'Pause it',
    staleDrop: 'Drop it',
  },
  backup: {
    viewStatuses: 'Tracking',
    seriesNotes: 'Private series notes',
    episodeNotes: 'Private episode notes',
    userRatings: 'Ratings',
    favorites: 'Favorites',
    comments: 'Comments',
    featureRequests: 'Suggestions',
    featureVotes: 'Votes',
    suggestedSites: 'Suggested sites',
    other: 'Other data',
    skipped: '{n} skipped',
    missing: '{n} references not found; they will not be imported.',
    invalid:
      '{n} invalid records or sections; review the file before importing.',
  },
  basedOnAdmin: {
    description:
      'Manage source categories and the titles using them. Create a new value by entering it when editing a title.',
    search: 'Search values',
    refresh: 'Refresh',
    error: 'Could not load values.',
    value: 'Exact value',
    series: 'Titles',
    actions: 'Actions',
    rename: 'Rename',
    merge: 'Merge',
    remove: 'Clear category',
    saved: 'Changes saved.',
    conflict:
      'Could not save. Refresh the list: titles or the destination may have changed. Use Merge for an existing destination.',
    confirm: 'Apply',
    cancel: 'Cancel',
    source: 'Source',
    target: 'Destination value',
    affected: 'Affected titles',
    removeHelp:
      'This clears the category on these titles. The titles are not deleted.',
  },
  common: {
    goBack: 'Go back',
    language: 'Language',
    na: 'N/A',
    private: 'Private',
    today: 'Today',
    yesterday: 'Yesterday',
    daysAgo: '{n} days ago',
    weeksAgo: '{n} weeks ago',
    monthsAgo: '{n} months ago',
    neverWatched: 'Never',
    justNow: 'Just now',
    minutesAgo: '{n} min ago',
    hoursAgo: '{n}h ago',
    backToHome: 'Back to home',
  },
  seriesDetail: {
    tabInfo: 'Information',
    tabContent: 'Content',
    tabRatings: 'Ratings',
    tabReviews: 'Reviews',
    tabComments: 'Comments',
    seasonLabel: 'Seasons',
    seriesSectionsAriaLabel: 'Series sections',
    backToCatalog: 'Back to catalog',
  },
  seriesHeader: {
    universe: 'Universe',
    originalTitle: 'Original title',
    formatVertical: 'Vertical Format',
    durationMinutes: '{minutes} min',
    basedOn: 'Based on {label}',
    typeSerie: 'Series',
    typePelicula: 'Movie',
    typeCorto: 'Short',
    typeEspecial: 'Special',
    typeAnime: 'Anime',
    typeReality: 'Reality',
    directorSingular: 'Director',
    directorPlural: 'Directors',
    cast: 'Cast',
    hasContent: 'Has content',
    hasReview: 'Has review',
    goToContent: 'Go to content',
    goToReviews: 'Go to reviews',
    favoritesOne: '1 favorite',
    favoritesMany: '{n} favorites',
    favoritesTitle: 'People who have it in their favorites',
    watchingNow: '{n} watching now',
    watchingNowTitle: 'People watching it right now',
  },
  seriesInfo: {
    fieldTitle: 'Title',
    fieldOriginalTitle: 'Original Title',
    fieldYear: 'Year',
    fieldCountry: 'Country',
    fieldType: 'Type',
    fieldFormat: 'Format',
    fieldBasedOn: 'Based on',
    fieldSeasons: 'Seasons',
    universeSeasonPosition: 'Season {current} of {total}',
    fieldEpisodes: 'Episodes',
    fieldDuration: 'Duration',
    fieldDurationPerEpisode: 'Duration per episode',
    fieldSoundtrack: 'OST',
    fieldProduction: 'Production',
    fieldLanguage: 'Original Language',
    fieldDubbings: 'Dubbings',
    fieldGenre: 'Genre',
    fieldDirectors: 'Director(s)',
    formatVertical: 'Vertical',
    formatRegular: 'Regular',
    whereToWatch: 'Where to Watch',
    whereToWatchUnknown: "We don't know yet where to watch it legally.",
    whereToWatchSuggest: 'Know where? Tell us',
    newsTitle: 'Series news',
    unofficial: ' (unofficial)',
    castSection: 'Cast',
    couplebadge: 'Couple',
    asCharacter: 'as {character}',
    protagonist: 'Main',
    synopsisSection: 'Synopsis',
    reviewSection: 'Personal Review',
    observationsSection: 'Observations',
    privateLabel: 'Admins only',
    notesPrivateLabel: 'Private review and observations',
    notesPrivateHelp:
      'When enabled, only administrators can see the review and observations for this series.',
    relatedSection: 'Related Series',
    universeSection: 'More from this universe',
    carouselPrev: 'Scroll left',
    carouselNext: 'Scroll right',
  },
  comments: {
    addTitle: 'Add Comment',
    placeholderPrivate: 'Write a private note (only you will see it)...',
    placeholderPublic:
      'Write your impressions, opinions or notes about this series...',
    placeholderEpisode:
      'Write your notes about this episode, interesting scenes, key moments...',
    tooltipPrivate: 'Private comments are only visible to you',
    privateLabel: 'Private',
    savePrivateButton: 'Save Private Note',
    addButton: 'Add Comment',
    privateButtonCompact: 'Private Note',
    commentButton: 'Comment',
    loginPrompt: 'Sign in to leave a comment',
    listTitle: 'Comments ({n})',
    emptyText: 'No comments yet',
    warningEmpty: 'Write a comment first',
    successPrivate: 'Private note added',
    successPublic: 'Comment added',
    errorSave: 'Error saving comment',
    reportModalTitle: 'Report comment',
    reportModalHint: 'Tell us briefly why (optional). An admin will review it.',
    reportPlaceholder: 'Spam, off-topic content, personal data...',
    reportButton: 'Report',
    cancelButton: 'Cancel',
    reportedSuccess: 'Comment reported. Thanks for letting us know.',
    reportError: 'Could not report',
  },
  seriesStats: {
    source:
      'Views and likes of the official videos on YouTube, as reported by YouTube.',
    views: '{n} views on YouTube',
    likes: '{n} likes on YouTube',
  },
  episodesList: {
    chaptersTitle: 'Episodes ({n})',
    headerTitle: 'Episodes ({n})',
    parts: '{n} parts',
    extrasNote: 'Plus {n} more videos: previews and extras.',
    emptyTextUser: 'No episodes added yet.',
    generateButton: 'Generate',
    addButton: 'Add',
    emptyText: 'No episodes recorded. Use "Generate" or "Add" to start.',
    selectedCount: '{n} selected',
    colEpisode: 'Episode',
    colActions: 'Actions',
    adminTools: 'Editing tools',
    bulkWatched: 'Watched',
    bulkUnwatched: 'Unwatched',
    bulkDelete: 'Delete',
    tooltipWatched: 'Mark as watched',
    tooltipUnwatched: 'Mark as unwatched',
    tooltipDelete: 'Delete',
    tooltipEdit: 'Edit',
    watchedTag: 'Watched',
    deleteConfirmTitle: 'Delete episode?',
    deleteConfirmContent: 'Are you sure you want to delete episode {n}?',
    deleteBulkConfirmTitle: 'Delete selected episodes?',
    deleteBulkConfirmContent:
      '{n} episode(s) will be deleted with their comments and view statuses.',
    confirmOk: 'Yes, delete',
    confirmCancel: 'Cancel',
    successUpdated: 'Episode updated',
    successCreated: 'Episode created',
    successDeleted: 'Episode deleted',
    successBulkWatched: '{n} episode(s) marked as watched',
    successBulkUnwatched: '{n} episode(s) marked as unwatched',
    errorSave: 'Error saving episode',
    errorDelete: 'Error deleting episode',
    errorBulkDelete: 'Error deleting episodes',
    errorGenerate: 'Error generating episodes',
    modalEditTitle: 'Edit Episode',
    modalNewTitle: 'New Episode',
    fieldEpisodeNumber: 'Episode Number',
    fieldEpisodeTitle: 'Title (optional)',
    fieldMinutes: 'Minutes',
    fieldSynopsis: 'Synopsis',
    hintTitle: 'E.g. The Beginning',
    hintSynopsis: 'Brief description of what happens in this episode...',
    requiredEpisodeNumber: 'Required',
    saveButton: 'Save',
    createButton: 'Create',
    cancelButton: 'Cancel',
    episodesUnit: '{watched}/{total} episodes',
    bulkMarkedWatched: '{n} episode(s) marked as watched',
    bulkMarkedUnwatched: '{n} episode(s) marked as unwatched',
    tooltipComments: 'Comments ({n})',
    spoilerGateReasonEpisodeNotWatched:
      'This content may contain spoilers. Mark the episode as watched to reveal it.',
    commentsPlaceholder:
      'Write your notes about this episode, interesting scenes, key moments...',
    embedSectionTitle: '📺 Official playback (optional)',
    embedHelpText:
      'Paste the YouTube/Vimeo URL from the official channel. Only if the platform allows legal embedding. The platform is automatically detected.',
    embedUrlLabel: 'Video URL',
    embedUrlInvalid: 'Invalid URL',
    embedUrlPlaceholder: 'https://www.youtube.com/watch?v=...',
    embedChannelNameLabel: 'Channel / Producer',
    embedChannelNamePlaceholder: 'Ex: GMMTV',
    embedChannelUrlLabel: 'Channel URL',
    embedChannelUrlPlaceholder: 'https://www.youtube.com/@GMMTV',
    errorGenerating: 'Error generating',
  },
  seasonsList: {
    watchedProgress: '{watched} of {total} watched',
    emptyText: 'No seasons recorded',
    seasonLabel: 'Season {n}',
    capsTag: '{n} eps',
    watchedTag: 'Watched',
    editButton: 'Edit',
    synopsisTitle: 'Season synopsis',
    observationsTitle: 'Observations',
    commentsTitle: 'Season comments',
    ratingsTitle: 'Season rating',
    castTitle: 'Season cast ({n})',
    protagonistTag: 'Main',
  },
  ratingSection: {
    officialLabel: 'Official rating',
    userAverageLabel: 'User rating',
    votesSingular: '{n} vote',
    votesPlural: '{n} votes',
    officialTitle: 'Official Rating',
    officialHint: 'Rate each aspect of the series from 1 to 10',
    saveOfficialButton: 'Save Official Rating',
    userTitle: 'Your Rating',
    userHint: 'Your rating will be public and contribute to the user average',
    saveUserButton: 'Save My Rating',
    loginPrompt: 'Sign in to rate this series',
    userAverageTitle: 'User Average by Category',
    successOfficial: 'Official ratings saved',
    errorOfficial: 'Error saving ratings',
    successUser: 'Your rating was saved',
    errorUser: 'Error saving your rating',
    catTrama: 'Plot',
    catCasting: 'Casting',
    catDireccion: 'Direction',
    catGuion: 'Script',
    catProduccion: 'Production',
    catFotografia: 'Photography',
    catBso: 'Soundtrack',
    catQuimicaPrincipal: 'Main couple chemistry',
    catQuimicaSecundaria: 'Secondary couple chemistry',
    errorSaving: 'Error saving',
  },
  viewStatus: {
    quieroVer: 'Want to watch',
    sinVer: 'Not watched',
    viendo: 'Watching now',
    vista: 'Watched',
    abandonada: 'Abandoned',
    cancelada: 'Series cancelled',
    retomar: 'Paused',
    ariaLabel: 'View status',
    tooltipEpisodes: '{watched} of {total} episodes watched',
    episodesUnit: '{watched}/{total} episodes',
    errorUpdate: 'Error updating status',
    statusMessage: 'Status: {label}',
  },
  watchingDashboard: {
    loginPrompt: 'Sign in to see your series list',
    emptyText: 'You are not watching any series currently',
    exploreCatalog: 'Explore Catalog',
    removeTitle: 'Remove from watching now',
    nextLabel: 'Next',
    openSeries: 'Open series page',
    editButton: 'Edit',
    countOne: 'Watching 1 series',
    countMany: 'Watching {n} series',
    sortLabel: 'Sort by:',
    sortLastWatched: 'Last activity',
    sortName: 'Name (A-Z)',
    sortStart: 'Release date',
    sortNext: 'Next up',
    airToday: 'New episode today',
    airTodayTag: 'Today',
    airDelayed: 'Aired {n} days ago and you have not marked it yet',
    airDelayedTag: '+{n}d',
    airTooltip: 'Airs: {days} · {status}',
    markNextCode: 'Watched {code}',
    removedMessage: '"{title}" removed from "Watching now"',
    errorRemove: 'Error removing from list',
    episodeMarkedMessage: 'Episode {ep} marked as watched',
    errorMarkEpisode: 'Error marking episode',
    markEpisodeTooltip: 'Mark {ep} as watched',
    markNextLabel: 'Watched ep. {n}',
    markCompleteLabel: 'Finished the series',
    markCompleteConfirm: 'Mark "{title}" as finished?',
    completedMessage: 'You marked "{title}" as finished',
    noEpisodesHint: 'No episodes loaded: it gets marked complete in one go',
    watchNow: 'Continue watching',
    recapTitle: 'Your last 30 days',
    recapSummary:
      '{chapters} episodes · {hours} h · {finished} series finished',
    recapPrevious: 'The 30 days before: {chapters} episodes',
    recapTop: 'What you watched most: {title}',
    recapLink: 'See my stats',
  },
  appLayout: {
    skipToContent: 'Skip to main content',
  },
  sidebar: {
    catalog: 'Catalog',
    watching: 'Watching Now',
    novedades: "What's new",
    feedback: 'Feedback',
    sites: 'Useful Sites',
    content: 'Content',
    administration: 'Administration',
    collaboratorPanel: 'My collaborator panel',
    series: 'Series',
    tags: 'Tags',
    universes: 'Universes',
    actors: 'Actors',
    directors: 'Directors',
    users: 'Users',
    comments: 'Comments',
    reviews: 'Reviews',
    productionCompanies: 'Studios',
    languages: 'Languages',
    adminStats: 'Stats',
    adminHome: 'Dashboard',
    groupCatalog: 'Catalog',
    groupCommunity: 'Community',
    groupSystem: 'System',
    info: 'Info',
    logs: 'Logs',
    changelog: 'Changelog',
    collapseMenu: 'Collapse menu',
    expandMenu: 'Expand menu',
    login: 'Sign in',
    logout: 'Sign out',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    dark: 'Dark',
    light: 'Light',
    profile: 'My Profile',
    stats: 'Statistics',
    runtime: 'Runtime',
    ver: 'Watch series',
    platforms: 'Platforms & plans',
    glossary: 'Cultural glossary',
    about: 'About MundoBL',
  },
  navSections: {
    watch: 'Watch here',
    follow: 'Follow',
    explore: 'Explore',
    people: 'People & studios',
    community: 'Community',
    help: 'Help & project',
    manage: 'Administration',
  },
  profile: {
    loginRequired: 'Sign in to view your profile',
    memberSince: 'Member since',
    statWatched: 'Watched',
    statWatching: 'Watching',
    statAbandoned: 'Abandoned',
    statToRewatch: 'Paused',
    statFavorites: 'Favorites',
    statRatings: 'Ratings',
    statComments: 'Comments',
    statReviews: 'Reviews',
    sectionWatching: 'Currently watching',
    sectionRecent: 'Recently completed',
    sectionFavorites: 'My favorites',
    sectionMyComments: 'My comments',
    sectionMyReviews: 'My reviews',
    reviewStatusDraft: 'Draft',
    reviewStatusHidden: 'Hidden',
    reviewEmptyText:
      "You haven't written any reviews yet. When you finish a series, come back and share what you thought.",
    sectionDisputes: 'My disputes',
    commentsSelectAll: 'Select all',
    commentsSelectedCount: '{n} selected',
    commentsDeleteSelected: 'Delete selected',
    commentsDeleteSuccess: '{n} comments deleted',
    commentsDeleteError: 'Could not delete comments',
    commentsLoadError: 'Could not load comments',
    commentsEmpty: 'You have no comments yet',
    commentsExport: 'Download JSON',
    diarySearchPlaceholder: 'Search your notes...',
    diaryFilterAll: 'All',
    diaryFilterSeries: 'Series',
    diaryFilterEpisodes: 'Episodes',
    diaryEmpty: "You haven't written any notes yet",
    diaryLoadError: 'Could not load your notes',
    diaryExport: 'Download JSON',
    diaryEdited: 'edited',
    commentsPublic: 'Public',
    commentsPrivate: 'Private',
    commentsTargetUnknown: 'No reference',
    commentsSearchPlaceholder: 'Search in my comments...',
    commentsFilterAll: 'All',
    commentsFilterPublic: 'Public',
    commentsFilterPrivate: 'Private',
    commentsFilterTargetAll: 'All targets',
    commentsFilterReported: 'Reported only',
    commentsTargetSeries: 'Series',
    commentsTargetSeason: 'Season',
    commentsTargetEpisode: 'Episode',
    commentsSetPublic: 'Set public',
    commentsSetPrivate: 'Set private',
    commentsVisibilityUpdateError: 'Could not update visibility',
    commentsVisibilityPublicSuccess: 'Comments set to public',
    commentsVisibilityPrivateSuccess: 'Comments set to private',
    commentsReportCount: '{n} reports',
    commentsEdit: 'Edit',
    commentsEditTitle: 'Edit comment',
    commentsEditPlaceholder: 'Update the comment content',
    commentsEditSave: 'Save',
    commentsEditCancel: 'Cancel',
    commentsEditSuccess: 'Comment updated',
    commentsEditError: 'Could not update comment',
    commentsOpenDispute: 'Open dispute',
    disputesEmpty: 'You have no disputes yet',
    disputesLoadError: 'Could not load disputes',
    disputeOpenTitle: 'New appeal',
    disputePlaceholder: 'Explain why this comment should not be penalized',
    disputeSubmit: 'Submit appeal',
    disputeCancel: 'Cancel',
    disputeSuccess: 'Appeal submitted successfully',
    disputeError: 'Could not create dispute',
    disputeForComment: 'Comment #{n}',
    sectionStats: 'Detailed statistics',
    statsHoursWatched: 'Hours watched',
    statsActiveDays: 'Active days this week',
    statsTopGenres: 'Most watched genres',
    statsTopCountries: 'Most watched countries',
    statsTopActors: 'Most watched actors',
    statsTopProductionCompanies: 'Most watched production companies',
    statsCompletedByYear: 'Completed per year',
    statsNoData: 'No data yet',
    statsModeLabel: 'View',
    statsModeBasic: 'Basic',
    statsModeAdvanced: 'Advanced',
    statsTopNLabel: 'Top N',
    statsTopN5: '5',
    statsTopN10: '10',
    statsTopN25: '25',
    statsTopN50: '50',
    statsTopNAll: 'All',
    statsRestoreWidgets: 'Hidden widgets:',
    statsEpisodesLabel: 'episodes',
    statsStreakTitle: 'Longest streak (12 wks)',
    statsStreakDays: 'consecutive days',
    statsAvgRating: 'Average rating',
    statsRatingsGiven: 'ratings given',
    statsByType: 'By content type',
    statsTopRated: 'Top rated series',
    sectionSettings: 'Settings',
    sectionSubscriptions: 'Subscriptions',
    sectionSubscriptionsHint:
      'Series you follow. We notify you when new episodes drop.',
    settingsAppearanceTitle: 'Appearance & accessibility',
    settingsAppearanceHint:
      'Theme, accent color, base tone, font, text size, density and motion. These preferences live in this browser.',
    settingsAppearanceOpen: 'Open preferences',
    settingsSessionTitle: 'Session & cache',
    settingsSessionHint:
      'Fix odd issues: clear local cache, reset the service worker or sign out of every device.',
    settingsDangerTitle: 'Danger zone',
    settingsDangerHint:
      'Delete your account with email confirmation. This action is irreversible.',
    settingsResetDataButton: 'Reset my history & stats',
    settingsResetDataConfirmTitle: 'Reset your entire watch history?',
    settingsResetDataConfirmDescription:
      "This deletes what you've watched, your ratings, favorites and private notes. Your account and public comments are NOT touched. Your profile charts and your watching, rating and favorite achievements go back to zero. This can't be undone.",
    settingsResetDataSuccess: 'History and stats reset',
    settingsResetDataError: 'Error resetting your history',
    settingsPrivacyTitle: 'Privacy & data',
    settingsPrivacyHint:
      'Download a full copy of your personal data (comments, ratings, view-status, favorites, votes, notifications). You can also restore data from a previously exported JSON.',
    settingsExportData: 'Export my data',
    settingsImportData: 'Import data',
    settingsImportTitle: 'Import data from JSON',
    settingsImportFileLabel: 'JSON file',
    settingsImportFileHint:
      'Upload a previously exported file (max 5MB). Import never deletes existing data — it only adds what is missing.',
    settingsImportPreviewButton: 'Preview (without saving)',
    settingsImportConfirmButton: 'Confirm import',
    settingsImportCancelButton: 'Cancel',
    settingsImportPreviewTitle: 'Preview',
    settingsImportNothingToImport: 'Nothing new to import.',
    settingsImportSuccess: 'Import completed.',
    settingsImportError: 'Could not process the file.',
    settingsImportInvalidFile:
      'The file is not valid JSON or has the wrong shape.',
    settingsImportSafetyNotice:
      'Your role, email and identity are never changed via import. Only your own content (ratings, comments, etc.) is imported. Items that already exist are skipped.',
    settingsComingSoon: 'Coming soon',
    settingsIrreversible: 'Irreversible',
    settingsExportSuccess: 'Your JSON file was downloaded successfully.',
    settingsExportError: 'Could not export your account right now.',
    settingsDeleteTitle: 'Delete account',
    settingsDeleteIntro:
      'This action removes your account and personal data. Choose what to do with your public comments.',
    settingsDeletePolicyKeep:
      'Keep public comments (authorship may be anonymized)',
    settingsDeletePolicyAnonymize: 'Anonymize public comments (recommended)',
    settingsDeletePolicyDelete: 'Delete all my public comments',
    settingsDeleteEmailLabel: 'Type your email to confirm account deletion',
    settingsDeleteEmailPlaceholder: 'your-email@example.com',
    settingsDeleteEmailHint: 'Expected email:',
    settingsDeleteConfirmButton: 'Delete account',
    settingsDeleteCancelButton: 'Cancel',
    settingsDeleteSuccess: 'Your account has been deleted.',
    settingsDeleteError: 'Could not delete your account.',
    settingsDeleteMissingEmail:
      'We could not read your session email to confirm this action.',
    sectionMyStats: 'My stats',
    sectionReviewsActivity: 'Reviews activity',
    sectionCountries: 'Favorite countries',
    sectionYearSummary: 'Year summary',
    sectionCollections: 'My lists',
    sectionFollowedTitles: 'Followed titles',
    sectionNotifications: 'Notifications',
    sectionCases: 'My feedback cases',
    sectionAchievements: 'Achievements & milestones',
    customizeTitle: 'Customize my profile',
    customizeHint:
      'Show or hide your profile panels. Your preferences are saved on this device.',
    customizeReset: 'Restore all',
    customizeButton: 'Customize',
    reviewDeletedSuccess: 'Review deleted',
    reviewDeletedError: 'We could not delete the review',
    reviewDeleteConfirm: 'Delete this review?',
    reviewDeleteOk: 'Delete',
    reviewDeleteCancel: 'Cancel',
    reviewDeleteAriaLabel: 'Delete review',
    overviewLoadError: 'We could not load your profile.',
    overviewBackToClassic: 'Back to classic view',
    overviewDashboardLink:
      'Want to reorder the panels? Open the configurable view →',
    overviewViewAll: 'View all',
    overviewViewLess: 'View less',
    overviewViewAllCount: 'View all ({count})',
    overviewCommentsEmpty: "You haven't commented on any series yet.",
    overviewCommentsFilterEmpty: 'No comments match the current filter.',
    overviewYearWatchedLabel: 'Watched in {year}',
    overviewLoading: 'Loading...',
    overviewViewAllComments: 'View all comments ({count})',
    overviewCommentsSearchPlaceholder: 'Search in comments...',
    settingsCardNotificationsTitle: 'Notifications',
    settingsCardNotificationsDesc: 'Email, push and preferences',
  },
  achievements: {
    firstStepName: 'First step',
    firstStepDesc: 'Mark your first series as watched',
    starterName: 'Starter',
    starterDesc: 'Watch 10 different series',
    explorerName: 'Explorer',
    explorerDesc: 'Watch 50 different series',
    completionistName: 'Completionist',
    completionistDesc: 'Watch 100 different series',
    firstReviewName: 'First review',
    firstReviewDesc: 'Publish your first review',
    criticName: 'Critic',
    criticDesc: 'Publish 10 reviews',
    voiceName: 'Community',
    voiceDesc: 'Publish 50 comments',
    raterName: 'Rater',
    raterDesc: 'Rate 25 series',
    fanName: 'Fan at heart',
    fanDesc: 'Add 25 titles to favorites',
    bingerName: 'Binger',
    bingerDesc: 'Accumulate 100 hours watched',
    streak7Name: 'Weekly streak',
    streak7Desc: 'Reach a 7-day streak',
    streak30Name: 'Steady month',
    streak30Desc: 'Reach a 30-day streak',
    glossaryContributorName: 'Cultural voice',
    glossaryContributorDesc: 'Get a term approved in the Cultural Glossary',
    glossaryScholarName: 'Cultural contributor',
    glossaryScholarDesc: 'Get 5 terms approved in the Cultural Glossary',
    triviaMasterName: 'Cultural know-it-all',
    triviaMasterDesc: 'Get a perfect score on the Cultural Glossary trivia',
    onARollName: 'On a roll',
    onARollDesc: 'Finish 3 series',
    hookedName: 'Hooked',
    hookedDesc: 'Finish 5 series',
    devoteeName: 'Devotee',
    devoteeDesc: 'Finish 25 series',
    legendName: 'Legend',
    legendDesc: 'Finish 250 series',
    episodes50Name: 'Fifty episodes',
    episodes50Desc: 'Mark 50 episodes as watched',
    episodes250Name: 'Long marathon',
    episodes250Desc: 'Mark 250 episodes as watched',
    episodes1000Name: 'A thousand episodes',
    episodes1000Desc: 'Mark 1000 episodes as watched',
    hours10Name: 'First hours',
    hours10Desc: 'Reach 10 hours watched',
    hours500Name: 'Five hundred hours',
    hours500Desc: 'Reach 500 hours watched',
    countries3Name: 'Passport',
    countries3Desc: 'Finish series from 3 countries',
    countries6Name: 'Around the map',
    countries6Desc: 'Finish series from 6 countries',
    genres10Name: 'Wide palate',
    genres10Desc: 'Finish series from 10 different genres',
    streak3Name: 'Three in a row',
    streak3Desc: 'Mark episodes 3 days in a row',
    activeDays7Name: 'Regular visitor',
    activeDays7Desc: 'Visit MundoBL on 7 different days',
    activeDays30Name: 'One of the family',
    activeDays30Desc: 'Visit MundoBL on 30 different days',
    activeDays100Name: 'One hundred days',
    activeDays100Desc: 'Visit MundoBL on 100 different days',
    firstRatingName: 'First score',
    firstRatingDesc: 'Rate your first series',
    ratings100Name: 'Jury',
    ratings100Desc: 'Rate 100 series',
    reviews5Name: 'Active pen',
    reviews5Desc: 'Publish 5 reviews',
    reviews25Name: 'Your own column',
    reviews25Desc: 'Publish 25 reviews',
    helpful10Name: 'Helpful review',
    helpful10Desc: 'Get 10 "helpful" votes on your reviews',
    helpful50Name: 'Go-to voice',
    helpful50Desc: 'Get 50 "helpful" votes on your reviews',
    featuredReviewName: 'Featured',
    featuredReviewDesc: 'Have one of your reviews featured',
    firstCommentName: 'First word',
    firstCommentDesc: 'Post your first comment',
    comments10Name: 'Conversation',
    comments10Desc: 'Post 10 comments',
    firstTopicName: 'Start the talk',
    firstTopicDesc: 'Create your first community topic',
    replies10Name: 'Good company',
    replies10Desc: 'Reply 10 times in the community',
    publicListName: 'Curator',
    publicListDesc: 'Publish a recommendation list',
    firstShareName: 'Pass it on',
    firstShareDesc: 'Share a series',
    shares5Name: 'Word of mouth',
    shares5Desc: 'Share 5 different series',
    shares20Name: 'BL ambassador',
    shares20Desc: 'Share 20 different series',
    firstSuggestionName: 'Sharp eye',
    firstSuggestionDesc: 'Get your first series suggestion approved',
    suggestions5Name: 'Catalog helper',
    suggestions5Desc: 'Get 5 series suggestions approved',
    episodes2500Name: 'Twenty-five hundred',
    episodes2500Desc: 'Mark 2500 episodes as watched',
    hours1000Name: 'A thousand hours',
    hours1000Desc: 'Reach 1000 hours watched',
    streak14Name: 'Two weeks straight',
    streak14Desc: 'Mark episodes 14 days in a row',
    activeDays365Name: 'A year on MundoBL',
    activeDays365Desc: 'Visit MundoBL on 365 different days',
    helpful100Name: 'Go-to reviewer',
    helpful100Desc: 'Get 100 "helpful" votes on your reviews',
    comments100Name: 'Endless chat',
    comments100Desc: 'Post 100 comments',
    topics5Name: 'Host',
    topics5Desc: 'Start 5 community topics',
    replies50Name: 'Community pillar',
    replies50Desc: 'Reply 50 times in the community',
    publicLists3Name: 'Fine curation',
    publicLists3Desc: 'Publish 3 recommendation lists',
    seriesFacts10Name: 'Fact finder',
    seriesFacts10Desc: 'Fill in "Series facts" for 10 series',
    seriesFacts50Name: 'BL encyclopedia',
    seriesFacts50Desc: 'Fill in "Series facts" for 50 series',
    ideaBuiltName: 'Idea come true',
    ideaBuiltDesc: 'Have the team build one of your Feedback requests',
    triviaRounds10Name: 'Steady review',
    triviaRounds10Desc: 'Finish 10 rounds of the glossary trivia',
    triviaRounds50Name: 'Studious',
    triviaRounds50Desc: 'Finish 50 rounds of the glossary trivia',
    triviaPerfect5Name: 'Flawless',
    triviaPerfect5Desc: 'Get 5 perfect rounds in the glossary trivia',
    triviaPerfect20Name: 'Cultural scholar',
    triviaPerfect20Desc: 'Get 20 perfect rounds in the glossary trivia',
    categoryWatching: 'Watching',
    categoryHabits: 'Consistency',
    categoryOpinions: 'Opinions',
    categoryCommunity: 'Community',
    categorySharing: 'Sharing',
    categoryContributions: 'Contributions',
    categoryLearning: 'Learning',
    boardSummary: '{unlocked} of {total} achievements unlocked',
    boardHint:
      'Everything comes from what you do on MundoBL: series and episodes you mark, published opinions, community and approved contributions.',
    filterAll: 'All',
    filterUnlocked: 'Unlocked',
    filterPending: 'In progress',
    emptyFilter: 'No achievements in this filter.',
    patchesTitle: 'Platform patches',
    patchesHint:
      'Earn them by finishing series with an official link on each platform: bronze at 1, silver at 5 and gold at 15. The design is ours, not the platform logo.',
    patchBronze: 'Bronze',
    patchSilver: 'Silver',
    patchGold: 'Gold',
    patchNone: 'No patch yet',
    patchCompleted: '{count} finished',
    patchNext: 'Next level: {goal}',
    patchMax: 'Top level',
    viewAll: 'See all achievements',
    unlockedOn: 'Unlocked on {date}',
    unlockedNotificationTitle: 'Achievement unlocked: {name}',
    unlockedNotificationTitleMany: 'You unlocked {count} achievements',
    patchUnlockedLabel: '{platform} patch ({tier})',
  },
  profileTabs: {
    label: 'Profile sections',
    summary: 'Overview',
    stats: 'Statistics',
    achievements: 'Achievements',
    activity: 'Activity',
    settings: 'Settings',
    admin: 'Admin',
    statsAllTime: 'Your whole history',
    layoutHint:
      'You can move, resize, remove and add panels on each tab with the layout button.',
    listsTitle: 'Profile lists',
  },
  socials: {
    title: 'My profiles',
    emptyTitle: 'No profiles configured',
    emptyHint:
      'Add your Letterboxd, MyAnimeList or MyDramaList username so other users can find you.',
    emptyCta: 'Set up',
    editTitle: 'My profiles',
    editHint:
      'Enter just the username (not the full URL). Leave empty to remove a profile.',
    editTooltip: 'Edit profiles',
    handlePlaceholder: 'your_handle',
    saveButton: 'Save',
    cancelButton: 'Cancel',
    saveSuccess: 'Profiles updated',
    saveError: 'Could not save your profiles',
  },
  novedades: {
    title: "What's new",
    subtitle:
      'Recently added series, new seasons and the latest changes in MundoBL.',
    empty: 'Nothing new for now. Check back in a few days.',
    newSeriesTitle: 'Recently added series',
    newSeasonsTitle: 'New seasons',
    seasonLabel: 'Season',
    changelogTitle: 'Recent changes',
    watchHereTitle: 'Watch here',
  },
  watchableCarousel: {
    watchNow: 'Watch now',
    scrollPrev: 'Previous',
    scrollNext: 'Next',
  },
  notifications: {
    title: 'Notifications',
    subtitle: 'Your personal alerts on MundoBL.',
    label: 'Notifications',
    openTitle: 'Open notifications',
    empty: 'You have no notifications yet.',
    new: 'New',
    unread: 'unread',
    allRead: "You're all caught up",
    markRead: 'Mark as read',
    markAllRead: 'Mark all as read',
    delete: 'Delete',
    clearAll: 'Clear all',
    cleared: 'Notifications cleared.',
    loginRequired: 'Sign in to see your personal notifications.',
    filterAll: 'All ({count})',
    filterUnread: 'Unread ({count})',
    refresh: 'Refresh',
    emptyUnread: 'You have no unread notifications.',
    bucketToday: 'Today',
    bucketYesterday: 'Yesterday',
    bucketThisWeek: 'This week',
    bucketEarlier: 'Earlier',
    manage: 'Choose which alerts you get',
    muteSeries: 'Stop alerts for this series',
    mutedSeries: 'Done: no more alerts for that series.',
    muteFailed: 'We could not stop alerts for that series. Try again.',
    types: {
      airDay: 'Air day',
      seasonAdded: 'New season',
      episodeAvailable: 'New video',
      contentAdded: 'New content',
      reviewPublished: 'Review',
      newsPublished: 'News',
      commentThread: 'Reply',
      adminComment: 'Moderation',
      adminSuggestion: 'Suggestion',
      support: 'Support',
      communityReport: 'Report',
      yourRequest: 'Your request',
      yourSuggestion: 'Your suggestion',
      achievement: 'Achievement',
      teamTask: 'Team',
      test: 'Test',
      other: 'Notice',
    },
    reasons: {
      followedSeries: 'You get this because you follow this series (bell on).',
      staff: 'You get this because you are part of moderation.',
      yourActivity:
        'You get this because of something you posted or requested.',
      achievement: 'You get this because you unlocked an achievement.',
      team: 'You get this because of a team task.',
      other: 'General MundoBL notice.',
    },
  },
  notificationSettings: {
    whatTitle: 'Which alerts to get',
    whatHint: 'Applies to the bell and to browser push',
    seasonLabel: 'New seasons and videos',
    seasonDesc: 'When a series you follow adds a season or videos to watch',
    airDayLabel: 'Air day',
    airDayDesc: '"New episode today" for each series you follow, once a week',
    contentLabel: 'New content',
    contentDesc: 'Trailers, behind the scenes and links for series you follow',
    reviewLabel: 'Published reviews',
    reviewDesc: 'When someone publishes a review of a series you follow',
    commentReplyLabel: 'Replies to comments',
    commentReplyDesc: 'When someone replies in a thread you took part in',
    achievementsLabel: 'Achievements',
    achievementsDesc: 'When you unlock an achievement',
    followedSeriesHint:
      'The series you follow (bell on) are listed in your profile, where you can remove them.',
    followedSeriesLink: 'See the series I follow',
    adminTitle: 'Administration',
    adminHint: 'Moderation alerts and site-wide activity',
    adminCommentsLabel: 'Comments on the platform',
    adminCommentsDesc: 'Every public comment or reply from any user',
    saveFailed: 'We could not save the preference',
  },
  offline: {
    message: "You're offline. Some features may not work.",
  },
  cmdk: {
    placeholder: 'Search series, actors, directors, tags, glossary...',
    hintMinChars: 'Type at least 2 characters to search.',
    empty: 'No results.',
    groupSeries: 'Series',
    groupActors: 'Actors',
    groupDirectors: 'Directors',
    groupTags: 'Tags',
    groupGlossary: 'Glossary',
    navigate: 'Navigate',
    select: 'Select',
    close: 'Close',
  },
  bottomNav: {
    mainNavigation: 'Main navigation',
    catalog: 'Catalog',
    watching: 'Watching',
    feedback: 'Feedback',
    admin: 'Admin',
    loading: 'Loading',
    login: 'Sign in',
    logout: 'Sign out',
    settings: 'Settings',
    more: 'More',
    watch: 'Watch',
    profile: 'Profile',
    accentColor: 'Accent color',
    theme: 'Theme',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  settings: {
    title: 'Preferences',
    sectionAppearance: 'Appearance',
    sectionTypography: 'Typography',
    sectionDensity: 'Density',
    sectionLanguage: 'Language',
    sectionAccessibility: 'Accessibility',
    sectionDataPrivacy: 'Data & privacy',
    sectionSession: 'Session',
    themeLabel: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    skinLabel: 'Skin (visual atmosphere)',
    skinHint:
      'Only changes the visual atmosphere: colors, borders and shadows. It does not touch your light/dark mode or any other setting.',
    skinDefault: 'Default',
    skinDefaultDesc: "MundoBL's base palette, balanced and neutral.",
    skinPremium: 'Dark Obsidian',
    skinPremiumDesc: 'Obsidian and deep violet, with a premium finish.',
    skinSakura: 'Sakura',
    skinSakuraDesc: 'Ivory and cherry blossom pink; plum in dark mode.',
    skinMidnight: 'Midnight AMOLED',
    skinMidnightDesc: 'Pure contrast: true black in dark, white in light.',
    skinJournal: 'Retro Journal',
    skinJournalDesc: 'Parchment paper and bronze, with an editorial feel.',
    skinNeon: 'Neon Bangkok',
    skinNeonDesc: 'Electric city night: fuchsia and cyan.',
    accentLabel: 'Accent color',
    accentAuto: 'Auto',
    accentAutoHint:
      'Uses the accent suggested by the active skin. Pick a color to set your own.',
    accentResetCustom: 'Reset',
    toneLabel: 'Base tone',
    toneDefault: 'Default',
    toneWarm: 'Warm',
    toneCool: 'Cool',
    toneContrast: 'High contrast',
    shapeLabel: 'Shape',
    shapeHint: 'Corners of buttons, fields, cards and tags.',
    shapeRound: 'Rounded',
    shapeSoft: 'Soft',
    shapeSquare: 'Square',
    useSettingsPanelError:
      'useSettingsPanel must be used within SettingsPanelProvider',
    tabAppearance: 'Look',
    tabReading: 'Reading',
    tabAccount: 'Account',
    previewTitle: 'Preview',
    previewSeries: 'Your next series',
    previewType: 'Series',
    previewFree: 'Free here',
    previewCommunity: 'Community',
    previewAction: 'Mark episode',
    fontLabel: 'Font',
    fontSystem: 'System',
    fontSerif: 'Serif',
    fontMono: 'Monospaced',
    fontDyslexic: 'Dyslexia-friendly',
    scaleLabel: 'Text size',
    scaleSmall: 'Small',
    scaleMedium: 'Medium',
    scaleLarge: 'Large',
    scaleExtraLarge: 'Extra large',
    densityLabel: 'Density',
    densityCompact: 'Compact',
    densityComfortable: 'Comfortable',
    densitySpacious: 'Spacious',
    motionLabel: 'Animations',
    motionAuto: 'Auto (follows system)',
    motionReduce: 'Reduced',
    saverLabel: 'Save data',
    saverDescription:
      'Hides decorative backdrops and lowers image quality on limited connections.',
    saverOff: 'Off',
    saverOn: 'On',
    resetButton: 'Reset to defaults',
    resetConfirm: 'This will reset all your visual preferences.',
    clearCachesButton: 'Clear local cache',
    clearCachesDescription:
      'Removes browser-stored images and data. Does not log you out.',
    clearCachesSuccess: 'Local cache cleared.',
    resetSwButton: 'Reset service worker',
    resetSwDescription:
      'Unregisters the worker, clears caches and reloads. Useful if the app gets stuck after a deploy.',
    resetSwConfirm:
      'This will unregister the service worker and reload the page. Continue?',
    sectionNotifications: 'Notifications',
    openNotificationsCenterButton: 'Open notifications inbox',
    openNotificationsCenterHint:
      'Review your recent notifications and mark items as read.',
    pushLabel: 'Browser notifications',
    pushDescription:
      "Get browser notifications when there's news. We won't ask for permission unless you turn this on.",
    pushUnsupported: 'Your browser does not support push notifications.',
    pushDeniedHint:
      'You blocked notifications for this site. Enable them in your browser settings to turn them on.',
    closeOtherSessionsButton: 'Close other sessions',
    closeOtherSessionsDescription:
      'Sign out of any other sessions on other devices.',
    closeAllSessionsButton: 'Sign out of all devices',
    closeAllSessionsConfirm:
      'Sign out everywhere? You will need to sign in again.',
    deleteAccountButton: 'Delete my account',
    deleteAccountDescription:
      'Permanently deletes your account and personal data. Coming soon.',
    closeButton: 'Close',
    sectionPreferences: 'Preferences',
    defaultCommentPrivateLabel: 'Private notes by default',
    defaultCommentPrivateHint:
      'Your new comments will be marked as private when you write them.',
    spoilerFreeLabel: 'Spoiler-free mode',
    spoilerFreeHint:
      'Hide synopses of episodes you have not watched and reviews flagged with spoilers for series you have not finished.',
    startPageLabel: 'Start page when opening MundoBL',
    startPageHint:
      'Choose which page to open when visiting the main site URL while signed in.',
    startPageLanding: 'Landing / Overview page (default)',
    startPageWatching: 'Currently watching (/watching)',
    startPageCatalogo: 'Full catalog (/catalogo)',
    startPageVer: 'Watch free series here (/ver)',
    startPageEstrenos: 'Airing calendar (/estrenos)',
  },
  adminComments: {
    title: 'Public comments',
    subtitle: 'Moderation and editorial curation for community comments.',
    statsTotal: 'Total',
    statsReported: 'Reported',
    statsPage: 'On page',
    filterAll: 'All',
    filterSeries: 'Series',
    filterSeasons: 'Seasons',
    filterEpisodes: 'Episodes',
    filterAuthorAll: 'All users',
    filterAuthorActive: 'With active user',
    filterAuthorDeleted: 'Deleted user',
    searchPlaceholder: 'Search content...',
    reportedOnly: 'Reported only',
    columnUser: 'User',
    columnComment: 'Comment',
    columnAbout: 'About',
    columnDate: 'Date',
    columnActions: 'Actions',
    targetEpisode: 'Episode',
    targetSeason: 'Season',
    targetSeries: 'Series',
    targetSeriesFallback: 'Series',
    targetUnknown: 'No target',
    deletedUser: 'Deleted user',
    unnamedUser: 'Unnamed',
    edited: 'Edited',
    reportsSuffixOne: 'report',
    reportsSuffixMany: 'reports',
    actionView: 'View',
    actionIgnore: 'Ignore',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    dismissReportsTitle: 'Dismiss reports?',
    dismissReportsDescription:
      'Reports will be deleted and counter reset to zero',
    dismissReportsConfirm: 'Dismiss',
    cancel: 'Cancel',
    deleteTitle: 'Delete comment?',
    deleteDescription: 'This action cannot be undone',
    deleteConfirm: 'Delete',
    modalEditTitle: 'Edit comment',
    modalEditPlaceholder: 'Edit the comment...',
    save: 'Save',
    noReason: 'No reason',
    loadError: 'Error loading comments',
    deleteSuccess: 'Comment deleted',
    deleteError: 'Error deleting comment',
    dismissSuccess: 'Reports dismissed',
    dismissError: 'Error dismissing reports',
    editEmptyWarning: 'Content cannot be empty',
    editLengthWarning: 'Comment cannot exceed 2000 characters',
    editSuccess: 'Comment updated',
    editError: 'Error updating comment',
  },
  adminActors: {
    title: 'Actors Management',
    subtitle: 'Manage profile, merge and cleanup of catalog actors.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    statsSelected: 'Selected',
    newItem: 'New Actor',
    searchPlaceholder: 'Search by name, stage name or nationality...',
    mergeSelected: 'Merge selected',
    columnName: 'Name',
    columnStageName: 'Stage Name',
    columnNationality: 'Nationality',
    columnSeries: 'Series',
    columnActions: 'Actions',
    unnamed: 'Unnamed',
    emptyValue: '-',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Actor',
    modalEditTitle: 'Edit Actor',
    save: 'Save',
    cancel: 'Cancel',
    requiredName: 'Name is required',
    fieldName: 'Name',
    fieldStageName: 'Stage Name',
    fieldBirthDate: 'Birth Date',
    fieldNationality: 'Nationality',
    fieldImageUrl: 'Image URL',
    fieldBiography: 'Biography',
    fieldFunFacts: 'Fun Facts',
    hintName: 'Actor name',
    hintStageName: 'Stage name (optional)',
    hintNationality: 'Ex: Thailand, South Korea',
    hintImageUrl: 'Actor photo URL (optional)',
    hintBiography: 'Brief actor biography (optional)',
    hintFunFacts:
      'One fact per line or separated by ";". Shown on the public profile.',
    deleteTitle: 'Delete actor?',
    deleteDescription: 'Are you sure you want to delete this actor?',
    deleteBlockedDescription:
      'This actor has {count} participations. Unlink first.',
    mergeModalTitle: 'Merge Actors',
    mergeSelectSurvivor: 'Select which actor should survive:',
    mergeWarning:
      'The unselected actor will be deleted and all references will be moved to the surviving actor.',
    participationCount: '{count} participations',
    loadError: 'Error loading actors',
    saveCreateSuccess: 'Actor created successfully',
    saveUpdateSuccess: 'Actor updated successfully',
    saveError: 'Error saving actor',
    deleteSuccess: 'Actor deleted successfully',
    deleteError: 'Error deleting actor',
    mergeSuccess: 'Actors merged successfully',
    mergeError: 'Error merging actors',
  },
  adminDirectors: {
    title: 'Directors Management',
    subtitle: 'Manage profile, merge and cleanup of catalog directors.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    statsSelected: 'Selected',
    newItem: 'New Director',
    searchPlaceholder: 'Search by name or nationality...',
    mergeSelected: 'Merge selected',
    columnName: 'Name',
    columnNationality: 'Nationality',
    columnSeries: 'Series',
    columnActions: 'Actions',
    emptyValue: '-',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Director',
    modalEditTitle: 'Edit Director',
    save: 'Save',
    cancel: 'Cancel',
    requiredName: 'Name is required',
    fieldName: 'Name',
    fieldNationality: 'Nationality',
    fieldImageUrl: 'Image URL',
    fieldBiography: 'Biography',
    fieldAliases: 'Aliases / alternative names',
    fieldImdbUrl: 'IMDb URL',
    fieldMdlUrl: 'MyDramaList URL',
    fieldWikiUrl: 'Wikipedia URL',
    fieldBirthYear: 'Birth year',
    fieldAwards: 'Awards',
    hintName: 'Director name',
    hintNationality: 'Ex: Thailand, South Korea',
    hintImageUrl: 'Director photo URL (optional)',
    hintBiography: 'Brief director biography (optional)',
    hintAliases: 'Type each alias and press Enter or comma',
    hintImdbUrl: 'https://www.imdb.com/name/nm...',
    hintMdlUrl: 'https://mydramalist.com/people/...',
    hintWikiUrl: 'https://en.wikipedia.org/wiki/...',
    hintBirthYear: 'Ex: 1985',
    hintAwards: 'Type each award and press Enter or ; (semicolon)',
    invalidUrl: 'Invalid URL',
    deleteTitle: 'Delete director?',
    deleteDescription: 'Are you sure you want to delete this director?',
    deleteBlockedDescription: 'This director has {count} series. Unlink first.',
    mergeModalTitle: 'Merge Directors',
    mergeSelectSurvivor: 'Select which director should survive:',
    mergeWarning:
      'The unselected director will be deleted and all references will be moved to the surviving director.',
    seriesCount: '{count} series',
    loadError: 'Error loading directors',
    saveCreateSuccess: 'Director created successfully',
    saveUpdateSuccess: 'Director updated successfully',
    saveError: 'Error saving director',
    deleteSuccess: 'Director deleted successfully',
    deleteError: 'Error deleting director',
    mergeSuccess: 'Directors merged successfully',
    mergeError: 'Error merging directors',
  },
  adminTags: {
    title: 'Tags Management',
    subtitle: 'Create, correct and merge tags to keep a clean catalog.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    statsSelected: 'Selected',
    searchPlaceholder: 'Search tags by name or category...',
    newPlaceholder: 'New tag name (e.g. Enemy to Lovers)',
    create: 'Create Tag',
    mergeSelected: 'Merge selected',
    columnTag: 'Tag',
    columnCategory: 'Category',
    columnSeries: 'Series',
    columnActions: 'Actions',
    emptyCategory: 'No category',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalEditTitle: 'Edit Tag',
    modalMergeTitle: 'Merge Tags',
    save: 'Save',
    cancel: 'Cancel',
    fieldName: 'Name',
    requiredName: 'Name is required',
    hintName: 'Tag name',
    mergeSelectSurvivor: 'Select which tag should survive:',
    mergeWarning:
      'The unselected tag will be deleted and all series that had it will switch to the surviving tag.',
    seriesCount: '{count} series',
    deleteTitle: 'Delete tag?',
    deleteDescription: 'This will remove the tag from {count} series',
    createEmptyWarning: 'Type a tag name first',
    loadError: 'Error loading tags',
    createSuccess: 'Tag created successfully',
    createError: 'Error creating tag',
    updateSuccess: 'Tag updated successfully',
    updateError: 'Error updating tag',
    deleteSuccess: 'Tag deleted successfully',
    deleteError: 'Error deleting tag',
    mergeSuccess: 'Tags merged successfully',
    mergeError: 'Error merging tags',
  },
  adminChangelog: {
    title: 'Changelog Management',
    subtitle: 'Manage changelog entries shown in Novedades.',
    statsTotal: 'Total items',
    statsVersions: 'Versions',
    searchPlaceholder: 'Search by version, category or description...',
    addItem: 'Add item',
    columnVersion: 'Version',
    columnCategory: 'Category',
    columnBody: 'Description',
    columnActions: 'Actions',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalAddTitle: 'New changelog item',
    modalEditTitle: 'Edit item',
    fieldVersion: 'Version',
    fieldVersionHint:
      'Label or hash identifying this group of changes (e.g. "Next deploy", "v1.2.3", "137c773").',
    fieldVersionLabel: 'Friendly title (optional)',
    fieldVersionLabelHint:
      'Human-readable name shown to users instead of the hash. Editing it applies to every item in the same version.',
    fieldVersionLabelPlaceholder: 'e.g. "Content page and recommended sites"',
    fieldCategory: 'Category (optional)',
    fieldBody: 'Description',
    requiredVersion: 'Version is required',
    requiredBody: 'Description is required',
    save: 'Save',
    cancel: 'Cancel',
    deleteTitle: 'Delete item?',
    deleteDescription: 'This action cannot be undone.',
    loadError: 'Error loading changelog',
    aiPolish: 'Polish description',
    aiSuggestCategory: 'Suggest category',
    aiPolished: 'Description polished',
    aiCategorySuggested: 'Category suggested',
    aiCategoryNone: 'Could not suggest a category.',
    aiNeedBody: 'Write a description first.',
    aiError: 'AI assistant error',
    createSuccess: 'Item created successfully',
    createError: 'Error creating item',
    updateSuccess: 'Item updated successfully',
    updateError: 'Error updating item',
    deleteSuccess: 'Item deleted successfully',
    deleteError: 'Error deleting item',
    emptyCategory: 'No category',
    importFromFile: 'Import from CHANGELOG.md',
    importSuccess: 'Changelog imported successfully',
    importError: 'Error importing changelog',
  },
  adminProductionCompanies: {
    title: 'Production Companies Management',
    subtitle: 'Manage production companies and normalize catalog data.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    searchPlaceholder: 'Search by name or country...',
    newItem: 'New Company',
    columnName: 'Name',
    columnCountry: 'Country',
    columnSeries: 'Series',
    columnActions: 'Actions',
    emptyValue: '-',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Company',
    modalEditTitle: 'Edit Company',
    save: 'Save',
    cancel: 'Cancel',
    fieldName: 'Name',
    fieldCountry: 'Country',
    requiredName: 'Name is required',
    hintName: 'Company name',
    hintCountry: 'Company country (optional)',
    deleteTitle: 'Delete company?',
    deleteDescription: 'This will delete company "{name}"',
    loadError: 'Error loading companies',
    createSuccess: 'Company created successfully',
    updateSuccess: 'Company updated successfully',
    saveError: 'Error saving company',
    deleteSuccess: 'Company deleted successfully',
    deleteError: 'Error deleting company',
  },
  adminUniverses: {
    title: 'Universes Management',
    subtitle: 'Manage story universes and their relation to series.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    searchPlaceholder: 'Search by name or description...',
    newItem: 'New Universe',
    columnName: 'Name',
    columnDescription: 'Description',
    columnSeries: 'Series',
    columnActions: 'Actions',
    emptyValue: '-',
    seriesCount: '{count} series',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Universe',
    modalEditTitle: 'Edit Universe',
    save: 'Save',
    cancel: 'Cancel',
    fieldName: 'Name',
    fieldDescription: 'Description',
    fieldImageUrl: 'Image URL',
    requiredName: 'Name is required',
    hintName: 'Ex: 2 Moons Universe',
    hintDescription: 'Universe description (optional)',
    hintImageUrl: 'Universe image URL (optional)',
    deleteTitle: 'Delete universe?',
    deleteDescription: 'Are you sure you want to delete this universe?',
    deleteBlockedDescription: 'This universe has {count} series. Unlink first.',
    loadError: 'Error loading universes',
    createSuccess: 'Universe created successfully',
    updateSuccess: 'Universe updated successfully',
    saveError: 'Error saving universe',
    deleteSuccess: 'Universe deleted successfully',
    deleteError: 'Error deleting universe',
  },
  adminLanguages: {
    title: 'Languages Management',
    subtitle: 'Manage original languages and dubbing options in the catalog.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    searchPlaceholder: 'Search by name or code...',
    newItem: 'New Language',
    columnName: 'Language',
    columnCode: 'Code',
    columnSeries: 'Series',
    columnDubbings: 'Dubbings',
    columnActions: 'Actions',
    emptyValue: '-',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Language',
    modalEditTitle: 'Edit Language',
    save: 'Save',
    cancel: 'Cancel',
    fieldName: 'Name',
    fieldCode: 'Code',
    requiredName: 'Name is required',
    hintName: 'Language name (e.g. Korean)',
    hintCode: 'ISO code (e.g. ko, th, ja)',
    deleteTitle: 'Delete language?',
    deleteDescription: 'This will delete language "{name}"',
    loadError: 'Error loading languages',
    createSuccess: 'Language created successfully',
    updateSuccess: 'Language updated successfully',
    saveError: 'Error saving language',
    deleteSuccess: 'Language deleted successfully',
    deleteError: 'Error deleting language',
  },
  adminSites: {
    title: 'Sites Management',
    subtitle: 'Manage the directory of recommended sites of interest.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    searchPlaceholder: 'Search by name, category or description...',
    newItem: 'New Site',
    newItemShort: 'New',
    columnName: 'Name',
    columnCategory: 'Category',
    columnLanguage: 'Language',
    columnDescription: 'Description',
    columnOrder: 'Order',
    columnActions: 'Actions',
    emptyValue: '-',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Site',
    modalEditTitle: 'Edit Site',
    save: 'Save',
    cancel: 'Cancel',
    fieldName: 'Name',
    fieldUrl: 'URL',
    fieldDescription: 'Description',
    fieldCategory: 'Category',
    fieldLanguage: 'Language',
    fieldImageUrl: 'Image URL',
    fieldOrder: 'Order',
    requiredName: 'Name is required',
    requiredUrl: 'URL is required',
    invalidUrl: 'Enter a valid URL',
    hintName: 'Site name',
    hintUrl: 'https://example.com',
    hintDescription: 'Brief description of the site',
    hintCategory: 'Select category',
    hintLanguage: 'Site language',
    hintImageUrl: 'https://example.com/logo.png',
    deleteTitle: 'Delete site?',
    deleteDescription: 'This will delete "{name}"',
    loadError: 'Error loading sites',
    createSuccess: 'Site created successfully',
    updateSuccess: 'Site updated successfully',
    saveError: 'Error saving site',
    deleteSuccess: 'Site deleted successfully',
    deleteError: 'Error deleting site',
  },
  adminPlatforms: {
    title: 'Platforms',
    subtitle: '/plataformas guide: prices, official source and review date',
    statsTotal: 'Total',
    statsVisible: 'Visible',
    searchPlaceholder: 'Search platform...',
    newItem: 'New platform',
    newItemShort: 'New',
    columnName: 'Platform',
    columnPrices: 'Prices',
    columnReviewed: 'Reviewed',
    columnVisible: 'Visible',
    columnOrder: 'Order',
    columnActions: 'Actions',
    visibleYes: 'Yes',
    visibleNo: 'Hidden',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New platform',
    modalEditTitle: 'Edit platform',
    save: 'Save',
    cancel: 'Cancel',
    fieldName: 'Name',
    fieldSlug: 'Identifier',
    hintSlug: 'Lowercase letters, numbers and hyphens. E.g. gagaoolala',
    fieldSourceUrl: 'Official pricing page',
    hintSourceUrl: 'https only. Shown to the public as the source.',
    fieldReviewedOn: 'Reviewed on',
    hintReviewedOn: 'Date you checked the price on the official page.',
    fieldCountry: 'Price region',
    countryGlobal: 'Global',
    countryAr: 'Argentina',
    fieldDescriptionKey: 'Translated description',
    hintDescriptionKey:
      'If set, it shows in all 10 languages and replaces the free text.',
    fieldDescription: 'Free description',
    fieldPricingStatus: 'Price status',
    hintPricingStatus:
      'If you could not confirm the price on the official page, use "Check on the platform". Never enter an estimated amount.',
    statusObserved: 'Verified price',
    statusConsult: 'Check on the platform',
    fieldPlanName: 'Plan',
    fieldPlanAmount: 'Amount',
    fieldPlanCurrency: 'Currency',
    fieldPlanMonths: 'Months',
    addPlan: 'Add plan',
    removePlan: 'Remove plan',
    planSummary: '{name}: {currency} {amount} / {months} mo',
    fieldOrder: 'Order',
    fieldActive: 'Visible on /plataformas',
    errorName: 'Name is required (max. 80 characters)',
    errorSlug: 'Invalid identifier: use lowercase letters, numbers and hyphens',
    errorSourceUrl: 'The source must be an https URL',
    errorReviewedOn: 'Invalid date: use YYYY-MM-DD',
    errorCountry: 'Invalid region',
    errorDescriptionKey: 'Invalid translated description',
    errorPricingStatus: 'Invalid price status',
    errorPlans:
      'Check the plans: a verified price needs at least one complete plan (max. 12)',
    errorSlugTaken: 'A platform with that identifier already exists',
    errorNotFound: 'The platform no longer exists',
    deleteTitle: 'Delete platform?',
    deleteDescription: 'This will remove "{name}" from /plataformas',
    loadError: 'Could not load platforms',
    createSuccess: 'Platform created',
    updateSuccess: 'Platform updated',
    saveError: 'Could not save the platform',
    deleteSuccess: 'Platform deleted',
    deleteError: 'Could not delete the platform',
  },
  adminAnnouncements: {
    title: 'Announcements',
    subtitle: 'Banner messages shown when entering certain pages of the app.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    searchPlaceholder: 'Search by title...',
    newItem: 'New Announcement',
    newItemShort: 'New',
    columnTitle: 'Title',
    columnSurface: 'Surface',
    columnTone: 'Tone',
    columnAudience: 'Audience',
    columnPages: 'Pages',
    columnStatus: 'Status',
    columnActions: 'Actions',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    modalNewTitle: 'New Announcement',
    modalEditTitle: 'Edit Announcement',
    save: 'Save',
    cancel: 'Cancel',
    fieldTitle: 'Title',
    fieldBody: 'Message',
    fieldTone: 'Tone',
    fieldSurface: 'Surface',
    fieldTemplate: 'Template',
    fieldAudience: 'Audience',
    fieldRecipients: 'Recipients',
    fieldPages: 'Pages where it appears',
    fieldSchedule: 'Active window (optional)',
    fieldLink: 'Link (optional)',
    fieldLinkLabel: 'Link text',
    fieldDismissible: 'Can be dismissed',
    fieldActive: 'Published',
    requiredTitle: 'Title is required',
    requiredBody: 'Message is required',
    requiredPages: 'Pick at least one page',
    requiredRecipients: 'Pick at least one recipient',
    hintTitle: 'Short title for the announcement',
    hintUserName:
      "You can use {userName} in the title or body — it's replaced with the first name of whoever sees it.",
    hintLink: 'https://example.com or /a-route',
    hintLinkLabel: 'E.g. Learn more',
    recipientsPlaceholder: 'Search by name or email...',
    previewLabel: 'Preview',
    deleteTitle: 'Delete announcement?',
    deleteDescription: 'This will delete "{title}"',
    loadError: 'Error loading announcements',
    createSuccess: 'Announcement created successfully',
    updateSuccess: 'Announcement updated successfully',
    saveError: 'Error saving announcement',
    deleteSuccess: 'Announcement deleted successfully',
    deleteError: 'Error deleting announcement',
    toneInfo: 'Info',
    toneSuccess: 'Success',
    toneWarning: 'Warning',
    tonePromo: 'Promo',
    audienceEveryone: 'Everyone',
    audienceMembers: 'Members',
    audienceNotificationsEnabled: 'With notifications enabled',
    audienceSpecificUsers: 'Specific users',
    statusDraft: 'Draft',
    statusScheduled: 'Scheduled',
    statusActive: 'Active',
    statusExpired: 'Expired',
  },
  adminUsers: {
    title: 'User Management',
    subtitle: 'Manage users, roles and blocked IPs.',
    statsTotal: 'Total users',
    statsBanned: 'Banned',
    statsIps: 'Blocked IPs',
    searchPlaceholder: 'Search by name or email...',
    sectionUsers: 'Users',
    sectionBannedIps: 'Blocked IPs',
    columnUser: 'User',
    columnRole: 'Role',
    columnCreatedAt: 'Registered',
    columnActions: 'Actions',
    columnIp: 'IP',
    columnReason: 'Reason',
    columnDate: 'Date',
    tagBanned: 'Banned',
    actionBan: 'Ban',
    actionUnban: 'Unban',
    actionUnblockIp: 'Unblock',
    banTitle: 'Ban user?',
    banDescription: 'The user will not be able to access the site',
    unbanTitle: 'Unban user?',
    unbanDescription: 'The user will be able to access again',
    roleAdmin: 'Administrator',
    roleModerator: 'Moderator',
    roleCollaborator: 'External collaborator',
    roleVisitor: 'Visitor',
    filterAllRoles: 'All roles',
    filterOnlyAdmins: 'Only administrators',
    filterOnlyModerators: 'Only moderators',
    filterOnlyCollaborators: 'Only external collaborators',
    filterOnlyVisitors: 'Only visitors',
    ipPlaceholder: 'IP (e.g. 192.168.1.1)',
    ipReasonPlaceholder: 'Reason (optional)',
    ipBlockButton: 'Block',
    ipMissingWarning: 'Enter an IP address',
    ipBlockSuccess: 'IP blocked',
    ipBlockError: 'Error blocking IP',
    ipUnblockSuccess: 'IP unblocked',
    ipUnblockError: 'Error unblocking IP',
    loadError: 'Error loading users',
    roleUpdateSuccess: 'Role updated',
    roleUpdateError: 'Error changing role',
    banSuccess: 'User banned',
    unbanSuccess: 'User unbanned',
    banError: 'Error banning user',
  },
  adminColaborador: {
    filterAllStatuses: 'All statuses',
    filterAllCountries: 'All countries',
    statusVisible: 'Published on /ver',
    statusHidden: 'Hidden by an admin',
    statusPending: 'Under review',
    statusRejected: 'Rejected',
    statsSectionTitle: 'Stats for your contributions',
    statsWatching: 'Currently watching',
    statsWatched: 'Completed views',
    statsFavorites: 'Favorites',
    statsComments: 'Comments',
    statsReviews: 'Reviews',
    statsSubscriptions: 'Subscribers',
    notificationsSectionTitle: 'Notifications about your contributions',
  },
  adminContent: {
    title: 'Content Management',
    subtitle: 'Manage embeddable videos for series and catalog.',
    statsTotal: 'Total',
    statsFiltered: 'Filtered',
    statsDuplicates: 'Duplicates',
    searchPlaceholder: 'Search by title, channel or series...',
    newItem: 'New Content',
    newItemShort: 'New',
    actionImport: 'Import Channel',
    actionImportShort: 'Import',
    actionShowDuplicates: 'Duplicates ({count})',
    columnTitle: 'Title',
    columnPlatform: 'Platform',
    columnCategory: 'Category',
    columnSeries: 'Series',
    columnFeatured: 'Feat.',
    columnActions: 'Actions',
    tagDuplicate: 'Duplicate',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    deleteTitle: 'Delete this content?',
    cancel: 'Cancel',
    modalNewTitle: 'New Content',
    modalEditTitle: 'Edit Content',
    save: 'Save',
    fieldTitle: 'Title',
    fieldUrl: 'URL',
    fieldPlatform: 'Platform',
    fieldCategory: 'Category',
    fieldDescription: 'Description',
    fieldLanguage: 'Language',
    fieldThumbnailUrl: 'Thumbnail URL',
    thumbnailHint: 'Auto-generated for YouTube when URL is entered',
    fieldChannelName: 'Channel / Creator',
    fieldChannelUrl: 'Channel URL',
    fieldSeries: 'Related series (optional)',
    fieldOfficial: 'Official',
    fieldFeatured: 'Featured',
    fieldOrder: 'Order',
    requiredTitle: 'Title is required',
    requiredUrl: 'URL is required',
    requiredPlatform: 'Platform is required',
    invalidUrl: 'Enter a valid URL',
    hintTitle: 'Content title',
    hintUrl: 'https://www.youtube.com/watch?v=...',
    hintThumbnailUrl: 'https://...',
    hintChannelName: 'Channel name',
    hintChannelUrl: 'https://...',
    hintSeries: 'Search series...',
    previewButton: 'Preview embed',
    previewWarning: 'Enter a URL and platform to preview',
    loadError: 'Error loading content',
    createSuccess: 'Content created',
    updateSuccess: 'Content updated',
    saveError: 'Error saving content',
    deleteSuccess: 'Content deleted',
    deleteError: 'Error deleting content',
  },
  adminLogs: {
    title: 'Access Logs',
    subtitle: 'System access and action log.',
    statsTotal: 'Total logs',
    statsTotalUsers: 'Registered users',
    statsTopEndpoints: 'Top paths',
    statsActions: 'By action',
    filterActionPlaceholder: 'Action',
    filterUserPlaceholder: 'User',
    filterIpPlaceholder: 'Search IP',
    filterPathPlaceholder: 'Search path',
    actionRefresh: 'Refresh',
    actionCleanScanners: 'Clean scanners',
    actionCleanOld: 'Clean logs...',
    cleanModalTitle: 'Clean old logs',
    cleanModalDaysLabel: 'Delete logs older than N days',
    cleanModalConfirmText:
      'All logs older than {days} days will be deleted. This action cannot be undone.',
    cleanModalOk: 'Delete',
    cleanModalCancel: 'Cancel',
    anonymous: 'Anonymous',
    loadingText: 'Loading...',
    emptyText: 'No results',
    columnDate: 'Date',
    columnUser: 'User',
    columnAction: 'Action',
    columnPath: 'Path',
    columnIp: 'IP',
    columnUserAgent: 'User Agent',
    columnCount: 'Count',
    paginationPrev: 'Previous',
    paginationNext: 'Next',
    pageInfo: '{page} / {total}',
    showTotal: '{total} logs',
    loadError: 'Error loading logs',
    cleanError: 'Error cleaning logs',
    cleanScannersError: 'Error cleaning scanner logs',
    filterByUserTooltip: 'Filter by this user',
    filterByActionTooltip: 'Filter by this action',
    filterByPathTooltip: 'Filter by this path',
    filterByIpTooltip: 'Filter by this IP',
    cleanModalDaysAddon: 'days',
  },
  seriesForm: {
    headerCreate: 'New Series/Movie',
    headerEdit: 'Edit Series/Movie',
    favoriteButton: 'Favorite',
    addFavoriteButton: 'Add to Favorites',
    cancelButton: 'Cancel',
    unsavedTitle: 'Unsaved changes',
    unsavedContent:
      'If you leave now, you will lose unsaved changes. Do you want to continue?',
    unsavedOk: 'Leave without saving',
    unsavedCancel: 'Keep editing',
    sectionBasic: 'Basic Information',
    sectionFeatured: 'Editorial curation',
    fieldFeatured: 'Feature this series on the catalog',
    helpFeatured:
      'Shows up in the "Featured" filter on /catalog, visible to every visitor — unlike favorites, which are personal to each user.',
    fieldFeaturedOrder: 'Order (lower = first)',
    sectionCast: 'Cast',
    sectionDirectors: 'Directors',
    sectionWatchLinks: 'Where to Watch',
    sectionRelated: 'Related Series',
    sectionContent: 'Related Content',
    fieldTitle: 'Title',
    fieldOriginalTitle: 'Original Title',
    fieldType: 'Type',
    fieldCountry: 'Country',
    fieldYear: 'Year',
    fieldDurationMinutes: 'Duration',
    fieldDurationPerEpisode: 'Duration per episode',
    durationMinutesUnit: 'min',
    fieldUniverse: 'Universe (optional)',
    universeMain: 'Main story and cover',
    universeMainHelp:
      'Selecting this replaces the previous main story of the universe.',
    fieldBasedOn: 'Based on',
    fieldFormat: 'Screen Format',
    fieldProduction: 'Production Company',
    fieldLanguage: 'Original Language',
    fieldGenres: 'Genre',
    fieldSynopsis: 'Synopsis',
    fieldReview: 'Editorial review',
    fieldSoundtrack: 'Soundtrack (OST)',
    fieldRating: 'Overall Rating (1-10)',
    fieldObservations: 'Observations',
    fieldTags: 'Tags',
    fieldImage: 'Image / Cover',
    fieldImagePosition: 'Image position in catalog',
    typeOption_serie: 'Series',
    typeOption_pelicula: 'Movie',
    typeOption_corto: 'Short Film',
    typeOption_especial: 'Special',
    typeOption_anime: 'Anime',
    typeOption_reality: 'Reality',
    formatOption_regular: 'Regular (Horizontal)',
    formatOption_vertical: 'Vertical (Mobile)',
    requiredTitle: 'Title is required',
    requiredType: 'Select a type',
    requiredFormat: 'Select a format',
    requiredSeasonNumber: 'Number required',
    helpBasedOn:
      'Choose one option or enter your own. Existing values are preserved.',
    helpProduction: 'Type to search or create a new production company',
    helpLanguage: 'Type to search or create a new language',
    helpGenres:
      'Type and press Enter to create genres. E.g. Drama, Romance, Comedy',
    helpTags:
      'Type and press Enter to create tags. E.g. Enemy to Lovers, School',
    helpImage: 'Paste a URL or upload a file from your computer',
    helpImagePosition: 'Select which part of the image is shown in cards',
    helpRelated:
      'Search by title to link series that share characters or story',
    hintTitle: 'E.g. 2 Moons',
    hintOriginalTitle: 'Title in original language',
    hintCountry: 'Select a country',
    hintUniverse: 'Belongs to a universe/franchise?',
    hintBasedOn: 'E.g. Novel, Book, Webtoon',
    hintProduction: 'E.g. GMMTV',
    hintLanguage: 'E.g. Thai',
    hintGenres: 'Add genres like Drama, Romance, etc.',
    hintSynopsis: 'Brief description of the series/movie',
    hintSoundtrack: 'Composer or OST information',
    hintRating: '8',
    hintObservations: 'Personal notes, comments, etc.',
    hintTags: 'Add tags like Enemy to Lovers, School, etc.',
    hintImage: 'https://example.com/image.jpg',
    hintActorName: 'Actor name',
    hintCharacter: 'Character',
    hintDirectorName: 'Director name',
    hintPairingGroup: 'Pair',
    hintWatchUrl: 'Content URL',
    hintRelatedSeries: 'Search and select related series...',
    castAlertTitle: 'Main series cast',
    castAlertDescription:
      'This is the cast that appears across all seasons. To add season-specific cast, use the Edit button next to each season below.',
    castPairingHint:
      'To pair characters, assign the same number in Pair (e.g. 1 and 1 = first pair)',
    fieldActorName: 'Actor',
    fieldCharacter: 'Character',
    fieldIsMain: 'Main',
    fieldPairingGroup: 'Pair',
    addActorButton: 'Add Actor',
    addDirectorButton: 'Add Director',
    fieldPlatform: 'Platform',
    fieldWatchUrl: 'URL',
    fieldOfficial: 'Official',
    addPlatformButton: 'Add Platform',
    seasonAlertTitle: 'Basic season information',
    seasonAlertEdit:
      'Use the Edit button next to each season to add specific cast, synopsis, episodes, comments and ratings.',
    seasonAlertCreate:
      'Save the series first, then you can edit each season in detail to add cast, synopsis, episodes, etc.',
    fieldSeasonNumber: 'Season',
    fieldEpisodeCount: 'Episodes',
    editSeasonButton: 'Edit',
    addSeasonButton: 'Add Season',
    relatedSearching: 'Searching...',
    relatedEmpty: 'Type to search',
    createButton: 'Create Series',
    saveButton: 'Save Changes',
    universeModalTitle: 'Create new universe',
    universeCreateButton: 'Create',
    universeCancelButton: 'Cancel',
    universeNamePlaceholder: 'Universe name',
    universeDescriptionPlaceholder: 'Description (optional)',
    createNewUniverseTitle: 'Create new universe',
    createSuccess: 'Series created successfully',
    updateSuccess: 'Series updated successfully',
    saveError: 'Error saving series',
    draftAvailable: 'You have a draft to recover',
    draftLocal:
      'Stored in this browser for this account. Not shared across devices.',
    draftRestore: 'Recover',
    draftDiscard: 'Discard draft',
    draftError: 'Could not save the draft in this browser.',
    draftSaved: 'Draft saved in this browser',
    existingWatchable:
      'This series is already available to watch. Compare your entry to add it to the curated catalog.',
    existingCatalog:
      'This series already exists. Compare before replacing its information.',
    openExisting: 'Open existing entry',
    compareTitle: 'Compare data',
    curateSave: 'Save to existing entry',
    compareSelectAll: 'Select all changes',
    compareHelp:
      'Choose which fields to replace with your entry. Other fields keep their current values.',
    comparePreserve:
      'Added to the curated catalog. Episodes, links and tracking are preserved. Your new seasons, links and content are added to existing ones.',
    compareField: 'Field',
    compareCurrent: 'Existing entry',
    compareYours: 'Your entry',
    curationAirDays: 'Airing days',
    curationPrivate: 'Private notes',
    curationDubbing: 'Dubbing',
    editConflict:
      'This entry changed since you opened it. Reload the page so you do not overwrite those changes.',
    uploadSuccess: 'Image uploaded successfully',
    uploadError: 'Error uploading image',
    uploadingLabel: 'Uploading...',
    uploadButton: 'Upload',
    favoriteAdded: 'Added to favorites',
    favoriteRemoved: 'Removed from favorites',
    favoriteError: 'Error updating favorite',
    universeCreated: 'Universe "{name}" created',
    universeCreateError: 'Error creating universe',
  },
  seasonForm: {
    headerTitle: 'Edit Season {number}',
    backButton: 'Back to {title}',
    cancelButton: 'Cancel',
    sectionBasic: 'Basic Season Information',
    sectionCast: 'Season Cast',
    castDescription:
      'Add actors specific to this season. The main series cast is shown automatically.',
    fieldSeasonNumber: 'Season Number',
    requiredSeasonNumber: 'Required',
    fieldTitle: 'Title (optional)',
    fieldEpisodeCount: 'Episode Count',
    fieldYear: 'Year',
    fieldSynopsis: 'Season Synopsis',
    fieldObservations: 'Observations',
    fieldImage: 'Season Image',
    helpImage: 'Paste a URL or upload a file from your computer',
    hintImage: 'https://example.com/season-image.jpg',
    hintTitle: 'E.g. The Beginning',
    hintEpisodeCount: '12',
    hintSynopsis: 'Description of what happens in this season...',
    hintObservations: 'Personal notes about this season...',
    hintActorName: 'Actor name',
    hintCharacter: 'Character',
    fieldIsMain: 'Main',
    requiredActorName: 'Name required',
    addActorButton: 'Add Actor to this Season',
    saveButton: 'Save Changes',
    viewSeriesButton: 'View Series',
    uploadButton: 'Upload',
    uploadingLabel: 'Uploading...',
    updateSuccess: 'Season updated successfully',
    saveError: 'Error saving season',
    uploadSuccess: 'Image uploaded successfully',
    uploadError: 'Error uploading image',
  },
  catalogo: {
    searchPlaceholder: 'Search by title, country or type...',
    filtersButton: 'Filters',
    alphaFilterTooltip: 'Alphabetical filter',
    titlesCount: '{n} titles',
    filteredCount: '{from} of {total}',
    filterCountry: 'Country',
    filterType: 'Type',
    filterStatus: 'Status',
    filterFavorites: 'Favorites',
    filterTags: 'Tags',
    filterMinRating: 'Min. Rating',
    filterFrom: 'From',
    filterTo: 'To',
    filterClear: 'Clear',
    statusWatched: 'Watched',
    statusUnwatched: 'Unwatched',
    favoritesOnly: 'Favorites',
    universeTitles: '{n} titles',
    universeExpand: 'View series',
    filteringBy: 'Filtering by:',
    filterCountryLabel: 'Country: {value}',
    filterTypeLabel: 'Type: {value}',
    filterFormatLabel: 'Format: {value}',
    filterGenreLabel: 'Genre: {value}',
    filterLanguageLabel: 'Language: {value}',
    filterProductionLabel: 'Studio: {value}',
    filterDirectorLabel: 'Director: {value}',
    filterActorLabel: 'Actor: {value}',
    filterYearLabel: 'Year: {year}',
    filterTagLabel: 'Tag: {name}',
    drawerTitle: 'Filters',
    addFavorite: 'Add to favorites',
    removeFavorite: 'Remove from favorites',
    viewDetail: 'View details',
    watchedTag: 'Watched',
    newButton: 'New',
    emptyFiltered: 'No series found with these filters',
    emptyCatalog: 'No series in the catalog',
    clearAllFilters: 'Clear all filters',
    paginationTotal: '{from}-{to} of {total}',
    favoriteAdded: 'Added to favorites',
    favoriteRemoved: 'Removed from favorites',
    favoriteError: 'Error updating favorite',
    moreInfo: '+ info',
    hideInfo: 'Hide info',
    infoSeasons: 'Seasons',
    infoEpisodes: 'Episodes',
    infoRuntime: 'Approx hours',
    infoActors: 'Actors',
    infoNoActors: 'No actors loaded',
    infoUnknown: 'Unknown',
    sortLabel: 'Sort',
    sortAZ: 'A-Z',
    sortZA: 'Z-A',
    sortYearNew: 'Newest first',
    sortYearOld: 'Oldest first',
    sortRatingDesc: 'Best rated',
    quickFilterFeatured: 'Featured',
    pageTitle: 'Catalog',
    pageSubtitle:
      "Every series we track. Log which episode you're on, even if you watch it somewhere else.",
    quickFiltersLabel: 'Quick filters',
    quickFilterWatchable: 'Watch here',
    quickFilterPopular: 'Popular',
    quickFilterRecent: 'Recent releases',
    quickFilterTrend: 'Trending',
    watchHere: 'Watch here',
  },
  quickPreview: {
    loadError: 'We could not load the synopsis.',
    open: 'Quick view',
    close: 'Close',
    synopsis: 'Synopsis',
    noSynopsis: 'No synopsis available',
    moreInfo: 'More info',
    fullDetail: 'Full details',
    watchNow: 'Watch now',
    genres: 'Genres',
    tags: 'Tags',
    cast: 'Cast',
    directors: 'Directors',
    platforms: 'Platforms',
    universe: 'Universe',
    seasons: 'Seasons',
    episodes: 'Episodes',
    runtime: 'Runtime',
    year: 'Year',
    country: 'Country',
    type: 'Type',
    rating: 'Rating',
    language: 'Language',
    company: 'Studio',
    character: 'Character',
    hoverHint: 'Hover a card to see more',
  },
  catalogCarousel: {
    viewToggleLabel: 'Carousel view',
    configureButton: 'Configure categories',
    drawerTitle: 'Carousel categories',
    drawerHint:
      'Choose which categories to show and in what order. Drag to reorder.',
    resetButton: 'Reset',
    dragHandleAria: 'Drag to reorder',
    scrollPrev: 'Previous',
    scrollNext: 'Next',
    categoryRecentlyAdded: 'Recently added',
    categoryTopRated: 'Top rated',
    categoryFranchises: 'Franchises',
    categoryThailand: 'Thailand',
    categoryKorea: 'South Korea',
    categoryJapan: 'Japan',
    categoryMovies: 'Movies',
    categoryFavorites: 'Favorites',
  },
  landing: {
    exploreCatalog: 'Explore the catalog',
    signIn: 'Sign In',
    description:
      'Watch full episodes for free from official channels, track which episode you are on, rate your favorites, and share spoiler-free reviews.',
    goToProfile: 'My Profile',
    heroBadge: 'Catalog · Official Streaming · Tracking & Community',
    ctaPrimary: 'Go to my tracker',
    ctaGoWatching: 'Go to my series',
    heroChipTracking: 'Track your progress',
    heroChipLanguages: '10 languages',
    statSeries: 'series in catalog',
    statViews: 'times watched',
    statComments: 'comments',
    statReviews: 'published reviews',
    statEpisodesWeek: 'episodes marked this week',
    statEpisodesTotal: 'episodes marked',
    statUsersFollowing: 'tracking series right now',
    howTitle: 'How it works',
    how1Title: 'Find the series',
    how1Desc: 'It is in the catalog, with its page, seasons and episodes.',
    how2Title: 'Mark the episode you are on',
    how2Desc:
      'One tap and it is saved. The series moves to "watching" on its own.',
    how3Title: 'Come back when the next one drops',
    how3Desc:
      'Your list is waiting with what is left and the day each episode airs.',
    novedadesEyebrow: "What's new",
    novedadesSubtitle:
      'The latest improvements designed so you can enjoy and share your series like never before.',
    novedadAiTag: 'New',
    novedadAiTitle: 'AI assistant in your reviews',
    novedadAiDesc:
      'Polish writing, suggest title, translate to other languages and detect spoilers in one click. Free via Gemini.',
    novedadReviewsTag: 'Released',
    novedadReviewsTitle: 'Long reviews with verdict',
    novedadReviewsDesc:
      'Write structured reviews with sub-ratings for plot, chemistry, OST and casting. Helpful/not helpful votes included.',
    novedadSpoilerTag: 'Safe mode',
    novedadSpoilerTitle: 'Spoiler-free mode',
    novedadSpoilerDesc:
      'Enable the toggle and hide synopses of unwatched episodes and reviews flagged with spoilers for series you have not finished.',
    novedadNotesTag: 'Private',
    novedadNotesTitle: 'Private episode notes',
    novedadNotesDesc:
      'Jot down your reactions and moments to revisit, only you can read them. Perfect for remembering that scene.',
    novedadI18nTag: 'Multi-language',
    novedadI18nTitle: '10 languages supported',
    novedadI18nDesc:
      'Spanish, English, Italian, German, French, Japanese, Korean, Simplified/Traditional Chinese and Thai.',
    novedadVotesTag: 'Community',
    novedadVotesTitle: 'Helpful / not helpful votes',
    novedadVotesDesc:
      'Top-rated reviews surface first and the staff can feature one per series as the official recommendation.',
    latestSeriesTitle: 'Recently added series',
    latestSeriesCta: 'See all updates',
    latestSeriesThisWeek: '{n} new series this week',
    reviewSpotlightEyebrow: 'From the community',
    reviewSpotlightTitle: 'A review we recommend',
    featuresTitle: 'What can you do?',
    featureCatalogTitle: 'Full catalog',
    featureCatalogDesc:
      'Browse hundreds of series organized by genre, country, year and content type.',
    featureRatingsTitle: 'Category ratings',
    featureRatingsDesc:
      'Rate each series on plot, acting, OST and more. Keep your own personal score.',
    featureTrackingTitle: 'Episode tracking',
    featureTrackingDesc:
      'Log your progress episode by episode. Always know where you left off.',
    featureCommentsTitle: 'Comments & reviews',
    featureCommentsDesc:
      'Leave your thoughts on a series, season or episode. Publish publicly or keep it private.',
    featureFavoritesTitle: 'Favorites',
    featureFavoritesDesc:
      'Build your favorites list to come back to your most loved series anytime.',
    featureStatsTitle: 'Personal stats',
    featureStatsDesc:
      'Discover how many hours you have watched, your favorite genres and your activity streaks.',
    footerCtaText: 'Start exploring the catalog now.',

    trackerEyebrow: 'Your Personal Space',
    trackerTitle: 'Keep track of what you watch, at your own pace',
    trackerSubtitle:
      'Your progress, notes, and favorite moments in one place, clutter-free and spoiler-free.',
    trackerFeature1Title: 'Episode-by-episode tracking',
    trackerFeature1Desc:
      'Log each watched episode with a single click and pick up right where you left off on any device.',
    trackerFeature2Title: 'Spoiler-free safe mode',
    trackerFeature2Desc:
      'Hide synopsis of future episodes and spoiler reviews for series you have not completed.',
    trackerFeature3Title: 'Private diary & timestamped notes',
    trackerFeature3Desc:
      'Jot down reactions and timestamps for your favorite scenes. Completely private to you.',
    trackerCta: 'Start tracking my series',
    trackerMockSeries: 'KinnPorsche The Series',
    trackerMockStatus: 'Watching',
    trackerMockProgress: 'Episode 7 of 14 · 50%',
    trackerMockSpoiler: 'Anti-Spoiler filter active',
    trackerMockNoteTitle: 'Private note · Ep. 7 (24:15)',
    trackerMockNoteText:
      '“The scene in the bunker completely shifts their dynamic. Must rewatch.”',

    glossaryEyebrow: 'Culture & Language',
    glossaryTitle: 'Understand the nuances behind every story',
    glossarySubtitle:
      'Asian BL is full of unique cultural codes: honorifics, romantic slang, and traditions that deserve to be understood.',
    glossaryTermOfTheDay: 'Featured term',
    glossaryQuizCardTitle: 'How well do you know BL culture & tropes?',
    glossaryQuizCardDesc:
      'Test your knowledge on honorifics, classic dynamics, and subtle tropes in a quick challenge.',
    glossaryQuizCardCta: 'Take the Mini-Quiz',
    glossaryExploreCta: 'Explore full glossary',

    ecosystemEyebrow: 'Open Community',
    ecosystemTitle: 'A platform built by and for fans',
    ecosystemPillar1Title: 'Official Channels First',
    ecosystemPillar1Desc:
      'We link and prioritize official releases on YouTube, GagaOOLala, Viki, and iQIYI to support studios directly.',
    ecosystemPillar3Title: 'Community Curation & Reports',
    ecosystemPillar3Desc:
      'Report broken links, submit missing titles, and vote on helpful reviews to keep the catalog fresh.',
    ecosystemCta: 'Become a collaborator',

    newsEyebrow: 'Current Affairs & Production',
    newsTitle: 'Curated industry news without clickbait',
    newsSubtitle:
      'Stay updated on new shoots, official trailers, announcements, and novel adaptations without noise.',
    newsCta: 'Browse all news',
    heroSubtitle:
      'Watch full series for free from official channels, track which episode you are on, and share your thoughts with the community.',
    novedadesFeaturesTitle: 'Features that change how you follow your series',
    ecosystemIntro:
      "MundoBL isn't a studio or a site full of intrusive ads. It's a transparent space to celebrate the genre and support the people who make the series.",
    ecosystemOfficialTitle: 'No re-uploads',
    ecosystemOfficialDesc:
      "We don't upload videos or link to re-uploads. If there's no official source, we tell you where to watch it legally.",
    offerTitle: 'Everything you can do on MundoBL',
    offerSeriesCount: '{n} series',
    offerWatchDesc:
      "Full episodes from studios' official channels, free and with no account needed. If region-locked, we warn you before you hit play.",
    offerWatchCta: 'Watch free series here',
    offerFollowDesc:
      'Browse series by country, year, tags/tropes, cast and universe, with legal links to where to watch each title.',
    offerNote:
      "We add series as studios publish them. We don't upload videos or link to re-uploads: what you watch counts for the people who made the series.",
    statWatchable: 'series to watch free here',
    statsExploreCta: 'View open community statistics →',
    authNoAccountTitle: 'No account needed',
    authNoAccountDesc:
      'Watch free series in /ver, browse the catalog and airing schedule, and mark episodes right in this browser.',
    authWithAccountTitle: 'With your free account (1-click Google)',
    authWithAccountDesc:
      'Sync across phone and PC, keep private diary notes, rate 1–10, publish reviews, and get premiere alerts.',
    authSignInGoogle: 'Sign in with Google',
    loggedInBadge: 'Signed in',
    startPageInlineLabel: 'When opening MundoBL show:',
    startPageInlineHint:
      'The landing page stays open unless you choose to jump straight to another section.',
    pillarWatchBadge: 'Free · No account',
    pillarCatalogBadge: 'Curated catalog',
    pillarTrackBadge: 'In browser or account',
    pillarTrackTitle: 'Track your progress & diary',
    pillarTrackDesc:
      'Mark which episode you are on with one tap, enable spoiler-free safe mode, and save private timestamped notes.',
    pillarTrackCta: 'Open my tracker',
    pillarScheduleBadge: 'Airing now',
    pillarScheduleTitle: 'Weekly airing schedule',
    pillarScheduleDesc:
      'See which series drop new episodes each day of the week and enable alerts so you never miss the next one.',
    pillarScheduleCta: 'View weekly calendar',
    pillarReviewBadge: 'Spoiler-free community',
    pillarReviewTitle: 'Rate, review & comment',
    pillarReviewDesc:
      'Give a quick 1–10 score or rate across 9 categories, comment after each episode, and publish reviews with verdicts.',
    pillarReviewCta: 'Go to Community',
    pillarStatsBadge: 'Open metrics',
    pillarStatsTitle: 'Cultural glossary & statistics',
    pillarStatsDesc:
      'Learn BL cultural terms with our mini-quiz and add your anonymous activity to public metrics to help request official series.',
    pillarStatsCta: 'View public statistics',
    personalizeEyebrow: 'Make it yours',
    personalizeTitle:
      'Try themes, skins, accent colors & spoiler-free mode live',
    personalizeSubtitle:
      'Customize how MundoBL looks and feels right now: switch between dark or light mode, 6 visual skins, accent colors, and 10 languages.',
    personalizeOpenAll: 'Open all visual & typography settings',
    trackerFeature4Title: 'Close the loop after every episode or series',
    trackerFeature4Desc:
      'When you mark an episode or finish a series, rate 1–10, leave your review with a verdict, and contribute to community rankings.',
    trackerMockRatingLabel: 'Your rating: ★ 9/10 · Recommended',
  },
  privacyBanner: {
    text: 'We store some data so the app works (session, preferences, activity).',
    detailsLink: 'See what we store and how to delete it',
    accept: 'Got it',
  },
  watchHereBanner: {
    own: 'Watch the episodes here, free and with no account, from the official channel',
    contribution: 'Also watchable here, in a community contribution',
    contributions: 'Also watchable here, in {n} community contributions',
  },
  aboutContentNotice: {
    title: 'Not everything can be watched here',
    body: 'We only show what studios upload to their official channels, and many series are region-locked. For the rest, we tell you where to watch them legally.',
    close: 'Dismiss',
  },
  announcementBanner: {
    dismiss: 'Dismiss',
  },
  header: {
    title: 'MundoBL - Series Catalog',
    adminModeLabel: 'Mode: Admin',
  },
  adminShortcuts: {
    dragAria: 'Drag to reorder shortcuts',
    alertWithoutReview: '{count} without review',
    alertWithoutContent: '{count} series without content',
    alertPendingSites: '{count} pending suggestions',
    alertReported: '{count} reported',
    alertHiddenReviews: '{count} hidden',
  },
  adminNav: {
    ariaLabel: 'Admin navigation',
    groupCatalog: 'Catalog',
    groupCommunity: 'Community',
    groupSystem: 'System',
    groupModeration: 'Moderation',
    groupTaxonomies: 'Taxonomies',
    groupPublishing: 'Publishing',
    import: 'Import series (YouTube)',
    importShort: 'Import',
    channelSweep: 'Channel sweep',
    channelSweepShort: 'Sweep',
    watchHub: 'Manage /ver',
    watchHubShort: 'Watch',
    series: 'Series',
    seriesShort: 'Series',
    userEmbed: 'Contributions',
    userEmbedShort: 'Contribs',
    tags: 'Tags',
    tagsShort: 'Tags',
    universes: 'Universes',
    universesShort: 'Univ.',
    actors: 'Actors',
    actorsShort: 'Actor.',
    directors: 'Directors',
    directorsShort: 'Dir.',
    productionCompanies: 'Studios',
    productionCompaniesShort: 'Prod.',
    languages: 'Languages',
    languagesShort: 'Lang.',
    sites: 'Sites',
    sitesShort: 'Sites',
    platforms: 'Platforms & prices',
    platformsShort: 'Platforms',
    content: 'Content',
    contentShort: 'Cont.',
    comments: 'Comments',
    commentsShort: 'Com.',
    reviews: 'Reviews',
    reviewsShort: 'Rev.',
    news: 'News',
    newsShort: 'News',
    glossary: 'Glossary',
    glossaryShort: 'Gloss.',
    announcements: 'Announcements',
    announcementsShort: 'Announc.',
    feedback: 'Tasks',
    feedbackShort: 'Tasks',
    suggestions: 'Suggestions',
    suggestionsShort: 'Suggs',
    support: 'Collaborator support',
    supportShort: 'Support',
    info: 'Info',
    infoShort: 'Info',
    logs: 'Logs',
    logsShort: 'Logs',
    stats: 'Statistics',
    statsShort: 'Stats',
    changelog: 'Changelog',
    changelogShort: 'CL',
    users: 'Users',
    usersShort: 'Users',
    runtime: 'Runtime',
    runtimeShort: 'Run',
  },
  activityStats: {
    reviews: 'Published reviews',
    reviewsWeek: 'Reviews published in the last 7 days',
    scope:
      'Reviews include the catalog and accessible watchable contributions. Drafts, hidden content and admin accounts are excluded. Each language version counts separately.',
    subtitle:
      'Anonymous community metrics. Data refreshes on a visit after 15 minutes; the update may take a moment.',
    activeScope:
      'Up to 20 users with tracking, published reviews, public comments, ratings or favorites in the last 30 days.',
  },
  publicStats: {
    metricScope:
      'Tracking and favorites: non-banned accounts, excluding admins, moderators and collaborators; includes the catalog and accessible /ver works. Chapters count when all parts are complete. Each person has one vote per work: general score or category average. Periods use UTC days. Completed series are current tracking states, not plays.',
    browserChaptersRecently: 'Guest watch-marking actions (7 days)',
    teamNote:
      'These figures are community-only. The curation team has also watched {n} catalog series; we leave them out so the numbers are not inflated.',
    recentTitle: 'Recent activity',
    recentHint:
      'What the community did in the last few days. Only community accounts count (not the team), and we never show who did what.',
    activeMembers: 'Active members (30 days)',
    newMembers: 'New members (30 days)',
    completedRecently: 'Series finished (30 days)',
    commentsRecently: 'Public comments (7 days)',
    ratingsRecently: 'Ratings (7 days)',
    watchingNow: 'Being watched right now',
    watchingUnit: 'watching',
    allTimeTitle: 'Community all-time totals',
    totalMembers: 'Community members',
    trackingMembers: 'Track their progress on MundoBL',
    episodesRecently: 'Episodes watched (7 days)',
    episodesByDay: 'Episodes watched per day (30 days)',
    episodesLabel: 'Episodes',
    monthlyRanking: 'Monthly ranking: episodes watched',
    anonymousWatcher: 'Anonymous member {n}',
    rankingUnit: 'eps.',
    rankingPosition:
      "This month you're #{rank} of {ranked} with {count} episodes.",
    rankingEmpty: 'Mark episodes as watched this month to join the ranking.',
    rankingStaff: "The team isn't part of the ranking.",
    rankingPrivacy:
      'The ranking is anonymous. Your name only shows if you publish your community profile.',
    rankingPrivacyLink: 'My space',
  },
  publicWatchStats: {
    sectionTitle: 'Streaming & Legal Player Pulse (/ver)',
    sectionSubtitle:
      'Last 30 UTC days. Player events are separate from manual tracking. Refreshed on visits after 15 minutes.',
    playStarts: 'Playbacks started',
    completedPlays: 'Recorded finishes',
    completionRate: 'Finishes / starts',
    completionRateHint: 'Videos reaching 80% or the end; includes parts.',
    communityLikes: 'Community likes',
    outboundClicks: 'Producer visits',
    outboundClicksHint: 'Referral clicks to official channels and websites',
    playerVisits: 'Player opens',
    dailyTrendTitle: 'Playback trends (30 days)',
    startsLabel: 'Started',
    completionsLabel: 'Finishes',
    topSeriesTitle: 'Series with the most player starts',
    topSeriesEmpty: 'No playbacks recorded yet',
    startsUnit: 'starts',
    completionsUnit: 'completed',
    transparencyBadge: 'Transparency & Operational Privacy',
    transparencyNote:
      'YouTube and Vimeo report starts and finishes; other platforms may not. These are not unique people or linked sessions. “—” means a consistent ratio is unavailable. Staff are excluded. Opens, likes and clicks are events, not confirmed external visits.',
    privacyLinkText: 'Configure privacy & alias',
  },
  adminStats: {
    pageTitle: 'Activity Statistics',
    totalUsers: 'Registered users',
    currentlyWatching: 'Series in progress (unique)',
    completedThisWeek: 'Completed this week',
    commentsThisWeek: 'Comments this week',
    rankingWatching: 'Most watching now',
    rankingCompleted: 'Most completed',
    rankingFavorited: 'Most favorited',
    rankingCommented: 'Most commented',
    rankingRated: 'Best rated by users',
    activeUsers: 'Active users (last 30 days)',
    badgeWatching: '{n} watching',
    badgeCompleted: '{n} completed',
    badgeFavorited: '{n} favs',
    badgeCommented: '{n} comments',
    chartByTypeTitle: 'Series by type',
    chartTotalSeries: 'total series',
    chartCompletedByDayTitle: 'Completed series (last 30 days)',
    chartCompletedSeriesLabel: 'Completed',
  },
  adminTable: {
    searchPlaceholder: 'Search by title, country or type...',
    resultCount: '{n} of {total} series',
    deleteConfirmTitle: 'Are you sure?',
    deleteConfirmContent:
      'Do you want to delete "{title}"? This action cannot be undone.',
    deleteConfirmOk: 'Yes, delete',
    deleteConfirmCancel: 'Cancel',
    deleteSuccess: 'Series deleted successfully',
    deleteError: 'Error deleting series',
    columnTitle: 'Title',
    columnCountry: 'Country',
    columnType: 'Type',
    columnSeasons: 'Seasons',
    columnEpisodes: 'Episodes',
    columnYear: 'Year',
    columnStatus: 'Status',
    columnActions: 'Actions',
    paginationTotal: '{from}-{to} of {total} series',
  },
  editSerieModal: {
    title: 'Edit Series',
    save: 'Save',
    cancel: 'Cancel',
    loadError: 'Error loading series data',
    updateSuccess: 'Series updated successfully',
    updateError: 'Error updating series',
    fieldTitle: 'Title',
    requiredTitle: 'Title is required',
    fieldOriginalTitle: 'Original Title',
    fieldImageUrl: 'Image URL',
    fieldYear: 'Year',
    fieldType: 'Type',
    requiredType: 'Type is required',
    fieldCountry: 'Country of Origin',
    fieldRating: 'Overall Rating',
    fieldBasedOn: 'Based on',
    fieldFormat: 'Screen Format',
    requiredFormat: 'Select a format',
    fieldSynopsis: 'Synopsis',
    fieldReview: 'Personal Review',
    fieldSoundtrack: 'Soundtrack',
    fieldObservations: 'Observations',
    placeholderTitle: 'Series title',
    placeholderOriginalTitle: 'Original title (optional)',
    placeholderImageUrl: 'Cover image URL',
    placeholderYear: 'Release year',
    placeholderType: 'Select type',
    placeholderCountry: 'Select country',
    placeholderRating: 'Rating (1-10)',
    placeholderBasedOn: 'Select if based on something',
    placeholderSynopsis: 'Series synopsis...',
    placeholderReview: 'Your personal review, opinion, critique...',
    placeholderSoundtrack: 'Soundtrack information',
    placeholderObservations: 'Observations, comments, personal notes...',
    typeOption_serie: 'Series',
    typeOption_pelicula: 'Movie',
    typeOption_corto: 'Short',
    typeOption_especial: 'Special',
    basedOnLibro: '📖 Book',
    basedOnNovela: '📚 Novel',
    basedOnCorto: '📄 Short Story',
    basedOnManga: '🎌 Manga',
    basedOnAnime: '🎨 Anime',
    formatRegular: '📱 Regular (Horizontal)',
    formatVertical: '📲 Vertical (Mobile)',
  },
  tagPage: {
    titleCountSingular: '1 title',
    titleCountPlural: '{n} titles',
    seriesWithTag: 'Series with this tag ({n})',
    empty: 'No series with this tag',
  },
  contenidoPage: {
    pageTitle: 'Content',
    subtitle: 'Trailers, OSTs, interviews and more from official platforms',
    filterPlatform: 'Platform',
    filterCategory: 'Category',
    filterChannel: 'Channel / Source',
    emptyNoContent: 'No content available yet',
    emptyFiltered: 'No content with these filters',
    playButton: 'Watch',
    unofficialTag: 'Unofficial',
    modalSource: 'Source: {platform}',
    modalViewOn: 'Watch on {platform}',
    modalRelatedSeries: 'Related series:',
  },
  feedback: {
    pageTitle: 'Feedback',
    tabRequests: 'Ideas & Bugs',
    tabChangelog: 'Changelog',
    activeCount: '{n} active requests',
    filteredCount: 'Showing {shown} of {total}',
    searchPlaceholder: 'Search by title or description…',
    filterTypeLabel: 'Type',
    filterStatusLabel: 'Status',
    sortRecent: 'Most recent',
    sortVotes: 'Most voted',
    sortComments: 'Most commented',
    emptyFiltered: 'No requests match the filter',
    newRequest: 'New request',
    emptyRequests: 'No active requests',
    emptyChangelog: 'No changes recorded',
    completedSection: 'Completed requests',
    currentVersion: 'Current version: {version}',
    deleteButton: 'Delete',
    createButton: 'Create',
    signInToSend: 'Sign in to send it',
    formTitle: 'New request',
    formFieldType: 'Type',
    formFieldTitle: 'Title',
    formFieldDescription: 'Description',
    formDescriptionPlaceholder:
      'Write your description... You can paste images from clipboard (Ctrl+V)',
    formDescriptionHint: 'Paste images from clipboard in the description',
    formRequiredType: 'Select a type',
    formRequiredTitle: 'Enter a title',
    statusPendiente: 'Pending',
    statusEnProgreso: 'In progress',
    statusCompletado: 'Completed',
    statusDescartado: 'Discarded',
    statusNotificationTitle: 'Update on your request: "{title}"',
    statusNotificationBody: 'Its status changed to "{status}".',
    typeBug: 'Bug',
    typeFeature: 'Feature',
    typeIdea: 'Idea',
    successCreated: 'Request created',
    successStatusUpdated: 'Status updated',
    successDeleted: 'Request deleted',
    errorCreate: 'Error creating request',
    errorVote: 'Error voting',
    errorStatusUpdate: 'Error updating status',
    errorDelete: 'Error deleting',
    errorUpload: 'Error uploading image',
    tabMySolicitudes: 'My requests',
    myRequestsEmpty: 'You have no submitted requests',
    commentsCount: '{n} comments',
    commentsTitle: 'Comments',
    commentsEmpty: 'No comments yet',
    commentPlaceholder: 'Write a comment...',
    commentSubmit: 'Send',
    commentSuccess: 'Comment sent',
    commentError: 'Error sending comment',
    adminBadge: 'Admin',
    errorUploadImage: 'Error uploading image',
    errorCreateRequest: 'Error creating request',
    imageAltAttachment: 'Attachment',
    attachImage: 'Attach image',
    takePhoto: 'Take photo',
    dropImagesHere: 'Drop images here',
    errorImageType: '{name} is not a valid image',
    errorImageSize: '{name} is over 5MB',
    errorImageDuplicate: '{name} is already in the list',
  },
  notFound: {
    description: 'The page you are looking for does not exist or was moved.',
    backLink: 'Back to catalog',
  },
  spoilerGate: {
    label: 'Content hidden by spoiler-free mode',
    defaultReason: 'Content marked as a possible spoiler.',
    reasonEpisodeNotWatched: 'You have not marked this episode as watched.',
    reasonReviewSpoilers:
      'This review contains spoilers and you have not finished the series.',
    reveal: 'Show anyway',
  },
  episodeNote: {
    title: 'Private episode note',
    privateTag: 'Private',
    hint: 'Only you can see this note. Great for jotting down reactions, scenes or moments to revisit.',
    placeholder: 'I cried here, this exchange wrecked me, rewatch minute 32...',
    save: 'Save note',
    delete: 'Delete',
    cancel: 'Cancel',
    saved: 'Note saved',
    saveError: 'Error saving the note',
    deleted: 'Note deleted',
    deleteError: 'Error deleting',
    deleteConfirm: 'Delete this note?',
    loadError: 'Error loading the note',
    empty: 'Write something before saving.',
    lastUpdated: 'Last edited:',
    tooltipOpen: 'My private note',
  },
  seriesNote: {
    title: 'Private series note',
    privateTag: 'Private',
    hint: "Only you can see this note. Great for jotting down where you watch it if it's not on a legal platform (e.g. a Telegram channel) or any other personal reminder.",
    placeholder:
      "I watch it on so-and-so's Telegram channel, season 2 drops on Thursdays...",
    save: 'Save note',
    delete: 'Delete',
    cancel: 'Cancel',
    saved: 'Note saved',
    saveError: 'Error saving the note',
    deleted: 'Note deleted',
    deleteError: 'Error deleting',
    deleteConfirm: 'Delete this note?',
    loadError: 'Error loading the note',
    empty: 'Write something before saving.',
    lastUpdated: 'Last edited:',
    tooltipOpen: 'My private note',
  },
  reviews: {
    subtitle:
      'Reviews from the community. Share yours and help others decide what to watch.',
    writeButton: 'Write review',
    loginPrompt: 'Sign in to write your review.',
    yourReview: 'Your review',
    othersTitle: 'Community reviews',
    empty: 'No reviews yet. Be the first.',
    anonymous: 'Anonymous',
    edit: 'Edit',
    delete: 'Delete',
    deleteTitle: 'Delete your review?',
    deleteConfirm: 'Delete',
    cancel: 'Cancel',
    save: 'Save',
    modalNewTitle: 'New review',
    modalEditTitle: 'Edit review',
    fieldTitle: 'Title',
    fieldBody: 'Review',
    fieldVerdict: 'Verdict',
    fieldLanguage: 'Language',
    fieldTranslateTo: 'Also translate to (AI)',
    translateToHint:
      'On save, AI translates the review to these languages and creates a copy for each (max 3).',
    translateToPlaceholder: 'Pick 1 to 3 languages',
    translatedSuccess: '{n} translation(s) generated with AI.',
    fieldSpoilers: 'Contains spoilers',
    fieldStatus: 'Status',
    markdownHint: 'You can use Markdown (bold, lists, links).',
    verdictPlaceholder: 'No verdict',
    verdictRecommended: 'Recommended',
    verdictMixed: 'Mixed',
    verdictSkip: 'Skip',
    statusPublished: 'Published',
    statusDraft: 'Draft',
    statusHidden: 'Hidden',
    spoilerTag: 'Spoilers',
    ratingPlot: 'Plot',
    ratingChemistry: 'Chemistry',
    ratingOst: 'OST',
    ratingCasting: 'Casting',
    aiAssistTooltip:
      'AI assistant: polish text, suggest title, translate and detect spoilers.',
    aiComingSoon: '',
    aiPolish: 'Polish writing',
    aiSuggestTitle: 'Suggest title',
    aiTranslate: 'Translate',
    aiSpoilerCheck: 'Check for spoilers',
    aiPoweredBy: 'Powered by Gemini',
    aiThinking: 'Assistant is thinking…',
    aiCooldownActive: 'Wait a few seconds before retrying.',
    aiCooldownMessage: 'Retry in {s}s',
    aiSuggestionTitle: 'Suggested title',
    aiSuggestionBody: 'Suggested version',
    aiAccept: 'Use this version',
    aiDiscard: 'Discard',
    aiNeedBody: 'Write something in the review first.',
    aiError: 'AI assistant error',
    spoilerDetectedTitle: 'Possible spoilers detected',
    spoilerDetectedHint:
      'Consider turning on the "Contains spoilers" toggle to warn others.',
    spoilerNoneFound: 'No obvious spoilers detected.',
    featuredTag: 'Featured',
    voteHelpful: 'Helpful',
    voteUnhelpful: 'Not helpful',
    spotlightReadMore: 'See all reviews',
    voteLoginRequired: 'Sign in to vote.',
    voteError: 'Error voting',
    savedDraft: 'Draft saved',
    publishedSuccess: 'Review published',
    saveError: 'Error saving review',
    deleteSuccess: 'Review deleted',
    deleteError: 'Error deleting',
    loadError: 'Error loading reviews',
  },
  adminReviews: {
    title: 'Reviews',
    subtitle: 'Moderate community-written reviews.',
    statsTotal: 'Total',
    statsPage: 'On this page',
    filterAll: 'All',
    statusPublished: 'Published',
    statusDraft: 'Drafts',
    statusHidden: 'Hidden',
    spoilerTag: 'Spoilers',
    featuredTag: 'Featured',
    filterPendingSeries: 'Pending reviews',
    statsPendingSeries: 'No review yet',
    statsCoveredSeries: 'With review',
    statsTotalSeries: 'Total series',
    searchPlaceholder: 'Search by title, content, author or series',
    searchPlaceholderPending: 'Search series by title',
    actionViewSeries: 'View series',
    actionWriteReview: 'Write review',
    columnUser: 'Author',
    columnTitle: 'Review',
    columnSeries: 'Series',
    columnLanguage: 'Language',
    columnStatus: 'Status',
    columnDate: 'Updated',
    columnActions: 'Actions',
    actionPreview: 'Preview',
    actionView: 'View series',
    actionPublish: 'Publish',
    actionHide: 'Hide',
    actionFeature: 'Feature',
    actionUnfeature: 'Unfeature',
    actionDelete: 'Delete',
    featuredOn: 'Review featured',
    featuredOff: 'Feature removed',
    featuredError: 'Error toggling feature',
    deleteTitle: 'Delete review?',
    deleteDescription: 'This action cannot be undone.',
    deleteConfirm: 'Delete',
    cancel: 'Cancel',
    unnamedUser: 'Unnamed',
    deletedUser: 'Deleted user',
    statusUpdated: 'Status updated',
    statusError: 'Error updating status',
    deleteSuccess: 'Review deleted',
    deleteError: 'Error deleting',
    loadError: 'Error loading reviews',
  },
  seriesInfoBlocksManager: {
    title: 'Additional Information Blocks',
    description:
      'Free cards that appear on the public series page. Only those with content are shown. Useful for "Based on", "Curiosities", "Awards", or whatever you can think of.',
    addButton: 'Add block',
    labelPlaceholder: 'Label (e.g., Based on, Curiosities, Awards)',
    bodyPlaceholder: 'Block content (line breaks preserved)',
    saveButton: 'Save',
    cancelButton: 'Cancel',
    loadingMessage: 'Loading...',
    emptyDescription: 'There are no blocks yet. Add one with the button above.',
    deleteConfirmTitle: 'Delete this block?',
    errorLoadingBlocks: 'Error loading blocks',
    missingFieldsWarning: 'Missing fields: label and content are required',
    blockCreatedSuccess: 'Block created',
    blockUpdatedSuccess: 'Block updated',
    errorSavingBlock: 'Error saving',
    blockDeletedSuccess: 'Block deleted',
    errorDeletingBlock: 'Error deleting',
    errorReorderingBlocks: 'Error reordering',
    labelSuggestionBasedOn: 'Based on',
    labelSuggestionCuriosities: 'Curiosities',
    labelSuggestionAwards: 'Awards',
    labelSuggestionControversy: 'Controversy',
    labelSuggestionProductionData: 'Production data',
    labelSuggestionSoundtrack: 'Soundtrack',
    labelSuggestionQuotes: 'Quotes / Phrases',
  },
  newsAdmin: {
    pageTitle: 'BL/GL News',
    pageSubtitle: 'Management of curated news with AI assistance',
    totalNewsStat: 'Total',
    allViewOption: 'All',
    draftStatus: 'Draft',
    reviewStatus: 'In Review',
    approvedStatus: 'Approved',
    publishedStatus: 'Published',
    rejectedStatus: 'Rejected',
    searchPlaceholder: 'Search by title, source…',
    generateWithAiButton: 'Generate with AI',
    newNewsButton: 'New news',
    tableColumnId: 'ID',
    tableColumnTitle: 'Title',
    tableColumnStatus: 'Status',
    tableColumnAi: 'AI',
    tableColumnCreatedAt: 'Created',
    tableColumnActions: 'Actions',
    aiGeneratedTooltip: 'AI Generated',
    deleteConfirmTitle: 'Delete this news item?',
    deleteButton: 'Delete',
    cancelButton: 'Cancel',
    paginationTotal: '{total} news items',
    previewModalTitle: 'Preview',
    previewSourceLabel: 'Source:',
    previewPrivateNotesLabel: 'Private notes:',
    viewSourceButton: 'View source →',
    closeButton: 'Close',
    editNewsModalTitle: 'Edit news item #{id}',
    newNewsModalTitle: 'New news',
    titleLabel: 'Title',
    titleRequired: 'Title is required',
    titlePlaceholder: 'News title',
    summaryLabel: 'Summary',
    summaryRequired: 'Summary is required',
    summaryPlaceholder: 'News summary (supports basic Markdown)',
    originalUrlLabel: 'Original URL',
    originalUrlRequired: 'Original URL is required',
    sourceNameLabel: 'Source name',
    sourceNameRequired: 'Source name is required',
    sourceNamePlaceholder: 'Ex: Anime News Network',
    sourceLogoUrlLabel: 'Source logo (URL)',
    sourceLogoUrlPlaceholder: 'https://…/favicon.ico',
    imageUrlLabel: 'Cover image (URL)',
    imageUrlPlaceholder: 'https://…/image.jpg',
    publishedAtLabel: 'Original publication date',
    statusLabel: 'Status',
    privateNotesLabel: 'Private notes (not visible to the public)',
    relatedSeriesLabel: 'Related series',
    relatedSeriesPlaceholder: 'Search the series',
    tagsLabel: 'Tags',
    publishButton: 'Publish',
    discardButton: 'Discard',
    privateNotesPlaceholder: 'Internal notes…',
    saveChangesButton: 'Save changes',
    createNewsButton: 'Create news',
    aiGeneratorModalTitle: 'Generate news with AI',
    rewrite: 'Rewrite from source',
    savedVersion: 'Saved version',
    aiDisclaimer:
      'AI generates a summary based on the text you paste. The result always includes credit to the original source. Review before publishing.',
    aiUrlLabel: 'Original article URL',
    aiUrlRequired: 'URL is required',
    aiSourceNameLabel: 'Source website name',
    aiSourceNameRequired: 'Source name is required',
    aiArticleTextLabel: 'Article text (paste main content)',
    aiArticleTextRequired: 'Article text is required',
    aiArticleTextPlaceholder: 'Copy and paste the article text here…',
    generateSummaryButton: 'Generate summary',
    errorLoadingNews: 'Error loading news',
    errorUpdatingStatus: 'Error updating',
    statusUpdatedSuccess: 'Status updated',
    errorDeletingNews: 'Error deleting news',
    newsDeletedSuccess: 'News item deleted',
    newsUpdatedSuccess: 'News item updated',
    newsCreatedSuccess: 'News item created',
    errorSavingNews: 'Error saving',
    insufficientEvidence:
      'Review failed. Add more details from the source and try again.',
    aiGenerationError: 'AI error',
    aiSummarySuccess: 'Summary generated — review before publishing',
  },
  seriesContentManager: {
    errorLoadingContent: 'Error loading content',
    enterUrlAndPlatform: 'Enter a URL and platform first',
    contentUpdated: 'Content updated',
    contentAdded: 'Content added',
    errorSaving: 'Error saving',
    contentDeleted: 'Content deleted',
    errorDeleting: 'Error deleting',
    titleColumn: 'Title',
    platformColumn: 'Platform',
    categoryColumn: 'Category',
    actionsColumn: 'Actions',
    editButton: 'Edit',
    deleteConfirmTitle: 'Delete this content?',
    deleteButton: 'Delete',
    cancelButton: 'Cancel',
    addContentButton: 'Add content',
    editContentModalTitle: 'Edit content',
    addContentModalTitle: 'Add content',
    saveButton: 'Save',
    titleLabel: 'Title',
    titleRequired: 'Title is required',
    titlePlaceholder: 'Ex: Official Trailer',
    urlLabel: 'URL',
    urlRequired: 'URL is required',
    invalidUrl: 'Invalid URL',
    urlPlaceholder: 'https://www.youtube.com/watch?v=...',
    platformLabel: 'Platform',
    platformRequired: 'Platform is required',
    selectPlatformPlaceholder: 'Select platform',
    categoryLabel: 'Category',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'Optional description',
    thumbnailUrlLabel: 'Thumbnail (URL)',
    thumbnailUrlExtra: 'Automatically detected for YouTube',
    thumbnailUrlPlaceholder: 'https://...',
    channelNameLabel: 'Channel / Source',
    channelNamePlaceholder: 'Channel name',
    officialCheckbox: 'Official',
    featuredCheckbox: 'Featured',
    sortOrderLabel: 'Order',
    previewEmbedButton: 'Embed preview',
    previewTitle: 'Preview',
  },
  seasonEditForm: {
    editSeasonTitle: 'Edit Season {seasonNumber} - {seriesTitle}',
    cancelButton: 'Cancel',
    infoCardTitle: '📝 Season Information',
    seasonTitleLabel: 'Season Title (optional)',
    seasonTitlePlaceholder: 'Ex: The Ambassador',
    episodeCountLabel: 'Number of Episodes',
    episodeCountPlaceholder: '12',
    yearLabel: 'Year',
    yearPlaceholder: '2024',
    synopsisLabel: 'Synopsis',
    synopsisPlaceholder: 'Synopsis of this specific season...',
    observationsLabel: 'Observations',
    observationsPlaceholder: 'Personal notes about this season...',
    castCardTitle: '👥 Cast of this Season',
    castDescription:
      'Specific actors for this season (if different from the general series)',
    actorNameRequired: 'Name is required',
    actorNamePlaceholder: "Actor's name",
    characterPlaceholder: 'Character',
    isMainCheckbox: 'Main Character',
    addActorButton: 'Add Actor',
    saveChangesButton: 'Save Changes',
    updateSeasonError: 'Error updating season',
    seasonUpdateSuccess: 'Season updated successfully',
    seasonUpdateError: 'Error updating the season',
  },
  serieDetail: {
    backToCatalog: 'Back to catalog',
    originalTitle: 'Original title:',
    typeSerie: 'SERIES',
    typeMovie: 'MOVIE',
    typeShort: 'SHORT',
    typeSpecial: 'SPECIAL',
    basedOnNovel: 'Based on novel',
    overallRating: '{rating}/10',
    generalInformationTitle: 'General Information',
    typeLabel: 'Type',
    countryOfOriginLabel: 'Country of origin',
    yearLabel: 'Year',
    seasonsLabel: 'Seasons',
    totalEpisodesLabel: 'Total episodes',
    basedOnLabel: 'Based on',
    novelValue: 'Novel',
    seasonsTitle: 'Seasons',
    seasonNumber: 'Season {number}',
    episodesCount: 'Episodes: {count}',
    yearValue: 'Year: {year}',
    actorsLabel: 'Actors:',
    observationsTitle: 'Observations',
    synopsisTitle: 'Synopsis',
    personalReviewTitle: 'Personal Review',
    actorsCountTitle: 'Actors ({count})',
    characterNotSpecified: 'Character not specified',
    ratingsByCategoryTitle: 'Ratings by Category',
    ratingScore: '{score}/10',
    commentsTitle: 'Comments',
    soundtrackTitle: 'Soundtrack',
    universeTitle: 'Universe',
  },
  clientVersionInfo: {
    copySuccessMessage: 'Copied: paste it into your feedback report',
    copyErrorMessage: 'Could not copy to clipboard',
    copyDiagnosticLabel: 'Copy version diagnostic',
    copyTooltip:
      'Click to copy version + device info. Useful for feedback reports.',
    clientVersionLabel: 'Client Version',
    versionLine: 'Version: {version}',
    buildLine: 'Build: {buildId}',
    envLine: 'Env: {env}',
    userAgentLine: 'User-Agent: {userAgent}',
    urlLine: 'URL: {url}',
    deployedAtLine: 'Deployed: {date}',
  },
  verSerie: {
    watchableOnlyTooltip:
      'Not in the catalog yet: you can watch and track it here.',
    catalogPage: 'Full page in the catalog',
    userFallback: 'user',
    collaboratorFallback: 'collaborator',
    contributedByUser: 'Shared by @{name}',
    contributedByCollaborator: 'Content by {name}',
    tagMusic: 'Music',
    tagExtra: 'Extra',
    tagTrailer: 'Trailer',
    tagPrivate: 'Private',
    ostNumber: 'OST #{n}',
    extraNumber: 'Extra #{n}',
    trailerNumber: 'Trailer #{n}',
    trailerChapter: 'Trailer · Ep. {n}',
    privateVideo: 'Private video #{n}',
    seasonShort: 'S{n}',
    chapterTitle: 'Episode {n}',
    privateVideos:
      '{n} videos made private or removed from YouTube by the studio',
    play: 'Play',
    partNumber: 'Part {n}',
    partLabel: 'Part {n}/{total}',
    splitInParts: 'Split into {n} parts',
    extrasTitle: 'Trailers and extras',
    filterExtras: 'Extras and trailers ({n})',
    filterChapters: 'Episodes ({n})',
    filterAll: 'All',
    noEpisodesAvailable: 'No episodes available',
    inMyPersonalCatalogTooltip: 'It also has a page in the catalog',
    inMyCatalogTag: 'In the catalog',
    watchableOnlyTag: 'Watch here only',
    viewFullDetailsButton: 'View full details',
    moveToMyCatalogButton: 'Move to my catalog',
    seriesMovedToPersonalCatalogSuccess:
      'Series moved to your personal catalog',
    couldNotMoveSeriesToCatalogError: 'Could not move series to catalog',
    officialPlaybackNote:
      'Official playback. Rights belong to their respective owners.',
    creditsLink: 'Credits',
    legalNoticeLink: 'Legal notice',
    copyLinkButton: 'Copy link',
    linkCopiedLabel: 'Copied!',
    linkCopiedSuccess: 'Link copied to clipboard!',
    linkCopyError: 'Could not copy the link.',
    previousButton: 'Previous',
    nextButton: 'Next',
    nextChapterButton: 'Next episode',
    autoMarkedChapter: 'We marked episode {n}',
    undoAutoMark: 'Undo',
    subtitlesTitle: 'Subtitles',
    subtitlesBody:
      'If subtitles are available, choose them in the player controls.',
    regionTitle: "It isn't available in your country.",
    regionBody:
      'The producer restricts this video by region. Check the legal options available for the series.',
    whereToWatchLink: 'Where to watch',
    markChapter: 'I watched episode {n}',
    chapterWatched: 'Watched',
    unmarkChapter: 'Unmark episode {n}',
    availabilityBlockedHere: "This video isn't available in your country.",
    availabilityBlockedSomewhere:
      "This video isn't available in some countries.",
    availabilityPlatformOnly:
      "This video can't play here. Watch it on {platform} and keep tracking your progress on MundoBL.",
    availabilityAgeRestricted:
      '{platform} age-restricts this episode: watch it there with an 18+ account. Your progress stays here.',
    availabilityAgeRestrictedSignIn:
      '{platform} age-restricts this episode. Sign in to see the link; your progress stays here.',
    signInToWatch: 'Sign in',
    availabilityRemoved: 'The producer took this video down from {platform}.',
    openOnYoutube: 'Open on YouTube',
    episodeSynopsisTitle: 'Episode synopsis',
    aboutTheSeriesTitle: 'About the series',
    episodesTitle: 'Episodes',
    seasonTitle: 'Season {seasonNumber}',
    episodeDefaultTitle: 'Episode {episodeNumber}',
  },
  shareButton: {
    shareError: 'Could not share',
    linkCopied: 'Link copied',
    copyLinkError: 'Could not copy link',
    copyLink: 'Copy link',
    whatsapp: 'WhatsApp',
    shareOption: 'Share...',
    share: 'Share',
  },
  noticiasList: {
    pageTitle: 'BL/GL News',
    pageSubtitle:
      'The latest news from the Boys Love and Girls Love world, curated for the community.',
    searchPlaceholder: 'Search news…',
    searchButton: 'Search',
    searchResultsLabel: 'Results for “{activeSearch}”: {total}',
    emptyDescription: 'No news yet',
    aiBadge: 'AI',
    viewOriginalSource: 'View original source',
    loadMoreButton: 'Load more',
    fetchError: 'Error loading news',
  },
  sitiosPage: {
    breadcrumbsHome: 'Home',
    breadcrumbsSitios: 'Sites',
    pageTitle: 'Sites of Interest',
    emptySitesDescription: 'No recommended sites yet',
    siteLogoAlt: 'Logo of {siteName}',
    pageSubtitle: 'Recommended sites related to the BL world',
    searchPlaceholder: 'Search site...',
    categoryPlaceholder: 'Category',
    noSitesWithFilters: 'No sites match these filters',
    clearFiltersButton: 'Clear filters',
  },
  seriesSubscribeButton: {
    signInTooltip: 'Sign in to receive MundoBL notifications',
    subscribeFailedError: 'subscribe-failed',
    subscribeSuccessMessage: 'MundoBL will notify you about updates',
    unsubscribeSuccessMessage: 'MundoBL notifications turned off',
    updateSubscriptionErrorMessage: 'Could not update MundoBL notifications',
    subscribedTooltip: 'Turn off MundoBL notifications for this title',
    unsubscribedTooltip: 'Receive MundoBL notifications for this title',
  },
  adminInfo: {
    teamMemberJuanName: 'Juan',
    teamMemberJuanRole: 'Developer',
    teamMemberJuanBio:
      'Full-stack developer. Responsible for the development and maintenance of MundoBL.',
    teamMemberFlorName: 'Flor',
    teamMemberFlorRole: 'Product Owner',
    teamMemberFlorBio:
      'Responsible for the ideas, content, and direction of the site. The true expert in BLs.',
    linkConfigGithubLabel: 'GitHub',
    linkConfigVercelLabel: 'Vercel',
    linkConfigSupabaseLabel: 'Supabase',
    platformsCardTitle: 'Platforms',
    noLinksConfiguredDescription:
      'No links configured. Add PROJECT_GITHUB_URL, PROJECT_VERCEL_URL, PROJECT_SUPABASE_URL variables to your .env',
    teamCardTitle: 'Team',
  },
  profileSettings: {
    saveError: 'Error saving',
    nicknameUpdated: 'Nickname updated',
    publicNameTitle: 'Public Name',
    publicNameHint:
      'This is what other users see in your comments and reviews. If you leave it empty, your name with an abbreviated surname will be displayed (e.g., {exampleName}).',
    nicknamePlaceholder: 'No nickname (use name + initial)',
    saveButton: 'Save',
    deleteConfirmOk: 'OK',
    deleteAccountButton: 'Delete account',
    deleteIntro:
      'You are about to delete your account. Please select how you want to handle your existing comments and reviews:',
    deletePolicyKeep:
      'Keep my comments and reviews associated with my username.',
    deletePolicyAnonymize:
      'Anonymize my comments and reviews (they will be shown as from an anonymous user).',
    deletePolicyDelete: 'Delete all my comments and reviews.',
    deleteEmailLabel: 'To confirm, please type your email address:',
    deleteEmailPlaceholder: 'Your email address',
    deleteEmailHint: 'Your current email is:',
    openNotifications: 'Open notifications',
  },
  commentsList: {
    errorMissingId: 'Must provide seriesId, seasonId, or episodeId',
    warningEmpty: 'Comment cannot be empty.',
    errorSaving: 'Error saving comment.',
    successPrivate: 'Private comment saved successfully.',
    successPublic: 'Public comment saved successfully.',
    errorSave: 'Error saving comment.',
    errorReporting: 'Could not report comment.',
    reportedSuccess: 'Comment reported successfully.',
    reportError: 'Error reporting comment.',
    reportModalTitle: 'Report comment',
    reportModalHint:
      'Please briefly describe why you are reporting this comment. Your report helps us maintain a safe and respectful environment.',
    reportPlaceholder:
      'Why are you reporting this comment? (e.g., spam, offensive content, false information)',
    reportButton: 'Report',
    cancelButton: 'Cancel',
    tooltipPrivate:
      'Mark as private comment (only visible to you and administrators)',
    privateButtonCompact: 'Comment (Private)',
    commentButton: 'Comment',
    listTitle: 'Comments ({n})',
    addTitle: 'Add a comment',
    privateLabel: 'Private',
    savePrivateButton: 'Save (Private)',
    addButton: 'Add',
    emptyText: 'No comments yet. Be the first to comment!',
    placeholderPublic: 'Write a public comment...',
    placeholderPrivate:
      'Write a private comment (only you and admins will see it)...',
  },
  statWidget: {
    hideWidgetTooltip: 'Hide widget',
    hideWidgetAriaLabel: 'Hide {title}',
  },
  notificationsWidget: {
    seasonAddedLabel: 'Season',
    contentAddedLabel: 'Content',
    reviewPublishedLabel: 'Review',
    commentThreadLabel: 'Comment',
    seriesApprovedLabel: 'Contribution approved',
    seriesRejectedLabel: 'Contribution rejected',
    testLabel: 'Test',
    defaultNotificationLabel: 'Notice',
    timeAgoRecent: 'just now',
    timeAgoMinutes: '{min} min ago',
    timeAgoHours: '{h} h ago',
    timeAgoDays: '{days} d ago',
    emptyDescription: 'You have no recent notifications',
    emptyLink: 'Go to notification center',
    unreadCount: '{unreadTotal} unread',
    allCaughtUp: "You're all caught up",
    markAllReadButton: 'Mark all as read',
    seeAllLink: 'See all',
  },
  embedAttribution: {
    via: 'Via',
    openInOriginalPlatform: 'Open in original platform',
    subscribeButton: 'Subscribe to {channelName}',
  },
  liveRegion: {
    useLiveAnnouncerError: 'useLiveAnnouncer must be used within <LiveRegion>',
  },
  searchBar: {
    placeholder: 'Search...',
  },
  accentPicker: {
    colorThemeLabel: 'Color theme',
  },
  viewStatusToggle: {
    quieroVer: 'Want to watch',
    sinVer: 'Not watched',
    viendo: 'Watching',
    vista: 'Watched',
    abandonada: 'Abandoned',
    cancelada: 'Series cancelled',
    retomar: 'Paused',
    errorUpdating: 'Error updating',
    statusUpdateSuccess: 'Status updated to: {label}',
    errorUpdate: 'Error updating series status.',
    episodesUnit: '{watched} of {total} episodes',
    ariaLabel: 'Select series watch status',
    tooltipEpisodes: '{watched} of {total} episodes watched',
  },
  progressStepper: {
    chapterShort: 'S{season} · Ep. {n}',
    at: "I'm on {current} of {total}",
    epAbbr: 'Ep.',
    none: 'None yet',
    nextUp: 'Next: {label}',
    allWatched: 'You watched every episode',
    next: 'Mark next episode',
    prev: 'Undo last episode',
    jumpTo: 'Jump to an episode',
    error: "Couldn't update progress.",
    finishedTitle: 'Did you finish {title}?',
    markComplete: 'Yes, I finished it',
    notYet: 'Not yet',
    ariaNext: 'Mark next episode as watched',
    ariaPrev: 'Unmark last watched episode',
    milestone: "You're {percent}% through {title}!",
    changeChapter: 'Change chapter',
  },
  trackCta: {
    applied: "You're all set, now tracking {title}",
    chooseEpisode: 'Which episode are you on?',
  },
  trackingPanel: {
    title: 'My tracking',
    markWatched: 'I watched it',
    markUnwatched: 'Mark as not watched',
    markedWatched: 'You marked "{title}" as watched',
    notesTitle: 'Private notes',
    episodeNote: 'Note for {code}',
    seriesNote: 'Series note',
    notesHintNoEpisode: 'Mark an episode as watched to add a note.',
    episodesAfterLast:
      'There are episodes after the last one you marked as watched.',
    followAgain: 'Follow it again',
    localImportOffer:
      "We couldn't move {n} series to your account. They're still in this browser.",
    localImportButton: 'Try again',
    localImportSuccess: 'Moved {n} series from this browser to your account.',
    changeStatus: 'Change status',
    progressTitle: 'Your progress',
    resume: 'Resume tracking',
    publicCommentHint: 'Comments are shared with the community.',
  },
  posterPlaceholder: {
    noImage: 'No image',
  },
  spoilerFreeProvider: {
    useSpoilerFreeError:
      'useSpoilerFree must be used within a SpoilerFreeProvider',
  },
  themeProvider: {
    useThemeError: 'useTheme must be used within ThemeProvider',
  },
  dashboard: {
    dragHandleAria: 'Drag widget',
    removeWidgetAria: 'Remove widget',
    autofitHeight: 'Fit height to content',
    editLayout: 'Edit layout',
    doneEditing: 'Done',
    addWidget: 'Add widget',
    resetLayout: 'Reset',
    resetConfirmTitle: 'Reset to default layout?',
    resetConfirmDescription:
      'You will lose the position and size changes you made.',
    resetConfirmOk: 'Reset',
    resetConfirmCancel: 'Cancel',
    pickerTitle: 'Add widget',
    pickerEmpty: 'No widgets available to add.',
    pickerAlreadyAdded: 'Already on your dashboard',
  },
  insightDistribution: {
    title: 'Your activity in context',
    scope:
      '{count} works with activity in this period. Each work counts once per category; it may have multiple genres, so their percentages can exceed 100%. Select a category to filter the list below.',
    country: 'Work’s country',
    genre: 'Genre',
    type: 'Work type',
    format: 'Format',
    unknown: 'Unknown',
    more: 'More categories',
    clear: 'Clear filter',
  },
  trackingInsights: {
    title: 'My statistics',
    library: 'My tracking',
    profile: 'My profile',
    scope:
      'Only you can see this data. Based on your current marks; repeated viewings are not counted.',
    period: 'Period',
    days: 'Last {count} days',
    comparison: 'Compared with {start} — {end}',
    previous: 'Previous: {count} · Difference: {delta}',
    chapters: 'Complete chapters',
    series: 'Completed series',
    minutes: 'Recorded minutes',
    coverage: 'What these numbers include',
    unknownDates:
      'Series or video marks without a valid date across your library: {count}. Excluded from periods.',
    unknownDurations:
      'Videos watched in this period without a known duration: {count}. Excluded from minutes.',
    method:
      'A chapter counts when all its registered parts are watched, on the last part’s date. Minutes include watched parts with known durations, even for incomplete chapters. Dates use UTC; today is still in progress.',
    bySeries: 'Your activity by series',
    empty: 'No activity with a valid date in this period.',
    row: '{chapters} complete chapters · {minutes} minutes',
    completed: 'Completed in this period',
    signIn: 'Sign in to see your statistics.',
    error: 'We could not load your statistics. Please try again.',
    retry: 'Retry',
  },
  profileDashboard: {
    listCount: 'Items per list',
    listCountHint: 'Profile summaries. Saved in this browser.',
    title: 'My dashboard',
    subtitle: 'Customize your profile view with reorderable widgets.',
    fromClassicLink: 'Try dashboard view',
    backToClassic: 'Classic view',
    avgRating: 'Average rating',
    hoursWatched: 'Hours watched',
    widgetRecentlyCompleted: 'Recently completed',
    widgetRecentlyCompletedDesc: 'The latest series you finished watching.',
    recentlyCompletedEmpty: "You haven't completed any series yet.",
    widgetNotifications: 'Recent notifications',
    widgetNotificationsDesc: 'Your latest unread notifications.',
    widgetMyCases: 'My feedback',
    widgetMyCasesDesc:
      'Bugs, ideas, and requests you submitted. Tap to open detail.',
    widgetMyCasesEmpty: 'No feedback submitted yet. Try /feedback.',
    widgetStatsStrip: 'My stats',
    widgetStatsStripDesc: 'Main KPIs in a configurable row.',
    statsStripConfigTitle: 'Configure stats',
    statsStripConfigHint: 'Pick which ones to show:',
    statsStripAllHidden:
      'All stats are hidden. Tap the gear icon to enable some.',
    widgetHeatmap: 'Recent activity',
    widgetHeatmapDesc: 'Heatmap of your active days in the last 6 months.',
    widgetGenres: 'Favorite genres',
    widgetGenresDesc: 'Distribution of the genres you watch the most.',
    genresEmpty: 'No genres tracked yet.',
    genresTotalLabel: 'total series',
    widgetCompletedByYear: 'Completed series by year',
    widgetCompletedByYearDesc: 'Time curve of your completed series.',
    completedByYearEmpty: "You haven't completed any series yet.",
    completedByYearLabel: 'Completed',
    editProfile: 'Edit profile',
    preferencesButton: 'Preferences',
    editLayout: 'Edit layout',
    editLayoutDone: 'Done',
    addWidget: 'Add widget',
    resetLayout: 'Reset',
    streak: 'Day streak',
    totalEpisodes: 'Episodes',
    widgetTopGenresList: 'Most watched genres',
    widgetTopGenresListDesc: 'Compact list with progress bars.',
    widgetTopCountries: 'Most watched countries',
    widgetTopCountriesDesc: 'Top 8 countries of the series you watch.',
    topCountriesEmpty: 'No countries tracked yet.',
    widgetCurrentlyWatching: 'Continue watching',
    widgetCurrentlyWatchingDesc: 'Series you are currently watching.',
    currentlyWatchingEmpty: "You're not watching any series right now.",
    currentlyWatchingNext: 'Next: S{season} E{episode}',
    currentlyWatchingProgress: '{watched} of {total} episodes',
    widgetTopActors: 'Most watched actors',
    widgetTopActorsDesc: 'Top 8 actors that appear the most in your catalog.',
    topActorsEmpty: 'No actors tracked yet.',
    widgetTopCompanies: 'Most watched studios',
    widgetTopCompaniesDesc: 'Top 8 production companies of your series.',
    topCompaniesEmpty: 'No production companies tracked yet.',
    widgetTopRated: 'Top rated',
    widgetTopRatedDesc: 'The series you scored highest.',
    topRatedEmpty: "You haven't rated any series yet.",
    widgetFavorites: 'Favorites',
    widgetFavoritesDesc: 'Visual grid with your favorite series.',
    favoritesEmpty: "You haven't added series to favorites yet.",
    widgetMyReviews: 'My reviews',
    widgetMyReviewsDesc: 'Your written reviews with status and verdict badges.',
    myReviewsEmpty: "You haven't written reviews yet.",
    widgetMyDisputes: 'My disputes',
    widgetMyDisputesDesc:
      'Disputes you opened against reports on your comments.',
    widgetMyComments: 'My comments',
    widgetMyCommentsDesc:
      'Full comments management: filters, bulk ops, edit, dispute, export.',
    widgetMyDiary: 'My BL Diary',
    widgetMyDiaryDesc:
      'Every private note you wrote on series and episodes, in chronological order.',
    loadError: 'Error loading your profile. Refresh the page.',
  },
  serieDashboard: {
    title: 'Dashboard view',
    subtitle: 'Customize this title page with reorderable widgets.',
    fromClassicLink: 'Try dashboard view',
    backToClassic: 'Classic view',
    actorsEmpty: 'No actors registered.',
    ratingsEmpty: 'No category ratings yet.',
    widgetHero: 'Hero',
    widgetHeroDesc: 'Cover image, title, key tags and synopsis.',
    widgetInfo: 'General information',
    widgetInfoDesc: 'Metadata: type, year, seasons, episodes, novel basis.',
    widgetActors: 'Cast',
    widgetActorsDesc: 'Main actors with their characters.',
    widgetRatings: 'Ratings by category',
    widgetRatingsDesc: 'Your scores by category (plot, cast, OST, etc).',
  },
  catalogoDashboard: {
    title: 'Catalog dashboard',
    subtitle: 'Global stats and recent additions of your personal catalog.',
    fromClassicLink: 'View dashboard',
    backToClassic: 'Classic view',
    totalSeries: 'Total series',
    totalSeasons: 'Seasons',
    totalEpisodes: 'Episodes',
    totalActors: 'Actors',
    totalCountries: 'Countries',
    recentlyAddedTitle: 'Recently added',
    recentlyAddedEmpty: 'No series added yet.',
    widgetStats: 'Global stats',
    widgetStatsDesc: 'Total counters across the catalog.',
    widgetRecentlyAdded: 'Recently added',
    widgetRecentlyAddedDesc: 'Latest series added to the catalog.',
  },
  adminDashboard: {
    title: 'Admin dashboard',
    subtitle: 'KPIs and active alerts for your admin role.',
    backToClassic: 'Back to classic admin',
    fromClassicLink: 'View dashboard',
    kpiSeries: 'Series',
    kpiReviews: 'Reviews',
    kpiComments: 'Public comments',
    kpiUsers: 'Users',
    alertsTitle: 'Active alerts',
    alertsEmpty: 'No pending alerts. Great job!',
    alertSeriesWithoutReview: '{count} series without published review',
    alertSeriesWithoutContent: '{count} series without embeddable content',
    alertCommentsReported: '{count} reported comment(s)',
    alertSuggestedSitesPending: '{count} pending site suggestion(s)',
    widgetKPIs: 'Main KPIs',
    widgetKPIsDesc:
      'Aggregated counters for series, reviews, comments and users.',
    widgetAlerts: 'Alerts',
    widgetAlertsDesc:
      'Items that need action: moderation, missing, suggestions.',
  },
  quickAdmin: {
    title: 'Quick actions',
    moderateComments: 'Moderate comments',
    manageContent: 'Manage content',
    reviewUsers: 'Review users',
    reports: 'Reports',
    auditLog: 'Audit log',
    news: 'News',
  },
  adminHero: {
    greeting: 'Hi, {name}',
    title: 'Admin panel',
    subtitle: 'Shortcuts to every management tool.',
    actionInsights: 'Insights',
    actionAuditLog: 'Audit',
    actionChangelog: 'Releases',
    actionUsers: 'Users',
  },
  runtimeJobs: {
    task: 'Task',
    playability: 'Videos and statistics',
    news: 'Find news',
    daily: 'Full daily workflow',
    playabilityHint: 'Checks YouTube availability and statistics.',
    newsHint:
      'Finds news and saves it for review. Does not publish automatically.',
    dailyHint: 'Runs video checks, news collection and expired log cleanup.',
    review: 'Review pending news',
    reviewHint:
      'Automatic proposals go to News, not Announcements. Publishing requires review.',
    busy: 'A task is already running. Try again when it finishes.',
    done: 'Task finished. See the results in the history.',
    failed: 'The task did not complete. Check the history before retrying.',
    newsDetail:
      'News: {created} new · {candidates} candidates · {sources} sources · {failed} failed sources',
  },
  adminRuntime: {
    pageTitle: 'Runtime Control',
    pageSubtitle: 'Live freeze status and cost-saver guardrails.',
    statusSection: 'Current status',
    controlsSection: 'Manual controls',
    errorsSection: 'Recent critical errors',
    refresh: 'Refresh',
    loading: 'Loading runtime status...',
    updatedAt: 'Updated',
    stateEnabled: 'Freeze enabled',
    stateForced: 'Freeze forced by env',
    stateAuto: 'Auto-freeze enabled',
    stateOn: 'Yes',
    stateOff: 'No',
    hitsInWindow: 'Window pressure',
    freezeRemaining: 'Freeze remaining',
    manualForce: 'Force global freeze',
    manualAi: 'Disable non-critical AI',
    manualLogging: 'Disable normal logging',
    manualAnonLogging: 'Disable anonymous logging',
    minutesLabel: 'Minutes',
    applyOn: 'ON',
    applyOff: 'OFF',
    noErrors: 'No recent critical errors.',
    errorWhen: 'When',
    errorPath: 'Path',
    errorDetails: 'Details',
    saveSuccess: 'Override applied',
    saveError: 'Could not apply override',
    loadError: 'Could not load runtime status',
    healthTitle: 'System health',
    healthSubtitle: 'Cron jobs and the services the site depends on.',
    healthRefresh: 'Refresh',
    healthLoadError: 'Could not load system health',
    cronTitle: 'Daily cron',
    cronHint:
      'Runs every day: checks which videos can be played in each country, fetches their YouTube views, looks for new news and deletes expired logs.',
    cronNext: 'Next run',
    cronRunNow: 'Run now',
    cronRunNowConfirm:
      'Runs the check now, without waiting for the schedule. Takes up to a minute and uses YouTube API quota.',
    cronRunNowDone: 'Done: {probed} of {scanned} videos checked',
    cronRunNowError: 'The check failed',
    cronEmpty:
      'No runs recorded yet. The next one, scheduled or manual, will be logged.',
    cronColDate: 'Date',
    cronColResult: 'Result',
    cronColTrigger: 'Trigger',
    cronColDuration: 'Duration',
    cronColDetail: 'Detail',
    cronOk: 'OK',
    cronFailed: 'Error',
    cronTriggerManual: 'Manual',
    cronTriggerSchedule: 'Scheduled',
    cronDetail: '{probed} of {scanned} checked · {changed} changes',
    cronDetailLogs: 'Cleanup: {deleted} expired logs deleted',
    cronDetailNews: 'News: {created} new to review',
    cronBacklog: 'some left for the next run',
    workflowsTitle: 'GitHub Actions',
    workflowBackup: 'Database backup',
    workflowSmoke: 'Smoke test',
    runSuccess: 'OK',
    runFailure: 'Failed',
    runSkipped: 'Skipped',
    runCancelled: 'Cancelled',
    runInProgress: 'Running',
    noData: 'No data',
    depsTitle: 'Dependencies',
    depDatabase: 'Database',
    depDatabaseDown: 'Not responding',
    statusOperational: 'Operational',
    statusMinor: 'Degraded',
    statusMajor: 'Down',
    deployTitle: 'Current deploy',
    deployEnv: 'Environment',
    deployRegion: 'Region',
    deployCommit: 'Commit',
    integrationsTitle: 'Integrations',
    integrationCron: 'Cron',
    integrationYoutube: 'YouTube Data API',
    integrationGemini: 'Gemini',
    integrationEmail: 'Email (Resend)',
    integrationPush: 'Push',
    integrationStorage: 'Storage (R2)',
    integrationConfigured: 'Configured',
    integrationMissing: 'Missing',
  },
  adminActivity: {
    title: 'Team activity',
    empty: 'No recent activity.',
    anonymous: 'Anonymous',
    actionCreate: 'Created',
    actionUpdate: 'Edited',
    actionDelete: 'Deleted',
    viewInLogs: 'View in full log',
  },
  topCommenters: {
    title: 'Featured community',
    empty: 'No recent comments.',
    roleAdmin: 'Admin',
    roleModerator: 'Mod',
  },
  activityChart: {
    title: 'Activity',
    empty: 'No recent activity.',
    seriesViews: 'Views',
    seriesActions: 'Admin actions',
    rangeWeek: 'Week',
    rangeMonth: 'Month',
    rangeYear: 'Year',
    rangeAria: 'Chart period',
    captionWeek: 'Last 7 days',
    captionMonth: 'Last 30 days',
    captionYear: 'Last 12 months',
    viewFullLog: 'View full log',
  },
  worldMap: {
    title: 'Countries visited',
    empty: 'No countries in your catalog yet.',
    serieSingular: 'series',
    seriePlural: 'series',
  },
  profileMode: {
    label: 'Mode',
    basic: 'Basic',
    advanced: 'Advanced',
    admin: 'Admin',
  },
  workspace: {
    backToCatalog: 'Back to catalog',
    viewPublic: 'Public view',
    metaSeasons: 'seasons',
    metaEpisodes: 'episodes',
    metaReviews: 'reviews',
    metaPrivateNotes: 'Private notes',
    actionEdit: 'Edit',
    tabOverview: 'Overview',
    tabOverviewPlaceholder: 'Series overview. Coming soon.',
    tabAnalysis: 'Episode analysis',
    tabAnalysisPlaceholder:
      'Dense table with tone, subplots, characters, tags and notes per episode. Coming soon.',
    tabNotes: 'Private notes',
    tabNotesPlaceholder: 'Team private notes about this series.',
    tabData: 'Data',
    tabDataPlaceholder: 'Raw editable metadata for the series.',
    tabReviews: 'Reviews',
    tabReviewsPlaceholder: 'Reviews linked to this series.',
    overviewSynopsis: 'Synopsis',
    overviewObservations: 'Observations',
    overviewReview: 'Personal review',
    overviewSoundtrack: 'Soundtrack',
    overviewUniverse: 'Universe',
    dataType: 'Type',
    dataFormat: 'Format',
    dataBasedOn: 'Based on',
    dataCatalogScope: 'Catalog scope',
    dataRating: 'Rating',
    dataCreatedAt: 'Created',
    dataUpdatedAt: 'Updated',
    tableColEpisode: 'Episode',
    tableColDuration: 'Duration',
    tableColTitle: 'Title',
    tableColTone: 'Tone',
    tableColToneHint: 'Dominant tone of the episode. To be implemented.',
    tableColSubplots: 'Subplots',
    tableColSubplotsHint:
      'Subplots that advance in this episode. To be implemented.',
    tableColSynopsis: 'Synopsis',
    tableColNotes: 'My notes',
    tableCellPending: 'pending',
    tableEmpty: 'This series has no episodes loaded yet.',
    rightRailLinkedReviews: 'Linked reviews',
    rightRailEmpty: 'No reviews yet for this series.',
    rightRailAnonymous: 'Anonymous',
    footerPublicReviewsTitle: 'Public reviews',
    footerPublicReviewsHint:
      'Reviews published by the community about this series.',
    footerPublicReviewsAction: 'View all',
    footerPrivateNotesTitle: 'Private notes',
    footerPrivateNotesHint:
      'Team notes not visible to the public. Editable per episode in the Analysis tab.',
    footerTeamActivityTitle: 'Team activity',
    footerTeamActivityHint:
      'Recent changes by admins/moderators on this series.',
    footerAdminToolsTitle: 'Tools',
    footerAdminToolsEdit: 'Edit series',
    footerAdminToolsView: 'View public',
    footerAdminToolsList: 'Back to list',
    footerPending: 'Coming soon',
  },
  completeness: {
    title: 'Completeness',
    missingLabel: 'Missing',
    tier: {
      low: 'Incomplete',
      mid: 'In progress',
      high: 'Complete',
    },
    field: {
      synopsis: 'Synopsis',
      imageUrl: 'Poster',
      directors: 'Director',
      country: 'Country',
      year: 'Year',
      originalTitle: 'Original title',
      review: 'Review',
      tags: 'Tags (≥3)',
      soundtrack: 'Soundtrack',
      airDays: 'Air days',
      cast: 'Cast',
    },
  },
  directorProfile: {
    aliasesLabel: 'Aliases',
    linksLabel: 'External links',
    linkImdb: 'IMDb',
    linkMdl: 'MyDramaList',
    linkWiki: 'Wikipedia',
    birthYear: 'b. {year}',
    awardsTitle: 'Awards',
    featuredWorksTitle: 'Featured works',
    biographyTitle: 'Biography',
    filmographyTitle: 'Filmography',
    filmographyEmpty: 'No series recorded yet.',
    seriesDirected: '{n} series directed',
    backToIndex: 'Browse all directors',
    alsoActed: 'Also acted',
  },
  ver: {
    searchPlaceholder: 'Search series, studios or official titles...',
    searchShowTooltip: 'Show search',
    searchHideTooltip: 'Hide search',
    countryPlaceholder: '🌍 All countries',
    platformPlaceholder: '🎬 Platform',
    onlyCuratedLabel: 'Curated only',
    viewStreaming: 'Carousels',
    viewGrid: 'Grid',
    contributeButton: 'Contribute Series',
    deleteSuccess: 'Series deleted',
    deleteError: 'Error deleting series',
    deleteConfirmTitle: 'Delete series?',
    deleteConfirmDescription:
      'The series and all its embedded episodes will be deleted.',
    deleteConfirmOk: 'Yes, delete',
    deleteConfirmCancel: 'Cancel',
    deleteAriaLabel: 'Delete series',
    removeConfirmTitle: 'Remove this series from /ver?',
    removeConfirmDescription:
      'Its episode embeds are cleared, so it stops showing up here. The series entry, its episodes and user progress stay untouched.',
    removeConfirmOk: 'Remove from /ver',
    removeAriaLabel: 'Remove series from /ver',
    removeSuccess: 'The series was removed from /ver. Its entry is intact.',
    removeError: 'Could not remove the series from /ver.',
    heroSpotlightBadge: 'Series of the Week',
    heroYoutubeTag: 'Official YouTube Release',
    heroVimeoTag: 'Vimeo On Demand',
    heroEpisodesBadge: '{count} official videos',
    heroPlayButton: 'Play Now',
    heroInfoButton: 'Details & Cast',
    heroCollapseTooltip: 'Minimize featured',
    heroExpandTooltip: 'Show featured',
    configureButton: 'Configure categories',
    drawerTitle: 'Carousel categories',
    drawerHint:
      'Choose which categories to show and in what order. Drag to reorder.',
    resetButton: 'Reset',
    dragHandleAria: 'Drag to reorder',
    scrollPrev: 'Previous',
    scrollNext: 'Next',
    categoryRecentlyAdded: 'Recently added',
    categoryThailand: 'Thailand',
    categoryKorea: 'South Korea',
    categoryCommunity: 'Community contributed',
    categoryIndieVimeo: 'Vimeo & independent',
    resultsTitle: 'Search Results',
    clearFilters: 'Clear filters',
    emptyDescription:
      "We couldn't find series with those filters. Try a different country or title.",
    cardEpisodesBadge: '{count} videos',
    cardPlayButton: 'Play',
    geoRestrictedBadge: 'Restricted in your region',
    partiallyUnavailableBadge: '{count} of {total} available here',
    unavailableHereBadge: 'Not available in your country',
    pageTitle: 'Watch here',
    pageSubtitle:
      "Episodes from the studios' official channels. Free, no account needed.",
    allWatchableTitle: 'Everything you can watch here',
  },
  actorProfile: {
    funFactsTitle: 'Fun Facts',
    biographyTitle: 'Biography',
    filmographyTitle: 'Filmography',
    filmographyEmpty: 'No credits recorded yet.',
    participations: '{n} credits',
    mainRole: 'Lead',
    backToIndex: 'Browse all actors',
    externalLinksTitle: 'Links',
    aliasesTitle: 'Also known as',
    alsoDirected: 'Also directed',
  },
  companyProfile: {
    catalogTitle: 'Produced series',
    catalogEmpty: 'No series linked to this company yet.',
    seriesCount: '{n} series',
    websiteLabel: 'Website',
    youtubeLabel: 'YouTube channel',
    foundedLabel: 'Founded in',
    countryLabel: 'Country',
    backToIndex: 'Browse all companies',
  },
  peopleIndex: {
    actorsTitle: 'Actors',
    actorsSubtitle: 'The full cast of the catalog, sorted by number of titles.',
    directorsTitle: 'Directors',
    directorsSubtitle: 'The people directing the series in the catalog.',
    companiesTitle: 'Production companies',
    companiesSubtitle: 'The studios behind the series in the catalog.',
    searchPlaceholder: 'Search by name...',
    sortLabel: 'Sort',
    sortCredits: 'Most titles',
    sortAZ: 'A-Z',
    sortZA: 'Z-A',
    nationalityAll: 'All nationalities',
    creditsCount: '{n} titles',
    seriesCount: '{n} series',
    resultsCount: '{n} results',
    emptyTitle: 'No results',
    emptyDescription: 'Try another name or clear the filters.',
    clearFilters: 'Clear filters',
    prevPage: 'Previous',
    nextPage: 'Next',
    pageIndicator: 'Page {current} of {total}',
    incompleteBadge: 'Incomplete profile',
  },
  glosario: {
    heroBadge: 'Culture & Ethical Translation',
    heroTitle: 'BL & GL Cultural Glossary',
    heroSubtitle:
      'Asian dramas have unique cultural codes. Here you can look up the real meaning of Thai honorifics (P’, N’, Khun), Korean (Oppa, Hyung) and Japanese (Senpai, -kun) ones, affectionate terms (Faen, Ti-lak), and avoid typical machine-translation mistakes.',
    searchPlaceholder: 'Search term (e.g: P’, Faen, SOTUS, Oppa, Senpai)...',
    countryAll: 'All countries',
    countryThailand: 'Thailand',
    countryKorea: 'South Korea',
    countryJapan: 'Japan',
    countryChina: 'China',
    countryGeneral: 'General / Fandom',
    categoryAll: 'All',
    categoryHonorifics: 'Honorifics',
    categoryRelationships: 'Relationships & Romance',
    categoryGenreConcepts: 'Genres & Concepts',
    categoryUniversity: 'University Culture',
    categoryFandom: 'Fandom',
    tagsLabel: 'Tags:',
    viewDictionary: 'Dictionary',
    viewTrivia: 'Trivia',
    sectionResources: 'Resources',
    sectionContribute: 'Contribute',
    resourcesTitle: 'Recommended external resources',
    resourcesDescription:
      'We use external references as a complementary source and always credit them clearly, without replacing the editorial work of the glossary itself.',
    resourcesEmptyTitle: 'No resources yet',
    resourcesEmptyDescription:
      'Managed from /admin/sitios under the "Glosario Cultural" category.',
    resourceThaiDescription:
      'Reading, pronunciation, and cultural context guides for Thai and honorific usage.',
    resourceJapaneseDescription:
      'Reference material for honorifics, everyday phrases, and Japanese social nuance.',
    resourceKoreanDescription:
      'Practical guides on honorifics, etiquette, and social usage in Korean.',
    contributeTitle: 'Contribute to the glossary',
    contributeDescription:
      'Suggest a new term or clarification. Submissions stay in review before publication.',
    pendingReview: 'Pending review',
    approvedTerms: 'Approved',
    fieldTerm: 'Term',
    fieldTransliteration: 'Transliteration',
    fieldMeaning: 'Meaning',
    fieldContext: 'Cultural context',
    fieldExamples: 'Usage examples (optional)',
    fieldCommonMistake: 'Common translation mistake (optional)',
    fieldSourceName: 'Source / site',
    fieldSourceUrl: 'Source URL',
    fieldNotes: 'Editing notes',
    submitSuggestion: 'Submit suggestion',
    reviewQueue: 'Review queue',
    emptyQueue: 'No suggestions yet.',
    statusPending: 'Pending',
    statusApproved: 'Approved',
    statusRejected: 'Rejected',
    approveAction: 'Approve',
    rejectAction: 'Reject',
    meaningLabel: 'Meaning:',
    examplesLabel: 'Examples:',
    commonMistakeLabel: 'Common translation mistake:',
    sourceLabel: 'Source:',
    emptyTitle: 'No terms found',
    emptyDescription:
      'Try a different search or change the country/category filters.',
    backToGlossary: 'Back to glossary',
    relatedSeriesTitle: 'Related series',
    relatedTermsTitle: 'More glossary terms',
    viewTermDetail: 'View term page',
  },
  glosarioQuiz: {
    promptTemplate: 'What does "{term}" mean?',
    questionCounter: 'Question {current} of {total}',
    scoreLabel: 'You got {score} out of {total}',
    correctFeedback: 'Correct!',
    incorrectFeedbackPrefix: 'Incorrect. The right answer was:',
    nextButton: 'Next',
    finishButton: 'Finish',
    finishTitle: 'Trivia complete!',
    playAgainButton: 'Play again',
    bestScoreLabel: 'Your best score: {score} out of {total}',
    promptTermTemplate: 'Which term means "{meaning}"?',
    promptOriginTemplate: 'Which country does "{term}" come from?',
    promptScriptTemplate: 'How is "{term}" written in its original language?',
    learnMore: 'See it in the glossary',
  },
  airDayStatus: {
    today: 'New episode today',
    delayed1: 'Aired yesterday (1d behind)',
    delayed2: '2 days behind',
    delayedMany: '{days} days behind',
    tagToday: 'Today',
    tagDelayed: '+{days}d',
    airDaysTooltip: 'Airing day(s): {days} ({status})',
    upToDate: "You're all caught up",
    tagUpToDate: 'Caught up',
  },
  estrenos: {
    title: "What's airing this week",
    subtitle:
      "Based on the airing day we have on file. We don't confirm times, or that the episode is already up.",
    disclaimer:
      'This schedule covers currently airing shows from the curated catalog. Each one stays for 16 weeks after we add it, longer than a season runs.',
    seeAll: 'See the full week',
    today: 'Today',
    moreCount: '+{count} more',
    emptyDay: 'Nothing this day',
    emptyTitle: 'No shows currently airing',
    emptyDescription:
      'Right now no catalog series has an airing day on file. When a new season starts, it shows up here.',
    emptyAction: 'Go to the catalog',
    dayMonday: 'Monday',
    dayTuesday: 'Tuesday',
    dayWednesday: 'Wednesday',
    dayThursday: 'Thursday',
    dayFriday: 'Friday',
    daySaturday: 'Saturday',
    daySunday: 'Sunday',
    subscribeTooltip: 'Notify me about this show',
    unsubscribeTooltip: 'Stop notifying me',
  },
  recommendations: {
    similarTitle: 'If you liked this',
    similarSubtitle: 'Series with shared themes, cast or genres',
    forYouTitle: 'For you',
    forYouSubtitle:
      'Based on what you follow, have watched and marked as favorite',
    popularTitle: 'Most followed on MundoBL',
    popularSubtitle:
      'Once you follow or finish series, suggestions picked for you will show up here',
    similarTo: 'Similar to {title}',
    seeSimilar: 'See similar series',
  },
  onboarding: {
    title: 'What are you watching right now?',
    subtitle:
      "Pick up to {n} airing shows and the episode you're on. They'll go to your list and we'll let you know when there's something new.",
    limit: 'You can pick up to {n} shows',
    picked: 'Picked',
    episodeLabel: "Episode you're on",
    justStarting: 'Just starting',
    episodeOption: 'On episode {n}',
    seasonEpisodeOption: 'S{season} · on episode {n}',
    follow: 'Follow ({n})',
    skip: 'Not now',
    saved: "Done, they're in your list",
    error: "Couldn't save. Please try again.",
    browseCatalog: 'Not here? Find it in the catalog',
  },
  tracking: {
    summaryFinished: 'You finished it.',
    summaryWantToWatch: "It's on your watch list.",
    summaryDropped: 'You dropped it.',
    summaryPausedAt: "Paused: you've watched {current} of {total} episodes.",
    summaryPaused: 'Paused.',
    summaryAt: "You've watched {current} of {total} episodes.",
    summaryEmpty: "You haven't marked any episodes yet.",
    summaryEmptyNoEpisodes: 'Seen it? Mark it and it stays in your history.',
    wantToWatch: 'Want to watch',
    inWantList: 'On my list',
    startWatching: "I'm watching it",
    markAllWatched: "I've seen it all",
    pause: 'Pause it',
    drop: 'I dropped it',
    clearIntent: 'Remove “{label}”',
    intentCleared: 'Done, removed.',
    moreOptions: 'More options',
    unwatchConfirm: 'Unmark as watched?',
    signupTitle: 'This only lives in this browser',
    signupBody:
      'With a free account you have it on your phone and your computer, and it is not lost if you clear your browser data. Every account also counts when we ask platforms for series.',
    signupAction: 'Save it to an account',
    signupDismiss: 'Not now',
    localFooter: 'Saved in this browser.',
    localFooterAction: 'Sign in to keep it everywhere',
    freeNoAccountTitle: 'Free to watch, no account needed',
    freeNoAccountBody:
      'Episodes come from official channels. Your progress stays in this browser; if you sign in, it is saved to your account.',
    markChapterShort: 'Mark',
    activityThisWeek: '{n} episodes watched this week',
    pageViews: '{n} views',
    quickSaved: '“{title}”: {label}',
    quickTrigger: 'Add to my list',
    quickWatching: "I'm watching it…",
    quickWatched: "I've seen it",
    quickClear: 'Remove from my list',
    filterWantList: 'Want to watch',
  },
  localLibrary: {
    title: "What you're following",
    intro: 'Saved in this browser, no account.',
    emptyTitle: "You're not following any series yet",
    emptyBody:
      'Mark episodes or tap “Want to watch” on any series and it shows up here. No account needed.',
    loadFailed: "We couldn't load some series. Your progress is still saved.",
    progress: '{watched} of {total} episodes',
    watchChapter: 'Watch {code}',
    seeAll: 'See all',
  },
  activityPrivacy: {
    toggleLabel: 'Add my activity to the anonymous counters',
    countedHint:
      'On: each episode you watch adds one to its series, without saying who it was.',
    notCountedHint: 'Off in this browser: we count nothing.',
    browserSignal:
      'Your browser asks not to be measured (Global Privacy Control or Do Not Track): we count nothing.',
  },
  communityAlias: {
    appearsAs: 'In the ranking you appear as “{alias}”.',
    change: 'Change',
    cooldown: 'You can change it again in a few minutes.',
    firstWords:
      'Moon|Star|Breeze|Rain|Cloud|Wave|Flower|Flame|Shadow|Spark|Feather|Pearl|Rose|Mist|Dawn|Tide|Leaf|Snow|Ember|Silk|Gem|Candle|Melody|Song',
    secondWords:
      'September|April|Midnight|Summer|Autumn|Winter|Spring|Tokyo|Bangkok|Seoul|Taipei|Shanghai|Crystal|Jade|Honey|Lavender|Cinnamon|Coral|Ivory|Amber|Cherry|Bamboo|Lotus|Sakura',
    template: '{second} {first}',
    optInLabel: 'Participate in the community with my pseudonymous Alias',
    optInHintOn:
      'Active: your likes and participation are linked to "{alias}". Zero personal data, we never reveal your Google account or IP.',
    optInHintOff:
      'Off (default): your activity only adds to server counters without being linked to any pseudonym.',
    yourAlias: 'Your pseudonymous alias:',
    visitorBadge: 'Current browser',
    accountBadge: 'Your account',
  },
  producerReport: {
    title: 'Report for producers',
    short: 'Anonymous numbers to request series',
    intro:
      'Aggregated, anonymous activity, ready to show producers and platforms.',
    window: '{days} days',
    copy: 'Copy summary',
    copied: 'Summary copied',
    copyFailed: "Couldn't copy",
    copyHeader: 'MundoBL: last {days} days ({from} to {to})',
    copyAccounts:
      '{accounts} registered accounts, {active} active in the period',
    copyChapters: '{chapters} episodes watched ({browser} without an account)',
    copySeries:
      '- {title}: {chapters} episodes watched, {trackers} accounts follow it',
    accounts: 'Registered accounts',
    activeAccounts: 'Active accounts',
    chapters: 'Episodes watched',
    chaptersHint: '{account} with an account · {browser} without',
    views: 'Plays',
    wants: 'Want to watch',
    finishes: 'Finished',
    trackers: 'Accounts following',
    privacy:
      'No personal data: daily counters, with no user, IP or cookie. The team is not counted.',
    bySeries: 'By series',
    byChannel: 'By official channel',
    byCountry: 'By country',
    outbound: 'Clicks to platforms',
    series: 'Series',
    channel: 'Channel',
    seriesCount: 'Series',
    country: 'Country',
    unknownCountry: 'Unknown',
    platform: 'Platform',
    clicks: 'Clicks',
    verFunnelTitle: 'Playback funnel in /ver',
    verFunnelHint:
      'First-party operational measurement: entries to /ver, playback starts, completed views (80%), likes, and outbound clicks to official channels.',
    openVer: 'Entries to /ver',
    playStarts: 'Playback starts',
    likes: 'Likes on MundoBL',
    outboundClicks: 'Clicks to channels',
    trafficSectionTitle: 'Traffic by section (sizing)',
    trafficSection: 'Section',
    trafficViews: 'Visits',
    copyVerFunnel:
      'MundoBL /ver: {openVer} entries, {playStarts} playback starts, {views} completed episodes, {likes} likes, and {outboundClicks} outbound clicks to official channels.',
  },
  airingAlert: {
    schedule: 'Airs: {days}',
    body: "We'll let you know on release day so you don't miss the new episode.",
    action: 'Notify me when the next episode is out',
    loginHint: 'You sign in with Google. We never post anything.',
    done: "Done: we'll remind you every {days}.",
    emailOffer:
      "By email too? A Monday digest with what's airing that week. Unsubscribe in one click.",
    emailAction: 'Yes, by email too',
    emailSkip: 'Not now',
    emailDone: 'Done, it arrives on Mondays.',
    error: "Couldn't turn on the alert. Please try again.",
    notificationTitle: 'New episode of {title} today',
    notificationBody:
      "It's release day. The series page shows where to watch it.",
    digestSubject: 'Your series this week',
    digestIntro: "Here's what's airing and what you're halfway through.",
    digestAiring: 'Airing this week',
    digestWatching: 'Still watching',
    digestAction: 'Open my series',
    digestReason:
      'You get this because you turned on the email digest on MundoBL.',
    digestUnsubscribe: 'Unsubscribe',
    funnelTitle: 'Release alerts',
    funnelOffers: 'Button shown',
    funnelClicks: 'Tapped',
    funnelActivated: 'Alert turned on',
    funnelHint:
      'How many times the "Notify me" button was shown on airing series, how many times it was tapped and how many ended with an alert turned on (sign-in included). Anonymous, staff excluded.',
  },
  reactions: {
    groupLabel: 'Reactions',
    addLabel: 'React with {name} ({n})',
    removeLabel: 'Remove your {name} reaction ({n})',
    names: {
      laugh: 'Laughing',
      love: 'Love it',
      fire: 'Fire',
      cry: 'Crying',
      mindblown: 'Mind blown',
      clap: 'Applause',
      wow: 'Surprised',
      hot: 'Hot',
      smirk: 'Smirk',
      kiss: 'Kiss',
    },
    choose: 'Choose reactions',
    hint: 'How did this story make you feel? You can choose more than one reaction and change them whenever you like.',
    emptyHint: 'No reactions yet. You can leave the first one.',
    saveError: 'Your reaction could not be saved. Please try again.',
  },
  seriesFacts: {
    title: 'Series facts',
    subtitle: 'What the community says before you start it.',
    empty: 'No data yet',
    staffSource: 'Confirmed by the team',
    communitySource: 'Voted by {n} people',
    contribute: 'Add facts',
    modalTitle: 'What happens in this series?',
    modalHint:
      'Only vote on what you know. A fact shows up once at least 3 people agree.',
    unknown: "Don't know",
    official: 'Save as official fact',
    officialHint:
      'Published immediately and takes priority over the consensus. The community can confirm it or contribute another answer.',
    done: 'Done',
    saveError: "Couldn't save. Try again.",
    facts: {
      kiss: 'Do they kiss?',
      intimacy: 'Intimate scenes',
      together: 'Does the couple end up together?',
      ending: 'Ending',
      drama: 'Drama level',
      sidecouple: 'Side couple',
      triangle: 'Love triangle or cheating',
    },
    values: {
      kiss: {
        none: 'No kiss',
        yes: 'Yes',
        several: 'Several kisses',
      },
      intimacy: {
        none: 'None',
        implied: 'Implied',
        shown: 'Shown',
      },
      together: {
        yes: 'Yes',
        no: 'No',
        open: 'Open ending',
      },
      ending: {
        happy: 'Happy',
        sad: 'Sad',
        bittersweet: 'Bittersweet',
      },
      drama: {
        light: 'Light',
        medium: 'Medium',
        heavy: 'Heavy',
      },
      sidecouple: {
        yes: 'Yes',
        no: 'No',
      },
      triangle: {
        yes: 'Yes',
        no: 'No',
      },
    },
    spoilerWarning:
      'May contain spoilers about the story and its ending. You choose whether to see them.',
    communityAnswers: 'Community answers',
    clearOfficial: 'Remove curated fact and use consensus',
  },
  teamTasks: {
    title: 'Team tasks',
    subtitle:
      'Everything we are working on: community reports, tasks, design and decisions, on one board.',
    viewBoard: 'Board',
    viewTable: 'List',
    newTask: 'New task',
    statMine: 'Mine open',
    loadError: 'Could not load tasks',
    moveSuccess: 'Moved to {stage}',
    moveError: 'Could not move the task',
    columnEmpty: 'Nothing here',
    dragInstructions:
      'To move a task with the keyboard: press space to pick it up, arrow keys to choose a column and space to drop it. Escape cancels.',
    stageBacklog: 'Backlog',
    stageReady: 'Ready',
    stageInProgress: 'In progress',
    stageInReview: 'In review',
    stageDone: 'Done',
    stageDiscarded: 'Discarded',
    stageBacklogHint: 'Written down, not yet defined or prioritised.',
    stageReadyHint: 'Well defined with criteria: ready to start.',
    stageInProgressHint: 'Someone is working on it now.',
    stageInReviewHint: 'Ready for review: code, design or QA check.',
    stageDoneHint: 'Finished and released. Stays here for 30 days.',
    stageDiscardedHint: 'Will not be done. Leave the reason in a comment.',
    priorityLow: 'Low',
    priorityMedium: 'Medium',
    priorityHigh: 'High',
    priorityCritical: 'Critical',
    typeBug: 'Bug',
    typeFeature: 'Feature',
    typeIdea: 'Idea',
    typeTask: 'Task',
    typeDecision: 'Decision',
    typeEpic: 'Epic',
    fieldParent: 'Epic',
    noParent: 'No epic',
    parentLocked:
      'This task has subtasks, so it cannot sit inside another epic.',
    partOf: 'Part of {key}',
    sectionSubtasks: 'Subtasks',
    subtasksEmpty:
      'No subtasks yet. Split the epic into small steps, each with an owner.',
    newSubtask: 'New subtask',
    subtaskProgress: '{done} of {total} done',
    handOffTo: 'Hand off to {name}',
    activityParent: '{who} changed the epic: {from} → {to}',
    teamAuthor: 'MundoBL team',
    parentError:
      'Could not move it to that epic. An epic cannot sit inside another one.',
    disciplineQa: 'QA',
    disciplineDesign: 'Design',
    disciplineProduct: 'Product',
    disciplineDev: 'Development',
    categoryGeneral: 'General',
    categoryFrontend: 'Frontend',
    categoryBackend: 'Backend',
    categoryCatalog: 'Catalog',
    categoryUi: 'UI / UX',
    categoryInfra: 'Infrastructure',
    fromCommunity: 'From the community',
    fromTeam: 'From the team',
    unassigned: 'Unassigned',
    githubLinked: 'Linked to GitHub',
    searchPlaceholder: 'Search by title or description',
    filterAnyone: 'Anyone',
    filterMine: 'Assigned to me',
    filterAllDisciplines: 'All roles',
    filterAllTypes: 'All types',
    filterAllCategories: 'All areas',
    filterOrigin: 'Origin',
    filterAllOrigins: 'Team and community',
    filterActive: 'Open',
    filterAll: 'All',
    tableEmpty: 'No tasks match these filters',
    columnKey: 'Key',
    columnUpdated: 'Last update',
    fieldTitle: 'Title',
    fieldTitlePlaceholder: 'What needs to be done, in one line',
    fieldType: 'Type',
    fieldStage: 'Column',
    fieldPriority: 'Priority',
    fieldDiscipline: 'Role',
    fieldCategory: 'Area',
    fieldAssignee: 'Assignee',
    noDiscipline: 'No role',
    fieldDescription: 'Description',
    fieldDescriptionHint:
      'For a bug: steps to reproduce, what you expected, what happened and on which device.',
    fieldCriteria: 'Acceptance criteria',
    fieldCriteriaHint: 'How we know it is done. One line per criterion.',
    fieldAiContext: 'AI context',
    fieldAiContextHint:
      'Related pages, files, database tables and decisions. It goes into the AI brief.',
    fieldGithub: 'GitHub link',
    fieldGithubHint: 'Optional: the PR, issue or branch for this task.',
    fieldGithubInvalid: 'Must be an https://github.com/… link',
    createTitle: 'New task',
    createConfirm: 'Create task',
    createSuccess: 'Task created',
    createError: 'Could not create the task',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    saveSuccess: 'Saved',
    saveError: 'Could not save',
    backToBoard: 'Back to the board',
    sectionDetails: 'Definition',
    sectionImages: 'Screenshots',
    imageAlt: 'Screenshot for {key}',
    sectionConversation: 'Conversation',
    sectionConversationHint:
      'Questions, progress and agreements. Internal notes are only visible to the team.',
    sectionActivity: 'History',
    sectionTracking: 'Tracking',
    sectionAi: 'Work with AI',
    emptyDescription: 'No description yet.',
    emptyCriteria: 'No criteria yet: define them before moving it to Ready.',
    emptyAiContext: 'No AI context yet.',
    commentsEmpty: 'No comments yet',
    commentsEmptyHint: 'Leave a question, an update or a decision.',
    internalNote: 'Internal note',
    commentPlaceholder: 'Write a comment (Ctrl + Enter to send)',
    commentInternalOn: 'Internal note: only the team sees it',
    commentPublic: 'Comment visible on /feedback',
    commentPublicReporter: 'Public reply: the reporter gets notified',
    commentSend: 'Comment',
    commentError: 'Could not send the comment',
    activityEmpty: 'No activity yet.',
    activityNone: 'none',
    someone: 'Someone',
    activityCreated: '{who} created the task in {to}',
    activityStage: '{who} moved it from {from} to {to}',
    activityPriority: '{who} changed the priority from {from} to {to}',
    activityAssignee: '{who} changed the assignee: {from} → {to}',
    activityDiscipline: '{who} changed the role from {from} to {to}',
    activityType: '{who} changed the type from {from} to {to}',
    activityCategory: '{who} changed the area from {from} to {to}',
    activityDetails: '{who} edited: {fields}',
    reportedBy: 'Reported by',
    createdAt: 'Created',
    votes: 'Votes',
    aiBriefHint:
      'Copy the brief and paste it into Claude: it carries the definition, criteria, context, conversation and repo rules.',
    aiBriefCopy: 'Copy AI brief',
    aiBriefCopied: 'Brief copied: paste it into Claude',
    branchCopy: 'Copy branch name',
    branchCopied: 'Branch name copied',
    copyError: 'Could not copy',
    notifyAssignedTitle: 'You were assigned {key}',
    notifyCommentTitle: 'New comment on {key}',
  },
  catalogLanding: {
    exploreInCatalog: 'Filter in full catalog',
    exploreByCountry: 'Browse by country',
    exploreCollections: 'Featured collections',
    titleCountSingular: '1 title',
    titleCountPlural: '{n} titles',
    emptyTitle: 'No titles in this collection yet',
    emptyDescription:
      'Browse the full catalog to discover more series and movies.',
    viewFullCatalog: 'View full catalog',
  },
};

// Traducciones generadas por IA (Gemini) viven en archivos separados para
// mantener este archivo manejable y permitir regeneracion individual con
// `npx tsx scripts/translate-locales.ts {code}`. Si encontras una frase que
// sonara mejor, podes editar directamente el archivo del locale — la
// regeneracion es opcional.
//
// IMPORTANTE — estos 8 locales NO se importan de forma estatica a proposito.
// Antes se importaban todos aca y `MESSAGES` los mergeaba en un solo objeto de
// ~1.4 MB que terminaba en el bundle de CUALQUIER visitante (verificado: el
// chunk mas pesado del build traia strings en japones aunque el visitante
// jamas hubiera tocado el selector de idioma). `es` y `en` se quedan
// bundleados porque son el default y el fallback de `t()`; los otros 8 se
// cargan bajo demanda con `loadLocaleMessages()`, que usa `import()` dinamico
// — el consumidor es `LocaleProvider`, que ya sabe degradar a `en` mientras el
// locale elegido termina de llegar.
//
// Para agregar un locale nuevo: sumarlo a `LAZY_LOCALE_LOADERS` (no a
// `MESSAGES`) ademas de los pasos de `src/i18n/config.ts`.
export const MESSAGES: Partial<Record<SupportedLocale, TranslationShape>> = {
  es,
  en,
};

type LazyLocale = Exclude<SupportedLocale, 'es' | 'en'>;

const LAZY_LOCALE_LOADERS: Record<
  LazyLocale,
  () => Promise<{ default: TranslationShape }>
> = {
  it: () => import('./locales/it'),
  de: () => import('./locales/de'),
  fr: () => import('./locales/fr'),
  ja: () => import('./locales/ja'),
  ko: () => import('./locales/ko'),
  'zh-CN': () => import('./locales/zh-CN'),
  'zh-TW': () => import('./locales/zh-TW'),
  th: () => import('./locales/th'),
};

/** Devuelve las traducciones de un locale, cargandolo bajo demanda si hace
 *  falta. `es`/`en` resuelven al toque (ya estan en memoria). */
export async function loadLocaleMessages(
  locale: SupportedLocale
): Promise<TranslationShape> {
  const bundled = MESSAGES[locale as 'es' | 'en'];
  if (bundled) return bundled;
  const mod = await LAZY_LOCALE_LOADERS[locale as LazyLocale]();
  return mod.default;
}

type Join<K extends string, P extends string> = `${K}.${P}`;

type Leaves<T> = T extends string
  ? never
  : {
      [K in keyof T & string]: T[K] extends string ? K : Join<K, Leaves<T[K]>>;
    }[keyof T & string];

export type TranslationKey = Leaves<TranslationShape>;
