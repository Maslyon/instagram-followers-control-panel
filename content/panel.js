(() => {
  "use strict";

  const APP_ID = "iu-app";

  const IG_HEADERS = {
    "x-ig-app-id": "936619743392459",
    "x-requested-with": "XMLHttpRequest"
  };

  const { DEFAULT_TIMINGS, TIMING_FIELDS, PROFILES, detectProfile } = globalThis.MaslyonConfig;

  const DEFAULT_FILTERS = { verified: true, private: true, noAvatar: true, showHidden: false };

  const PANEL_WIDTH = 500;
  const PANEL_HEIGHT = 700;
  const PANEL_MIN_W = 340;
  const PANEL_MIN_H = 320;
  const PANEL_MARGIN = 18;
  const MAX_RETRIES = 3;
  const PAGE_SIZE = 200;
  const SAFE_PAGE_SIZE = 50;
  const MAX_PAGES = 1200;
  const MAX_PASSES = 20;
  const BIG_ACCOUNT = 1000;
  const USERNAME_PATTERN = /^[a-z0-9._]{1,30}$/;

  const I18N = {
    en: {
      title: "Maslyon",
      subtitle: "Instagram control panel",
      findTitle: "Look at an account",
      findPlaceholder: "Username",
      scanShort: "Scan",
      mineTitle: "My account",
      othersTitle: "Other accounts",
      otherTag: "Other account",
      othersEmpty: "Accounts you scan by username are listed here. Scan them again later to see what changed.",
      cardCounts: "{followers} followers · {following} following",
      cardLost: "Unfollowed",
      removeAccount: "Remove",
      removeTitle: "Remove {name}?",
      removeBody: "This account and all its saved scans are deleted from this browser. This cannot be undone.",
      backHome: "Back to accounts",
      findingAccount: "Finding the account",
      targetInvalid: "Enter a valid username: letters, numbers, dots and underscores only.",
      targetNotFound: "{name} was not found. Check the spelling; the account may also be closed or may have blocked you.",
      targetLimited: "Instagram only shows a small part of this account's list, so a correct analysis is not possible. Nothing was saved.",
      targetUnreadable: "Instagram returned an empty list for this account. It is probably private and you do not follow it. Nothing was saved.",
      bigAccountNote: "This account has many followers, so the scan can take a while. You can cancel at any time.",
      loadingFollowing_other: "Loading the accounts they follow",
      cueNonFollowers_other: "accounts do not follow this account back",
      cueFans_other: "followers are not followed back by this account",
      cueLost_other: "accounts unfollowed this account",
      cueVanished_other: "accounts vanished from its following list",
      allClear_other: "All clear - everyone this account follows follows it back.",
      foundNone_other: "Everyone this account follows follows it back.",
      fansSummary_other: "{count} accounts follow this account without being followed back",
      chLost_other: "Unfollowed this account",
      chVanished_other: "Gone from its following list",
      chNewFollowing_other: "Newly followed by this account",
      followingGap_other: "Instagram reports {expected} accounts in this following list but only {got} of them could be read, so nothing was saved. Wait a few minutes and scan again; raising the delays in settings helps.",
      snapshotEmpty_other: "Instagram returned nothing for this following list, so no snapshot was saved. Reload instagram.com and try again.",
      welcomeBody: "We'll scan only the people you follow and use Instagram's follow-back status to keep the scan fast. Nothing is changed on your account during the scan.",
      scanBtn: "Scan now",
      scanning: "Scanning",
      loadingFollowing: "Loading the people you follow",
      loadingFollowers: "Checking follow-back status",
      paused: "Paused",
      pause: "Pause",
      resume: "Resume",
      cancel: "Cancel",
      ofTotal: "{current} of {total}",
      ofUnknown: "{current} so far",
      scanCompletedToast: "{count} non-followers found",
      scanFailed: "Scan failed",
      retry: "Try again",
      goBack: "Back to results",
      search: "Search by name or username",
      filterVerified: "Verified",
      filterPrivate: "Private",
      filterNoAvatar: "No profile picture",
      filterShowHidden: "Hidden users",
      foundCount: "{count} non-followers",
      foundOne: "1 non-follower",
      foundNone: "Nice — everyone you follow follows you back.",
      noMatches: "No users match your filters.",
      hide: "Hide",
      unhide: "Unhide",
      hideTooltip: "Hide from this list",
      unhideTooltip: "Show again",
      openProfile: "Open profile",
      copy: "Copy",
      copyAll: "Copy all",
      copiedToast: "Copied {count} usernames",
      selectAll: "Select all",
      selectNone: "Clear",
      selectedCount: "{count} selected",
      unfollow: "Unfollow",
      unfollowConfirmTitle: "Unfollow {count} users?",
      unfollowConfirmBody: "Accounts are unfollowed one by one with short random pauses to protect your account. You can pause or stop at any time; unfollows that already went through cannot be undone from here.",
      unfollowLimitNote: "Only the first {limit} selected accounts will be processed in one run (limit in settings).",
      unfollowBlocked: "Instagram blocked the action ({reason}). Stopped to protect your account. Wait a while before trying again.",
      unfollowStoppedLimit: "Run limit reached ({limit}). Start another run later.",
      failReason_rate_limit: "rate limit",
      failReason_checkpoint: "security check",
      failReason_login: "signed out",
      failReason_network: "network error",
      failReason_html_response: "Instagram did not accept the request",
      failReason_token_missing: "session token not found (reload the page)",
      failReason_unverified: "could not verify the result",
      failReason_still_following: "still following",
      failReason_http: "error {code}",
      failedHeading: "Failed",
      igResponse: "Instagram response: {detail}",
      goneTag: "Not found",
      goneTip: "This profile can no longer be found: the account may be deactivated, deleted, or has blocked you.",
      profileLabel: "Speed profile",
      profileSafe: "Safe",
      profileSafeDesc: "Slowest, lowest risk",
      profileBalanced: "Balanced",
      profileBalancedDesc: "Recommended",
      profileFast: "Fast",
      profileFastDesc: "Quicker, higher risk",
      profileCustom: "Custom",
      advanced: "Advanced timings",
      unfollowMaxPerRun: "Max unfollows per run",
      unfollowConfirmBtn: "Yes, unfollow {count}",
      unfollowing: "Unfollowing",
      currently: "Currently",
      nextActionIn: "Next action in {seconds}s",
      cooldownIn: "Cooldown — {seconds}s",
      idle: "Ready",
      unfollowDoneTitle: "Done",
      unfollowDoneBody: "{ok} unfollowed, {fail} failed",
      settings: "Settings",
      settingsTitle: "Speed settings",
      settingsBody: "Pick how fast the panel works. Faster profiles finish sooner but make Instagram more likely to limit your account.",
      minScanDelay: "Min scan delay (ms)",
      maxScanDelay: "Max scan delay (ms)",
      scanPauseEvery: "Long pause every N pages",
      scanPauseLength: "Long pause length (ms)",
      minUnfollowDelay: "Min unfollow delay (ms)",
      maxUnfollowDelay: "Max unfollow delay (ms)",
      unfollowPauseEvery: "Cooldown every N unfollows",
      unfollowPauseLength: "Cooldown length (ms)",
      restoreDefaults: "Restore defaults",
      save: "Save",
      saved: "Settings saved",
      cookieMissing: "Could not read your login cookie. Make sure you are signed in.",
      csrfMissing: "Could not read csrftoken cookie.",
      requestFailed: "Request failed: {status}",
      tooManyRequests: "Instagram is rate-limiting requests. Try again later or increase delays in settings.",
      emptyFollowing: "Instagram returned an empty following list, so the scan was stopped instead of marking everyone as vanished. Reload instagram.com, make sure you are signed in, and try again.",
      snapshotSuspicious: "This scan returned far fewer accounts than the last saved snapshot, so nothing was saved and the vanished list was skipped. That is almost always an incomplete fetch (rate limit), not real unfollows. Try again later.",
      tab_overview: "Overview",
      tab_nonfollowers: "No follow-back",
      tab_fans: "Fans",
      tab_changes: "Changes",
      tab_history: "History",
      statFollowers: "Followers",
      statFollowing: "Following",
      statMutual: "Mutual",
      cueNonFollowers: "accounts do not follow you back",
      cueFans: "follow you, you do not follow them",
      cueLost: "accounts unfollowed you",
      cueGained: "new followers",
      cueVanished: "accounts vanished from your following list",
      allClear: "All clear - everyone you follow follows you back.",
      noFollowerData: "This scan could not read your follower list, so follower stats are blank. Wait a bit and scan again.",
      comparedWith: "Compared with the snapshot from {date}",
      firstRunNote: "First snapshot saved. Scan again in a few days and the changes and chart will fill in.",
      chartNeedsMore: "The chart needs scans from at least two different dates.",
      chartAria: "Followers and following over time",
      fansSummary: "{count} accounts follow you that you do not follow back",
      listCount: "{count} accounts",
      csv: "CSV",
      csvSaved: "{count} rows downloaded as CSV",
      chLost: "Unfollowed you",
      chGained: "New followers",
      chVanished: "Gone from your following list",
      chNewFollowing: "You started following",
      changesUnavailable: "No earlier snapshot to compare against.",
      noChanges: "Nothing changed since your last scan.",
      noFollowerHistory: "The earlier snapshot has no follower list, so follower changes could not be computed. Snapshots from now on will include it.",
      colDate: "Date",
      historyNote: "{count} snapshots found. Every saved scan is listed automatically.",
      resizeTip: "Drag to resize, double-click to reset",
      sizeReset: "Panel size reset",
      storedViewNote: "These numbers come from the saved snapshot of {date}, not a live scan. Scan again for current data.",
      close: "Close",
      minimize: "Minimize",
      expand: "Expand",
      language: "Language",
      pillScanning: "Scanning {current}/{total}",
      pillUnfollowing: "Unfollowing {current}/{total}",
      pillResults: "{count} non-followers",
      pillIdle: "Open",
      tabNonFollowers: "Non-followers",
      tabGhosts: "Vanished",
      ghostsIntro: "Accounts that were in your previous saved \"following\" list but are gone now — usually they removed you from both their followers and following (so they no longer appear in your list).",
      ghostsNone: "No vanished accounts since your last saved scan.",
      ghostsFirstRun: "First run — a baseline of your following list was saved. Run a scan again later to detect who has vanished.",
      ghostsBaseline: "Compared with the snapshot from {date}",
      ghostsCount: "{count} accounts vanished from your following list",
      ghostBadgeTip: "Vanished accounts since last scan",
      snapshotSavedDate: "Snapshot saved for {date}",
      snapshotSaveError: "Snapshot could not be saved: {msg}",
      snapshotEmpty: "Instagram returned nothing for your following list, so no snapshot was saved. Reload instagram.com and try again.",
      partialScan: "Instagram stopped answering part way through this scan, so the lists below are incomplete and nothing was saved. Raise the delays in settings or try again later.",
      followingGap: "Instagram reports {expected} accounts in your following list but only {got} of them could be read, so nothing was saved. Wait a few minutes and scan again; raising the delays in settings helps.",
      followerGap: "Instagram reports {expected} followers but only {got} of them could be read, so nothing was saved. Wait a few minutes and scan again; raising the delays in settings helps.",
      rescanBtn: "Scan again",
      err_unknown: "Something unexpected went wrong.",
      err_account_required: "No account was selected for this action.",
      err_date_required: "The snapshot date is not valid.",
      err_db_blocked: "The local database is locked by another window. Close the other Instagram tabs and try again.",
      err_db_aborted: "The local database transaction was interrupted. Try again.",
      err_import_empty: "No snapshots were found in this file.",
      err_account_unresolved: "The data does not say which account it belongs to.",
      err_tab_required: "No tab was found for this action.",
      err_unknown_message: "The background service did not recognise this request.",
      err_messaging_unavailable: "Extension messaging is not available on this page.",
      err_worker_unreachable: "The background service could not be reached. Reload the page and try again.",
      err_empty_response: "The background service returned an empty response. Try again.",
      err_request_failed: "The request did not complete. Try again."
    },
    tr: {
      title: "Maslyon",
      subtitle: "Instagram kontrol paneli",
      findTitle: "Bir hesabı incele",
      findPlaceholder: "Kullanıcı adı",
      scanShort: "Tara",
      mineTitle: "Benim hesabım",
      othersTitle: "Diğer hesaplar",
      otherTag: "Diğer hesap",
      othersEmpty: "Kullanıcı adıyla taradığın hesaplar burada listelenir. Değişimi görmek için daha sonra tekrar tara.",
      cardCounts: "{followers} takipçi · {following} takip",
      cardLost: "Takipten çıkan",
      removeAccount: "Kaldır",
      removeTitle: "{name} kaldırılsın mı?",
      removeBody: "Bu hesap ve tüm kayıtlı taramaları bu tarayıcıdan silinir. Bu işlem geri alınamaz.",
      backHome: "Hesaplara dön",
      findingAccount: "Hesap aranıyor",
      targetInvalid: "Geçerli bir kullanıcı adı yaz: yalnızca harf, rakam, nokta ve alt çizgi.",
      targetNotFound: "{name} bulunamadı. Yazımı kontrol et; hesap kapatılmış veya seni engellemiş de olabilir.",
      targetLimited: "Instagram bu hesabın listesinin yalnızca küçük bir kısmını gösteriyor, bu yüzden doğru analiz yapılamaz. Hiçbir şey kaydedilmedi.",
      targetUnreadable: "Instagram bu hesap için boş liste döndürdü. Büyük ihtimalle gizli bir hesap ve sen takip etmiyorsun. Hiçbir şey kaydedilmedi.",
      bigAccountNote: "Bu hesabın takipçisi çok, tarama uzun sürebilir. İstediğin an iptal edebilirsin.",
      loadingFollowing_other: "Takip ettiği hesaplar yükleniyor",
      cueNonFollowers_other: "kişi bu hesabı geri takip etmiyor",
      cueFans_other: "takipçisini bu hesap geri takip etmiyor",
      cueLost_other: "kişi bu hesabı takipten çıktı",
      cueVanished_other: "hesap takip listesinden kayboldu",
      allClear_other: "Her şey yolunda — bu hesabın takip ettiği herkes onu geri takip ediyor.",
      foundNone_other: "Bu hesabın takip ettiği herkes onu geri takip ediyor.",
      fansSummary_other: "Bu hesabı takip eden ama geri takip edilmeyen {count} hesap",
      chLost_other: "Bu hesabı takipten çıkanlar",
      chVanished_other: "Takip listesinden kaybolanlar",
      chNewFollowing_other: "Yeni takip ettikleri",
      followingGap_other: "Instagram bu hesabın takip listesinde {expected} hesap bildiriyor ama bunların yalnızca {got} tanesi okunabildi; bu yüzden kayıt oluşturulmadı. Birkaç dakika bekleyip tekrar tara, ayarlardan gecikmeleri artırmak yardımcı olur.",
      snapshotEmpty_other: "Instagram bu hesabın takip listesi için hiçbir şey döndürmedi, bu yüzden kayıt oluşturulmadı. instagram.com'u yenileyip tekrar dene.",
      welcomeBody: "Sadece takip ettiklerin taranır ve Instagram'ın geri takip durumuyla hızlıca kontrol edilir. Tarama sırasında hesabında hiçbir şey değişmez.",
      scanBtn: "Taramayı başlat",
      scanning: "Taranıyor",
      loadingFollowing: "Takip ettiklerin yükleniyor",
      loadingFollowers: "Geri takip durumu kontrol ediliyor",
      paused: "Duraklatıldı",
      pause: "Duraklat",
      resume: "Devam et",
      cancel: "İptal",
      ofTotal: "{current} / {total}",
      ofUnknown: "Şu ana kadar {current}",
      scanCompletedToast: "{count} takip etmeyen bulundu",
      scanFailed: "Tarama başarısız",
      retry: "Tekrar dene",
      goBack: "Sonuçlara dön",
      search: "İsim veya kullanıcı adı ara",
      filterVerified: "Onaylı",
      filterPrivate: "Gizli",
      filterNoAvatar: "Profil resmi yok",
      filterShowHidden: "Gizlenen kullanıcılar",
      foundCount: "{count} takip etmeyen",
      foundOne: "1 takip etmeyen",
      foundNone: "Harika — takip ettiğin herkes seni takip ediyor.",
      noMatches: "Filtrelerinle eşleşen kullanıcı yok.",
      hide: "Gizle",
      unhide: "Göster",
      hideTooltip: "Bu listeden gizle",
      unhideTooltip: "Tekrar göster",
      openProfile: "Profili aç",
      copy: "Kopyala",
      copyAll: "Tümünü kopyala",
      copiedToast: "{count} kullanıcı adı kopyalandı",
      selectAll: "Tümünü seç",
      selectNone: "Temizle",
      selectedCount: "{count} seçili",
      unfollow: "Takibi bırak",
      unfollowConfirmTitle: "{count} kullanıcının takibi bırakılsın mı?",
      unfollowConfirmBody: "Hesabını korumak için kişiler tek tek, kısa rastgele aralıklarla takipten çıkarılır. İstediğin an duraklatıp durdurabilirsin; tamamlanan işlemler buradan geri alınamaz.",
      unfollowLimitNote: "Tek seferde yalnızca ilk {limit} seçili hesap işlenir (sınır ayarlardan değişir).",
      unfollowBlocked: "Instagram işlemi engelledi ({reason}). Hesabını korumak için durduruldu. Bir süre bekleyip tekrar dene.",
      unfollowStoppedLimit: "Tur sınırına ulaşıldı ({limit}). Sonraki turu daha sonra başlat.",
      failReason_rate_limit: "istek sınırı",
      failReason_checkpoint: "güvenlik doğrulaması",
      failReason_login: "oturum kapalı",
      failReason_network: "ağ hatası",
      failReason_html_response: "Instagram isteği kabul etmedi",
      failReason_token_missing: "oturum anahtarı bulunamadı (sayfayı yenile)",
      failReason_unverified: "sonuç doğrulanamadı",
      failReason_still_following: "hâlâ takipte",
      failReason_http: "hata {code}",
      failedHeading: "Başarısız",
      igResponse: "Instagram yanıtı: {detail}",
      goneTag: "Bulunamıyor",
      goneTip: "Bu profil artık bulunamıyor: hesap dondurulmuş, silinmiş veya seni engellemiş olabilir.",
      profileLabel: "Hız profili",
      profileSafe: "Güvenli",
      profileSafeDesc: "En yavaş, en az riskli",
      profileBalanced: "Dengeli",
      profileBalancedDesc: "Önerilen",
      profileFast: "Hızlı",
      profileFastDesc: "Daha hızlı, daha riskli",
      profileCustom: "Özel",
      advanced: "Gelişmiş süreler",
      unfollowMaxPerRun: "Tur başına en fazla takip bırakma",
      unfollowConfirmBtn: "Evet, {count} kişiyi bırak",
      unfollowing: "Takip bırakılıyor",
      currently: "Şu an",
      nextActionIn: "Sonraki işlem {seconds} sn sonra",
      cooldownIn: "Mola — {seconds} sn",
      idle: "Hazır",
      unfollowDoneTitle: "Tamamlandı",
      unfollowDoneBody: "{ok} başarılı, {fail} başarısız",
      settings: "Ayarlar",
      settingsTitle: "Hız ayarları",
      settingsBody: "Panelin ne kadar hızlı çalışacağını seç. Hızlı profiller daha çabuk biter ama Instagram'ın hesabını kısıtlama ihtimalini artırır.",
      minScanDelay: "Min tarama gecikmesi (ms)",
      maxScanDelay: "Maks tarama gecikmesi (ms)",
      scanPauseEvery: "Her N sayfada uzun mola",
      scanPauseLength: "Uzun mola süresi (ms)",
      minUnfollowDelay: "Min takip bırakma gecikmesi (ms)",
      maxUnfollowDelay: "Maks takip bırakma gecikmesi (ms)",
      unfollowPauseEvery: "Her N takip bırakmada mola",
      unfollowPauseLength: "Mola süresi (ms)",
      restoreDefaults: "Varsayılana dön",
      save: "Kaydet",
      saved: "Ayarlar kaydedildi",
      cookieMissing: "Giriş çerezi okunamadı. Giriş yaptığından emin ol.",
      csrfMissing: "csrftoken çerezi okunamadı.",
      requestFailed: "İstek başarısız: {status}",
      tooManyRequests: "Instagram istekleri kısıtlıyor. Sonra dene veya ayarlardan gecikmeleri artır.",
      emptyFollowing: "Instagram boş bir takip listesi döndürdü. Herkesi kaybolmuş saymamak için tarama durduruldu. instagram.com'u yenile, giriş yaptığından emin ol ve tekrar dene.",
      snapshotSuspicious: "Bu tarama son kayda göre çok daha az hesap döndürdü; bu yüzden hiçbir şey kaydedilmedi ve kaybolanlar listesi atlandı. Bu neredeyse her zaman eksik veri çekiminden (limit) kaynaklanır, gerçek takipten çıkma değildir. Sonra tekrar dene.",
      tab_overview: "Özet",
      tab_nonfollowers: "Takip etmeyen",
      tab_fans: "Hayranlar",
      tab_changes: "Değişim",
      tab_history: "Geçmiş",
      statFollowers: "Takipçi",
      statFollowing: "Takip",
      statMutual: "Karşılıklı",
      cueNonFollowers: "kişi seni geri takip etmiyor",
      cueFans: "kişi seni takip ediyor, sen etmiyorsun",
      cueLost: "kişi seni takipten çıkardı",
      cueGained: "yeni takipçi",
      cueVanished: "hesap takip listenden kayboldu",
      allClear: "Her şey yolunda — takip ettiğin herkes seni geri takip ediyor.",
      noFollowerData: "Bu taramada takipçi listesi çekilemedi, bu yüzden takipçi analizleri boş. Biraz bekleyip tekrar tara.",
      comparedWith: "{date} tarihli kayıt ile karşılaştırıldı",
      firstRunNote: "İlk kayıt oluşturuldu. Birkaç gün sonra tekrar tarayınca değişim ve grafik dolmaya başlar.",
      chartNeedsMore: "Grafik için en az iki farklı tarihte tarama gerekiyor.",
      chartAria: "Takipçi ve takip sayısının zaman içindeki değişimi",
      fansSummary: "Seni takip eden ama senin takip etmediğin {count} hesap",
      listCount: "{count} hesap",
      csv: "CSV",
      csvSaved: "{count} satır CSV olarak indirildi",
      chLost: "Seni takipten çıkaranlar",
      chGained: "Yeni takipçiler",
      chVanished: "Takip listenden kaybolanlar",
      chNewFollowing: "Yeni takip ettiklerin",
      changesUnavailable: "Karşılaştırma için önceki bir kayıt bulunamadı.",
      noChanges: "Son taramadan bu yana değişiklik yok.",
      noFollowerHistory: "Önceki kayıtta takipçi listesi yok, bu yüzden takipçi değişimi hesaplanamadı. Bundan sonraki kayıtlar bu bilgiyi içerecek.",
      colDate: "Tarih",
      historyNote: "{count} kayıt bulundu. Kayıtlı tüm taramalar otomatik listelenir.",
      resizeTip: "Sürükleyerek boyutlandır, çift tıkla sıfırla",
      sizeReset: "Panel boyutu sıfırlandı",
      storedViewNote: "Bu sayılar {date} tarihli kayıttan geliyor, canlı tarama değil. Güncel veri için yeniden tara.",
      close: "Kapat",
      minimize: "Küçült",
      expand: "Aç",
      language: "Dil",
      pillScanning: "Taranıyor {current}/{total}",
      pillUnfollowing: "Bırakılıyor {current}/{total}",
      pillResults: "{count} takip etmeyen",
      pillIdle: "Aç",
      tabNonFollowers: "Takip etmeyenler",
      tabGhosts: "Kaybolanlar",
      ghostsIntro: "Önceki kayıtlı \"takip ettiklerin\" listende olup şu an listede olmayan hesaplar — genelde seni hem takipçilerinden hem de takip listesinden çıkardıkları için artık listende görünmezler.",
      ghostsNone: "Son kayıttan bu yana kaybolan hesap yok.",
      ghostsFirstRun: "İlk çalıştırma — takip listenin referans kaydı oluşturuldu. Kimlerin kaybolduğunu görmek için daha sonra tekrar tara.",
      ghostsBaseline: "{date} tarihli kayıt ile karşılaştırıldı",
      ghostsCount: "{count} hesap takip listenden kayboldu",
      ghostBadgeTip: "Son taramadan bu yana kaybolan hesaplar",
      snapshotSavedDate: "{date} tarihli kayıt oluşturuldu",
      snapshotSaveError: "Kayıt oluşturulamadı: {msg}",
      snapshotEmpty: "Instagram takip listen için hiçbir şey döndürmedi, bu yüzden kayıt oluşturulmadı. instagram.com'u yenileyip tekrar dene.",
      partialScan: "Instagram tarama ortasında yanıt vermeyi bıraktı; aşağıdaki listeler eksik ve hiçbir kayıt oluşturulmadı. Ayarlardan gecikmeleri artır ya da daha sonra tekrar dene.",
      followingGap: "Instagram takip listende {expected} hesap bildiriyor ama bunların yalnızca {got} tanesi okunabildi; bu yüzden kayıt oluşturulmadı. Birkaç dakika bekleyip tekrar tara, ayarlardan gecikmeleri artırmak yardımcı olur.",
      followerGap: "Instagram {expected} takipçi bildiriyor ama bunların yalnızca {got} tanesi okunabildi; bu yüzden kayıt oluşturulmadı. Birkaç dakika bekleyip tekrar tara, ayarlardan gecikmeleri artırmak yardımcı olur.",
      rescanBtn: "Tekrar tara",
      err_unknown: "Beklenmeyen bir hata oluştu.",
      err_account_required: "İşlem için bir hesap seçilmedi.",
      err_date_required: "Kayıt tarihi geçersiz.",
      err_db_blocked: "Yerel veritabanı başka bir pencere tarafından kilitlenmiş. Diğer Instagram sekmelerini kapatıp tekrar dene.",
      err_db_aborted: "Yerel veritabanı işlemi yarıda kesildi. Tekrar dene.",
      err_import_empty: "Bu dosyada tarama kaydı bulunamadı.",
      err_account_unresolved: "Veri hangi hesaba ait olduğunu yazmıyor.",
      err_tab_required: "İşlem yapılacak sekme bulunamadı.",
      err_unknown_message: "Bu istek arka plan servisi tarafından tanınmadı.",
      err_messaging_unavailable: "Eklenti mesajlaşması bu sayfada kullanılamıyor.",
      err_worker_unreachable: "Arka plan servisine ulaşılamadı. Sayfayı yenileyip tekrar dene.",
      err_empty_response: "Arka plan servisi boş yanıt döndü. Tekrar dene.",
      err_request_failed: "İstek tamamlanamadı. Tekrar dene."
    }
  };

  const SVG = {
    back: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    minimize: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="7.25" width="10" height="1.5" rx="0.75" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    gear: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm6.7 2.5a6.7 6.7 0 0 0-.1-1.1l1.4-1.1-1.5-2.6-1.7.7a6.6 6.6 0 0 0-1.9-1.1L10.5 1h-3l-.4 1.8a6.6 6.6 0 0 0-1.9 1.1l-1.7-.7L1.9 5.8 3.3 6.9a6.7 6.7 0 0 0 0 2.2L1.9 10.2l1.5 2.6 1.7-.7a6.6 6.6 0 0 0 1.9 1.1L7.5 15h3l.4-1.8a6.6 6.6 0 0 0 1.9-1.1l1.7.7 1.5-2.6-1.4-1.1c.1-.4.1-.7.1-1.1z"/></svg>',
    open: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M6 3h7v7M13 3L6.5 9.5M9 13H3V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="currentColor" d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6L12 2zm6 11l1 2.8L22 17l-3 .8L18 21l-1-3.2L14 17l3-1.2 1-2.8z"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="currentColor" d="M12 2 1 21h22L12 2zm0 6 7.5 13h-15L12 8zm-1 4v4h2v-4h-2zm0 5v2h2v-2h-2z"/></svg>',
    check: '<svg viewBox="0 0 16 16" width="36" height="36" aria-hidden="true"><path fill="currentColor" d="M14 4.5L6 12.5l-4-4L3 7.5l3 3 7-7z"/></svg>',
    ghost: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2a8 8 0 0 0-8 8v11l2.4-1.6L8.8 21l2.4-1.6L12 21l1.2-1.6L15.6 21l2.4-1.6L20 21V10a8 8 0 0 0-8-8zm-2.5 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/></svg>'
  };

  globalThis.MaslyonConfig.mergeLangs(I18N, "panel");

  const state = {
    mode: "idle",
    scanPaused: false,
    scanCancelled: false,
    unfollowPaused: false,
    unfollowCancelled: false,
    progress: { current: 0, total: 0, label: "scanning", note: "" },
    waitUntil: 0,
    waitReason: "",
    users: [],
    followingCount: 0,
    followersCount: 0,
    followersTotal: 0,
    selected: new Set(),
    hidden: new Set(),
    log: [],
    search: "",
    filters: { ...DEFAULT_FILTERS },
    timings: { ...DEFAULT_TIMINGS },
    panelPos: null,
    panelSize: null,
    minimized: false,
    language: "en",
    error: "",
    accountId: "",
    username: "",
    target: null,
    accounts: [],
    accountsReady: false,
    findQuery: "",
    opening: false,
    followers: [],
    history: [],
    analytics: null,
    openSection: "",
    resultTab: "overview",
    snapshotInfo: {},
    scanTruncated: false,
    listGap: null
  };

  const goneAccounts = new Set();
  let countdownTimer = null;
  let toastTimer = null;
  let settingsLoaded = false;
  let opening = false;
  let usernamePromise = null;

  function analyticsLib() {
    return globalThis.MaslyonAnalytics;
  }

  function sendMessage(type, payload) {
    return globalThis.MaslyonProtocol.send(type, payload);
  }

  function applySettings(stored) {
    const data = stored && typeof stored === "object" ? stored : {};
    state.hidden = new Set(Array.isArray(data.hidden) ? data.hidden : []);
    state.timings = { ...DEFAULT_TIMINGS, ...(data.timings && typeof data.timings === "object" ? data.timings : {}) };
    state.filters = { ...DEFAULT_FILTERS, ...(data.filters && typeof data.filters === "object" ? data.filters : {}) };
    state.panelPos = data.panelPos && typeof data.panelPos === "object" ? data.panelPos : null;
    state.panelSize = data.panelSize && typeof data.panelSize === "object" ? data.panelSize : null;
    state.minimized = Boolean(data.minimized);
    state.language = globalThis.MaslyonConfig.normalizeLanguage(data.language);
  }

  async function loadSettings() {
    if (settingsLoaded) return;
    try {
      applySettings(await sendMessage("settings.get"));
    } catch {
      applySettings(null);
    }
    settingsLoaded = true;
  }

  function persist() {
    try {
      sendMessage("settings.set", {
        hidden: [...state.hidden],
        timings: state.timings,
        filters: state.filters,
        panelPos: state.panelPos,
        panelSize: state.panelSize,
        minimized: state.minimized,
        language: state.language
      }).catch(() => {});
    } catch {}
  }

  function t(key, vars) {
    const dict = I18N[state.language] || I18N.en;
    const other = viewingOther() ? dict[key + "_other"] ?? I18N.en[key + "_other"] : undefined;
    const template = other ?? dict[key] ?? I18N.en[key] ?? key;
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
  }

  function errorCode(error) {
    if (!error) return "unknown";
    if (typeof error === "string") return error;
    if (error.code) return String(error.code);
    return error.message ? String(error.message) : String(error);
  }

  function errorMessage(error) {
    const code = errorCode(error);
    const dict = I18N[state.language] || I18N.en;
    const key = "err_" + code;
    return dict[key] || I18N.en[key] || t("err_unknown");
  }

  function todayStr() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function readAccount() {
    state.accountId = getCookie("ds_user_id") || "";
    state.error = state.accountId ? "" : t("cookieMissing");
  }

  function ensureUsername() {
    if (!usernamePromise) usernamePromise = resolveUsername();
    return usernamePromise;
  }

  async function resolveUsername() {
    state.username = usernameFromPage() || getCookie("ds_user") || storedUsername() || state.accountId;
    return state.username;
  }

  function usernameFromPage() {
    if (!/^\d+$/.test(state.accountId)) return "";
    const pattern = new RegExp('"username":"([A-Za-z0-9._]{1,30})"[^{}]{0,400}?"id":"' + state.accountId + '"');
    const match = document.documentElement.innerHTML.match(pattern);
    return match ? match[1] : "";
  }

  function storedUsername() {
    const own = ownAccount();
    return own && own.username ? own.username : "";
  }

  function ownAccount() {
    return state.accounts.find((account) => account.accountId === state.accountId) || null;
  }

  function otherAccounts() {
    return state.accounts.filter((account) => account.accountId !== state.accountId && account.trackedBy.includes(state.accountId));
  }

  function viewingOther() {
    return Boolean(state.target && state.target.accountId && state.target.accountId !== state.accountId);
  }

  function subjectId() {
    return state.target && state.target.accountId ? state.target.accountId : state.accountId;
  }

  function subjectName() {
    const name = state.target ? state.target.username : state.username;
    return name && name !== state.accountId ? "@" + name : t("mineTitle");
  }

  function selectSubject(target) {
    state.target = target;
    state.history = [];
    state.selected.clear();
    state.search = "";
  }

  function cleanupExisting() {
    if (typeof window.__iuCleanup === "function") {
      try { window.__iuCleanup(); } catch {}
    }
    document.getElementById(APP_ID)?.remove();
  }

  function mount() {
    const root = document.createElement("div");
    root.id = APP_ID;
    document.body.appendChild(root);
    window.__iuCleanup = unmount;
    window.addEventListener("resize", onViewportResize);
    renderShell();
  }

  function unmount() {
    window.removeEventListener("resize", onViewportResize);
    stopCountdown();
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    document.getElementById(APP_ID)?.remove();
    if (window.__iuCleanup === unmount) window.__iuCleanup = null;
  }

  function isOpen() {
    return Boolean(document.getElementById(APP_ID));
  }

  async function open() {
    if (opening || isOpen()) return;
    opening = true;
    try {
      cleanupExisting();
      await loadSettings();
      readAccount();
      mount();
      bootHome();
    } finally {
      opening = false;
    }
  }

  function close() {
    unmount();
  }

  async function toggle() {
    if (isOpen()) close();
    else await open();
  }

  function renderShell() {
    const root = document.getElementById(APP_ID);
    if (!root) return;
    if (state.minimized) {
      root.innerHTML = `
        <button class="iu-pill" data-action="expand" type="button" aria-label="${escapeAttr(t("expand"))}">
          <span class="iu-pill-dot ${pillStateClass()}"></span>
          <span data-pill-label>${escapeHTML(pillLabel())}</span>
        </button>
      `;
      root.querySelector("[data-action='expand']")?.addEventListener("click", () => setMinimized(false));
      applyPanelPosition();
      return;
    }
    root.innerHTML = `
      <section class="iu-panel" role="dialog" aria-label="${escapeAttr(t("title"))}">
        <header class="iu-header" data-drag>
          <div class="iu-brand">
            <span class="iu-brand-dot" aria-hidden="true"></span>
            <div class="iu-brand-text">
              <strong>${escapeHTML(t("title"))}</strong>
              <span data-subtitle>${escapeHTML(t("subtitle"))}</span>
            </div>
          </div>
          <div class="iu-header-actions">
            <button type="button" data-action="settings" aria-label="${escapeAttr(t("settings"))}" title="${escapeAttr(t("settings"))}">${SVG.gear}</button>
            <button type="button" data-action="language" aria-haspopup="dialog" aria-label="${escapeAttr(t("language"))}" title="${escapeAttr(t("language"))}"><span data-lang>${escapeHTML(state.language.toUpperCase())}</span></button>
            <button type="button" data-action="minimize" aria-label="${escapeAttr(t("minimize"))}" title="${escapeAttr(t("minimize"))}">${SVG.minimize}</button>
            <button type="button" data-action="close" aria-label="${escapeAttr(t("close"))}" title="${escapeAttr(t("close"))}">${SVG.close}</button>
          </div>
        </header>
        <div class="iu-body" data-body></div>
        <footer class="iu-credit">${globalThis.MaslyonCredit ? globalThis.MaslyonCredit.creditHTML() : ""}</footer>
        <div class="iu-resize" data-resize role="separator" aria-label="${escapeAttr(t("resizeTip"))}" title="${escapeAttr(t("resizeTip"))}"></div>
      </section>
    `;
    bindHeader(root);
    bindDrag(root.querySelector("[data-drag]"));
    bindResize(root.querySelector("[data-resize]"));
    applyPanelPosition();
    renderBody();
  }

  function bindHeader(root) {
    root.querySelector("[data-action='close']")?.addEventListener("click", () => unmount());
    root.querySelector("[data-action='minimize']")?.addEventListener("click", () => setMinimized(true));
    root.querySelector("[data-action='settings']")?.addEventListener("click", showSettings);
    root.querySelector("[data-action='language']")?.addEventListener("click", showLanguages);
  }

  function defaultPanelSize() {
    return {
      w: clamp(PANEL_WIDTH, PANEL_MIN_W, Math.max(PANEL_MIN_W, window.innerWidth - 24)),
      h: clamp(PANEL_HEIGHT, PANEL_MIN_H, Math.max(PANEL_MIN_H, window.innerHeight - 36))
    };
  }

  function currentPanelSize() {
    const saved = state.panelSize;
    if (!saved || !Number.isFinite(saved.w) || !Number.isFinite(saved.h)) return defaultPanelSize();
    return {
      w: clamp(saved.w, PANEL_MIN_W, Math.max(PANEL_MIN_W, window.innerWidth - 16)),
      h: clamp(saved.h, PANEL_MIN_H, Math.max(PANEL_MIN_H, window.innerHeight - 16))
    };
  }

  function applyPanelPosition() {
    const root = document.getElementById(APP_ID);
    if (!root) return;
    const node = root.querySelector(".iu-panel") || root.querySelector(".iu-pill");
    if (!node) return;
    if (node.classList.contains("iu-panel")) {
      const size = currentPanelSize();
      node.style.width = size.w + "px";
      node.style.height = size.h + "px";
    }
    const pos = state.panelPos;
    if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) {
      const max = panelBounds(node);
      node.style.left = clamp(pos.x, 0, max.x) + "px";
      node.style.top = clamp(pos.y, 0, max.y) + "px";
      node.style.right = "auto";
      node.style.bottom = "auto";
    } else {
      node.style.left = "auto";
      node.style.top = "auto";
      node.style.right = PANEL_MARGIN + "px";
      node.style.bottom = PANEL_MARGIN + "px";
    }
  }

  function panelBounds(node) {
    const rect = node.getBoundingClientRect();
    return {
      x: Math.max(0, window.innerWidth - rect.width),
      y: Math.max(0, window.innerHeight - rect.height)
    };
  }

  function bindDrag(handle) {
    if (!handle) return;
    const panel = handle.closest(".iu-panel");
    if (!panel) return;
    let startX = 0, startY = 0, originX = 0, originY = 0, dragging = false;
    handle.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      dragging = true;
      const rect = panel.getBoundingClientRect();
      originX = rect.left; originY = rect.top;
      startX = event.clientX; startY = event.clientY;
      panel.style.left = originX + "px"; panel.style.top = originY + "px";
      panel.style.right = "auto"; panel.style.bottom = "auto";
      handle.setPointerCapture(event.pointerId);
      handle.classList.add("iu-dragging");
    });
    handle.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const max = panelBounds(panel);
      const x = clamp(originX + (event.clientX - startX), 0, max.x);
      const y = clamp(originY + (event.clientY - startY), 0, max.y);
      panel.style.left = x + "px"; panel.style.top = y + "px";
    });
    const stop = (event) => {
      if (!dragging) return;
      dragging = false;
      handle.releasePointerCapture?.(event.pointerId);
      handle.classList.remove("iu-dragging");
      const rect = panel.getBoundingClientRect();
      state.panelPos = { x: rect.left, y: rect.top };
      persist();
    };
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  function bindResize(grip) {
    if (!grip) return;
    const panel = grip.closest(".iu-panel");
    if (!panel) return;
    let startX = 0, startY = 0, startW = 0, startH = 0, originX = 0, originY = 0;
    let lastW = 0, lastH = 0, lastX = 0, lastY = 0;
    let active = false, queued = false;

    grip.addEventListener("pointerdown", (event) => {
      active = true;
      const rect = panel.getBoundingClientRect();
      const size = currentPanelSize();
      startX = event.clientX; startY = event.clientY;
      startW = rect.width || size.w;
      startH = rect.height || size.h;
      originX = rect.left || parseFloat(panel.style.left) || 0;
      originY = rect.top || parseFloat(panel.style.top) || 0;
      lastW = startW; lastH = startH; lastX = originX; lastY = originY;
      panel.style.left = originX + "px";
      panel.style.top = originY + "px";
      panel.style.right = "auto";
      panel.style.bottom = "auto";
      grip.setPointerCapture?.(event.pointerId);
      panel.classList.add("iu-resizing");
      event.preventDefault();
    });

    grip.addEventListener("pointermove", (event) => {
      if (!active) return;
      const maxW = Math.max(PANEL_MIN_W, window.innerWidth - 16);
      const maxH = Math.max(PANEL_MIN_H, window.innerHeight - 16);
      lastW = clamp(startW + (event.clientX - startX), PANEL_MIN_W, maxW);
      lastH = clamp(startH + (event.clientY - startY), PANEL_MIN_H, maxH);
      lastX = clamp(originX, 0, Math.max(0, window.innerWidth - lastW));
      lastY = clamp(originY, 0, Math.max(0, window.innerHeight - lastH));
      panel.style.width = lastW + "px";
      panel.style.height = lastH + "px";
      panel.style.left = lastX + "px";
      panel.style.top = lastY + "px";
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; repaintVLists(); });
    });

    const stop = (event) => {
      if (!active) return;
      active = false;
      grip.releasePointerCapture?.(event.pointerId);
      panel.classList.remove("iu-resizing");
      state.panelSize = { w: Math.round(lastW), h: Math.round(lastH) };
      state.panelPos = { x: Math.round(lastX), y: Math.round(lastY) };
      persist();
      repaintVLists();
      const body = panel.querySelector("[data-body]");
      if (body) updateTabOverflow(body);
    };
    grip.addEventListener("pointerup", stop);
    grip.addEventListener("pointercancel", stop);

    grip.addEventListener("dblclick", () => {
      state.panelSize = null;
      persist();
      applyPanelPosition();
      repaintVLists();
      toast(t("sizeReset"));
    });
  }

  function repaintVLists() {
    vlists.forEach((entry) => paintVList(entry, true));
  }

  function onViewportResize() {
    applyPanelPosition();
    repaintVLists();
    const body = document.querySelector(`#${APP_ID} [data-body]`);
    if (body) updateTabOverflow(body);
  }

  function setMinimized(value) {
    state.minimized = Boolean(value);
    persist();
    renderShell();
  }

  function pillLabel() {
    if (state.mode === "scanning") return t("pillScanning", { current: state.progress.current, total: state.progress.total || "?" });
    if (state.mode === "unfollowing") return t("pillUnfollowing", { current: state.progress.current, total: state.progress.total });
    if (state.mode === "results" && state.users.length) return t("pillResults", { count: visibleNonFollowers().length });
    return t("pillIdle");
  }

  function pillStateClass() {
    if (state.mode === "scanning" || state.mode === "unfollowing") return "iu-pill-dot--active";
    if (state.error) return "iu-pill-dot--error";
    return "";
  }

  function renderBody() {
    const body = document.querySelector(`#${APP_ID} [data-body]`);
    if (!body) return;
    if (state.mode === "scanning") {
      body.innerHTML = renderScanView();
      bindScan(body);
    } else if (state.mode === "results") {
      body.innerHTML = renderResultsView();
      bindResults(body);
    } else if (state.mode === "unfollowing" || state.mode === "unfollowDone") {
      body.innerHTML = renderUnfollowView();
      bindUnfollow(body);
    } else {
      body.innerHTML = renderIdleView();
      bindIdle(body);
    }
    if (state.mode === "scanning" || state.mode === "unfollowing") startCountdown();
    else stopCountdown();
  }

  async function loadAccounts() {
    try {
      const rows = await sendMessage("accounts.list");
      state.accounts = (Array.isArray(rows) ? rows : []).map((row) => ({ ...row, trackedBy: Array.isArray(row.trackedBy) ? row.trackedBy : [] }));
    } catch {
      state.accounts = [];
    }
    state.accountsReady = true;
  }

  async function bootHome() {
    await loadAccounts();
    await ensureUsername();
    if (state.mode === "idle") renderBody();
  }

  async function goHome() {
    if (state.mode === "scanning" && !state.scanCancelled) return;
    if (state.mode === "unfollowing") return;
    document.querySelector(`#${APP_ID} .iu-toast`)?.remove();
    selectSubject(null);
    state.mode = "idle";
    state.users = [];
    state.followers = [];
    state.analytics = null;
    state.snapshotInfo = {};
    state.scanCancelled = false;
    renderBody();
    await loadAccounts();
    if (state.mode === "idle") renderBody();
  }

  async function openAccount(accountId) {
    if (state.mode !== "idle" || state.opening) return;
    const account = state.accounts.find((item) => item.accountId === accountId);
    if (!account) return;
    state.opening = true;
    state.error = "";
    selectSubject(accountId === state.accountId ? null : { accountId, username: account.username });
    try {
      state.history = await readHistory();
      if (state.mode !== "idle") return;
      if (state.history.length) openStoredAnalysis();
      else { selectSubject(null); renderBody(); }
    } catch (error) {
      selectSubject(null);
      state.error = errorMessage(error);
      renderBody();
    } finally {
      state.opening = false;
    }
  }

  function openStoredAnalysis() {
    const last = state.history[state.history.length - 1];
    if (!last) return;
    state.users = last.following;
    state.followers = last.followers || [];
    state.analytics = analyticsLib().computeAnalytics(last.following, last.followers, state.history, last.date);
    state.baseline = undefined;
    state.snapshotInfo = { fromStorage: true, date: last.date };
    state.selected.clear();
    state.search = "";
    state.openSection = "";
    state.resultTab = "overview";
    state.mode = "results";
    renderBody();
  }

  function daysAgo(date) {
    const then = Date.parse(date + "T00:00:00");
    const now = Date.parse(todayStr() + "T00:00:00");
    if (Number.isNaN(then)) return date;
    const days = Math.round((then - now) / 86400000);
    if (days < -30) return date;
    return new Intl.RelativeTimeFormat(globalThis.MaslyonConfig.localeFor(state.language), { numeric: "auto" }).format(days, "day");
  }

  function accountLines(account) {
    const counts = t("cardCounts", { followers: formatNum(account.followersCount), following: formatNum(account.followingCount) });
    const change = (value, sign, tone, label) => value
      ? `<span class="iu-acct-change iu-acct-change--${tone}" title="${escapeAttr(t(label))}">${sign}${formatNum(value)}</span>`
      : "";
    return `
      <span class="iu-acct-sub">${escapeHTML(counts)}</span>
      <span class="iu-acct-sub">${escapeHTML(daysAgo(account.lastScan))}${change(account.newFollowers, "+", "up", "chGained")}${change(account.lostFollowers, "−", "down", "cardLost")}</span>`;
  }

  function renderAccountCard(account, own) {
    const id = escapeAttr(account.accountId);
    const known = account.username && account.username !== account.accountId;
    const label = known ? "@" + account.username : t("mineTitle");
    const remove = own ? "" : `<button type="button" class="iu-icon-btn" data-remove-account="${id}" title="${escapeAttr(t("removeAccount"))}" aria-label="${escapeAttr(t("removeAccount"))}: ${escapeAttr(label)}">${SVG.close}</button>`;
    return `
      <div class="iu-acct">
        <button type="button" class="iu-acct-main" data-open-account="${id}">
          ${avatarHTML({ username: known ? account.username : "" })}
          <span class="iu-acct-text"><strong>${escapeHTML(label)}</strong>${accountLines(account)}</span>
        </button>
        <button type="button" class="iu-btn iu-btn--small" data-scan-account="${id}" aria-label="${escapeAttr(t("scanShort"))}: ${escapeAttr(label)}">${escapeHTML(t("scanShort"))}</button>
        ${remove}
      </div>`;
  }

  function renderOwnSection() {
    const own = ownAccount();
    if (own) return renderAccountCard({ ...own, username: state.username || own.username }, true);
    return `
      <div class="iu-first">
        <strong>${escapeHTML(subjectName())}</strong>
        <p>${escapeHTML(t("welcomeBody"))}</p>
        <button type="button" class="iu-btn iu-btn--primary" data-action="scan">${escapeHTML(t("scanBtn"))}</button>
      </div>`;
  }

  function renderOtherSection() {
    const others = otherAccounts();
    if (!others.length) return `<p class="iu-home-empty">${escapeHTML(t("othersEmpty"))}</p>`;
    return others.map((account) => renderAccountCard(account, false)).join("");
  }

  function renderIdleView() {
    if (!state.accountId) {
      return `
        <div class="iu-welcome">
          <div class="iu-welcome-icon iu-welcome-icon--error">${SVG.alert}</div>
          <h2>${escapeHTML(t("scanFailed"))}</h2>
          <p>${escapeHTML(state.error || t("cookieMissing"))}</p>
          <button type="button" class="iu-btn iu-btn--primary" data-action="retry">${escapeHTML(t("retry"))}</button>
        </div>
      `;
    }
    return `
      <div class="iu-scroll iu-home">
        <form class="iu-find" data-find novalidate>
          <label class="iu-home-title" for="iu-find-input">${escapeHTML(t("findTitle"))}</label>
          <div class="iu-find-row">
            <input id="iu-find-input" class="iu-search" type="text" data-find-input placeholder="${escapeAttr(t("findPlaceholder"))}" value="${escapeAttr(state.findQuery)}" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="120">
            <button type="submit" class="iu-btn iu-btn--primary">${escapeHTML(t("scanShort"))}</button>
          </div>
          <div role="alert">${state.error ? note(state.error, "err") : ""}</div>
        </form>
        ${state.accountsReady ? `
        <section class="iu-home-group">
          <h2 class="iu-home-title">${escapeHTML(t("mineTitle"))}</h2>
          ${renderOwnSection()}
        </section>
        <section class="iu-home-group">
          <h2 class="iu-home-title">${escapeHTML(t("othersTitle"))}</h2>
          ${renderOtherSection()}
        </section>` : ""}
      </div>
    `;
  }

  function bindIdle(body) {
    body.querySelector("[data-action='retry']")?.addEventListener("click", () => {
      readAccount();
      usernamePromise = null;
      renderBody();
      if (state.accountId) bootHome();
    });
    body.querySelector("[data-action='scan']")?.addEventListener("click", scanOwn);
    const input = body.querySelector("[data-find-input]");
    input?.addEventListener("input", () => { state.findQuery = input.value; });
    body.querySelector("[data-find]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      scanTyped();
    });
    body.querySelectorAll("[data-open-account]").forEach((el) => {
      el.addEventListener("click", () => openAccount(el.getAttribute("data-open-account")));
    });
    body.querySelectorAll("[data-scan-account]").forEach((el) => {
      el.addEventListener("click", () => scanStored(el.getAttribute("data-scan-account")));
    });
    body.querySelectorAll("[data-remove-account]").forEach((el) => {
      el.addEventListener("click", () => confirmRemoveAccount(el.getAttribute("data-remove-account")));
    });
  }

  function parseUsername(value) {
    let text = String(value || "").trim();
    const link = text.match(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([^/?#]+)/i);
    if (link) text = link[1];
    text = text.replace(/^@/, "").toLowerCase();
    return USERNAME_PATTERN.test(text) ? text : "";
  }

  function scanOwn() {
    if (state.mode !== "idle" || state.opening) return;
    selectSubject(null);
    startScan();
  }

  function scanStored(accountId) {
    if (state.mode !== "idle" || state.opening) return;
    if (accountId === state.accountId) { scanOwn(); return; }
    const account = state.accounts.find((item) => item.accountId === accountId);
    if (!account) return;
    selectSubject({ accountId, username: account.username });
    startScan();
  }

  function scanTyped() {
    if (state.mode !== "idle" || state.opening) return;
    const username = parseUsername(state.findQuery);
    if (!username) {
      state.error = t("targetInvalid");
      renderBody();
      document.querySelector(`#${APP_ID} [data-find-input]`)?.focus();
      return;
    }
    if (username === String(state.username).toLowerCase()) { scanOwn(); return; }
    selectSubject({ accountId: "", username });
    startScan();
  }

  function confirmRemoveAccount(accountId) {
    const account = state.accounts.find((item) => item.accountId === accountId);
    if (!account || state.mode !== "idle") return;
    showDialog({
      title: t("removeTitle", { name: "@" + (account.username || accountId) }),
      body: t("removeBody"),
      confirmLabel: t("removeAccount"),
      destructive: true,
      onConfirm: async () => {
        try {
          await sendMessage("account.untrack", { accountId, viewerId: state.accountId });
          state.error = "";
        } catch (error) {
          state.error = errorMessage(error);
        }
        await loadAccounts();
        if (state.mode === "idle") renderBody();
      }
    });
  }

  function renderScanView() {
    const { current, total, label, note } = state.progress;
    const percent = total ? Math.min(100, Math.round((current / total) * 100)) : 0;
    const counter = total ? t("ofTotal", { current, total }) : t("ofUnknown", { current });
    return `
      <div class="iu-progress">
        <div class="iu-progress-head">
          <span class="iu-progress-who">${escapeHTML(subjectName())}</span>
          <h2 data-progress-label>${escapeHTML(state.scanPaused ? t("paused") : t(label))}</h2>
          <p data-progress-note>${escapeHTML(note)}</p>
        </div>
        <div class="iu-bar"><span data-progress-bar style="width:${percent}%"></span></div>
        <div class="iu-progress-meta">
          <span data-progress-counter>${escapeHTML(counter)}</span>
          <span data-countdown class="iu-muted"></span>
        </div>
        <div class="iu-progress-actions">
          <button type="button" class="iu-btn" data-action="pause-scan">${escapeHTML(t(state.scanPaused ? "resume" : "pause"))}</button>
          <button type="button" class="iu-btn iu-btn--ghost" data-action="cancel-scan">${escapeHTML(t("cancel"))}</button>
        </div>
      </div>
    `;
  }

  function bindScan(body) {
    body.querySelector("[data-action='pause-scan']")?.addEventListener("click", () => {
      state.scanPaused = !state.scanPaused;
      const btn = body.querySelector("[data-action='pause-scan']");
      if (btn) btn.textContent = t(state.scanPaused ? "resume" : "pause");
      const label = body.querySelector("[data-progress-label]");
      if (label) label.textContent = state.scanPaused ? t("paused") : t(state.progress.label);
    });
    body.querySelector("[data-action='cancel-scan']")?.addEventListener("click", () => {
      state.scanCancelled = true;
      state.scanPaused = false;
    });
  }

  const ROW_H = 56;
  const V_BUFFER = 6;
  const vlists = new Map();
  const TABS = ["overview", "nonfollowers", "fans", "changes", "history"];

  function analytics() {
    return state.analytics || {
      followingCount: state.users.length,
      followersCount: null,
      mutuals: [],
      fans: [],
      nonFollowers: state.users.filter((u) => !u.follows_viewer),
      changes: null,
      timeline: [],
      followerDataAvailable: false,
      previousDate: null
    };
  }

  function visibleNonFollowers() {
    const list = analytics().nonFollowers;
    return viewingOther() ? list : list.filter((u) => !state.hidden.has(u.id));
  }

  function changeTotal(c) {
    return (c.lostFollowers?.length || 0) + (c.newFollowers?.length || 0) +
           (c.vanished?.length || 0) + (c.newFollowing?.length || 0);
  }

  function tabBadge(name) {
    const a = analytics();
    if (name === "nonfollowers") return visibleNonFollowers().length;
    if (name === "fans") return a.fans.length;
    if (name === "changes") return a.changes ? changeTotal(a.changes) : 0;
    return null;
  }

  function renderResultsView() {
    if (!TABS.includes(state.resultTab)) state.resultTab = "overview";
    const tabs = TABS.map((name) => {
      const badge = tabBadge(name);
      const alert = badge && (name === "changes" || name === "nonfollowers");
      const badgeHTML = badge === null ? "" :
        `<span class="iu-tab-badge ${alert ? "iu-tab-badge--alert" : ""}">${badge}</span>`;
      return `<button type="button" class="iu-tab ${state.resultTab === name ? "iu-tab--on" : ""}" data-tab="${name}">${escapeHTML(t("tab_" + name))}${badgeHTML}</button>`;
    }).join("");

    let content;
    if (state.resultTab === "overview") content = renderOverview();
    else if (state.resultTab === "fans") content = renderFans();
    else if (state.resultTab === "changes") content = renderChanges();
    else if (state.resultTab === "history") content = renderHistory();
    else content = renderNonFollowersContent();
    return `<div class="iu-results">${renderSubjectBar()}<div class="iu-tabs">${tabs}</div>${content}</div>`;
  }

  function renderSubjectBar() {
    return `
      <div class="iu-subject">
        <button type="button" class="iu-icon-btn" data-action="home" title="${escapeAttr(t("backHome"))}" aria-label="${escapeAttr(t("backHome"))}">${SVG.back}</button>
        <div class="iu-subject-text">
          <strong>${escapeHTML(subjectName())}</strong>
          <span>${escapeHTML(t(viewingOther() ? "otherTag" : "mineTitle"))}</span>
        </div>
        <button type="button" class="iu-btn iu-btn--small" data-action="scan">${escapeHTML(t("rescanBtn"))}</button>
      </div>`;
  }

  function updateTabOverflow(root) {
    const strip = root.querySelector(".iu-tabs");
    if (!strip) return;
    strip.classList.toggle("iu-tabs--more", strip.scrollWidth > strip.clientWidth + 1);
  }

  function saveWasBlocked(info) {
    return Boolean(info && (info.partial || info.gap || info.skippedSave));
  }

  function note(text, tone) {
    return `<div class="iu-note iu-note--${tone}">${escapeHTML(text)}</div>`;
  }

  function deltaOf(now, before) {
    if (typeof now !== "number" || typeof before !== "number") return null;
    return now - before;
  }

  function previousPoint() {
    const tl = analytics().timeline;
    return tl.length >= 2 ? tl[tl.length - 2] : null;
  }

  function formatNum(n) {
    return typeof n === "number" ? n.toLocaleString(globalThis.MaslyonConfig.localeFor(state.language)) : "—";
  }

  function deltaHTML(d) {
    if (!d) return "";
    return `<span class="iu-delta ${d > 0 ? "iu-delta--up" : "iu-delta--down"}">${d > 0 ? "+" : ""}${formatNum(d)}</span>`;
  }

  function renderOverview() {
    const a = analytics();
    const prev = previousPoint();
    const stat = (label, value, delta) => `
      <div class="iu-stat">
        <span class="iu-stat-val">${formatNum(value)}</span>
        <span class="iu-stat-label">${escapeHTML(label)}</span>
        ${deltaHTML(delta)}
      </div>`;
    const stats = `
      <div class="iu-stats">
        ${stat(t("statFollowers"), a.followersCount, prev ? deltaOf(a.followersCount, prev.followers) : null)}
        ${stat(t("statFollowing"), a.followingCount, prev ? deltaOf(a.followingCount, prev.following) : null)}
        ${stat(t("statMutual"), a.followerDataAvailable ? a.mutuals.length : null, null)}
      </div>`;

    const c = a.changes;
    const cue = (key, count, tab, tone) => count
      ? `<button type="button" class="iu-cue iu-cue--${tone}" data-goto="${tab}"><span class="iu-cue-num">${formatNum(count)}</span><span class="iu-cue-text">${escapeHTML(t(key, { count }))}</span></button>`
      : "";
    const cues = [
      cue("cueNonFollowers", visibleNonFollowers().length, "nonfollowers", "warn"),
      cue("cueFans", a.fans.length, "fans", "info"),
      c && c.lostFollowers ? cue("cueLost", c.lostFollowers.length, "changes", "bad") : "",
      c && c.newFollowers ? cue("cueGained", c.newFollowers.length, "changes", "good") : "",
      c ? cue("cueVanished", c.vanished.length, "changes", "bad") : ""
    ].filter(Boolean).join("");

    const notes = [];
    const info = state.snapshotInfo || {};
    if (info.fromStorage) notes.push(note(t("storedViewNote", { date: info.date }), "muted"));
    if (!a.followerDataAvailable) notes.push(note(t("noFollowerData"), "warn"));
    if (info.partial) notes.push(note(t("partialScan"), "err"));
    if (info.gap) notes.push(note(t(info.gap.kind === "followers" ? "followerGap" : "followingGap", { got: info.gap.got, expected: info.gap.expected }), "err"));
    if (info.skippedSave) notes.push(note(t(info.skippedSave === "empty" ? "snapshotEmpty" : "snapshotSuspicious"), "err"));
    else if (info.savedTo) notes.push(note(t("snapshotSavedDate", { date: info.savedTo }), "ok"));
    else if (info.error) notes.push(note(t("snapshotSaveError", { msg: info.error }), "err"));
    if (c) notes.push(note(t("comparedWith", { date: c.date }), "muted"));
    else if (a.timeline.length <= 1 && !saveWasBlocked(info)) notes.push(note(t("firstRunNote"), "muted"));

    const cuesHTML = cues
      ? `<div class="iu-cues">${cues}</div>`
      : `<div class="iu-list-empty">${escapeHTML(t("allClear"))}</div>`;
    return `<div class="iu-scroll">${stats}${renderChart(a.timeline)}${cuesHTML}${notes.join("")}</div>`;
  }

  function renderChart(points) {
    if (!points || points.length < 2) {
      return `<div class="iu-chart-empty">${escapeHTML(t("chartNeedsMore"))}</div>`;
    }
    const W = 348, H = 104, PAD_X = 6, PAD_Y = 12;
    const values = [];
    points.forEach((p) => {
      if (typeof p.following === "number") values.push(p.following);
      if (typeof p.followers === "number") values.push(p.followers);
    });
    if (!values.length) return `<div class="iu-chart-empty">${escapeHTML(t("chartNeedsMore"))}</div>`;
    const min = Math.min(...values);
    const span = Math.max(1, Math.max(...values) - min);
    const max = Math.max(...values);
    const x = (i) => PAD_X + (i / (points.length - 1)) * (W - PAD_X * 2);
    const y = (v) => H - PAD_Y - ((v - min) / span) * (H - PAD_Y * 2);
    const color = (key) => key === "followers" ? "var(--iu-line-a)" : "var(--iu-line-b)";
    const scale = `
      <text x="${PAD_X}" y="10" class="iu-axis">${escapeHTML(formatNum(max))}</text>
      <text x="${PAD_X}" y="${H - 2}" class="iu-axis">${escapeHTML(formatNum(min))}</text>`;

    const line = (key) => {
      const parts = [];
      let run = [];
      points.forEach((p, i) => {
        if (typeof p[key] === "number") run.push(`${x(i).toFixed(1)},${y(p[key]).toFixed(1)}`);
        else if (run.length) { parts.push(run); run = []; }
      });
      if (run.length) parts.push(run);
      return parts.filter((r) => r.length > 1)
        .map((r) => `<polyline points="${r.join(" ")}" fill="none" stroke="${color(key)}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`)
        .join("");
    };
    const dots = (key) => points.map((p, i) => typeof p[key] === "number"
      ? `<circle cx="${x(i).toFixed(1)}" cy="${y(p[key]).toFixed(1)}" r="2.2" fill="${color(key)}"><title>${escapeHTML(p.date)}: ${formatNum(p[key])}</title></circle>`
      : "").join("");

    return `
      <div class="iu-chart">
        <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${escapeAttr(t("chartAria"))}">
          ${scale}${line("followers")}${line("following")}${dots("followers")}${dots("following")}
        </svg>
        <div class="iu-legend">
          <span><i style="background:var(--iu-line-a)"></i>${escapeHTML(t("statFollowers"))}</span>
          <span><i style="background:var(--iu-line-b)"></i>${escapeHTML(t("statFollowing"))}</span>
          <span class="iu-muted">${escapeHTML(points[0].date)} → ${escapeHTML(points[points.length - 1].date)}</span>
        </div>
      </div>`;
  }

  function renderNonFollowersContent() {
    const display = getDisplayUsers();
    const total = visibleNonFollowers().length;
    const summary = total === 0 ? t("foundNone") : total === 1 ? t("foundOne") : t("foundCount", { count: total });
    const other = viewingOther();
    const allSelected = display.length > 0 && display.every((u) => state.selected.has(u.id));
    return `
      <div class="iu-results-summary">${escapeHTML(summary)}</div>
      <div class="iu-search-row">
        <input class="iu-search" type="search" data-search placeholder="${escapeAttr(t("search"))}" value="${escapeAttr(state.search)}" autocomplete="off" spellcheck="false">
      </div>
      <div class="iu-filters">
        ${filterChip("verified", t("filterVerified"))}
        ${filterChip("private", t("filterPrivate"))}
        ${filterChip("noAvatar", t("filterNoAvatar"))}
        ${filterChip("showHidden", t("filterShowHidden"), !other && (state.hidden.size > 0 || state.filters.showHidden))}
      </div>
      ${vlistHTML("nonfollowers", display, t("noMatches"))}
      ${other ? listActions("nonfollowers", display.length) : ownActions(display, allSelected)}`;
  }

  function listActions(key, count) {
    return `
      <div class="iu-actionbar">
        <div class="iu-actionbar-left"><span class="iu-muted" data-list-count>${escapeHTML(t("listCount", { count }))}</span></div>
        <div class="iu-actionbar-right">
          <button type="button" class="iu-btn iu-btn--small" data-copy-list="${key}" ${count ? "" : "disabled"}>${escapeHTML(t("copyAll"))}</button>
          <button type="button" class="iu-btn iu-btn--small" data-csv="${key}" ${count ? "" : "disabled"}>${escapeHTML(t("csv"))}</button>
        </div>
      </div>`;
  }

  function ownActions(display, allSelected) {
    return `
      <div class="iu-actionbar">
        <div class="iu-actionbar-left">
          <button type="button" class="iu-btn iu-btn--small" data-action="select-all" ${display.length ? "" : "disabled"}>${escapeHTML(allSelected ? t("selectNone") : t("selectAll"))}</button>
          <span class="iu-muted" data-selected-label>${escapeHTML(t("selectedCount", { count: state.selected.size }))}</span>
        </div>
        <div class="iu-actionbar-right">
          <button type="button" class="iu-btn iu-btn--small" data-action="copy" ${display.length ? "" : "disabled"}>${escapeHTML(state.selected.size ? t("copy") : t("copyAll"))}</button>
          <button type="button" class="iu-btn iu-btn--danger iu-btn--small" data-action="unfollow" ${state.selected.size ? "" : "disabled"}>${escapeHTML(t("unfollow"))}${state.selected.size ? " (" + state.selected.size + ")" : ""}</button>
        </div>
      </div>`;
  }

  function renderFans() {
    const a = analytics();
    if (!a.followerDataAvailable) return `<div class="iu-scroll">${note(t("noFollowerData"), "warn")}</div>`;
    const q = state.search.trim().toLowerCase();
    const list = q
      ? a.fans.filter((u) => (u.username + " " + (u.full_name || "")).toLowerCase().includes(q))
      : a.fans;
    return `
      <div class="iu-results-summary">${escapeHTML(t("fansSummary", { count: a.fans.length }))}</div>
      <div class="iu-search-row">
        <input class="iu-search" type="search" data-search placeholder="${escapeAttr(t("search"))}" value="${escapeAttr(state.search)}" autocomplete="off" spellcheck="false">
      </div>
      ${vlistHTML("fans", list, t("noMatches"))}
      ${listActions("fans", list.length)}`;
  }

  function renderChanges() {
    const a = analytics();
    const c = a.changes;
    if (!c) {
      return `<div class="iu-scroll">${note(a.timeline.length <= 1 ? t("firstRunNote") : t("changesUnavailable"), "muted")}</div>`;
    }
    const section = (key, titleKey, users, tone) => {
      if (users === null) return "";
      if (!users.length) return "";
      const open = state.openSection === key;
      const bodyHTML = open
        ? `<div class="iu-section-body">${users.map(renderPlainRow).join("")}<div class="iu-section-foot"><button type="button" class="iu-btn iu-btn--small" data-copy-list="${key}">${escapeHTML(t("copyAll"))}</button><button type="button" class="iu-btn iu-btn--small" data-csv="${key}">${escapeHTML(t("csv"))}</button></div></div>`
        : "";
      return `
        <div class="iu-section ${open ? "iu-section--open" : ""}">
          <button type="button" class="iu-section-head" data-section="${key}">
            <span class="iu-dot iu-dot--${tone}"></span>
            <span class="iu-section-title">${escapeHTML(t(titleKey))}</span>
            <span class="iu-section-count">${users.length}</span>
            <span class="iu-section-caret">${open ? "−" : "+"}</span>
          </button>
          ${bodyHTML}
        </div>`;
    };
    const body = [
      section("lostFollowers", "chLost", c.lostFollowers, "bad"),
      section("newFollowers", "chGained", c.newFollowers, "good"),
      section("vanished", "chVanished", c.vanished, "bad"),
      section("newFollowing", "chNewFollowing", c.newFollowing, "info")
    ].filter(Boolean).join("");
    const missing = c.followerDataMissing ? note(t("noFollowerHistory"), "warn") : "";
    const empty = body ? "" : `<div class="iu-list-empty">${escapeHTML(t("noChanges"))}</div>`;
    return `<div class="iu-scroll">${note(t("comparedWith", { date: c.date }), "muted")}${missing}${body}${empty}</div>`;
  }

  function renderHistory() {
    const tl = analytics().timeline;
    if (!tl.length) return `<div class="iu-scroll">${note(t("firstRunNote"), "muted")}</div>`;
    const ordered = tl.slice().reverse();
    const rows = ordered.map((p, i) => {
      const prev = ordered[i + 1];
      const cell = (v, d) => `<td>${formatNum(v)}${deltaHTML(d)}</td>`;
      return `<tr><td class="iu-hist-date">${escapeHTML(p.date)}</td>${cell(p.followers, prev ? deltaOf(p.followers, prev.followers) : null)}${cell(p.following, prev ? deltaOf(p.following, prev.following) : null)}</tr>`;
    }).join("");
    return `<div class="iu-scroll">
      ${renderChart(tl)}
      <table class="iu-hist">
        <thead><tr><th>${escapeHTML(t("colDate"))}</th><th>${escapeHTML(t("statFollowers"))}</th><th>${escapeHTML(t("statFollowing"))}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${note(t("historyNote", { count: tl.length }), "muted")}
    </div>`;
  }

  function avatarHTML(user) {
    const initial = (user.username || "?").trim().charAt(0).toLocaleUpperCase("tr-TR");
    const img = user.profile_pic_url
      ? `<img class="iu-avatar" src="${escapeAttr(user.profile_pic_url)}" alt="" loading="lazy">`
      : "";
    return `<span class="iu-ava" data-initial="${escapeAttr(initial)}">${img}</span>`;
  }

  function userTags(user) {
    const tags = [];
    if (user.is_verified) tags.push(`<span class="iu-tag iu-tag--blue">${escapeHTML(t("filterVerified"))}</span>`);
    if (user.is_private) tags.push(`<span class="iu-tag">${escapeHTML(t("filterPrivate"))}</span>`);
    return tags.join(" ");
  }

  function renderPlainRow(user) {
    const gone = goneAccounts.has(user.id)
      ? ` <span class="iu-tag iu-tag--red" title="${escapeAttr(t("goneTip"))}">${escapeHTML(t("goneTag"))}</span>`
      : "";
    return `
      <div class="iu-row iu-row--plain">
        ${avatarHTML(user)}
        <div class="iu-row-text">
          <div class="iu-row-name"><a href="/${encodeURIComponent(user.username)}/" target="_blank" rel="noopener noreferrer">@${escapeHTML(user.username)}</a>${userTags(user)}${gone}</div>
          <div class="iu-row-sub">${escapeHTML(user.full_name || "")}</div>
        </div>
        <div class="iu-row-actions">
          <a class="iu-icon-btn" href="/${encodeURIComponent(user.username)}/" target="_blank" rel="noopener noreferrer" title="${escapeAttr(t("openProfile"))}" aria-label="${escapeAttr(t("openProfile"))}">${SVG.open}</a>
        </div>
      </div>`;
  }

  function renderUserRow(user) {
    const hidden = state.hidden.has(user.id);
    const checked = state.selected.has(user.id);
    return `
      <div class="iu-row ${hidden ? "iu-row--hidden" : ""} ${checked ? "iu-row--selected" : ""}" data-row="${escapeAttr(user.id)}" role="button" tabindex="0">
        <input type="checkbox" class="iu-row-check" data-select="${escapeAttr(user.id)}" ${checked ? "checked" : ""} aria-label="${escapeAttr(user.username)}">
        ${avatarHTML(user)}
        <div class="iu-row-text">
          <div class="iu-row-name"><a href="/${encodeURIComponent(user.username)}/" target="_blank" rel="noopener noreferrer" data-stop>@${escapeHTML(user.username)}</a>${userTags(user)}</div>
          <div class="iu-row-sub">${escapeHTML(user.full_name || "")}</div>
        </div>
        <div class="iu-row-actions">
          <a class="iu-icon-btn" href="/${encodeURIComponent(user.username)}/" target="_blank" rel="noopener noreferrer" data-stop title="${escapeAttr(t("openProfile"))}" aria-label="${escapeAttr(t("openProfile"))}">${SVG.open}</a>
          <button type="button" class="iu-icon-btn iu-text-btn" data-hide="${escapeAttr(user.id)}" data-stop title="${escapeAttr(hidden ? t("unhideTooltip") : t("hideTooltip"))}">${escapeHTML(hidden ? t("unhide") : t("hide"))}</button>
        </div>
      </div>`;
  }

  function filterChip(key, label, visible = true) {
    if (!visible && key === "showHidden") return "";
    const active = state.filters[key];
    return `
      <button type="button" class="iu-chip ${active ? "iu-chip--on" : ""}" data-filter="${escapeAttr(key)}" aria-pressed="${active ? "true" : "false"}">
        <span class="iu-chip-tick">${active ? SVG.check : ""}</span>
        ${escapeHTML(label)}
      </button>`;
  }

  function vlistHTML(key, items, emptyMsg) {
    vlists.set(key, { items, rowFn: key === "nonfollowers" && !viewingOther() ? renderUserRow : renderPlainRow, start: -1, end: -1, el: null });
    if (!items.length) return `<div class="iu-list iu-list--empty"><div class="iu-list-empty">${escapeHTML(emptyMsg)}</div></div>`;
    return `<div class="iu-list" data-vlist="${escapeAttr(key)}"><div class="iu-vpad" style="height:${items.length * ROW_H}px"><div class="iu-vwin" data-vwin></div></div></div>`;
  }

  function mountVLists(root) {
    root.querySelectorAll("[data-vlist]").forEach((el) => {
      const entry = vlists.get(el.getAttribute("data-vlist"));
      if (!entry) return;
      entry.el = el;
      let queued = false;
      el.addEventListener("scroll", () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; paintVList(entry); });
      }, { passive: true });
      paintVList(entry, true);
    });
  }

  function paintVList(entry, force) {
    const { el, items, rowFn } = entry;
    if (!el || !el.isConnected) return;
    const view = el.clientHeight || 320;
    const start = Math.max(0, Math.floor(el.scrollTop / ROW_H) - V_BUFFER);
    const end = Math.min(items.length, Math.ceil((el.scrollTop + view) / ROW_H) + V_BUFFER);
    if (!force && start === entry.start && end === entry.end) return;
    entry.start = start;
    entry.end = end;
    const win = el.querySelector("[data-vwin]");
    if (!win) return;
    win.style.transform = `translateY(${start * ROW_H}px)`;
    win.innerHTML = items.slice(start, end).map(rowFn).join("");
  }

  function listByKey(key) {
    const a = analytics();
    if (key === "fans") return a.fans;
    if (key === "nonfollowers") return getDisplayUsers();
    if (a.changes && Array.isArray(a.changes[key])) return a.changes[key];
    return [];
  }

  function downloadCSV(key) {
    const rows = listByKey(key);
    if (!rows.length) return;
    const esc = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
    const csv = ["username,full_name,profile_url,is_verified,is_private"]
      .concat(rows.map((u) => [u.username, u.full_name, `${location.origin}/${u.username}/`, u.is_verified ? 1 : 0, u.is_private ? 1 : 0].map(esc).join(",")))
      .join("\r\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maslyon_${viewingOther() ? state.target.username + "_" : ""}${key}_${todayStr()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(t("csvSaved", { count: rows.length }));
  }

  function refreshList(body) {
    const key = state.resultTab === "fans" ? "fans" : "nonfollowers";
    const el = body.querySelector(`[data-vlist="${key}"]`);
    const entry = vlists.get(key);
    if (!el || !entry) { renderBody(); return; }
    const items = key === "fans" ? filteredFans() : getDisplayUsers();
    entry.items = items;
    entry.start = -1;
    const pad = el.querySelector(".iu-vpad");
    if (pad) pad.style.height = items.length * ROW_H + "px";
    el.scrollTop = 0;
    if (!items.length) { renderBody(); return; }
    paintVList(entry, true);
    const label = body.querySelector("[data-list-count]");
    if (label) label.textContent = t("listCount", { count: items.length });
  }

  function filteredFans() {
    const q = state.search.trim().toLowerCase();
    const fans = analytics().fans;
    return q ? fans.filter((u) => (u.username + " " + (u.full_name || "")).toLowerCase().includes(q)) : fans;
  }

  function bindResults(body) {
    body.querySelector("[data-action='home']")?.addEventListener("click", goHome);
    body.querySelector("[data-action='scan']")?.addEventListener("click", () => startScan());
    body.querySelectorAll("[data-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        state.resultTab = el.getAttribute("data-tab");
        state.search = "";
        renderBody();
      });
    });
    body.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => {
        state.resultTab = el.getAttribute("data-goto");
        state.search = "";
        renderBody();
      });
    });
    body.querySelectorAll("[data-section]").forEach((el) => {
      el.addEventListener("click", () => {
        const key = el.getAttribute("data-section");
        state.openSection = state.openSection === key ? "" : key;
        renderBody();
      });
    });
    body.querySelectorAll("[data-copy-list]").forEach((el) => {
      el.addEventListener("click", () => {
        const rows = listByKey(el.getAttribute("data-copy-list"));
        if (rows.length) copyText(rows.map((u) => u.username).sort().join("\n"), rows.length);
      });
    });
    body.querySelectorAll("[data-csv]").forEach((el) => {
      el.addEventListener("click", () => downloadCSV(el.getAttribute("data-csv")));
    });

    mountVLists(body);
    updateTabOverflow(body);
    body.addEventListener("error", (event) => {
      const img = event.target;
      if (img && img.classList && img.classList.contains("iu-avatar")) img.remove();
    }, true);

    const search = body.querySelector("[data-search]");
    if (search) {
      let timer = null;
      search.addEventListener("input", (event) => {
        state.search = event.target.value;
        clearTimeout(timer);
        timer = setTimeout(() => refreshList(body), 140);
      });
    }
    body.querySelectorAll("[data-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        const key = el.getAttribute("data-filter");
        state.filters[key] = !state.filters[key];
        persist();
        renderBody();
      });
    });

    body.addEventListener("change", (event) => {
      const checkbox = event.target.closest("[data-select]");
      if (!checkbox) return;
      const id = checkbox.getAttribute("data-select");
      if (checkbox.checked) state.selected.add(id);
      else state.selected.delete(id);
      const row = checkbox.closest("[data-row]");
      if (row) row.classList.toggle("iu-row--selected", checkbox.checked);
      updateSelectedLabel(body);
    });
    body.addEventListener("click", (event) => {
      const hideBtn = event.target.closest("[data-hide]");
      if (hideBtn) {
        event.preventDefault();
        event.stopPropagation();
        const id = hideBtn.getAttribute("data-hide");
        if (state.hidden.has(id)) state.hidden.delete(id);
        else { state.hidden.add(id); state.selected.delete(id); }
        persist();
        renderBody();
        return;
      }
      if (event.target.closest("[data-stop]")) { event.stopPropagation(); return; }
      const row = event.target.closest("[data-row]");
      if (!row || event.target.closest(".iu-row-check")) return;
      const id = row.getAttribute("data-row");
      const checkbox = row.querySelector("[data-select]");
      if (!checkbox) return;
      const next = !state.selected.has(id);
      if (next) state.selected.add(id); else state.selected.delete(id);
      checkbox.checked = next;
      row.classList.toggle("iu-row--selected", next);
      updateSelectedLabel(body);
    });
    body.addEventListener("keydown", (event) => {
      if (event.key !== " " && event.key !== "Enter") return;
      const row = event.target.closest("[data-row]");
      if (!row || event.target.tagName === "INPUT" || event.target.tagName === "A" || event.target.tagName === "BUTTON") return;
      event.preventDefault();
      row.click();
    });
    body.querySelector("[data-action='select-all']")?.addEventListener("click", () => {
      const display = getDisplayUsers();
      const allSelected = display.length && display.every((u) => state.selected.has(u.id));
      display.forEach((u) => allSelected ? state.selected.delete(u.id) : state.selected.add(u.id));
      renderBody();
    });
    body.querySelector("[data-action='copy']")?.addEventListener("click", copyUsernames);
    body.querySelector("[data-action='unfollow']")?.addEventListener("click", confirmUnfollow);
  }

  function updateSelectedLabel(body) {
    const root = body || document.querySelector(`#${APP_ID} [data-body]`);
    if (!root) return;
    const label = root.querySelector("[data-selected-label]");
    if (label) label.textContent = t("selectedCount", { count: state.selected.size });
    const unfollowBtn = root.querySelector("[data-action='unfollow']");
    if (unfollowBtn) {
      unfollowBtn.disabled = state.selected.size === 0;
      unfollowBtn.textContent = t("unfollow") + (state.selected.size ? " (" + state.selected.size + ")" : "");
    }
    const copyBtn = root.querySelector("[data-action='copy']");
    if (copyBtn) copyBtn.textContent = state.selected.size ? t("copy") : t("copyAll");
  }

  function renderUnfollowView() {
    const total = state.progress.total;
    const done = state.progress.current;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const last = state.log[state.log.length - 1];
    const summary = state.mode === "unfollowDone"
      ? t("unfollowDoneBody", { ok: state.log.filter((e) => e.ok).length, fail: state.log.filter((e) => !e.ok).length })
      : t("ofTotal", { current: done, total });
    return `
      <div class="iu-progress">
        <div class="iu-progress-head">
          <h2>${escapeHTML(state.mode === "unfollowDone" ? t("unfollowDoneTitle") : (state.unfollowPaused ? t("paused") : t("unfollowing")))}</h2>
          <p data-progress-note>${escapeHTML(state.progress.note || "")}</p>
        </div>
        <div class="iu-bar"><span style="width:${percent}%"></span></div>
        <div class="iu-progress-meta">
          <span>${escapeHTML(summary)}</span>
          <span data-countdown class="iu-muted"></span>
        </div>
        ${last ? `
          <div class="iu-current">
            <span class="iu-muted">${escapeHTML(t("currently"))}</span>
            <strong>@${escapeHTML(last.user.username)}</strong>
            <span class="iu-tag ${last.ok ? "iu-tag--green" : "iu-tag--red"}">${last.ok ? "✓" : "✕ " + escapeHTML(failReasonText(last.reason))}</span>
          </div>` : ""}
        ${last && !last.ok && last.detail ? `<div class="iu-note iu-note--warn">${escapeHTML(t("igResponse", { detail: last.detail }))}</div>` : ""}
        ${state.stopNote ? `<div class="iu-note iu-note--err">${escapeHTML(state.stopNote)}</div>` : ""}
        <div class="iu-progress-actions">
          ${state.mode === "unfollowing" ? `
            <button type="button" class="iu-btn" data-action="pause-unfollow">${escapeHTML(t(state.unfollowPaused ? "resume" : "pause"))}</button>
            <button type="button" class="iu-btn iu-btn--ghost" data-action="cancel-unfollow">${escapeHTML(t("cancel"))}</button>
          ` : `
            <button type="button" class="iu-btn iu-btn--primary" data-action="back-results">${escapeHTML(t("goBack"))}</button>
          `}
        </div>
      </div>
    `;
  }

  function bindUnfollow(body) {
    body.querySelector("[data-action='pause-unfollow']")?.addEventListener("click", () => {
      state.unfollowPaused = !state.unfollowPaused;
      renderBody();
    });
    body.querySelector("[data-action='cancel-unfollow']")?.addEventListener("click", () => {
      state.unfollowCancelled = true;
      state.unfollowPaused = false;
    });
    body.querySelector("[data-action='back-results']")?.addEventListener("click", () => {
      state.mode = "results";
      state.log = [];
      state.stopNote = "";
      state.unfollowCancelled = false;
      renderBody();
    });
  }

  async function startScan() {
    state.error = "";
    state.mode = "scanning";
    state.scanPaused = false;
    state.scanCancelled = false;
    state.users = [];
    state.followingCount = 0;
    state.followersCount = 0;
    state.selected.clear();
    state.log = [];
    state.followers = [];
    state.analytics = null;
    state.openSection = "";
    state.resultTab = "overview";
    state.snapshotInfo = {};
    state.scanTruncated = false;
    state.listGap = null;
    state.progress = { current: 0, total: 0, label: "loadingFollowing", note: "" };
    renderBody();
    try {
      if (!state.accountId) throw new Error(t("cookieMissing"));
      await ensureUsername();
      if (state.target && !state.target.accountId) {
        const username = state.target.username;
        state.progress.label = "findingAccount";
        updateProgressDOM();
        const accountId = await resolveProfileId(username);
        if (state.scanCancelled) return goHome();
        state.target = accountId === state.accountId ? null : { accountId, username };
        state.progress.label = "loadingFollowing";
        updateProgressDOM();
      }
      if (viewingOther()) {
        await checkReadable(subjectId());
        if (state.scanCancelled) return goHome();
      }
      const onPage = (results, totalGuess) => {
        state.progress = { current: results.length, total: totalGuess || 0, label: "loadingFollowing", note: "" };
        updateProgressDOM();
      };
      const { following, followers } = await fetchGraph(subjectId(), onPage);
      if (state.scanCancelled) return goHome();
      state.users = following;
      state.followers = followers || [];
      state.followingCount = following.length;
      state.followersCount = followers ? followers.length : following.filter((u) => u.follows_viewer).length;

      await processSnapshot(following, followers);

      state.mode = "results";
      state.findQuery = "";
      const nonFollowers = visibleNonFollowers().length;
      toast(t("scanCompletedToast", { count: nonFollowers }));
      renderBody();
      checkGoneAccounts();
    } catch (error) {
      if (state.scanCancelled) return goHome();
      state.error = error?.message || String(error) || t("scanFailed");
      state.mode = "idle";
      goHome();
    }
  }

  async function resolveProfileId(username) {
    const response = await fetch(`/${encodeURIComponent(username)}/`, { credentials: "include" });
    if (response.status === 429) throw new Error(t("tooManyRequests"));
    if (response.status === 404) throw new Error(t("targetNotFound", { name: "@" + username }));
    if (!response.ok) throw new Error(t("requestFailed", { status: response.status }));
    if (new URL(response.url || location.href, location.href).pathname.startsWith("/accounts/")) throw new Error(t("cookieMissing"));
    const html = await response.text();
    const match = html.match(/"profile_id":"(\d+)"/) || html.match(/profilePage_(\d+)/);
    if (!match) throw new Error(t("targetNotFound", { name: "@" + username }));
    return match[1];
  }

  async function checkReadable(accountId) {
    const json = await igFetch(`/api/v1/friendships/${accountId}/followers/?count=12`);
    if (listIsLimited(json, "followers")) throw new Error(t("targetLimited"));
    if (!Array.isArray(json?.users) || !json.users.length) throw new Error(t("targetUnreadable"));
    await sleep(randomBetween(state.timings.scanDelayMin, state.timings.scanDelayMax));
  }

  function listIsLimited(json, kind) {
    const field = kind === "followers" ? "should_limit_list_of_followers" : "should_limit_list_of_followings";
    return json?.[field] === true;
  }

  async function readHistory() {
    if (!subjectId()) return [];
    const rows = await sendMessage("history.full", { accountId: subjectId() });
    return Array.isArray(rows) ? rows : [];
  }

  async function processSnapshot(following, followers) {
    const lib = analyticsLib();
    state.history = await readHistory();
    state.baseline = lib.latestSnapshot(state.history);
    state.analytics = lib.computeAnalytics(following, followers, state.history, undefined, state.baseline);
    state.snapshotInfo = {};

    if (state.scanTruncated) {
      state.snapshotInfo.partial = true;
      state.analytics.changes = null;
      return;
    }

    if (state.listGap) {
      state.snapshotInfo.gap = state.listGap;
      state.analytics.changes = null;
      return;
    }

    if (lib.snapshotLooksBroken(following, state.history)) {
      state.snapshotInfo.skippedSave = following.length ? "collapse" : "empty";
      state.analytics.changes = null;
      return;
    }

    const username = state.target ? state.target.username : await ensureUsername();
    let result = null;
    try {
      result = await sendMessage("snapshot.save", {
        accountId: subjectId(),
        viewerId: state.accountId,
        username: username || subjectId(),
        following,
        followers: followers || null
      });
    } catch (error) {
      state.snapshotInfo.error = errorMessage(error);
      return;
    }

    if (result && result.skipped) {
      state.snapshotInfo.skippedSave = result.skipped;
      state.analytics.changes = null;
      return;
    }

    const date = (result && result.date) || todayStr();
    state.snapshotInfo.savedTo = date;

    const fresh = lib.parseSnapshot(date, lib.snapshotPayload(following, followers));
    const at = state.history.findIndex((h) => h.date === date);
    if (at >= 0) state.history[at] = fresh; else state.history.push(fresh);
  }

  async function checkGoneAccounts() {
    const c = state.analytics && state.analytics.changes;
    if (!c || viewingOther()) return;
    const candidates = [...(c.lostFollowers || []), ...(c.vanished || [])]
      .filter((u, i, all) => all.findIndex((x) => x.id === u.id) === i && !goneAccounts.has(u.id))
      .slice(0, 40);
    let found = false;
    for (const user of candidates) {
      if (state.mode === "scanning" || state.mode === "unfollowing") break;
      try {
        const response = await fetch(`/api/v1/users/${encodeURIComponent(user.id)}/info/`, { credentials: "include", headers: IG_HEADERS });
        if (response.status === 404) { goneAccounts.add(user.id); found = true; }
        if (response.status === 429) break;
      } catch {}
      await sleep(randomBetween(state.timings.scanDelayMin, state.timings.scanDelayMax));
    }
    if (found && state.mode === "results" && state.resultTab === "changes") renderBody();
  }

  async function fetchGraph(accountId, onPage) {
    state.listGap = null;
    let following = [];
    let fetchError = null;
    try {
      following = await fetchFriendshipList(accountId, "following", onPage);
    } catch (error) {
      fetchError = error;
    }
    if (state.scanCancelled) return { following, followers: null };
    if (viewingOther()) {
      if (fetchError) throw fetchError;
      if (!following.length) throw new Error(t("targetUnreadable"));
    }
    if (!following.length) {
      try { following = await fetchFollowingLegacy(accountId, onPage); } catch (error) { fetchError = fetchError || error; }
    }
    if (!following.length) throw fetchError || new Error(t("emptyFollowing"));
    if (state.scanCancelled) return { following, followers: null };

    state.progress = { current: 0, total: 0, label: "loadingFollowers", note: "" };
    updateProgressDOM();
    let followers = [];
    try {
      followers = await fetchFriendshipList(accountId, "followers", (list, total) => {
        const long = viewingOther() && list.length >= BIG_ACCOUNT ? t("bigAccountNote") : "";
        state.progress = { current: list.length, total: total || 0, label: "loadingFollowers", note: long };
        updateProgressDOM();
      });
    } catch (error) {
      if (viewingOther()) throw error;
      followers = [];
    }
    if (!followers.length && viewingOther()) throw new Error(t("targetUnreadable"));
    if (!followers.length) return { following, followers: null };
    const followerIds = new Set(followers.map((u) => u.id));
    return {
      following: following.map((u) => ({ ...u, follows_viewer: followerIds.has(u.id) })),
      followers
    };
  }

  async function fetchFriendshipList(accountId, kind, onPage) {
    const found = new Map();
    let total = 0;
    let pass = 0;
    while (pass < MAX_PASSES) {
      const outcome = await friendshipPass(accountId, kind, found, (list) => onPage(list, total));
      pass += 1;
      if (state.scanCancelled) return [...found.values()];
      if (outcome.truncated) { state.scanTruncated = true; return [...found.values()]; }
      total = Math.max(total, outcome.rows);
      const needsSecondLook = kind === "following" && outcome.pages > 1 && pass < 2;
      if (found.size >= total && !needsSecondLook) return [...found.values()];
      await sleep(randomBetween(state.timings.scanDelayMin, state.timings.scanDelayMax));
    }
    if (!state.listGap) state.listGap = { kind, got: found.size, expected: total };
    return [...found.values()];
  }

  async function friendshipPass(accountId, kind, found, onPage) {
    const asked = new Set();
    let size = PAGE_SIZE;
    let cursor = "";
    let pages = 0;
    let rows = 0;
    while (true) {
      await waitWhile(() => state.scanPaused && !state.scanCancelled);
      if (state.scanCancelled) return { rows, pages, truncated: false };
      const params = new URLSearchParams({ count: String(size) });
      if (cursor) params.set("max_id", cursor);
      let json;
      try {
        json = await igFetch(`/api/v1/friendships/${accountId}/${kind}/?${params.toString()}`);
      } catch (error) {
        if (error?.status === 400 && size > SAFE_PAGE_SIZE) { size = SAFE_PAGE_SIZE; continue; }
        if (found.size) return { rows, pages, truncated: true };
        throw error;
      }
      if (viewingOther() && listIsLimited(json, kind)) throw new Error(t("targetLimited"));
      const users = Array.isArray(json?.users)
        ? json.users.map(normalizeUser).filter((u) => u.id && u.username)
        : [];
      pages += 1;
      rows += users.length;
      users.forEach((user) => { if (!found.has(user.id)) found.set(user.id, user); });
      onPage([...found.values()]);
      asked.add(cursor);
      const raw = json?.next_max_id;
      cursor = raw === undefined || raw === null ? "" : String(raw);
      if (!cursor) return { rows, pages, truncated: json?.has_more === true };
      if (asked.has(cursor) || pages >= MAX_PAGES) return { rows, pages, truncated: true };
      await sleep(randomBetween(state.timings.scanDelayMin, state.timings.scanDelayMax));
      if (state.timings.scanPauseEveryPages > 0 && pages % state.timings.scanPauseEveryPages === 0) {
        await sleepWithCountdown(state.timings.scanPauseMs, "cooldownIn");
      }
    }
  }

  async function fetchFollowingLegacy(viewerId, onPage) {
    const results = [];
    let cursor = "";
    let page = 0;
    let totalGuess = 0;
    while (true) {
      await waitWhile(() => state.scanPaused && !state.scanCancelled);
      if (state.scanCancelled) return results;
      const variables = { id: viewerId, include_reel: true, fetch_mutual: false, first: 24 };
      if (cursor) variables.after = cursor;
      const url = `/graphql/query/?query_hash=3dec7e2c57367ef3da3d987d89f9dbc8&variables=${encodeURIComponent(JSON.stringify(variables))}`;
      const json = await igFetch(url);
      const edge = json?.data?.user?.edge_follow;
      if (!edge?.edges) break;
      const users = edge.edges.map((item) => normalizeUser(item.node)).filter((u) => u.id && u.username);
      results.push(...users);
      if (!totalGuess && typeof edge.count === "number") totalGuess = edge.count;
      onPage(results, totalGuess);
      cursor = edge.page_info?.end_cursor || "";
      page += 1;
      if (!edge.page_info?.has_next_page || !cursor) break;
      await sleep(randomBetween(state.timings.scanDelayMin, state.timings.scanDelayMax));
      if (state.timings.scanPauseEveryPages > 0 && page % state.timings.scanPauseEveryPages === 0) {
        await sleepWithCountdown(state.timings.scanPauseMs, "cooldownIn");
      }
    }
    return dedupe(results);
  }

  async function igFetch(url, init = {}) {
    let attempt = 0;
    while (true) {
      const response = await fetch(url, {
        credentials: "include",
        headers: { ...IG_HEADERS, ...(init.headers || {}) },
        ...init
      });
      if (response.ok) return response.json();
      if (response.status === 429 || (response.status >= 500 && response.status < 600)) {
        if (attempt >= MAX_RETRIES) {
          if (response.status === 429) throw new Error(t("tooManyRequests"));
          throw new Error(t("requestFailed", { status: response.status }));
        }
        const retryAfter = parseRetryAfter(response.headers.get("retry-after"));
        const wait = retryAfter || Math.min(60000, 5000 * Math.pow(2, attempt));
        await sleepWithCountdown(wait, "cooldownIn");
        attempt += 1;
        continue;
      }
      const failure = new Error(t("requestFailed", { status: response.status }));
      failure.status = response.status;
      throw failure;
    }
  }

  function parseRetryAfter(value) {
    if (!value) return 0;
    const seconds = Number(value);
    if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
    const date = Date.parse(value);
    if (!Number.isNaN(date)) return Math.max(0, date - Date.now());
    return 0;
  }

  function confirmUnfollow() {
    if (state.mode !== "results" || viewingOther()) return;
    const selected = state.users.filter((u) => state.selected.has(u.id));
    if (!selected.length) return;
    const limit = Math.max(1, Number(state.timings.unfollowMaxPerRun) || 100);
    const targets = selected.slice(0, limit);
    const count = targets.length;
    const note = selected.length > limit ? " " + t("unfollowLimitNote", { limit }) : "";
    showDialog({
      title: t("unfollowConfirmTitle", { count }),
      body: t("unfollowConfirmBody") + note,
      confirmLabel: t("unfollowConfirmBtn", { count }),
      destructive: true,
      onConfirm: () => startUnfollow(targets)
    });
  }

  async function startUnfollow(confirmed) {
    const targets = Array.isArray(confirmed) ? confirmed : [];
    if (!targets.length) return;
    if (state.mode !== "results" || viewingOther()) return;
    const csrf = getCookie("csrftoken");
    if (!csrf) { toast(t("csrfMissing")); return; }
    state.mode = "unfollowing";
    state.unfollowPaused = false;
    state.unfollowCancelled = false;
    state.log = [];
    state.stopNote = "";
    state.progress = { current: 0, total: targets.length, label: "unfollowing", note: "" };
    renderBody();
    let processed = 0;
    for (let i = 0; i < targets.length; i += 1) {
      await waitWhile(() => state.unfollowPaused && !state.unfollowCancelled);
      if (state.unfollowCancelled) break;
      const user = targets[i];
      let result;
      try { result = await unfollowUser(user.id, csrf); }
      catch { result = { ok: false, reason: "network" }; }
      state.log.push({ user, ok: result.ok, reason: result.reason || "", detail: result.detail || "" });
      if (result.ok) {
        state.selected.delete(user.id);
        const userRef = state.users.find((u) => u.id === user.id);
        if (userRef) userRef.unfollowed = true;
      }
      processed += 1;
      state.progress = { current: processed, total: targets.length, label: "unfollowing", note: "" };
      if (result.stop) {
        state.stopNote = t("unfollowBlocked", { reason: failReasonText(result.reason) });
        break;
      }
      renderBody();
      const isLast = i === targets.length - 1;
      if (!isLast) {
        await sleepWithCountdown(randomBetween(state.timings.unfollowDelayMin, state.timings.unfollowDelayMax), "nextActionIn");
        if (state.timings.unfollowPauseEvery > 0 && (i + 1) % state.timings.unfollowPauseEvery === 0) {
          await sleepWithCountdown(state.timings.unfollowPauseMs, "cooldownIn");
        }
      }
    }
    state.users = state.users.filter((u) => !u.unfollowed);
    refreshAnalyticsAfterUnfollow();
    state.mode = "unfollowDone";
    state.waitUntil = 0;
    state.waitReason = "";
    renderBody();
  }

  function refreshAnalyticsAfterUnfollow() {
    const followers = state.followers && state.followers.length ? state.followers : null;
    const asOf = state.snapshotInfo && state.snapshotInfo.fromStorage ? state.snapshotInfo.date : undefined;
    const baseline = state.snapshotInfo && state.snapshotInfo.fromStorage ? undefined : state.baseline;
    state.analytics = analyticsLib().computeAnalytics(state.users, followers, state.history, asOf, baseline);
    state.followingCount = state.users.length;
  }

  function failReasonText(reason) {
    const code = String(reason || "");
    if (code.startsWith("http_")) return t("failReason_http", { code: code.slice(5) });
    const text = t("failReason_" + code);
    return text === "failReason_" + code ? code : text;
  }

  const UNFOLLOW_DOC_ID = "36125934623721145";
  const UNFOLLOW_NAME = "usePolarisToggleFollowUserUnfollowMutation";

  let tokenCache = { at: 0, dtsg: "", lsd: "", rev: "", hs: "", hsi: "" };
  function pageTokens(force) {
    if (!force && tokenCache.dtsg && Date.now() - tokenCache.at < 5 * 60 * 1000) return tokenCache;
    let next = { at: Date.now(), dtsg: "", lsd: "", rev: "", hs: "", hsi: "" };
    try {
      const html = document.documentElement.innerHTML;
      const pick = (re) => (html.match(re) || [])[1] || "";
      next = {
        at: Date.now(),
        dtsg: pick(/\["DTSGInitialData",\[\],\{"token":"([^"]+)"/),
        lsd: pick(/\["LSD",\[\],\{"token":"([^"]+)"/),
        rev: pick(/"client_revision":(\d+)/) || pick(/"server_revision":(\d+)/),
        hs: pick(/"haste_session":"([^"]+)"/),
        hsi: pick(/"hsi":"(\d+)"/)
      };
    } catch {}
    tokenCache = next;
    return tokenCache;
  }

  async function readJsonResponse(response) {
    let raw = "";
    try { raw = await response.text(); } catch {}
    let json = null;
    try { json = JSON.parse(raw); } catch {}
    return { raw, json };
  }

  async function isStillFollowing(id) {
    try {
      const response = await fetch(`/api/v1/friendships/show/${encodeURIComponent(id)}/`, { credentials: "include", headers: IG_HEADERS });
      const { json } = await readJsonResponse(response);
      if (json && typeof json.following === "boolean") return json.following;
    } catch {}
    return null;
  }

  async function unfollowUser(id, csrf) {
    if (viewingOther()) return { ok: false, reason: "network", stop: true };
    let tokens = pageTokens(false);
    if (!tokens.dtsg) tokens = pageTokens(true);
    if (!tokens.dtsg) return { ok: false, reason: "token_missing" };
    const viewer = state.accountId || getCookie("ds_user_id") || "";
    const jazoest = "2" + Array.from(tokens.dtsg).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    const body = new URLSearchParams({
      av: viewer,
      __d: "www",
      __user: "0",
      __a: "1",
      __req: "1",
      __hs: tokens.hs,
      dpr: String(Math.round(window.devicePixelRatio || 1)),
      __ccg: "EXCELLENT",
      __rev: tokens.rev,
      __s: "",
      __hsi: tokens.hsi,
      __comet_req: "7",
      fb_dtsg: tokens.dtsg,
      jazoest,
      lsd: tokens.lsd,
      __crn: "comet.igweb.PolarisProfilePostsTabRoute",
      fb_api_caller_class: "RelayModern",
      fb_api_req_friendly_name: UNFOLLOW_NAME,
      variables: JSON.stringify({ target_user_id: String(id), container_module: "profile", nav_chain: "PolarisProfilePostsTabRoute:profilePage:1:via_cold_start", media_id_attribution: null }),
      server_timestamps: "true",
      doc_id: UNFOLLOW_DOC_ID
    }).toString();
    let response;
    try {
      response = await fetch("/api/graphql", {
        method: "POST",
        credentials: "include",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          "x-csrftoken": csrf,
          "x-ig-app-id": IG_HEADERS["x-ig-app-id"],
          "x-fb-lsd": tokens.lsd,
          "x-fb-friendly-name": UNFOLLOW_NAME,
          "x-asbd-id": "129477"
        },
        body
      });
    } catch {
      return { ok: false, reason: "network" };
    }
    const { raw, json } = await readJsonResponse(response);
    if (response.status === 429) return { ok: false, reason: "rate_limit", stop: true };
    if (!json) {
      const detail = `HTTP ${response.status} · ${raw.replace(/\s+/g, " ").slice(0, 80)}`;
      console.warn("[Maslyon] unfollow: JSON olmayan yanit", detail);
      return { ok: false, reason: response.status === 401 ? "login" : "html_response", detail, stop: response.status === 401 };
    }
    const errorText = JSON.stringify(json.errors || json.error || "") + String(json.message || "");
    if (/rate|wait a few minutes|try again later|spam/i.test(errorText)) return { ok: false, reason: "rate_limit", stop: true };
    if (/checkpoint|challenge|feedback_required|consent/i.test(errorText)) return { ok: false, reason: "checkpoint", stop: true };
    if (/login_required/i.test(errorText)) return { ok: false, reason: "login", stop: true };
    if (!response.ok || json.errors || (json.status && json.status !== "ok")) {
      const detail = JSON.stringify(json).slice(0, 160);
      console.warn("[Maslyon] unfollow basarisiz", response.status, detail);
      return { ok: false, reason: "http_" + response.status, detail };
    }
    const result = json.data && json.data.xdt_destroy_friendship;
    if (result && result.friendship_status && result.friendship_status.following === false) return { ok: true };
    const following = await isStillFollowing(id);
    if (following === false) return { ok: true };
    const detail = JSON.stringify(json.data || json).slice(0, 160);
    console.warn("[Maslyon] unfollow dogrulanamadi", following, detail);
    return { ok: false, reason: following === true ? "still_following" : "unverified", detail };
  }

  async function copyUsernames() {
    const display = getDisplayUsers();
    const target = state.selected.size ? display.filter((u) => state.selected.has(u.id)) : display;
    if (!target.length) return;
    await copyText(target.map((u) => u.username).sort().join("\n"), target.length);
  }

  async function copyText(text, count) {
    try {
      await navigator.clipboard.writeText(text);
      toast(t("copiedToast", { count }));
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast(t("copiedToast", { count })); } catch {}
      ta.remove();
    }
  }

  function showSettings() {
    const fieldHTML = TIMING_FIELDS.map((field) => `
      <label class="iu-field">
        <span>${escapeHTML(t(field.label))}</span>
        <input type="number" min="${field.min}" max="${field.max}" step="${field.step}" data-setting="${escapeAttr(field.key)}" value="${Number(state.timings[field.key])}">
      </label>
    `).join("");
    const names = { safe: "profileSafe", balanced: "profileBalanced", fast: "profileFast" };
    const current = detectProfile(state.timings);
    const profileHTML = Object.keys(names).map((key) => `
      <button type="button" class="iu-profile ${current === key ? "iu-profile--on" : ""}" data-profile="${key}" aria-pressed="${current === key}">
        <strong>${escapeHTML(t(names[key]))}</strong>
        <span>${escapeHTML(t(names[key] + "Desc"))}</span>
      </button>
    `).join("");
    showDialog({
      title: t("settingsTitle"),
      body: t("settingsBody"),
      contentHTML: `
        <div class="iu-profiles" role="group" aria-label="${escapeAttr(t("profileLabel"))}">${profileHTML}</div>
        <details class="iu-advanced"><summary>${escapeHTML(t("advanced"))}</summary><div class="iu-form">${fieldHTML}</div></details>`,
      confirmLabel: t("save"),
      extraButton: null,
      onReady: (dialog) => {
        const fill = (values) => dialog.querySelectorAll("[data-setting]").forEach((input) => {
          input.value = values[input.getAttribute("data-setting")];
        });
        dialog.querySelectorAll("[data-profile]").forEach((btn) => btn.addEventListener("click", () => {
          fill(PROFILES[btn.getAttribute("data-profile")]);
          dialog.querySelectorAll("[data-profile]").forEach((b) => {
            const on = b === btn;
            b.classList.toggle("iu-profile--on", on);
            b.setAttribute("aria-pressed", String(on));
          });
        }));
      },
      onConfirm: (dialog) => {
        dialog.querySelectorAll("[data-setting]").forEach((input) => {
          const key = input.getAttribute("data-setting");
          const field = TIMING_FIELDS.find((entry) => entry.key === key);
          const val = Number(input.value);
          if (!field || !Number.isFinite(val)) return;
          state.timings[key] = clamp(Math.round(val), field.min, field.max);
        });
        if (state.timings.scanDelayMin > state.timings.scanDelayMax) state.timings.scanDelayMax = state.timings.scanDelayMin;
        if (state.timings.unfollowDelayMin > state.timings.unfollowDelayMax) state.timings.unfollowDelayMax = state.timings.unfollowDelayMin;
        persist();
        toast(t("saved"));
      }
    });
  }

  function showDialog({ title, body, contentHTML, confirmLabel, destructive, extraButton, onConfirm, onExtra, onReady }) {
    const overlay = document.createElement("div");
    overlay.className = "iu-overlay";
    overlay.innerHTML = `
      <div class="iu-dialog" role="dialog" aria-modal="true">
        <h3>${escapeHTML(title)}</h3>
        ${body ? `<p>${escapeHTML(body)}</p>` : ""}
        ${contentHTML || ""}
        <div class="iu-dialog-actions">
          ${extraButton ? `<button type="button" class="iu-btn iu-btn--ghost iu-btn--small" data-extra>${escapeHTML(extraButton.label)}</button>` : ""}
          <button type="button" class="iu-btn iu-btn--small" data-cancel>${escapeHTML(t("cancel"))}</button>
          <button type="button" class="iu-btn iu-btn--small ${destructive ? "iu-btn--danger" : "iu-btn--primary"}" data-confirm>${escapeHTML(confirmLabel)}</button>
        </div>
      </div>
    `;
    document.getElementById(APP_ID).appendChild(overlay);
    const close = () => overlay.remove();
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
    overlay.querySelector("[data-cancel]").addEventListener("click", close);
    overlay.querySelector("[data-confirm]").addEventListener("click", () => {
      try { onConfirm?.(overlay.querySelector(".iu-dialog")); } finally { close(); }
    });
    if (extraButton && onExtra) {
      overlay.querySelector("[data-extra]").addEventListener("click", () => onExtra(overlay.querySelector(".iu-dialog")));
    }
    if (onReady) onReady(overlay.querySelector(".iu-dialog"));
    overlay.querySelector("[data-confirm]").focus();
  }

  function setLanguage(code) {
    state.language = globalThis.MaslyonConfig.normalizeLanguage(code);
    persist();
    renderShell();
  }

  function showLanguages() {
    const root = document.getElementById(APP_ID);
    if (!root || root.querySelector(".iu-overlay")) return;
    const overlay = document.createElement("div");
    overlay.className = "iu-overlay";
    const items = globalThis.MaslyonConfig.LANGUAGES.map((l) => `
      <button type="button" class="iu-lang ${l.code === state.language ? "iu-lang--on" : ""}" data-lang-code="${l.code}" aria-pressed="${l.code === state.language}">
        <span>${escapeHTML(l.name)}</span><small>${l.code.toUpperCase()}</small>
      </button>`).join("");
    overlay.innerHTML = `
      <div class="iu-dialog" role="dialog" aria-modal="true" aria-label="${escapeAttr(t("language"))}">
        <h3>${escapeHTML(t("language"))}</h3>
        <div class="iu-langs">${items}</div>
        <div class="iu-dialog-actions"><button type="button" class="iu-btn iu-btn--small" data-cancel>${escapeHTML(t("cancel"))}</button></div>
      </div>`;
    root.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
    overlay.querySelector("[data-cancel]").addEventListener("click", close);
    overlay.querySelectorAll("[data-lang-code]").forEach((btn) => btn.addEventListener("click", () => {
      close();
      setLanguage(btn.getAttribute("data-lang-code"));
    }));
    const current = overlay.querySelector(".iu-lang--on") || overlay.querySelector("[data-lang-code]");
    if (current) current.focus();
  }

  function getDisplayUsers() {
    const query = state.search.trim().toLowerCase();
    const f = state.filters;
    return analytics().nonFollowers.filter((u) => {
      if (!viewingOther() && (f.showHidden ? !state.hidden.has(u.id) : state.hidden.has(u.id))) return false;
      if (!f.verified && u.is_verified) return false;
      if (!f.private && u.is_private) return false;
      if (!f.noAvatar && isDefaultAvatar(u)) return false;
      if (query && !(u.username + " " + (u.full_name || "")).toLowerCase().includes(query)) return false;
      return true;
    });
  }

  function normalizeUser(raw) {
    return {
      id: String(raw.id || raw.pk || raw.pk_id || ""),
      username: String(raw.username || ""),
      full_name: String(raw.full_name || ""),
      profile_pic_url: String(raw.profile_pic_url || raw.profile_pic_url_hd || ""),
      is_verified: Boolean(raw.is_verified),
      is_private: Boolean(raw.is_private),
      follows_viewer: Boolean(raw.follows_viewer ?? raw.friendship_status?.followed_by ?? raw.followed_by)
    };
  }

  function dedupe(list) {
    const seen = new Set();
    return list.filter((u) => {
      if (!u.id || seen.has(u.id)) return false;
      seen.add(u.id);
      return true;
    });
  }

  function isDefaultAvatar(user) {
    const url = user.profile_pic_url || "";
    return /44884218_345707102882519|464760996_1254146839119862/.test(url);
  }

  function getCookie(name) {
    const match = document.cookie.match(new RegExp("(^|; )" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
    return match ? decodeURIComponent(match[2]) : null;
  }

  function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms))); }

  function randomBetween(min, max) {
    const lo = Math.min(min, max);
    const hi = Math.max(min, max);
    return Math.floor(Math.random() * (hi - lo + 1)) + lo;
  }

  async function waitWhile(predicate, interval = 200) {
    while (predicate()) await sleep(interval);
  }

  async function sleepWithCountdown(ms, reasonKey) {
    state.waitUntil = Date.now() + ms;
    state.waitReason = reasonKey;
    updateCountdownDOM();
    const start = Date.now();
    while (Date.now() - start < ms) {
      if (state.scanCancelled || state.unfollowCancelled) break;
      await sleep(Math.min(250, ms - (Date.now() - start)));
      if (state.scanPaused || state.unfollowPaused) {
        const pauseStart = Date.now();
        await waitWhile(() => state.scanPaused || state.unfollowPaused);
        state.waitUntil += Date.now() - pauseStart;
        updateCountdownDOM();
      }
    }
    state.waitUntil = 0;
    state.waitReason = "";
    updateCountdownDOM();
  }

  function startCountdown() { if (countdownTimer) return; countdownTimer = setInterval(updateCountdownDOM, 500); }
  function stopCountdown() { if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; } }

  function updateCountdownDOM() {
    const node = document.querySelector(`#${APP_ID} [data-countdown]`);
    if (!node) return;
    if (!state.waitUntil) { node.textContent = ""; return; }
    const remaining = Math.max(0, Math.ceil((state.waitUntil - Date.now()) / 1000));
    const reason = state.waitReason || "nextActionIn";
    node.textContent = t(reason, { seconds: remaining });
  }

  function updateProgressDOM() {
    const root = document.querySelector(`#${APP_ID} [data-body]`);
    if (!root) return;
    const { current, total, label, note } = state.progress;
    const percent = total ? Math.min(100, Math.round((current / total) * 100)) : 0;
    const bar = root.querySelector("[data-progress-bar]");
    if (bar) bar.style.width = percent + "%";
    const counter = root.querySelector("[data-progress-counter]");
    if (counter) counter.textContent = total ? t("ofTotal", { current, total }) : t("ofUnknown", { current });
    const labelEl = root.querySelector("[data-progress-label]");
    if (labelEl) labelEl.textContent = state.scanPaused ? t("paused") : t(label);
    const noteEl = root.querySelector("[data-progress-note]");
    if (noteEl) noteEl.textContent = note || "";
    if (state.minimized) {
      const pillLabelEl = document.querySelector(`#${APP_ID} [data-pill-label]`);
      if (pillLabelEl) pillLabelEl.textContent = pillLabel();
    }
  }

  function toast(message) {
    const root = document.getElementById(APP_ID);
    if (!root) return;
    root.querySelector(".iu-toast")?.remove();
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    const node = document.createElement("div");
    node.className = "iu-toast";
    node.textContent = message;
    root.appendChild(node);
    toastTimer = setTimeout(() => { node.remove(); toastTimer = null; }, 3500);
  }

  function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
  function escapeAttr(value) { return escapeHTML(value); }

  globalThis.MaslyonPanel = { toggle, open, close, isOpen };

  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!message || typeof message !== "object") return false;
      if (message.type === "panel.toggle") {
        toggle();
        sendResponse({ ok: true, data: { open: true } });
        return false;
      }
      if (message.type === "account.whoami") {
        sendResponse({ ok: true, data: { accountId: getCookie("ds_user_id") || "", username: state.username || "" } });
        return false;
      }
      return false;
    });
  }
})();
