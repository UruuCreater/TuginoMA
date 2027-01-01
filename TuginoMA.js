(() => {
  'use strict';

  // DOM要素の取得
  const appContainer = document.querySelector('.app-container');
  const controlPanel = document.getElementById('controlPanel');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileQuickStatus = document.getElementById('mobileQuickStatus');
  const canvasWrapper = document.getElementById('canvasWrapper');
  const canvas = document.getElementById('puzzleCanvas');
  const ctx = canvas.getContext('2d');

  const imageInput = document.getElementById('imageInput');
  const selectImageBtn = document.getElementById('selectImageBtn');
  const openGalleryBtn = document.getElementById('openGalleryBtn');
  const randomChallengeBtn = document.getElementById('randomChallengeBtn');
  const savedCountBadge = document.getElementById('savedCountBadge');
  const emptySelectBtn = document.getElementById('emptySelectBtn');
  const emptyGalleryBtn = document.getElementById('emptyGalleryBtn');
  const emptyRandomBtn = document.getElementById('emptyRandomBtn');
  const resumeSessionBtn = document.getElementById('resumeSessionBtn');
  const sampleGrid = document.getElementById('sampleGrid');
  const presetSelect = document.getElementById('presetSelect');
  const rowsInput = document.getElementById('rowsInput');
  const colsInput = document.getElementById('colsInput');
  const shapeSelect = document.getElementById('shapeSelect');
  const startBtn = document.getElementById('startBtn');
  const guideChip = document.getElementById('guideChip');
  const guideToggle = document.getElementById('guideToggle');
  const guideOpacity = document.getElementById('guideOpacity');
  const edgeOnlyToggle = document.getElementById('edgeOnlyToggle');
  const outlineToggle = document.getElementById('outlineToggle');
  const rotationToggle = document.getElementById('rotationToggle');
  const freeModeToggle = document.getElementById('freeModeToggle');
  const soundChip = document.getElementById('soundChip');
  const soundToggle = document.getElementById('soundToggle');
  const soundVolume = document.getElementById('soundVolume');
  const bgmChip = document.getElementById('bgmChip');
  const bgmToggle = document.getElementById('bgmToggle');
  const bgmTrackSelect = document.getElementById('bgmTrackSelect');
  const bgmVolume = document.getElementById('bgmVolume');
  const ambientChip = document.getElementById('ambientChip');
  const ambientSelect = document.getElementById('ambientSelect');
  const ambientVolume = document.getElementById('ambientVolume');

  const progressText = document.getElementById('progressText');
  const timerText = document.getElementById('timerText');
  const levelBadge = document.getElementById('levelBadge');
  const levelText = document.getElementById('levelText');
  const headerExpFill = document.getElementById('headerExpFill');
  const headerExpText = document.getElementById('headerExpText');
  const difficultyBadge = document.getElementById('difficultyBadge');
  const difficultyText = document.getElementById('difficultyText');
  const emptyOverlay = document.getElementById('emptyOverlay');
  const clearOverlay = document.getElementById('clearOverlay');
  const clearPieces = document.getElementById('clearPieces');
  const clearTime = document.getElementById('clearTime');
  const clearRecordText = document.getElementById('clearRecordText');
  const clearDifficultyDetail = document.getElementById('clearDifficultyDetail');
  const clearExpGain = document.getElementById('clearExpGain');
  const clearLevelLabel = document.getElementById('clearLevelLabel');
  const clearExpFill = document.getElementById('clearExpFill');
  const clearExpProgress = document.getElementById('clearExpProgress');
  const clearBonusTags = document.getElementById('clearBonusTags');
  const clearViewerBtn = document.getElementById('clearViewerBtn');
  const replayTimelapseBtn = document.getElementById('replayTimelapseBtn');
  const shareImageBtn = document.getElementById('shareImageBtn');
  const levelUpOverlay = document.getElementById('levelUpOverlay');
  const levelUpParticles = document.getElementById('levelUpParticles');
  const levelUpPrev = document.getElementById('levelUpPrev');
  const levelUpNext = document.getElementById('levelUpNext');
  const levelUpRankTitle = document.getElementById('levelUpRankTitle');
  const levelUpSub = document.getElementById('levelUpSub');
  const levelUpUnlocks = document.getElementById('levelUpUnlocks');
  const closeLevelUpBtn = document.getElementById('closeLevelUpBtn');
  const openStatsBtn = document.getElementById('openStatsBtn');
  const statsOverlay = document.getElementById('statsOverlay');
  const statsSubtitle = document.getElementById('statsSubtitle');
  const statsKpiGrid = document.getElementById('statsKpiGrid');
  const statsShapeBars = document.getElementById('statsShapeBars');
  const statsStyleGrid = document.getElementById('statsStyleGrid');
  const closeStatsBtn = document.getElementById('closeStatsBtn');
  const viewerOverlay = document.getElementById('viewerOverlay');
  const viewerArtTitle = document.getElementById('viewerArtTitle');
  const viewerArtMeta = document.getElementById('viewerArtMeta');
  const viewerSaveFramedBtn = document.getElementById('viewerSaveFramedBtn');
  const closeViewerBtn = document.getElementById('closeViewerBtn');
  const viewerFrame = document.getElementById('viewerFrame');
  const viewerImg = document.getElementById('viewerImg');
  const viewerFrameBar = document.getElementById('viewerFrameBar');
  const confirmOverlay = document.getElementById('confirmOverlay');
  const confirmCard = document.getElementById('confirmCard');
  const confirmTitle = document.getElementById('confirmTitle');
  const confirmMessage = document.getElementById('confirmMessage');
  const confirmCancelBtn = document.getElementById('confirmCancelBtn');
  const confirmOkBtn = document.getElementById('confirmOkBtn');
  const appToast = document.getElementById('appToast');
  const appToastIcon = document.getElementById('appToastIcon');
  const appToastText = document.getElementById('appToastText');
  const pwaUpdateBanner = document.getElementById('pwaUpdateBanner');
  const pwaUpdateNowBtn = document.getElementById('pwaUpdateNowBtn');
  const pwaUpdateDismissBtn = document.getElementById('pwaUpdateDismissBtn');
  const openAchievementsBtn = document.getElementById('openAchievementsBtn');
  const achievementCountBadge = document.getElementById('achievementCountBadge');
  const achievementsOverlay = document.getElementById('achievementsOverlay');
  const achievementsSummary = document.getElementById('achievementsSummary');
  const achievementsMasterBanner = document.getElementById('achievementsMasterBanner');
  const achievementsList = document.getElementById('achievementsList');
  const closeAchievementsBtn = document.getElementById('closeAchievementsBtn');
  const achievementToast = document.getElementById('achievementToast');
  const achievementToastTitle = document.getElementById('achievementToastTitle');
  const achievementToastDesc = document.getElementById('achievementToastDesc');
  const bgThemeGrid = document.getElementById('bgThemeGrid');
  const goldSnapToggle = document.getElementById('goldSnapToggle');
  const goldSnapMeta = document.getElementById('goldSnapMeta');
  const paperTextureToggle = document.getElementById('paperTextureToggle');
  const hapticsToggle = document.getElementById('hapticsToggle');
  const settingsAmbientSelect = document.getElementById('settingsAmbientSelect');
  const settingsAmbientVolume = document.getElementById('settingsAmbientVolume');
  const settingsAmbientVolMeta = document.getElementById('settingsAmbientVolMeta');
  const snapSoundSelect = document.getElementById('snapSoundSelect');
  const previewSnapSoundBtn = document.getElementById('previewSnapSoundBtn');
  const rotateSoundSelect = document.getElementById('rotateSoundSelect');
  const previewRotateSoundBtn = document.getElementById('previewRotateSoundBtn');
  const settingsSoundVolume = document.getElementById('settingsSoundVolume');
  const settingsSfxVolMeta = document.getElementById('settingsSfxVolMeta');
  const playTools = document.getElementById('playTools');
  const undoBtn = document.getElementById('undoBtn');
  const arrangeBtn = document.getElementById('arrangeBtn');
  const colorSortBtn = document.getElementById('colorSortBtn');
  const boxSelectBtn = document.getElementById('boxSelectBtn');
  const trayToggleBtn = document.getElementById('trayToggleBtn');
  const trayPinnedCount = document.getElementById('trayPinnedCount');
  const sampleGalleryCount = document.getElementById('sampleGalleryCount');
  const hintBtn = document.getElementById('hintBtn');
  const previewToggleBtn = document.getElementById('previewToggleBtn');
  const rotateSelectedBtn = document.getElementById('rotateSelectedBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const focusModeBtn = document.getElementById('focusModeBtn');
  const rotationHintPill = document.getElementById('rotationHintPill');
  const focusMiniBar = document.getElementById('focusMiniBar');
  const focusMiniStatus = document.getElementById('focusMiniStatus');
  const exitFocusBtn = document.getElementById('exitFocusBtn');
  const previewFloating = document.getElementById('previewFloating');
  const previewViewport = document.getElementById('previewViewport');
  const previewFloatingImg = document.getElementById('previewFloatingImg');
  const previewZoomControls = document.getElementById('previewZoomControls');
  const previewZoomOutBtn = document.getElementById('previewZoomOutBtn');
  const previewZoomResetBtn = document.getElementById('previewZoomResetBtn');
  const previewZoomInBtn = document.getElementById('previewZoomInBtn');
  const previewShrinkBtn = document.getElementById('previewShrinkBtn');
  const closePreviewBtn = document.getElementById('closePreviewBtn');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const pauseStatsText = document.getElementById('pauseStatsText');
  const resumePauseBtn = document.getElementById('resumePauseBtn');
  const timelapseBanner = document.getElementById('timelapseBanner');
  const timelapseStatusText = document.getElementById('timelapseStatusText');
  const stopTimelapseBtn = document.getElementById('stopTimelapseBtn');
  const pieceTray = document.getElementById('pieceTray');
  const pieceTrayList = document.getElementById('pieceTrayList');
  const trayCountText = document.getElementById('trayCountText');
  const closeTrayBtn = document.getElementById('closeTrayBtn');
  const dailyChallengeCard = document.getElementById('dailyChallengeCard');
  const dailyThumb = document.getElementById('dailyThumb');
  const dailyStreakBadge = document.getElementById('dailyStreakBadge');
  const dailyTitleText = document.getElementById('dailyTitleText');
  const dailyCondText = document.getElementById('dailyCondText');
  const startDailyBtn = document.getElementById('startDailyBtn');
  const cropOverlay = document.getElementById('cropOverlay');
  const cropCanvas = document.getElementById('cropCanvas');
  const cropRatios = document.getElementById('cropRatios');
  const cropSizeMeta = document.getElementById('cropSizeMeta');
  const cancelCropBtn = document.getElementById('cancelCropBtn');
  const cropUseOriginalBtn = document.getElementById('cropUseOriginalBtn');
  const cropApplyBtn = document.getElementById('cropApplyBtn');
  const replayBtn = document.getElementById('replayBtn');
  const closeClearBtn = document.getElementById('closeClearBtn');
  const clearSelectImageBtn = document.getElementById('clearSelectImageBtn');
  const clearOpenGalleryBtn = document.getElementById('clearOpenGalleryBtn');
  const galleryOverlay = document.getElementById('galleryOverlay');
  const galleryList = document.getElementById('galleryList');
  const gallerySearchInput = document.getElementById('gallerySearchInput');
  const galleryFavOnlyBtn = document.getElementById('galleryFavOnlyBtn');
  const gallerySortSelect = document.getElementById('gallerySortSelect');
  const galleryToSettingsBtn = document.getElementById('galleryToSettingsBtn');
  const importSaveInput = document.getElementById('importSaveInput');
  const closeGalleryBtn = document.getElementById('closeGalleryBtn');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const settingsOverlay = document.getElementById('settingsOverlay');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const settingsImportBtn = document.getElementById('settingsImportBtn');
  const settingsExportBtn = document.getElementById('settingsExportBtn');
  const resetImagesBtn = document.getElementById('resetImagesBtn');
  const resetLevelBtn = document.getElementById('resetLevelBtn');
  const resetAchievementsBtn = document.getElementById('resetAchievementsBtn');
  const settingsImagesSummary = document.getElementById('settingsImagesSummary');
  const settingsLevelSummary = document.getElementById('settingsLevelSummary');
  const settingsAchievementsSummary = document.getElementById('settingsAchievementsSummary');
  const splashOverlay = document.getElementById('splashOverlay');
  const splashSceneCreator = document.getElementById('splashSceneCreator');
  const splashSceneGemini = document.getElementById('splashSceneGemini');
  const titleOverlay = document.getElementById('titleOverlay');
  const titlePromptText = document.getElementById('titlePromptText');
  const titleResumeBtn = document.getElementById('titleResumeBtn');
  const zoomControls = document.getElementById('zoomControls');
  const panLockBtn = document.getElementById('panLockBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomResetBtn = document.getElementById('zoomResetBtn');
  const zoomInBtn = document.getElementById('zoomInBtn');

  // 定数
  const MIN_GRID = 2;
  const MAX_GRID = 15;
  const MIN_ZOOM = 0.5;
  const MAX_ZOOM = 3.0;
  const TAB_RATIO = 0.22; // ピース最小辺に対する凹凸の深さ比率
  const SNAP_RATIO = 0.24; // スナップ許容距離の比率
  const MIN_SNAP_PX = 16; // スナップ許容距離の最小ピクセル数

  // アプリケーション状態
  const state = {
    image: null,
    imageComplexity: null,
    currentImageId: null,
    savedImages: [],
    profile: {
      level: 1,
      exp: 0,
      totalExp: 0,
      totalClears: 0,
      totalPiecesPlaced: 0,
      bgTheme: 'shippo',
      goldSnapEffect: true,
      snapSound: 'classic',
      rotateSound: 'tick',
      soundVolume: 0.8,
      guideOpacity: 0.24,
      dailyStreak: 0,
      lastDailyDate: '',
      achievements: [],
      stats: {
        totalPlaySec: 0,
        fastestClearSec: null,
        fastestClearMeta: '',
        maxPiecesCleared: 0,
        bestDailyStreak: 0,
        shapeClears: { jigsaw: 0, square: 0, hex: 0, kintsugi: 0 },
        rotationClears: 0,
        noGuideClears: 0,
        noHintClears: 0,
        dailyClears: 0
      }
    },
    rows: 4,
    cols: 4,
    shapeType: 'jigsaw',
    shapeSeed: 1,
    hEdges: [],
    vEdges: [],
    canvasWidth: 0,
    canvasHeight: 0,
    dpr: window.devicePixelRatio || 1,
    board: { x: 0, y: 0, width: 0, height: 0 },
    pieceWidth: 0,
    pieceHeight: 0,
    tabDepth: 0,
    pad: 0,
    pieces: [], // 描画順（末尾が最前面）
    pieceByGrid: [], // [row][col] -> piece の参照用2次元配列
    showGuide: true,
    guideOpacity: 0.24,
    edgeOnly: false,
    emphasizeOutline: false,
    rotationMode: true,
    freeMode: false,
    paperTexture: true,
    hapticsEnabled: true,
    soundEnabled: true,
    soundVolume: 0.8,
    bgmEnabled: true,
    bgmTrackId: 'lofi',
    bgmVolume: 0.5,
    ambientType: 'off',
    ambientVolume: 0.4,
    isCleared: false,
    isPaused: false,
    titlePausedTimer: false,
    focusMode: false,
    boxSelectMode: false,
    panLockMode: false,
    pinnedPieceIds: new Set(),
    multiSelectedIds: new Set(),
    marquee: {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0
    },
    combo: {
      count: 0,
      lastSnapTime: 0,
      popups: []
    },
    previewPinned: false,
    previewPeek: false,
    previewExpanded: false,
    previewView: {
      scale: 1,
      x: 0,
      y: 0,
      panning: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: false
    },
    trayOpen: false,
    trayFilter: 'all',
    selectedGroupId: null,
    activeDaily: null,
    lastClearSummary: null,
    placementHistory: [],
    undoStack: [],
    countedLockedIds: new Set(),
    galleryFilter: {
      query: '',
      favOnly: false,
      sort: 'recent'
    },
    viewer: {
      open: false,
      title: '',
      imageUrl: '',
      meta: '',
      frame: 'urushi'
    },
    timelapse: null,
    // プレイ中の実績判定用フラグ
    sessionStats: {
      usedGuide: false,
      usedEdgeOnly: false,
      usedHint: false
    },
    // ヒント演出・完成金継ぎ演出・ホバー状態
    activeHint: null,
    clearAnimation: null,
    hoverPiece: null,
    // ドラッグ状態
    drag: {
      active: false,
      pointerId: null,
      groupPieces: [],
      startScreenX: 0,
      startScreenY: 0,
      moved: false,
      lastX: 0,
      lastY: 0,
      startSnapshot: null
    },
    // パズル領域の拡大縮小・パン状態
    view: {
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      panning: false,
      panPointerId: null,
      panLastX: 0,
      panLastY: 0
    },
    // 吸着時のフラッシュ演出リスト＆金箔スナップ粒子
    snapFlashes: [],
    snapParticles: [],
    // タイマー管理
    timer: {
      startTime: 0,
      elapsedSec: 0,
      intervalId: null
    },
    // Web Audio API
    audioCtx: null,
    sfxGain: null,
    ambient: {
      isPlaying: false,
      type: 'off',
      masterGain: null,
      nodes: [],
      timerId: null
    },
    bgm: {
      isPlaying: false,
      schedulerId: null,
      nextStepTime: 0,
      currentStep: 0,
      masterGain: null,
      dryBus: null,
      delaySend: null,
      delayNode: null,
      feedbackGain: null,
      noiseBuffer: null
    },
    // 描画スケジュール管理
    needsRender: false
  };

  // ヒット判定用の再利用Canvas（パス判定のみに使用）
  const hitCanvas = document.createElement('canvas');
  const hitCtx = hitCanvas.getContext('2d');

  // =========================================================================
  // Web Audio API 効果音・BGM生成
  // =========================================================================
  function ensureAudioContext() {
    if (!state.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      state.audioCtx = new AudioCtx();
    }
    if (state.audioCtx.state === 'suspended') {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function getSfxDestination(audioCtx) {
    if (!state.sfxGain) {
      state.sfxGain = audioCtx.createGain();
      state.sfxGain.gain.setValueAtTime(Math.max(0.0001, state.soundVolume), audioCtx.currentTime);
      state.sfxGain.connect(audioCtx.destination);
    }
    return state.sfxGain;
  }

  function updateSfxGain() {
    if (state.audioCtx && state.sfxGain) {
      state.sfxGain.gain.setTargetAtTime(Math.max(0.0001, state.soundVolume), state.audioCtx.currentTime, 0.02);
    }
  }

  function syncSoundUi() {
    const pct = Math.round(state.soundVolume * 100);
    if (soundVolume) soundVolume.value = String(pct);
    if (settingsSoundVolume) settingsSoundVolume.value = String(pct);
    if (settingsSfxVolMeta) settingsSfxVolMeta.textContent = `現在: ${pct}%`;
    if (soundChip) soundChip.classList.toggle('is-muted', !state.soundEnabled || state.soundVolume === 0);
  }

  function syncGuideUi() {
    const pct = Math.round(state.guideOpacity * 100);
    if (guideOpacity) guideOpacity.value = String(pct);
    if (guideChip) {
      guideChip.classList.toggle('is-muted', !state.showGuide || state.freeMode);
      guideChip.classList.toggle('is-disabled', state.freeMode);
    }
    if (guideToggle) guideToggle.disabled = state.freeMode;
  }

  // ハプティクス振動フィードバック（スマホ等対応端末向け）
  function triggerHaptic(pattern) {
    if (!state.hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // 非対応・制限時は無視
      }
    }
  }

  // 日本音階（ヨナ抜き音階）によるコンボ上昇チャイム
  const YONANUKI_SEMITONES = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

  function playComboKotoChime(audioCtx, sfxOut, now, comboCount) {
    if (comboCount < 2) return;
    const idx = Math.min(YONANUKI_SEMITONES.length - 1, comboCount - 2);
    const freq = 523.25 * Math.pow(2, YONANUKI_SEMITONES[idx] / 12);

    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const overGain = audioCtx.createGain();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + 0.015);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now + 0.015);
    overGain.gain.setValueAtTime(0.2, now + 0.015);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    gain.gain.setValueAtTime(0.001, now + 0.015);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.028);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(sfxOut);

    osc.start(now + 0.015);
    osc.stop(now + 0.36);
    overtone.start(now + 0.015);
    overtone.stop(now + 0.26);
  }

  // ピース配置（吸着・ロック）時の効果音を生成して再生
  function playSnapSound(isLock, forcePreview = false, comboCount = 0) {
    if (!forcePreview && (!state.soundEnabled || state.soundVolume <= 0)) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    const sfxOut = getSfxDestination(audioCtx);
    const now = audioCtx.currentTime;
    const soundType = state.profile.snapSound || 'classic';
    const comboStep = comboCount >= 2 ? Math.min(YONANUKI_SEMITONES.length - 1, comboCount - 2) : 0;
    const pitchMult = comboCount >= 2 ? Math.pow(2, Math.min(7, YONANUKI_SEMITONES[comboStep]) / 24) : 1;

    if (!forcePreview && comboCount >= 2) {
      playComboKotoChime(audioCtx, sfxOut, now, comboCount);
    }

    if (soundType === 'wood') {
      // 木駒（コツン）：温かみのある木製クリック＋胴鳴り
      const body = audioCtx.createOscillator();
      const bodyGain = audioCtx.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime((isLock ? 290 : 240) * pitchMult, now);
      body.frequency.exponentialRampToValueAtTime((isLock ? 155 : 130) * pitchMult, now + 0.065);
      bodyGain.gain.setValueAtTime(0.001, now);
      bodyGain.gain.linearRampToValueAtTime(0.24, now + 0.004);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      body.connect(bodyGain);
      bodyGain.connect(sfxOut);
      body.start(now);
      body.stop(now + 0.09);

      const tap = audioCtx.createOscillator();
      const tapGain = audioCtx.createGain();
      tap.type = 'triangle';
      tap.frequency.setValueAtTime((isLock ? 1050 : 860) * pitchMult, now);
      tap.frequency.exponentialRampToValueAtTime(420 * pitchMult, now + 0.024);
      tapGain.gain.setValueAtTime(0.001, now);
      tapGain.gain.linearRampToValueAtTime(0.14, now + 0.002);
      tapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      tap.connect(tapGain);
      tapGain.connect(sfxOut);
      tap.start(now);
      tap.stop(now + 0.032);
      return;
    }

    if (soundType === 'chime') {
      // 風鈴（チリン）：透明感のある金属鈴の倍音
      const freqs = isLock ? [1174.66, 1760, 2349.32] : [1046.5, 2093];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const t = now + idx * 0.015;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f * pitchMult, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.075, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.001, t + (idx === 0 ? 0.28 : 0.2));
        osc.connect(gain);
        gain.connect(sfxOut);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      return;
    }

    if (soundType === 'koto') {
      // 箏の撥ね（ベン）：フィルタースイープによる和風撥弦
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime((isLock ? 587.33 : 440) * pitchMult, now);
      filter.type = 'lowpass';
      filter.Q.setValueAtTime(2.0, now);
      filter.frequency.setValueAtTime(3200, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.18);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(sfxOut);
      osc.start(now);
      osc.stop(now + 0.26);
      return;
    }

    if (soundType === 'bubble') {
      // 水滴（ポチャン）：柔らかく跳ねるピッチ上昇
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime((isLock ? 460 : 380) * pitchMult, now);
      osc.frequency.exponentialRampToValueAtTime((isLock ? 1020 : 760) * pitchMult, now + 0.085);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.19, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(sfxOut);
      osc.start(now);
      osc.stop(now + 0.13);
      return;
    }

    // 標準（カチッ）
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    const startFreq = (isLock ? 580 : 480) * pitchMult;
    const endFreq = (isLock ? 920 : 680) * pitchMult;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.045);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    osc.connect(gain);
    gain.connect(sfxOut);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  // ピース回転時の効果音を生成して再生
  function playRotateSound(forcePreview = false) {
    if (!forcePreview && (!state.soundEnabled || state.soundVolume <= 0)) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    const sfxOut = getSfxDestination(audioCtx);
    const now = audioCtx.currentTime;
    const soundType = state.profile.rotateSound || 'tick';

    if (soundType === 'wood') {
      // 木音（カッ）
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.036);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.17, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(sfxOut);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    if (soundType === 'swish') {
      // 紙すべり（シュッ）：和紙ピースを回すような柔らかい摩擦音
      if (!state.bgm.noiseBuffer) {
        state.bgm.noiseBuffer = createNoiseBuffer(audioCtx);
      }
      const src = audioCtx.createBufferSource();
      src.buffer = state.bgm.noiseBuffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(2.2, now);
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(3400, now + 0.06);
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(sfxOut);
      src.start(now);
      src.stop(now + 0.085);
      return;
    }

    if (soundType === 'bell') {
      // 小鈴（リン）
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1567.98, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(sfxOut);
      osc.start(now);
      osc.stop(now + 0.15);
      return;
    }

    if (soundType === 'pop') {
      // やわらかポップ（ポッ）
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.05);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain);
      gain.connect(sfxOut);
      osc.start(now);
      osc.stop(now + 0.075);
      return;
    }

    // 軽いクリック（カチ）
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.032);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(sfxOut);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // パズル完成時のファンファーレを生成して再生
  function playClearFanfare() {
    if (!state.soundEnabled || state.soundVolume <= 0) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    duckBgmForFanfare();

    const sfxOut = getSfxDestination(audioCtx);
    const now = audioCtx.currentTime;
    // C5, E5, G5, C6 の明るいアルペジオ和音
    const notes = [
      { freq: 523.25, delay: 0.0, duration: 0.22 },
      { freq: 659.25, delay: 0.11, duration: 0.22 },
      { freq: 783.99, delay: 0.22, duration: 0.24 },
      { freq: 1046.5, delay: 0.34, duration: 0.65 }
    ];

    notes.forEach((note) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const t = now + note.delay;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + note.duration);

      osc.connect(gain);
      gain.connect(sfxOut);
      osc.start(t);
      osc.stop(t + note.duration + 0.02);
    });
  }

  // レベルアップ時の華やかな金継ぎチャイム演出音
  function playLevelUpSound() {
    if (!state.soundEnabled || state.soundVolume <= 0) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    duckBgmForFanfare();

    const sfxOut = getSfxDestination(audioCtx);
    const now = audioCtx.currentTime;
    const notes = [
      { freq: 523.25, delay: 0.0, duration: 0.28 },
      { freq: 587.33, delay: 0.07, duration: 0.28 },
      { freq: 659.25, delay: 0.14, duration: 0.3 },
      { freq: 783.99, delay: 0.21, duration: 0.35 },
      { freq: 1046.5, delay: 0.3, duration: 0.65 },
      { freq: 1318.5, delay: 0.4, duration: 0.85 }
    ];

    notes.forEach((note) => {
      const t = now + note.delay;
      const osc = audioCtx.createOscillator();
      const overtone = audioCtx.createOscillator();
      const overtoneGain = audioCtx.createGain();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.freq, t);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(note.freq * 2, t);
      overtoneGain.gain.setValueAtTime(0.18, t);
      overtoneGain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.17, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + note.duration);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(sfxOut);

      osc.start(t);
      osc.stop(t + note.duration + 0.03);
      overtone.start(t);
      overtone.stop(t + 0.28);
    });
  }

  // 明確に異なる4ジャンルのループBGM楽曲データ（16小節構成）
  const BGM_TRACKS = {
    // 1. 星空のオルゴール：3/4拍子ワルツ・きらめく金属ベル音色
    musicbox: {
      style: 'waltz',
      bpm: 92,
      stepsPerBeat: 2,
      stepsPerBar: 6,
      swingSec: 0,
      filterFreq: 3800,
      delayMultiplier: 1.5,
      delayFeedback: 0.3,
      delaySend: 0.34,
      chords: [
        { bass: 48, chord: [60, 64, 67] }, // C
        { bass: 47, chord: [59, 62, 67] }, // G/B
        { bass: 45, chord: [60, 64, 69] }, // Am
        { bass: 40, chord: [59, 64, 67] }, // Em
        { bass: 41, chord: [60, 65, 69] }, // F
        { bass: 40, chord: [60, 64, 67] }, // C/E
        { bass: 50, chord: [60, 62, 65] }, // Dm7
        { bass: 43, chord: [59, 62, 65] }  // G7
      ],
      melody: [
        { 0: [76, 4], 4: [79, 2] },
        { 0: [74, 4], 4: [71, 2] },
        { 0: [72, 3], 3: [74, 1], 4: [76, 2] },
        { 0: [71, 6] },
        { 0: [69, 2], 2: [72, 2], 4: [77, 2] },
        { 0: [76, 4], 4: [72, 2] },
        { 0: [74, 2], 2: [72, 2], 4: [69, 2] },
        { 0: [71, 4], 4: [74, 2] },
        { 0: [79, 4], 4: [84, 2] },
        { 0: [83, 4], 4: [79, 2] },
        { 0: [81, 3], 3: [79, 1], 4: [76, 2] },
        { 0: [79, 6] },
        { 0: [77, 2], 2: [76, 2], 4: [74, 2] },
        { 0: [76, 4], 4: [72, 2] },
        { 0: [74, 4], 4: [72, 2] },
        { 0: [71, 6] }
      ]
    },
    // 2. カフェ・ボサノバ：軽快な112 BPM・シェイカー＆クラーベ＆ビブラフォン
    cafe: {
      style: 'bossa',
      bpm: 112,
      stepsPerBeat: 2,
      stepsPerBar: 8,
      swingSec: 0,
      filterFreq: 3200,
      delayMultiplier: 1.0,
      delayFeedback: 0.14,
      delaySend: 0.16,
      chords: [
        { bass: 41, bass5: 48, chord: [53, 57, 60, 64] }, // Fmaj7
        { bass: 43, bass5: 50, chord: [53, 59, 62, 64] }, // G13
        { bass: 43, bass5: 50, chord: [53, 55, 58, 62] }, // Gm7
        { bass: 48, bass5: 43, chord: [52, 58, 60, 62] }, // C9
        { bass: 45, bass5: 52, chord: [55, 57, 60, 64] }, // Am7
        { bass: 50, bass5: 45, chord: [53, 57, 60, 64] }, // Dm9
        { bass: 43, bass5: 50, chord: [53, 55, 58, 62] }, // Gm7
        { bass: 48, bass5: 43, chord: [52, 55, 58, 62] }  // C9
      ],
      melody: [
        { 0: [69, 2], 3: [72, 2], 6: [74, 2] },
        { 1: [76, 2], 4: [74, 2], 6: [71, 2] },
        { 0: [70, 3], 3: [69, 2], 6: [67, 2] },
        { 1: [69, 3], 5: [67, 3] },
        { 0: [72, 2], 2: [74, 1], 3: [76, 3], 6: [72, 2] },
        { 1: [74, 3], 4: [69, 2], 6: [72, 2] },
        { 0: [70, 2], 3: [67, 2], 5: [65, 3] },
        { 0: [67, 3], 4: [69, 2], 6: [67, 2] },
        { 0: [77, 2], 3: [76, 2], 6: [72, 2] },
        { 1: [74, 3], 5: [71, 3] },
        { 0: [74, 2], 3: [72, 2], 6: [70, 2] },
        { 1: [72, 3], 5: [67, 3] },
        { 0: [76, 2], 3: [74, 2], 6: [72, 2] },
        { 1: [72, 2], 3: [69, 3], 6: [65, 2] },
        { 0: [67, 2], 2: [69, 1], 3: [70, 3], 6: [67, 2] },
        { 0: [69, 3], 4: [67, 4] }
      ]
    },
    // 3. 陽だまりのケルト笛：6/8拍子・フルート＆撥弦リュート＆小太鼓
    forest: {
      style: 'celtic',
      bpm: 78,
      stepsPerBeat: 3,
      stepsPerBar: 6,
      swingSec: 0,
      filterFreq: 3400,
      delayMultiplier: 1.5,
      delayFeedback: 0.22,
      delaySend: 0.24,
      chords: [
        { bass: 43, arp: [55, 59, 62, 67, 62, 59] }, // G
        { bass: 50, arp: [54, 57, 62, 66, 62, 57] }, // D
        { bass: 40, arp: [52, 55, 59, 64, 59, 55] }, // Em
        { bass: 48, arp: [52, 55, 60, 64, 60, 55] }, // C
        { bass: 43, arp: [55, 59, 62, 67, 62, 59] }, // G
        { bass: 48, arp: [55, 60, 64, 67, 64, 60] }, // C
        { bass: 45, arp: [52, 57, 60, 64, 60, 57] }, // Am
        { bass: 50, arp: [54, 57, 62, 66, 62, 57] }  // D
      ],
      melody: [
        { 0: [74, 2], 2: [71, 1], 3: [67, 2], 5: [71, 1] },
        { 0: [74, 3], 3: [78, 2], 5: [76, 1] },
        { 0: [74, 2], 2: [71, 1], 3: [71, 2], 5: [69, 1] },
        { 0: [67, 3], 3: [72, 2], 5: [71, 1] },
        { 0: [69, 1], 1: [71, 1], 2: [74, 1], 3: [79, 2], 5: [76, 1] },
        { 0: [74, 2], 2: [72, 1], 3: [71, 2], 5: [69, 1] },
        { 0: [72, 2], 2: [71, 1], 3: [69, 2], 5: [67, 1] },
        { 0: [69, 5], 5: [71, 1] },
        { 0: [79, 2], 2: [78, 1], 3: [79, 2], 5: [74, 1] },
        { 0: [78, 2], 2: [76, 1], 3: [74, 2], 5: [71, 1] },
        { 0: [76, 2], 2: [74, 1], 3: [71, 2], 5: [67, 1] },
        { 0: [72, 3], 3: [74, 2], 5: [76, 1] },
        { 0: [79, 2], 2: [76, 1], 3: [74, 2], 5: [71, 1] },
        { 0: [72, 1], 1: [74, 1], 2: [76, 1], 3: [74, 2], 5: [72, 1] },
        { 0: [71, 2], 2: [69, 1], 3: [67, 2], 5: [69, 1] },
        { 0: [66, 3], 3: [69, 3] }
      ]
    },
    // 4. 深夜のローファイ：スウィングドラム＋デチューン和音＋丸いシンセリード
    lofi: {
      style: 'lofi',
      bpm: 76,
      stepsPerBeat: 2,
      stepsPerBar: 8,
      swingSec: 0.032,
      filterFreq: 1650,
      delayMultiplier: 1.5,
      delayFeedback: 0.24,
      delaySend: 0.22,
      chords: [
        { bass: 38, pad: [53, 57, 60, 64] }, // Dm9
        { bass: 43, pad: [53, 55, 58, 62] }, // Gm9
        { bass: 48, pad: [52, 58, 60, 62] }, // C9
        { bass: 41, pad: [53, 57, 60, 64] }, // Fmaj7
        { bass: 46, pad: [50, 53, 57, 60] }, // Bbmaj7
        { bass: 45, pad: [52, 55, 57, 60] }, // Am7
        { bass: 43, pad: [50, 53, 55, 58] }, // Gm7
        { bass: 45, pad: [52, 55, 57, 60] }  // Am7
      ],
      melody: [
        { 1: [69, 2], 4: [65, 2], 7: [62, 1] },
        { 0: [65, 3], 5: [62, 3] },
        { 1: [67, 2], 4: [64, 2], 6: [62, 2] },
        { 0: [60, 4] },
        { 1: [65, 2], 3: [69, 2], 6: [67, 2] },
        { 1: [64, 3], 5: [67, 3] },
        { 0: [65, 2], 3: [62, 3] },
        { 1: [64, 4] },
        { 0: [74, 2], 3: [72, 2], 6: [69, 2] },
        { 1: [70, 3], 5: [67, 3] },
        { 0: [72, 2], 3: [69, 2], 6: [67, 2] },
        { 1: [69, 4] },
        { 0: [70, 2], 2: [69, 1], 4: [65, 2], 6: [67, 2] },
        { 1: [69, 3], 5: [64, 3] },
        { 0: [62, 2], 3: [65, 2], 6: [64, 2] },
        { 0: [62, 5] }
      ]
    },
    // 5. 夜桜の箏（Lv.3解放）：日本音階（平調子）の箏撥弦＆尺八風フルート
    sakura: {
      style: 'koto',
      bpm: 82,
      stepsPerBeat: 2,
      stepsPerBar: 8,
      swingSec: 0,
      filterFreq: 3300,
      delayMultiplier: 1.5,
      delayFeedback: 0.28,
      delaySend: 0.3,
      chords: [
        { bass: 40, arp: [52, 59, 60, 64, 67, 64, 60, 59] }, // Em(b6) Hirajoshi
        { bass: 40, arp: [52, 59, 60, 64, 71, 67, 64, 60] },
        { bass: 48, arp: [55, 60, 64, 67, 72, 67, 64, 60] }, // C
        { bass: 47, arp: [52, 59, 60, 64, 71, 64, 60, 59] }, // Em/B
        { bass: 45, arp: [52, 57, 60, 64, 69, 64, 60, 57] }, // Am
        { bass: 47, arp: [54, 59, 64, 66, 71, 66, 64, 59] }, // Bsus4
        { bass: 48, arp: [52, 55, 60, 64, 67, 64, 60, 55] }, // C
        { bass: 47, arp: [52, 59, 60, 64, 71, 64, 60, 59] }
      ],
      melody: [
        { 0: [71, 3], 3: [72, 2], 5: [76, 3] },
        { 0: [72, 2], 2: [71, 2], 4: [64, 4] },
        { 0: [67, 3], 3: [71, 2], 5: [72, 3] },
        { 0: [71, 6] },
        { 0: [72, 2], 2: [76, 2], 4: [79, 2], 6: [76, 2] },
        { 0: [71, 4], 4: [72, 4] },
        { 0: [76, 3], 3: [72, 2], 5: [71, 3] },
        { 0: [64, 6] },
        { 0: [76, 3], 3: [79, 2], 5: [83, 3] },
        { 0: [84, 3], 3: [83, 2], 5: [76, 3] },
        { 0: [79, 2], 2: [76, 2], 4: [72, 2], 6: [71, 2] },
        { 0: [76, 6] },
        { 0: [72, 3], 3: [71, 2], 5: [67, 3] },
        { 0: [71, 3], 3: [72, 2], 5: [76, 3] },
        { 0: [72, 4], 4: [71, 4] },
        { 0: [64, 6] }
      ]
    },
    // 6. 極光のアンビエント（Lv.6解放）：広がる幻想パッド＆結晶アルペジオ
    aurora: {
      style: 'aurora',
      bpm: 64,
      stepsPerBeat: 2,
      stepsPerBar: 8,
      swingSec: 0,
      filterFreq: 3600,
      delayMultiplier: 2.0,
      delayFeedback: 0.36,
      delaySend: 0.4,
      chords: [
        { bass: 41, pad: [53, 60, 64, 67], arp: [69, 72, 76, 79] }, // Fmaj9
        { bass: 48, pad: [55, 60, 62, 67], arp: [71, 74, 79, 74] }, // Cadd9
        { bass: 45, pad: [52, 57, 60, 67], arp: [72, 76, 79, 83] }, // Am7
        { bass: 43, pad: [50, 55, 59, 64], arp: [74, 76, 79, 74] }, // G6
        { bass: 38, pad: [50, 57, 60, 64], arp: [69, 72, 76, 72] }, // Dm9
        { bass: 41, pad: [53, 57, 60, 64], arp: [72, 76, 79, 76] }, // Fmaj7
        { bass: 48, pad: [52, 55, 59, 62], arp: [71, 74, 76, 79] }, // Cmaj9
        { bass: 43, pad: [50, 55, 60, 62], arp: [72, 74, 79, 74] }  // Gsus4
      ],
      melody: [
        { 0: [76, 6] },
        { 0: [74, 4], 4: [79, 4] },
        { 0: [76, 4], 4: [72, 4] },
        { 0: [74, 6] },
        { 0: [72, 4], 4: [76, 4] },
        { 0: [79, 4], 4: [76, 4] },
        { 0: [74, 4], 4: [71, 4] },
        { 0: [72, 6] },
        { 0: [81, 4], 4: [79, 4] },
        { 0: [76, 6] },
        { 0: [79, 4], 4: [83, 4] },
        { 0: [79, 6] },
        { 0: [76, 4], 4: [74, 4] },
        { 0: [72, 4], 4: [76, 4] },
        { 0: [74, 4], 4: [71, 4] },
        { 0: [72, 6] }
      ]
    },
    // 7. 継ぎの間の夜想曲（全実績コンプリート限定）：箏・オルゴール・温かい和音・フルートの特別曲
    nocturne: {
      style: 'nocturne',
      bpm: 74,
      stepsPerBeat: 2,
      stepsPerBar: 8,
      swingSec: 0,
      filterFreq: 3800,
      delayMultiplier: 1.5,
      delayFeedback: 0.34,
      delaySend: 0.36,
      chords: [
        { bass: 50, pad: [54, 57, 61, 64], arp: [62, 66, 69, 73, 76, 73, 69, 66] }, // Dmaj9
        { bass: 49, pad: [52, 57, 61, 64], arp: [61, 64, 69, 73, 76, 73, 69, 64] }, // A/C#
        { bass: 47, pad: [50, 54, 57, 61], arp: [59, 62, 66, 69, 73, 69, 66, 62] }, // Bm9
        { bass: 45, pad: [52, 57, 61, 64], arp: [61, 64, 69, 71, 76, 71, 69, 64] }, // Aadd9
        { bass: 43, pad: [50, 54, 59, 62], arp: [59, 62, 66, 69, 74, 69, 66, 62] }, // Gmaj9
        { bass: 42, pad: [52, 54, 57, 61], arp: [57, 61, 64, 69, 73, 69, 64, 61] }, // F#m7
        { bass: 40, pad: [50, 55, 59, 62], arp: [59, 62, 64, 67, 71, 67, 64, 62] }, // Em7
        { bass: 45, pad: [50, 52, 57, 61], arp: [61, 64, 67, 69, 73, 69, 67, 64] }  // A9sus4
      ],
      melody: [
        { 0: [78, 3], 3: [76, 2], 5: [74, 3] },
        { 0: [73, 4], 4: [69, 4] },
        { 0: [71, 3], 3: [73, 2], 5: [74, 3] },
        { 0: [76, 6] },
        { 0: [74, 3], 3: [78, 2], 5: [81, 3] },
        { 0: [76, 4], 4: [73, 4] },
        { 0: [71, 3], 3: [74, 2], 5: [73, 3] },
        { 0: [69, 6] },
        { 0: [81, 3], 3: [78, 2], 5: [76, 3] },
        { 0: [73, 4], 4: [76, 4] },
        { 0: [74, 3], 3: [78, 2], 5: [83, 3] },
        { 0: [81, 6] },
        { 0: [78, 2], 2: [79, 2], 4: [81, 2], 6: [78, 2] },
        { 0: [76, 4], 4: [73, 4] },
        { 0: [74, 3], 3: [73, 2], 5: [71, 3] },
        { 0: [74, 6] }
      ]
    }
  };

  function getCurrentBgmTrack() {
    return BGM_TRACKS[state.bgmTrackId] || BGM_TRACKS.lofi;
  }

  function getBgmStepSec(track) {
    return 60 / track.bpm / track.stepsPerBeat;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function createNoiseBuffer(audioCtx) {
    const length = Math.floor(audioCtx.sampleRate * 1.0);
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function applyBgmTrackBusSettings(track) {
    const audioCtx = state.audioCtx;
    if (!audioCtx || !state.bgm.dryBus) return;
    const now = audioCtx.currentTime;
    const stepSec = getBgmStepSec(track);

    state.bgm.dryBus.frequency.setTargetAtTime(track.filterFreq, now, 0.08);
    state.bgm.delaySend.gain.setTargetAtTime(track.delaySend, now, 0.08);
    state.bgm.delayNode.delayTime.setTargetAtTime(Math.min(1.8, stepSec * track.delayMultiplier), now, 0.08);
    state.bgm.feedbackGain.gain.setTargetAtTime(track.delayFeedback, now, 0.08);
  }

  function initBgmBus(audioCtx) {
    if (state.bgm.masterGain) return;

    const track = getCurrentBgmTrack();
    const stepSec = getBgmStepSec(track);

    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // 全体を温かくまとめるローパスフィルター
    const dryBus = audioCtx.createBiquadFilter();
    dryBus.type = 'lowpass';
    dryBus.frequency.setValueAtTime(track.filterFreq, audioCtx.currentTime);
    dryBus.connect(masterGain);

    // 心地よい残響感を生むソフトなディレイセンド
    const delaySend = audioCtx.createGain();
    delaySend.gain.setValueAtTime(track.delaySend, audioCtx.currentTime);

    const delayNode = audioCtx.createDelay(2.0);
    delayNode.delayTime.setValueAtTime(Math.min(1.8, stepSec * track.delayMultiplier), audioCtx.currentTime);

    const delayFilter = audioCtx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1600, audioCtx.currentTime);

    const feedbackGain = audioCtx.createGain();
    feedbackGain.gain.setValueAtTime(track.delayFeedback, audioCtx.currentTime);

    delaySend.connect(delayNode);
    delayNode.connect(delayFilter);
    delayFilter.connect(feedbackGain);
    feedbackGain.connect(delayNode);
    delayFilter.connect(masterGain);

    state.bgm.masterGain = masterGain;
    state.bgm.dryBus = dryBus;
    state.bgm.delaySend = delaySend;
    state.bgm.delayNode = delayNode;
    state.bgm.feedbackGain = feedbackGain;
    state.bgm.noiseBuffer = createNoiseBuffer(audioCtx);
  }

  function getTargetBgmGain() {
    return state.bgmEnabled ? Math.max(0.0001, state.bgmVolume * 0.45) : 0.0001;
  }

  function updateBgmGain(fadeSec = 0.25) {
    const audioCtx = state.audioCtx;
    const masterGain = state.bgm.masterGain;
    if (!audioCtx || !masterGain) return;

    const now = audioCtx.currentTime;
    const target = getTargetBgmGain();
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(target, now + fadeSec);
  }

  // クリアファンファーレ再生中だけBGMを軽く下げて聞きやすくする
  function duckBgmForFanfare() {
    const audioCtx = state.audioCtx;
    const masterGain = state.bgm.masterGain;
    if (!audioCtx || !masterGain || !state.bgm.isPlaying) return;

    const now = audioCtx.currentTime;
    const normal = getTargetBgmGain();
    const ducked = Math.max(0.0001, normal * 0.28);

    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(ducked, now + 0.12);
    masterGain.gain.setValueAtTime(ducked, now + 1.25);
    masterGain.gain.linearRampToValueAtTime(normal, now + 2.3);
  }

  function playNoiseBurst(audioCtx, startTime, duration, filterType, freq, q, volume) {
    if (!state.bgm.noiseBuffer) return;
    const src = audioCtx.createBufferSource();
    src.buffer = state.bgm.noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(state.bgm.dryBus);
    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }

  // --- 1. 星空のオルゴール（3/4ワルツ用ベル音色） ---
  function scheduleMusicBoxBell(audioCtx, midi, startTime, duration, volume) {
    const freq = midiToFreq(midi);
    const out = audioCtx.createGain();
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(volume, startTime + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.55, duration));

    const partials = [
      { ratio: 1, amp: 1.0, decay: duration },
      { ratio: 2, amp: 0.22, decay: Math.min(duration, 0.55) },
      { ratio: 3, amp: 0.1, decay: 0.26 },
      { ratio: 4, amp: 0.045, decay: 0.14 }
    ];

    for (const p of partials) {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * p.ratio, startTime);
      g.gain.setValueAtTime(p.amp, startTime);
      g.gain.exponentialRampToValueAtTime(0.001, startTime + Math.max(0.12, p.decay));
      osc.connect(g);
      g.connect(out);
      osc.start(startTime);
      osc.stop(startTime + Math.max(0.55, duration) + 0.05);
    }

    out.connect(state.bgm.dryBus);
    out.connect(state.bgm.delaySend);
  }

  // --- 2. カフェ・ボサノバ（ベース・クラーベ和音・ビブラフォン・シェイカー） ---
  function scheduleUprightBass(audioCtx, midi, startTime, duration, volume = 0.15) {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(midiToFreq(midi), startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, startTime);
    filter.frequency.exponentialRampToValueAtTime(220, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(state.bgm.dryBus);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  function scheduleBossaChordStab(audioCtx, notes, startTime, duration) {
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, startTime);
    filter.frequency.exponentialRampToValueAtTime(680, startTime + duration);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.06, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    filter.connect(gain);
    gain.connect(state.bgm.dryBus);

    notes.forEach((midi, idx) => {
      const t = startTime + idx * 0.01;
      const osc = audioCtx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(midi), t);
      osc.connect(filter);
      osc.start(t);
      osc.stop(startTime + duration + 0.05);
    });
  }

  function scheduleVibraphoneNote(audioCtx, midi, startTime, duration, volume) {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const harmonic = audioCtx.createOscillator();
    const hGain = audioCtx.createGain();
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 4, startTime);
    hGain.gain.setValueAtTime(0.08, startTime);
    hGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.14);

    // ビブラフォン特有の柔らかいトレモロ
    const tremoloGain = audioCtx.createGain();
    tremoloGain.gain.setValueAtTime(0.85, startTime);
    const lfo = audioCtx.createOscillator();
    const lfoDepth = audioCtx.createGain();
    lfo.frequency.setValueAtTime(5.4, startTime);
    lfoDepth.gain.setValueAtTime(0.15, startTime);
    lfo.connect(lfoDepth);
    lfoDepth.connect(tremoloGain.gain);

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.35, duration));

    osc.connect(env);
    harmonic.connect(hGain);
    hGain.connect(env);
    env.connect(tremoloGain);
    tremoloGain.connect(state.bgm.dryBus);
    tremoloGain.connect(state.bgm.delaySend);

    const stopAt = startTime + Math.max(0.35, duration) + 0.05;
    osc.start(startTime);
    osc.stop(stopAt);
    harmonic.start(startTime);
    harmonic.stop(startTime + 0.18);
    lfo.start(startTime);
    lfo.stop(stopAt);
  }

  function scheduleBossaPercussion(audioCtx, bar, stepInBar, startTime) {
    // シェイカー（8分音符刻み）
    const isStrong = stepInBar % 2 === 0;
    playNoiseBurst(audioCtx, startTime, isStrong ? 0.045 : 0.03, 'bandpass', 6200, 1.8, isStrong ? 0.032 : 0.017);

    // リム・クラーベ（ボサノバ特有の2小節シンコペーション）
    const isClave =
      (bar % 2 === 0 && (stepInBar === 0 || stepInBar === 3 || stepInBar === 6)) ||
      (bar % 2 === 1 && (stepInBar === 2 || stepInBar === 5));
    if (isClave) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, startTime);
      osc.frequency.exponentialRampToValueAtTime(420, startTime + 0.022);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.042, startTime + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.03);
      osc.connect(gain);
      gain.connect(state.bgm.dryBus);
      osc.start(startTime);
      osc.stop(startTime + 0.035);
    }
  }

  // --- 3. 陽だまりのケルト笛（6/8拍子・リュート撥弦・フルート・小太鼓） ---
  function scheduleLutePluck(audioCtx, midi, startTime, duration, volume) {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(midiToFreq(midi), startTime);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(1.4, startTime);
    filter.frequency.setValueAtTime(2400, startTime);
    filter.frequency.exponentialRampToValueAtTime(520, startTime + 0.22);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.007);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(state.bgm.dryBus);
    gain.connect(state.bgm.delaySend);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  function scheduleCelticFluteNote(audioCtx, midi, startTime, duration, volume) {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const osc2 = audioCtx.createOscillator();
    const osc2Gain = audioCtx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    osc2Gain.gain.setValueAtTime(0.11, startTime);

    // 笛らしい柔らかなビブラート
    const vib = audioCtx.createOscillator();
    const vibGain = audioCtx.createGain();
    vib.frequency.setValueAtTime(5.2, startTime);
    vibGain.gain.setValueAtTime(freq * 0.008, startTime);
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);
    vibGain.connect(osc2.frequency);

    const env = audioCtx.createGain();
    const holdEnd = startTime + Math.max(0.12, duration * 0.78);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.045);
    env.gain.setValueAtTime(volume * 0.88, holdEnd);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.08);

    // 吹き始めのわずかな息の音
    playNoiseBurst(audioCtx, startTime, 0.055, 'bandpass', freq * 1.5, 2.5, volume * 0.12);

    osc.connect(env);
    osc2.connect(osc2Gain);
    osc2Gain.connect(env);
    env.connect(state.bgm.dryBus);
    env.connect(state.bgm.delaySend);

    const stopAt = startTime + duration + 0.12;
    osc.start(startTime);
    osc.stop(stopAt);
    osc2.start(startTime);
    osc2.stop(stopAt);
    vib.start(startTime);
    vib.stop(stopAt);
  }

  function scheduleBodhran(audioCtx, stepInBar, startTime) {
    if (stepInBar === 0 || stepInBar === 3) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(stepInBar === 0 ? 128 : 112, startTime);
      osc.frequency.exponentialRampToValueAtTime(60, startTime + 0.09);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(stepInBar === 0 ? 0.11 : 0.075, startTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.13);
      osc.connect(gain);
      gain.connect(state.bgm.dryBus);
      osc.start(startTime);
      osc.stop(startTime + 0.15);
    } else if (stepInBar === 5) {
      playNoiseBurst(audioCtx, startTime, 0.04, 'bandpass', 1400, 1.4, 0.028);
    }
  }

  // --- 4. 深夜のローファイ（ドラムビート・デチューン和音・丸いリード） ---
  function scheduleLofiDrums(audioCtx, stepInBar, startTime) {
    // パンチのあるローファイ・キック（1拍目＋裏拍シンコペーション）
    if (stepInBar === 0 || stepInBar === 5) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(135, startTime);
      osc.frequency.exponentialRampToValueAtTime(44, startTime + 0.095);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(stepInBar === 0 ? 0.2 : 0.15, startTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.17);
      osc.connect(gain);
      gain.connect(state.bgm.dryBus);
      osc.start(startTime);
      osc.stop(startTime + 0.19);
    }

    // 乾いたスネア（2拍目・4拍目）
    if (stepInBar === 2 || stepInBar === 6) {
      playNoiseBurst(audioCtx, startTime, 0.11, 'bandpass', 1350, 0.9, 0.085);
      const body = audioCtx.createOscillator();
      const bGain = audioCtx.createGain();
      body.type = 'triangle';
      body.frequency.setValueAtTime(195, startTime);
      body.frequency.exponentialRampToValueAtTime(120, startTime + 0.05);
      bGain.gain.setValueAtTime(0.0001, startTime);
      bGain.gain.linearRampToValueAtTime(0.06, startTime + 0.004);
      bGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.07);
      body.connect(bGain);
      bGain.connect(state.bgm.dryBus);
      body.start(startTime);
      body.stop(startTime + 0.08);
    }

    // スウィング・ハイハット
    playNoiseBurst(audioCtx, startTime, 0.032, 'highpass', 6500, 0.7, stepInBar % 2 === 0 ? 0.032 : 0.018);
  }

  function scheduleLofiDetunedChords(audioCtx, notes, startTime, duration) {
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(980, startTime);

    const chordGain = audioCtx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(0.055, startTime + 0.08);
    chordGain.gain.setValueAtTime(0.048, startTime + Math.max(0.2, duration - 0.35));
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.15);

    filter.connect(chordGain);
    chordGain.connect(state.bgm.dryBus);

    for (const midi of notes) {
      const baseFreq = midiToFreq(midi);
      for (const detuneCents of [-6, 6]) {
        const osc = audioCtx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(baseFreq, startTime);
        osc.detune.setValueAtTime(detuneCents, startTime);
        osc.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.2);
      }
    }
  }

  function scheduleLofiLead(audioCtx, midi, startTime, duration, volume) {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(midiToFreq(midi), startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(960, startTime);
    filter.Q.setValueAtTime(1.8, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.032);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.4, duration));

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(state.bgm.dryBus);
    gain.connect(state.bgm.delaySend);
    osc.start(startTime);
    osc.stop(startTime + Math.max(0.4, duration) + 0.05);
  }

  function scheduleBgmStep(step, rawTime) {
    const audioCtx = state.audioCtx;
    if (!audioCtx || !state.bgm.dryBus) return;

    const track = getCurrentBgmTrack();
    const stepSec = getBgmStepSec(track);
    const bar = Math.floor(step / track.stepsPerBar);
    const stepInBar = step % track.stepsPerBar;
    const chord = track.chords[bar % track.chords.length];
    const barDuration = stepSec * track.stepsPerBar;
    // スウィング曲では裏拍をわずかに遅らせてグルーヴ感を出す
    const time = rawTime + (stepInBar % 2 === 1 ? track.swingSec : 0);
    const melodyBar = track.melody[bar];
    const melodyEntry = melodyBar && melodyBar[stepInBar];

    if (track.style === 'waltz') {
      // 3/4拍子ワルツ（1拍目ベース、2・3拍目オルゴール和音）
      if (stepInBar === 0) {
        scheduleUprightBass(audioCtx, chord.bass, time, barDuration * 0.8, 0.12);
      } else if (stepInBar === 2 || stepInBar === 4) {
        chord.chord.forEach((midi, idx) => {
          scheduleMusicBoxBell(audioCtx, midi, time + idx * 0.016, stepSec * 2.2, 0.036);
        });
      }
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleMusicBoxBell(audioCtx, midi, time, stepSec * len * 1.25, 0.115);
      }
    } else if (track.style === 'bossa') {
      // ボサノバ（シェイカー＆クラーベ、シンコペーション伴奏、ビブラフォン）
      scheduleBossaPercussion(audioCtx, bar, stepInBar, time);
      if (stepInBar === 0 || stepInBar === 4) {
        scheduleUprightBass(audioCtx, chord.bass, time, stepSec * 2.7, 0.15);
      } else if (stepInBar === 3 || stepInBar === 7) {
        scheduleUprightBass(audioCtx, chord.bass5, time, stepSec * 1.2, 0.11);
      }
      const isComp =
        (bar % 2 === 0 && (stepInBar === 0 || stepInBar === 3 || stepInBar === 6)) ||
        (bar % 2 === 1 && (stepInBar === 2 || stepInBar === 5));
      if (isComp) {
        scheduleBossaChordStab(audioCtx, chord.chord, time, stepSec * 1.35);
      }
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleVibraphoneNote(audioCtx, midi, time, stepSec * len * 1.15, 0.11);
      }
    } else if (track.style === 'celtic') {
      // 6/8拍子ケルト風（ボドラン小太鼓、流れる撥弦リュート、ビブラート笛）
      scheduleBodhran(audioCtx, stepInBar, time);
      if (stepInBar === 0 || stepInBar === 3) {
        scheduleUprightBass(audioCtx, chord.bass, time, stepSec * 2.8, stepInBar === 0 ? 0.13 : 0.085);
      }
      const arpNote = chord.arp[stepInBar % chord.arp.length];
      scheduleLutePluck(audioCtx, arpNote, time, stepSec * 1.7, stepInBar % 3 === 0 ? 0.06 : 0.04);
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleCelticFluteNote(audioCtx, midi, time, stepSec * len * 1.02, 0.115);
      }
    } else if (track.style === 'lofi') {
      // スウィング・ローファイ（ドラムビート、デチューン和音、丸いシンセリード）
      scheduleLofiDrums(audioCtx, stepInBar, time);
      if (stepInBar === 0) {
        scheduleLofiDetunedChords(audioCtx, chord.pad, time, barDuration * 0.94);
        scheduleUprightBass(audioCtx, chord.bass, time, stepSec * 4.2, 0.16);
      } else if (stepInBar === 5) {
        scheduleUprightBass(audioCtx, chord.bass, time, stepSec * 2.6, 0.12);
      }
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleLofiLead(audioCtx, midi, time, stepSec * len * 1.15, 0.095);
      }
    } else if (track.style === 'koto') {
      // 夜桜の箏（箏の撥弦アルペジオ＋尺八風フルート）
      if (stepInBar === 0) {
        scheduleUprightBass(audioCtx, chord.bass, time, barDuration * 0.9, 0.13);
      }
      const kotoNote = chord.arp[stepInBar % chord.arp.length];
      scheduleLutePluck(audioCtx, kotoNote, time, stepSec * 2.2, stepInBar % 2 === 0 ? 0.065 : 0.042);
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleCelticFluteNote(audioCtx, midi, time, stepSec * len * 1.1, 0.11);
      }
    } else if (track.style === 'aurora') {
      // 極光のアンビエント（ワイド和音パッド＋結晶ベルアルペジオ）
      if (stepInBar === 0) {
        scheduleLofiDetunedChords(audioCtx, chord.pad, time, barDuration * 1.05);
        scheduleUprightBass(audioCtx, chord.bass, time, barDuration * 0.95, 0.12);
      }
      if (stepInBar % 2 === 0) {
        const arpNote = chord.arp[(stepInBar / 2) % chord.arp.length];
        scheduleMusicBoxBell(audioCtx, arpNote, time, stepSec * 3.0, 0.048);
      }
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleVibraphoneNote(audioCtx, midi, time, stepSec * len * 1.25, 0.095);
      }
    } else if (track.style === 'nocturne') {
      // 継ぎの間の夜想曲（和音パッド＋箏アルペジオ＋オルゴール倍音＋フルート二重奏）
      if (stepInBar === 0) {
        scheduleLofiDetunedChords(audioCtx, chord.pad, time, barDuration * 1.04);
        scheduleUprightBass(audioCtx, chord.bass, time, barDuration * 0.94, 0.13);
      }
      const arpNote = chord.arp[stepInBar % chord.arp.length];
      scheduleLutePluck(audioCtx, arpNote, time, stepSec * 2.0, stepInBar % 2 === 0 ? 0.046 : 0.03);
      if (stepInBar === 0 || stepInBar === 4) {
        scheduleMusicBoxBell(audioCtx, arpNote + 12, time + 0.02, stepSec * 2.6, 0.034);
      }
      if (melodyEntry) {
        const [midi, len] = melodyEntry;
        scheduleCelticFluteNote(audioCtx, midi, time, stepSec * len * 1.08, 0.095);
        scheduleMusicBoxBell(audioCtx, midi, time, stepSec * len * 1.2, 0.048);
      }
    }
  }

  function bgmSchedulerTick() {
    const audioCtx = state.audioCtx;
    if (!audioCtx || !state.bgm.isPlaying || audioCtx.state !== 'running') return;

    const track = getCurrentBgmTrack();
    const stepSec = getBgmStepSec(track);
    const totalSteps = track.melody.length * track.stepsPerBar;
    const lookAheadSec = 0.25;
    // バックグラウンド復帰などで大きく遅れた場合は現在時刻へ再同期
    if (state.bgm.nextStepTime < audioCtx.currentTime - 0.5) {
      state.bgm.nextStepTime = audioCtx.currentTime + 0.05;
    }

    while (state.bgm.nextStepTime < audioCtx.currentTime + lookAheadSec) {
      scheduleBgmStep(state.bgm.currentStep, state.bgm.nextStepTime);
      state.bgm.nextStepTime += stepSec;
      state.bgm.currentStep = (state.bgm.currentStep + 1) % totalSteps;
    }
  }

  function switchBgmTrack(trackId) {
    state.bgmTrackId = BGM_TRACKS[trackId] ? trackId : 'lofi';
    const track = getCurrentBgmTrack();
    state.bgm.currentStep = 0;

    if (!state.bgmEnabled) return;

    if (state.bgm.isPlaying && state.audioCtx) {
      applyBgmTrackBusSettings(track);
      const now = state.audioCtx.currentTime;
      const masterGain = state.bgm.masterGain;
      if (masterGain) {
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.1);
        masterGain.gain.linearRampToValueAtTime(getTargetBgmGain(), now + 0.35);
      }
      state.bgm.nextStepTime = now + 0.12;
      bgmSchedulerTick();
    } else {
      startBgm();
    }
  }

  function startBgm() {
    if (!state.bgmEnabled || document.hidden) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    initBgmBus(audioCtx);
    applyBgmTrackBusSettings(getCurrentBgmTrack());

    const beginLoop = () => {
      if (!state.bgmEnabled || document.hidden) return;
      if (!state.bgm.isPlaying) {
        state.bgm.isPlaying = true;
        state.bgm.nextStepTime = audioCtx.currentTime + 0.08;
        state.bgm.schedulerId = setInterval(bgmSchedulerTick, 100);
        bgmSchedulerTick();
      }
      updateBgmGain(0.45);
    };

    if (audioCtx.state === 'running') {
      beginLoop();
    } else {
      audioCtx.resume().then(beginLoop).catch(() => {});
    }
  }

  function stopBgm(fadeSec = 0.25) {
    if (state.bgm.schedulerId !== null) {
      clearInterval(state.bgm.schedulerId);
      state.bgm.schedulerId = null;
    }
    state.bgm.isPlaying = false;

    const audioCtx = state.audioCtx;
    const masterGain = state.bgm.masterGain;
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
    }
  }

  function syncBgmUi() {
    bgmChip.classList.toggle('is-muted', !state.bgmEnabled || state.bgmVolume === 0);
  }

  // =========================================================================
  // Web Audio API 環境音（アンビエント・レイヤー：雨音 / 囲炉裏 / 夜の風と虫）
  // =========================================================================
  function syncAmbientUi() {
    const isOff = !state.ambientType || state.ambientType === 'off';
    const pct = Math.round(state.ambientVolume * 100);
    if (ambientSelect) ambientSelect.value = state.ambientType || 'off';
    if (settingsAmbientSelect) settingsAmbientSelect.value = state.ambientType || 'off';
    if (ambientVolume) ambientVolume.value = String(pct);
    if (settingsAmbientVolume) settingsAmbientVolume.value = String(pct);
    if (settingsAmbientVolMeta) settingsAmbientVolMeta.textContent = `現在: ${pct}%`;
    if (ambientChip) ambientChip.classList.toggle('is-muted', isOff || state.ambientVolume === 0);
  }

  function updateAmbientGain(fadeSec = 0.25) {
    if (!state.audioCtx || !state.ambient.masterGain) return;
    const now = state.audioCtx.currentTime;
    const target = state.ambientType !== 'off' ? Math.max(0.0001, state.ambientVolume * 0.45) : 0.0001;
    state.ambient.masterGain.gain.cancelScheduledValues(now);
    state.ambient.masterGain.gain.setTargetAtTime(target, now, Math.max(0.04, fadeSec / 3));
  }

  function stopAmbient(fadeSec = 0.25) {
    if (state.ambient.timerId !== null) {
      clearTimeout(state.ambient.timerId);
      state.ambient.timerId = null;
    }
    const oldNodes = state.ambient.nodes;
    const oldGain = state.ambient.masterGain;
    state.ambient.isPlaying = false;
    state.ambient.nodes = [];
    state.ambient.masterGain = null;

    if (oldGain && state.audioCtx) {
      const now = state.audioCtx.currentTime;
      try {
        oldGain.gain.cancelScheduledValues(now);
        oldGain.gain.setTargetAtTime(0.0001, now, Math.max(0.03, fadeSec / 3));
      } catch {
        // 無視
      }
      setTimeout(() => {
        for (const n of oldNodes) {
          try {
            if (typeof n.stop === 'function') n.stop();
          } catch {}
          try {
            n.disconnect();
          } catch {}
        }
        try {
          oldGain.disconnect();
        } catch {}
      }, Math.round(fadeSec * 1000) + 120);
    }
  }

  function startAmbient() {
    if (!state.ambientType || state.ambientType === 'off') {
      stopAmbient(0.2);
      return;
    }
    if (state.ambient.isPlaying && state.ambient.type === state.ambientType) {
      updateAmbientGain(0.2);
      return;
    }
    stopAmbient(0.18);

    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, state.ambientVolume * 0.45), now + 0.55);
    masterGain.connect(audioCtx.destination);

    // 3秒のホワイトノイズバッファを作成（継ぎ目なくループ）
    const bufLen = audioCtx.sampleRate * 3;
    const noiseBuf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      // ピンク寄りノイズで耳に優しい質感にする
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      ch[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.14) * 0.55));
    }

    const nodes = [];
    const type = state.ambientType;

    if (type === 'rain') {
      // しとしと雨音：柔らかいベース雨音＋遠景の軒下雨
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      const hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(320, now);

      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2400, now);

      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.14, now);
      lfoGain.gain.setValueAtTime(380, now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);

      const bedGain = audioCtx.createGain();
      bedGain.gain.setValueAtTime(0.7, now);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(bedGain);
      bedGain.connect(masterGain);

      src.start(now);
      lfo.start(now);
      nodes.push(src, hp, lp, lfo, lfoGain, bedGain);

      // ランダムな軒下の雨粒
      const scheduleDrop = () => {
        if (!state.ambient.isPlaying || state.ambient.type !== 'rain') return;
        const t = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'sine';
        const f = 900 + Math.random() * 1400;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.45, t + 0.045);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.03 + Math.random() * 0.03, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t);
        osc.stop(t + 0.075);
        state.ambient.timerId = setTimeout(scheduleDrop, 260 + Math.random() * 1200);
      };
      state.ambient.timerId = setTimeout(scheduleDrop, 450);
    } else if (type === 'fire') {
      // 囲炉裏の薪：低い炎の唸り＋パチパチはぜる音
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(170, now);

      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.32, now);
      lfoGain.gain.setValueAtTime(45, now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);

      const bedGain = audioCtx.createGain();
      bedGain.gain.setValueAtTime(1.15, now);

      src.connect(lp);
      lp.connect(bedGain);
      bedGain.connect(masterGain);
      src.start(now);
      lfo.start(now);
      nodes.push(src, lp, lfo, lfoGain, bedGain);

      const scheduleCrackle = () => {
        if (!state.ambient.isPlaying || state.ambient.type !== 'fire') return;
        const t = audioCtx.currentTime;
        const crack = audioCtx.createBufferSource();
        crack.buffer = noiseBuf;
        const bp = audioCtx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1400 + Math.random() * 2600, t);
        bp.Q.setValueAtTime(3.2, t);
        const g = audioCtx.createGain();
        const peak = 0.08 + Math.random() * 0.14;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.02 + Math.random() * 0.035);
        crack.connect(bp);
        bp.connect(g);
        g.connect(masterGain);
        crack.start(t, Math.random() * 2.2, 0.06);
        state.ambient.timerId = setTimeout(scheduleCrackle, 140 + Math.random() * 780);
      };
      state.ambient.timerId = setTimeout(scheduleCrackle, 240);
    } else if (type === 'night') {
      // 夜の風と鈴虫
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(380, now);
      bp.Q.setValueAtTime(1.4, now);

      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, now);
      lfoGain.gain.setValueAtTime(140, now);
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const bedGain = audioCtx.createGain();
      bedGain.gain.setValueAtTime(0.55, now);

      src.connect(bp);
      bp.connect(bedGain);
      bedGain.connect(masterGain);
      src.start(now);
      lfo.start(now);
      nodes.push(src, bp, lfo, lfoGain, bedGain);

      const scheduleCricket = () => {
        if (!state.ambient.isPlaying || state.ambient.type !== 'night') return;
        const t = audioCtx.currentTime;
        const carrier = audioCtx.createOscillator();
        const amOsc = audioCtx.createOscillator();
        const amDepth = audioCtx.createGain();
        const env = audioCtx.createGain();
        const dur = 0.75 + Math.random() * 0.65;

        carrier.type = 'sine';
        carrier.frequency.setValueAtTime(4150 + Math.random() * 260, t);
        amOsc.type = 'sine';
        amOsc.frequency.setValueAtTime(22 + Math.random() * 5, t);
        amDepth.gain.setValueAtTime(0.022, t);

        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(0.032, t + 0.14);
        env.gain.setValueAtTime(0.028, t + dur - 0.18);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        amOsc.connect(amDepth);
        amDepth.connect(env.gain);
        carrier.connect(env);
        env.connect(masterGain);

        carrier.start(t);
        amOsc.start(t);
        carrier.stop(t + dur + 0.04);
        amOsc.stop(t + dur + 0.04);
        state.ambient.timerId = setTimeout(scheduleCricket, 2200 + Math.random() * 3400);
      };
      state.ambient.timerId = setTimeout(scheduleCricket, 1100);
    }

    state.ambient.isPlaying = true;
    state.ambient.type = type;
    state.ambient.masterGain = masterGain;
    state.ambient.nodes = nodes;
  }

  function switchAmbientType(type) {
    const valid = ['off', 'rain', 'fire', 'night'].includes(type) ? type : 'off';
    state.ambientType = valid;
    syncAmbientUi();
    saveUserPreferences();
    if (valid === 'off') {
      stopAmbient(0.25);
    } else {
      startAmbient();
    }
  }

  // =========================================================================
  // 難易度解析・経験値・レベルアップ・アンロック・実績システム
  // =========================================================================
  const PROFILE_STORAGE_KEY = 'tsuginoma_profile_v1';
  const PREFS_STORAGE_KEY = 'tsuginoma_prefs_v1';

  function saveUserPreferences() {
    const prefs = {
      bgmEnabled: Boolean(state.bgmEnabled),
      bgmTrackId: state.bgmTrackId,
      bgmVolume: state.bgmVolume,
      ambientType: state.ambientType || 'off',
      ambientVolume: state.ambientVolume,
      soundEnabled: Boolean(state.soundEnabled),
      soundVolume: state.soundVolume,
      showGuide: Boolean(state.showGuide),
      guideOpacity: state.guideOpacity,
      emphasizeOutline: Boolean(state.emphasizeOutline),
      rotationMode: Boolean(state.rotationMode),
      freeMode: Boolean(state.freeMode),
      paperTexture: Boolean(state.paperTexture),
      hapticsEnabled: Boolean(state.hapticsEnabled),
      shapeType: state.shapeType,
      rows: clampInt(parseInt(rowsInput.value, 10) || state.rows || 4, MIN_GRID, MAX_GRID),
      cols: clampInt(parseInt(colsInput.value, 10) || state.cols || 4, MIN_GRID, MAX_GRID),
      viewerFrame: state.viewer.frame || 'urushi'
    };
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // localStorage利用不可時は無視
    }
  }

  function loadUserPreferences() {
    try {
      const raw = localStorage.getItem(PREFS_STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return;

      if (typeof p.bgmEnabled === 'boolean') {
        state.bgmEnabled = p.bgmEnabled;
        if (bgmToggle) bgmToggle.checked = state.bgmEnabled;
      }
      if (typeof p.bgmTrackId === 'string' && BGM_TRACKS[p.bgmTrackId]) {
        state.bgmTrackId = p.bgmTrackId;
        if (bgmTrackSelect) bgmTrackSelect.value = state.bgmTrackId;
      }
      if (Number.isFinite(p.bgmVolume)) {
        state.bgmVolume = Math.max(0, Math.min(1, p.bgmVolume));
        if (bgmVolume) bgmVolume.value = String(Math.round(state.bgmVolume * 100));
      }
      if (typeof p.soundEnabled === 'boolean') {
        state.soundEnabled = p.soundEnabled;
        if (soundToggle) soundToggle.checked = state.soundEnabled;
      }
      if (Number.isFinite(p.soundVolume)) {
        state.soundVolume = Math.max(0, Math.min(1, p.soundVolume));
        state.profile.soundVolume = state.soundVolume;
      }
      if (typeof p.showGuide === 'boolean') {
        state.showGuide = p.showGuide;
        if (guideToggle) guideToggle.checked = state.showGuide;
      }
      if (Number.isFinite(p.guideOpacity)) {
        state.guideOpacity = Math.max(0.08, Math.min(0.65, p.guideOpacity));
        state.profile.guideOpacity = state.guideOpacity;
      }
      if (typeof p.emphasizeOutline === 'boolean') {
        state.emphasizeOutline = p.emphasizeOutline;
        if (outlineToggle) outlineToggle.checked = state.emphasizeOutline;
      }
      if (typeof p.rotationMode === 'boolean') {
        state.rotationMode = p.rotationMode;
        if (rotationToggle) rotationToggle.checked = state.rotationMode;
      }
      if (typeof p.freeMode === 'boolean') {
        state.freeMode = p.freeMode;
        if (freeModeToggle) freeModeToggle.checked = state.freeMode;
      }
      if (typeof p.paperTexture === 'boolean') {
        state.paperTexture = p.paperTexture;
        if (paperTextureToggle) paperTextureToggle.checked = state.paperTexture;
      }
      if (typeof p.hapticsEnabled === 'boolean') {
        state.hapticsEnabled = p.hapticsEnabled;
        if (hapticsToggle) hapticsToggle.checked = state.hapticsEnabled;
      }
      if (typeof p.ambientType === 'string' && ['off', 'rain', 'fire', 'night'].includes(p.ambientType)) {
        state.ambientType = p.ambientType;
      }
      if (Number.isFinite(p.ambientVolume)) {
        state.ambientVolume = Math.max(0, Math.min(1, p.ambientVolume));
      }
      if (typeof p.shapeType === 'string' && PIECE_SHAPES.some((s) => s.id === p.shapeType)) {
        state.shapeType = p.shapeType;
        if (shapeSelect) shapeSelect.value = state.shapeType;
      }
      if (Number.isFinite(p.rows) && Number.isFinite(p.cols)) {
        const r = clampInt(parseInt(p.rows, 10), MIN_GRID, MAX_GRID);
        const c = clampInt(parseInt(p.cols, 10), MIN_GRID, MAX_GRID);
        state.rows = r;
        state.cols = c;
        if (rowsInput) rowsInput.value = String(r);
        if (colsInput) colsInput.value = String(c);
        const key = `${r}x${c}`;
        if (presetSelect) {
          const hasPreset = Array.from(presetSelect.options).some((opt) => opt.value === key);
          presetSelect.value = hasPreset ? key : 'custom';
        }
      }
      if (typeof p.viewerFrame === 'string') {
        setViewerFrame(p.viewerFrame);
      }
    } catch {
      // 読み込み失敗時はデフォルト値を使用
    }
  }

  const BG_THEMES = [
    { id: 'shippo', name: '七宝繋ぎ', unlockLevel: 1 },
    { id: 'asanoha', name: '麻の葉', unlockLevel: 2 },
    { id: 'seigaiha', name: '青海波', unlockLevel: 4 },
    { id: 'kintsugi', name: '金継ぎ大理石', unlockLevel: 7 },
    { id: 'kinpaku', name: '金箔の夜空', unlockLevel: 1, requiresAllAchievements: true }
  ];

  const BGM_UNLOCKS = [
    { id: 'sakura', name: '夜桜の箏', unlockLevel: 3 },
    { id: 'aurora', name: '極光のアンビエント', unlockLevel: 6 },
    { id: 'nocturne', name: '継ぎの間の夜想曲', unlockLevel: 1, requiresAllAchievements: true }
  ];

  const PIECE_SHAPES = [
    { id: 'jigsaw', name: 'ジグソー', unlockLevel: 1, expMult: 1.0 },
    { id: 'square', name: '四角タイル', unlockLevel: 1, expMult: 1.0 },
    { id: 'hex', name: '亀甲ヘキサ', unlockLevel: 2, expMult: 1.1 },
    { id: 'kintsugi', name: '陶片カット', unlockLevel: 4, expMult: 1.2 }
  ];

  function isShapeUnlocked(shape) {
    return state.profile.level >= shape.unlockLevel;
  }

  function getShapeMeta(shapeId) {
    return PIECE_SHAPES.find((s) => s.id === shapeId) || PIECE_SHAPES[0];
  }

  const ACHIEVEMENTS = [
    { id: 'first_clear', icon: '✦', title: 'はじめての継ぎ', desc: 'パズルを初めて完成させる' },
    { id: 'no_guide', icon: '☾', title: '記憶の継ぎ師', desc: 'ガイドをOFFのままパズルをクリアする' },
    { id: 'no_assist', icon: '❖', title: '自力の極み', desc: 'ヒント・枠のみを使わずにクリアする' },
    { id: 'rotation_master', icon: '↻', title: '回転の達人', desc: '回転ありモードでクリアする' },
    { id: 'free_mode_clear', icon: '無', title: '無枠の境地', desc: '枠なしハードモードでパズルをクリアする' },
    { id: 'grid_100', icon: '百', title: '百片の境地', desc: '100ピース以上のパズルをクリアする' },
    { id: 'speed_clear', icon: '⚡', title: '電光石火', desc: '16ピース以上を45秒以内でクリアする' },
    { id: 'pieces_500', icon: '✿', title: '五百の軌跡', desc: '累計500ピースを盤面へ配置する' },
    { id: 'level_5', icon: '★', title: '熟練の証', desc: 'レベル5に到達する' }
  ];

  let toastTimerId = null;
  let appToastTimerId = null;
  let confirmResolver = null;

  // =========================================================================
  // 和モダン独自トースト通知・確認ダイアログ
  // =========================================================================
  function showAppToast(message, type = 'info') {
    if (!appToast || !appToastText) return;
    appToast.classList.remove('is-success', 'is-error', 'hidden');
    if (type === 'success') {
      appToast.classList.add('is-success');
      if (appToastIcon) appToastIcon.textContent = '✓';
    } else if (type === 'error') {
      appToast.classList.add('is-error');
      if (appToastIcon) appToastIcon.textContent = '!';
    } else {
      if (appToastIcon) appToastIcon.textContent = '✦';
    }
    appToastText.textContent = message;
    if (appToastTimerId !== null) clearTimeout(appToastTimerId);
    appToastTimerId = setTimeout(() => {
      appToastTimerId = null;
      appToast.classList.add('hidden');
    }, 3400);
  }

  function resolveConfirmDialog(result) {
    if (confirmOverlay) confirmOverlay.classList.add('hidden');
    if (confirmResolver) {
      const fn = confirmResolver;
      confirmResolver = null;
      fn(Boolean(result));
    }
  }

  function showConfirmDialog({
    title = '確認',
    message = '',
    confirmText = '実行する',
    cancelText = 'キャンセル',
    danger = false
  } = {}) {
    if (!confirmOverlay || !confirmTitle || !confirmMessage || !confirmOkBtn || !confirmCancelBtn) {
      return Promise.resolve(false);
    }
    if (confirmResolver) {
      resolveConfirmDialog(false);
    }
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmOkBtn.textContent = confirmText;
    confirmCancelBtn.textContent = cancelText;
    confirmOkBtn.className = danger ? 'btn btn-danger' : 'btn btn-primary';
    if (confirmCard) confirmCard.classList.toggle('is-danger', Boolean(danger));
    confirmOverlay.classList.remove('hidden');

    return new Promise((resolve) => {
      confirmResolver = resolve;
    });
  }

  function createDefaultStats() {
    return {
      totalPlaySec: 0,
      fastestClearSec: null,
      fastestClearMeta: '',
      maxPiecesCleared: 0,
      bestDailyStreak: 0,
      shapeClears: { jigsaw: 0, square: 0, hex: 0, kintsugi: 0 },
      rotationClears: 0,
      noGuideClears: 0,
      noHintClears: 0,
      dailyClears: 0
    };
  }

  function normalizeStats(raw) {
    const base = createDefaultStats();
    if (!raw || typeof raw !== 'object') return base;
    const sc = raw.shapeClears && typeof raw.shapeClears === 'object' ? raw.shapeClears : {};
    return {
      totalPlaySec: Math.max(0, parseInt(raw.totalPlaySec, 10) || 0),
      fastestClearSec: Number.isFinite(raw.fastestClearSec) && raw.fastestClearSec >= 0 ? Math.floor(raw.fastestClearSec) : null,
      fastestClearMeta: typeof raw.fastestClearMeta === 'string' ? raw.fastestClearMeta : '',
      maxPiecesCleared: Math.max(0, parseInt(raw.maxPiecesCleared, 10) || 0),
      bestDailyStreak: Math.max(0, parseInt(raw.bestDailyStreak, 10) || 0),
      shapeClears: {
        jigsaw: Math.max(0, parseInt(sc.jigsaw, 10) || 0),
        square: Math.max(0, parseInt(sc.square, 10) || 0),
        hex: Math.max(0, parseInt(sc.hex, 10) || 0),
        kintsugi: Math.max(0, parseInt(sc.kintsugi, 10) || 0)
      },
      rotationClears: Math.max(0, parseInt(raw.rotationClears, 10) || 0),
      noGuideClears: Math.max(0, parseInt(raw.noGuideClears, 10) || 0),
      noHintClears: Math.max(0, parseInt(raw.noHintClears, 10) || 0),
      dailyClears: Math.max(0, parseInt(raw.dailyClears, 10) || 0)
    };
  }

  function formatDurationLong(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec || 0));
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const rem = sec % 60;
    if (hrs > 0) return `${hrs}時間${mins}分`;
    if (mins > 0) return `${mins}分${rem}秒`;
    return `${rem}秒`;
  }

  function recordStatsOnClear(rows, cols, elapsedSec, dailyInfo) {
    const stats = normalizeStats(state.profile.stats);
    const pieces = rows * cols;
    stats.totalPlaySec += Math.max(0, Math.floor(elapsedSec || 0));
    if (stats.fastestClearSec === null || elapsedSec < stats.fastestClearSec) {
      stats.fastestClearSec = Math.max(0, Math.floor(elapsedSec || 0));
      stats.fastestClearMeta = `${rows}×${cols} (${pieces}P)`;
    }
    if (pieces > stats.maxPiecesCleared) {
      stats.maxPiecesCleared = pieces;
    }
    const shapeKey = PIECE_SHAPES.some((s) => s.id === state.shapeType) ? state.shapeType : 'jigsaw';
    stats.shapeClears[shapeKey] = (stats.shapeClears[shapeKey] || 0) + 1;
    if (state.rotationMode) stats.rotationClears += 1;
    if (!state.sessionStats.usedGuide) stats.noGuideClears += 1;
    if (!state.sessionStats.usedHint) stats.noHintClears += 1;
    if (dailyInfo && dailyInfo.cleared) {
      stats.dailyClears += 1;
      stats.bestDailyStreak = Math.max(stats.bestDailyStreak, dailyInfo.streak || 0);
    } else {
      stats.bestDailyStreak = Math.max(stats.bestDailyStreak, state.profile.dailyStreak || 0);
    }
    state.profile.stats = stats;
    savePlayerProfile();
  }

  function renderStatsDashboard() {
    if (!statsKpiGrid || !statsShapeBars || !statsStyleGrid) return;
    const stats = normalizeStats(state.profile.stats);
    const unlockedCount = (state.profile.achievements || []).length;
    const totalClears = state.profile.totalClears || 0;
    const avgSec = totalClears > 0 ? Math.round(stats.totalPlaySec / totalClears) : 0;

    if (statsSubtitle) {
      statsSubtitle.textContent = `Lv.${state.profile.level} ${getRankTitleForLevel(state.profile.level)}（累計 ${state.profile.totalExp} EXP）`;
    }

    const kpis = [
      { label: '累計クリア回数', value: `${totalClears}回`, sub: `保存画像 ${state.savedImages.length}件` },
      { label: '累計配置ピース', value: `${state.profile.totalPiecesPlaced || 0}P`, sub: `最大クリア ${stats.maxPiecesCleared || 0}P` },
      { label: '累計クリア時間', value: formatDurationLong(stats.totalPlaySec), sub: totalClears > 0 ? `平均 ${formatTime(avgSec)}` : '記録なし' },
      { label: '最速クリア', value: stats.fastestClearSec !== null ? formatTime(stats.fastestClearSec) : '--:--', sub: stats.fastestClearMeta || 'まだ記録なし' },
      { label: 'デイリー連続記録', value: `${state.profile.dailyStreak || 0}日`, sub: `最長 ${Math.max(stats.bestDailyStreak, state.profile.dailyStreak || 0)}日 / 計${stats.dailyClears}回` },
      { label: '実績達成', value: `${unlockedCount} / ${ACHIEVEMENTS.length}`, sub: `${Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}% コンプリート` }
    ];

    statsKpiGrid.innerHTML = '';
    for (const kpi of kpis) {
      const card = document.createElement('div');
      card.className = 'stats-kpi-card';
      card.innerHTML = `
        <div class="stats-kpi-label">${kpi.label}</div>
        <div class="stats-kpi-value">${kpi.value}</div>
        <div class="stats-kpi-sub">${kpi.sub}</div>
      `;
      statsKpiGrid.appendChild(card);
    }

    const maxShapeCount = Math.max(
      1,
      ...PIECE_SHAPES.map((s) => stats.shapeClears[s.id] || 0)
    );
    statsShapeBars.innerHTML = '';
    for (const shape of PIECE_SHAPES) {
      const cnt = stats.shapeClears[shape.id] || 0;
      const pct = Math.round((cnt / maxShapeCount) * 100);
      const row = document.createElement('div');
      row.className = 'stats-bar-row';
      row.innerHTML = `
        <span class="stats-bar-label">${shape.name}</span>
        <div class="stats-bar-track"><div class="stats-bar-fill" style="width:${pct}%"></div></div>
        <span class="stats-bar-count">${cnt}回</span>
      `;
      statsShapeBars.appendChild(row);
    }

    const styles = [
      { label: '回転ありクリア', val: `${stats.rotationClears}回` },
      { label: 'ガイドOFFクリア', val: `${stats.noGuideClears}回` },
      { label: 'ノーヒントクリア', val: `${stats.noHintClears}回` },
      { label: 'お気に入り画像', val: `${state.savedImages.filter((i) => i.favorite).length}件` }
    ];
    statsStyleGrid.innerHTML = '';
    for (const st of styles) {
      const pill = document.createElement('div');
      pill.className = 'stats-style-pill';
      pill.innerHTML = `<span>${st.label}</span><strong>${st.val}</strong>`;
      statsStyleGrid.appendChild(pill);
    }
  }

  function openStats() {
    setMobileMenuOpen(false);
    renderStatsDashboard();
    if (statsOverlay) statsOverlay.classList.remove('hidden');
  }

  function closeStats() {
    if (statsOverlay) statsOverlay.classList.add('hidden');
  }

  // =========================================================================
  // 鑑賞モード（和風額縁ビューア）
  // =========================================================================
  function setViewerFrame(frameId) {
    state.viewer.frame = frameId || 'urushi';
    if (viewerFrame) viewerFrame.setAttribute('data-frame', state.viewer.frame);
    if (viewerFrameBar) {
      viewerFrameBar.querySelectorAll('button').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.frame === state.viewer.frame);
      });
    }
  }

  function openArtworkViewer({ title, imageUrl, meta = '' }) {
    if (!viewerOverlay || !viewerImg || !imageUrl) return;
    setMobileMenuOpen(false);
    state.viewer.open = true;
    state.viewer.title = title || 'ツギノマ作品';
    state.viewer.imageUrl = imageUrl;
    state.viewer.meta = meta;
    if (viewerArtTitle) viewerArtTitle.textContent = state.viewer.title;
    if (viewerArtMeta) viewerArtMeta.textContent = state.viewer.meta;
    viewerImg.src = imageUrl;
    setViewerFrame(state.viewer.frame);
    viewerOverlay.classList.remove('hidden');
  }

  function closeArtworkViewer() {
    state.viewer.open = false;
    if (viewerOverlay) viewerOverlay.classList.add('hidden');
  }

  function downloadFramedArtwork() {
    if (!state.viewer.imageUrl) return;
    const img = new Image();
    img.onload = () => {
      const frame = state.viewer.frame || 'urushi';
      const maxArtW = 1040;
      const maxArtH = 760;
      const ratio = img.naturalWidth / img.naturalHeight;
      let artW = maxArtW;
      let artH = artW / ratio;
      if (artH > maxArtH) {
        artH = maxArtH;
        artW = artH * ratio;
      }
      const padOuter = 44;
      const padMat = 28;
      const totalW = Math.round(artW + (padOuter + padMat) * 2);
      const totalH = Math.round(artH + (padOuter + padMat) * 2 + 46);

      const c = document.createElement('canvas');
      c.width = totalW;
      c.height = totalH;
      const vCtx = c.getContext('2d');

      // 額縁フレーム描画
      const framePalettes = {
        urushi: { outer: '#141216', rim: '#d4af5e', mat: '#19171c', text: '#e2be72' },
        kinpaku: { outer: '#cfa149', rim: '#fff3c4', mat: '#1e1710', text: '#1a1409' },
        shiraki: { outer: '#d5b98e', rim: '#a9895b', mat: '#f4ede0', text: '#4a3b26' },
        sumi: { outer: '#22242b', rim: '#d4af5e', mat: '#12141a', text: '#e2be72' }
      };
      const pal = framePalettes[frame] || framePalettes.urushi;

      vCtx.fillStyle = pal.outer;
      vCtx.fillRect(0, 0, totalW, totalH);
      vCtx.strokeStyle = pal.rim;
      vCtx.lineWidth = 5;
      vCtx.strokeRect(10, 10, totalW - 20, totalH - 20);

      // マット部
      const matX = padOuter;
      const matY = padOuter;
      const matW = totalW - padOuter * 2;
      const matH = totalH - padOuter * 2 - 46;
      vCtx.fillStyle = pal.mat;
      vCtx.fillRect(matX, matY, matW, matH);
      vCtx.strokeStyle = pal.rim;
      vCtx.lineWidth = 2;
      vCtx.strokeRect(matX, matY, matW, matH);

      // 作品画像
      vCtx.drawImage(img, matX + padMat, matY + padMat, artW, artH);

      // 下部銘板
      vCtx.fillStyle = pal.text;
      vCtx.font = '700 20px "Yu Mincho", "Hiragino Mincho ProN", Georgia, serif';
      vCtx.textAlign = 'center';
      vCtx.fillText(`✦  ${state.viewer.title}  ✦`, totalW / 2, totalH - 24);

      const link = document.createElement('a');
      link.href = c.toDataURL('image/png');
      link.download = `TuginoMA_framed_${frame}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showAppToast('額縁付き画像を保存しました', 'success');
    };
    img.src = state.viewer.imageUrl;
  }

  function getRequiredExpForLevel(level) {
    return Math.round(100 * Math.pow(Math.max(1, level), 1.35));
  }

  function isAllAchievementsUnlocked() {
    const unlocked = state.profile.achievements || [];
    return ACHIEVEMENTS.every((a) => unlocked.includes(a.id));
  }

  function isThemeUnlocked(theme) {
    if (theme.requiresAllAchievements) return isAllAchievementsUnlocked();
    return state.profile.level >= theme.unlockLevel;
  }

  function isBgmUnlocked(item) {
    if (item.requiresAllAchievements) return isAllAchievementsUnlocked();
    return state.profile.level >= item.unlockLevel;
  }

  function getRankTitleForLevel(level) {
    if (isAllAchievementsUnlocked()) return '継ぎの間の極み（完全制覇）';
    if (level >= 20) return '継ぎの間の伝承者';
    if (level >= 15) return '金継ぎの名人';
    if (level >= 10) return '匠の継ぎ師';
    if (level >= 6) return '熟練の継ぎ師';
    if (level >= 3) return '一人前継ぎ師';
    return '見習い継ぎ師';
  }

  function deriveLevelStateFromTotalExp(totalExp) {
    let remaining = Math.max(0, Math.floor(totalExp || 0));
    let level = 1;
    while (remaining >= getRequiredExpForLevel(level)) {
      remaining -= getRequiredExpForLevel(level);
      level++;
    }
    return { level, exp: remaining };
  }

  function applyBackgroundTheme(themeId) {
    const theme = BG_THEMES.find((t) => t.id === themeId && isThemeUnlocked(t)) || BG_THEMES[0];
    state.profile.bgTheme = theme.id;
    canvasWrapper.setAttribute('data-bg', theme.id);
  }

  function syncUnlocksUi() {
    const isMaster = isAllAchievementsUnlocked();
    if (appContainer) {
      appContainer.classList.toggle('is-master', isMaster);
    }
    if (achievementsMasterBanner) {
      achievementsMasterBanner.classList.toggle('hidden', !isMaster);
    }

    // 金箔スナップ演出トグル（全実績コンプリートで解放）
    if (goldSnapToggle && goldSnapMeta) {
      goldSnapToggle.disabled = !isMaster;
      goldSnapToggle.checked = isMaster && state.profile.goldSnapEffect !== false;
      goldSnapMeta.textContent = isMaster
        ? 'ピース吸着時に金箔パーティクルが舞います（全実績特典）'
        : '🔒 全実績コンプリートで解放';
    }

    // 解放BGMのドロップダウン反映
    for (const item of BGM_UNLOCKS) {
      const opt = Array.from(bgmTrackSelect.options).find((o) => o.value === item.id);
      if (!opt) continue;
      const unlocked = isBgmUnlocked(item);
      opt.disabled = !unlocked;
      if (unlocked) {
        opt.textContent = item.requiresAllAchievements ? `✦ ${item.name}` : item.name;
      } else {
        opt.textContent = item.requiresAllAchievements
          ? `🔒 ${item.name} (全実績)`
          : `🔒 ${item.name} (Lv.${item.unlockLevel})`;
      }
    }
    // リセット等で現在のBGMが未解放になった場合はデフォルトへ戻す
    const currentUnlock = BGM_UNLOCKS.find((u) => u.id === state.bgmTrackId);
    if (currentUnlock && !isBgmUnlocked(currentUnlock)) {
      bgmTrackSelect.value = 'lofi';
      switchBgmTrack('lofi');
    } else if (bgmTrackSelect && BGM_TRACKS[state.bgmTrackId]) {
      bgmTrackSelect.value = state.bgmTrackId;
    }

    // 解放ピース形状のドロップダウン反映
    if (shapeSelect) {
      for (const shape of PIECE_SHAPES) {
        const opt = Array.from(shapeSelect.options).find((o) => o.value === shape.id);
        if (!opt) continue;
        const unlocked = isShapeUnlocked(shape);
        opt.disabled = !unlocked;
        opt.textContent = unlocked ? shape.name : `🔒 ${shape.name} (Lv.${shape.unlockLevel})`;
      }
      const curShape = getShapeMeta(state.shapeType);
      if (!isShapeUnlocked(curShape) && !state.activeDaily) {
        state.shapeType = 'jigsaw';
        shapeSelect.value = 'jigsaw';
      } else if (isShapeUnlocked(curShape)) {
        shapeSelect.value = curShape.id;
      }
    }

    applyBackgroundTheme(state.profile.bgTheme);
    renderBgThemeSelector();
    initSampleGallery();
    renderDailyChallengeCard();
  }

  function renderBgThemeSelector() {
    if (!bgThemeGrid) return;
    bgThemeGrid.innerHTML = '';

    for (const theme of BG_THEMES) {
      const unlocked = isThemeUnlocked(theme);
      const isSelected = state.profile.bgTheme === theme.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bg-theme-btn${isSelected ? ' is-selected' : ''}`;
      btn.disabled = !unlocked;

      const nameSpan = document.createElement('span');
      nameSpan.textContent = unlocked ? (theme.requiresAllAchievements ? `✦ ${theme.name}` : theme.name) : `🔒 ${theme.name}`;
      const reqSpan = document.createElement('span');
      reqSpan.className = 'bg-theme-req';
      reqSpan.textContent = isSelected
        ? '適用中'
        : unlocked
          ? '選択'
          : theme.requiresAllAchievements
            ? '全実績'
            : `Lv.${theme.unlockLevel}`;

      btn.appendChild(nameSpan);
      btn.appendChild(reqSpan);
      btn.addEventListener('click', () => {
        applyBackgroundTheme(theme.id);
        savePlayerProfile();
        renderBgThemeSelector();
      });
      bgThemeGrid.appendChild(btn);
    }
  }

  function getNewUnlocksBetween(prevLevel, newLevel) {
    const unlocked = [];
    for (const t of BG_THEMES) {
      if (!t.requiresAllAchievements && t.unlockLevel > prevLevel && t.unlockLevel <= newLevel) {
        unlocked.push(`背景文様「${t.name}」解放！`);
      }
    }
    for (const b of BGM_UNLOCKS) {
      if (!b.requiresAllAchievements && b.unlockLevel > prevLevel && b.unlockLevel <= newLevel) {
        unlocked.push(`限定BGM「${b.name}」解放！`);
      }
    }
    for (const s of PIECE_SHAPES) {
      if (s.unlockLevel > prevLevel && s.unlockLevel <= newLevel) {
        unlocked.push(`ピース形状「${s.name}」解放！`);
      }
    }
    for (const art of SAMPLE_ARTWORKS) {
      if (!art.requiresAllAchievements && art.unlockLevel && art.unlockLevel > prevLevel && art.unlockLevel <= newLevel) {
        unlocked.push(`和風画廊「${art.name}」解放！`);
      }
    }
    return unlocked;
  }

  function showAchievementToast(ach) {
    achievementToastTitle.textContent = `${ach.icon} ${ach.title}`;
    achievementToastDesc.textContent = ach.desc;
    achievementToast.classList.remove('hidden');
    if (toastTimerId !== null) clearTimeout(toastTimerId);
    toastTimerId = setTimeout(() => {
      toastTimerId = null;
      achievementToast.classList.add('hidden');
    }, 3600);
  }

  function updateAchievementsUi() {
    const unlockedSet = new Set(state.profile.achievements || []);
    achievementCountBadge.textContent = `${unlockedSet.size}/${ACHIEVEMENTS.length}`;
    achievementsSummary.textContent = `達成数: ${unlockedSet.size} / ${ACHIEVEMENTS.length}（累計配置ピース: ${state.profile.totalPiecesPlaced || 0}）`;

    achievementsList.innerHTML = '';
    for (const ach of ACHIEVEMENTS) {
      const isUnlocked = unlockedSet.has(ach.id);
      const card = document.createElement('div');
      card.className = `achievement-item${isUnlocked ? ' is-unlocked' : ''}`;

      const badge = document.createElement('div');
      badge.className = 'achievement-badge';
      badge.textContent = isUnlocked ? ach.icon : '？';

      const body = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'achievement-title';
      title.textContent = ach.title;
      const desc = document.createElement('div');
      desc.className = 'achievement-desc';
      desc.textContent = ach.desc;

      body.appendChild(title);
      body.appendChild(desc);
      card.appendChild(badge);
      card.appendChild(body);
      achievementsList.appendChild(card);
    }
  }

  function openAchievements() {
    setMobileMenuOpen(false);
    updateAchievementsUi();
    achievementsOverlay.classList.remove('hidden');
  }

  function closeAchievements() {
    achievementsOverlay.classList.add('hidden');
  }

  function unlockAchievements(idsToUnlock) {
    if (!Array.isArray(state.profile.achievements)) {
      state.profile.achievements = [];
    }
    const wasComplete = isAllAchievementsUnlocked();
    const newlyUnlocked = [];
    for (const id of idsToUnlock) {
      if (!state.profile.achievements.includes(id)) {
        const meta = ACHIEVEMENTS.find((a) => a.id === id);
        if (meta) {
          state.profile.achievements.push(id);
          newlyUnlocked.push(meta);
        }
      }
    }
    if (newlyUnlocked.length > 0) {
      const nowComplete = isAllAchievementsUnlocked();
      savePlayerProfile();
      updateLevelUi();
      updateAchievementsUi();
      updateDifficultyBadge(state.rows, state.cols);
      if (!wasComplete && nowComplete) {
        showAchievementToast({
          icon: '✦',
          title: '全実績コンプリート達成！',
          desc: '限定背景・限定BGM・限定アート・金箔スナップ演出・常時EXP+20%が解放されました！'
        });
      } else {
        showAchievementToast(newlyUnlocked[0]);
      }
    }
  }

  function evaluateAchievementsOnClear(rows, cols, elapsedSec) {
    const pieces = rows * cols;
    const toUnlock = ['first_clear'];
    if (!state.sessionStats.usedGuide) toUnlock.push('no_guide');
    if (!state.sessionStats.usedHint && !state.sessionStats.usedEdgeOnly) toUnlock.push('no_assist');
    if (state.rotationMode) toUnlock.push('rotation_master');
    if (state.freeMode) toUnlock.push('free_mode_clear');
    if (pieces >= 100) toUnlock.push('grid_100');
    if (pieces >= 16 && elapsedSec <= 45) toUnlock.push('speed_clear');
    if ((state.profile.totalPiecesPlaced || 0) >= 500) toUnlock.push('pieces_500');
    if (state.profile.level >= 5) toUnlock.push('level_5');
    unlockAchievements(toUnlock);
  }

  function loadPlayerProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Number.isFinite(parsed.totalExp) && parsed.totalExp >= 0) {
          const derived = deriveLevelStateFromTotalExp(parsed.totalExp);
          state.profile = {
            level: derived.level,
            exp: derived.exp,
            totalExp: Math.floor(parsed.totalExp),
            totalClears: Math.max(0, parseInt(parsed.totalClears, 10) || 0),
            totalPiecesPlaced: Math.max(0, parseInt(parsed.totalPiecesPlaced, 10) || 0),
            bgTheme: typeof parsed.bgTheme === 'string' ? parsed.bgTheme : 'shippo',
            goldSnapEffect: parsed.goldSnapEffect !== false,
            snapSound: typeof parsed.snapSound === 'string' ? parsed.snapSound : 'classic',
            rotateSound: typeof parsed.rotateSound === 'string' ? parsed.rotateSound : 'tick',
            soundVolume: Number.isFinite(parsed.soundVolume) ? Math.max(0, Math.min(1, parsed.soundVolume)) : 0.8,
            guideOpacity: Number.isFinite(parsed.guideOpacity) ? Math.max(0.08, Math.min(0.65, parsed.guideOpacity)) : 0.24,
            dailyStreak: Math.max(0, parseInt(parsed.dailyStreak, 10) || 0),
            lastDailyDate: typeof parsed.lastDailyDate === 'string' ? parsed.lastDailyDate : '',
            achievements: Array.isArray(parsed.achievements) ? parsed.achievements.filter((x) => typeof x === 'string') : [],
            stats: normalizeStats(parsed.stats)
          };
          state.soundVolume = state.profile.soundVolume;
          state.guideOpacity = state.profile.guideOpacity;
        }
      }
    } catch {
      // localStorage利用不可時はデフォルト状態を使用
    }
    loadUserPreferences();
    syncBgmUi();
    syncAmbientUi();
    syncSoundUi();
    syncGuideUi();
    if (freeModeToggle) freeModeToggle.checked = state.freeMode;
    if (paperTextureToggle) paperTextureToggle.checked = state.paperTexture;
    if (hapticsToggle) hapticsToggle.checked = state.hapticsEnabled;
    updateLevelUi();
    updateAchievementsUi();
  }

  function savePlayerProfile() {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile));
    } catch {
      // 書き込み失敗時は無視
    }
  }

  function updateLevelUi() {
    const { level, exp, totalExp } = state.profile;
    const needed = getRequiredExpForLevel(level);
    const pct = Math.min(100, (exp / needed) * 100);
    levelText.textContent = String(level);
    headerExpFill.style.width = `${pct.toFixed(1)}%`;
    headerExpText.textContent = `${exp}/${needed}`;
    levelBadge.title = `Lv.${level}（${getRankTitleForLevel(level)}） / 次のレベルまであと ${needed - exp} EXP（累計 ${totalExp} EXP）`;
    syncUnlocksUi();
    updateSettingsUi();
    updateMobileQuickStatus();
  }

  function getJoinedPieceCount() {
    if (state.isCleared) return state.pieces.length;
    if (!state.freeMode) return state.pieces.filter((p) => p.locked).length;
    const counts = new Map();
    for (const p of state.pieces) {
      counts.set(p.groupId, (counts.get(p.groupId) || 0) + 1);
    }
    let joined = 0;
    for (const c of counts.values()) {
      if (c >= 2) joined += c;
    }
    return joined;
  }

  function updateMobileQuickStatus() {
    if (!mobileQuickStatus) return;
    if (state.image && state.pieces.length > 0) {
      const doneCount = getJoinedPieceCount();
      const text = `${doneCount}/${state.pieces.length} · ${formatTime(state.timer.elapsedSec)}`;
      mobileQuickStatus.textContent = text;
      if (focusMiniStatus) focusMiniStatus.textContent = text;
    } else {
      mobileQuickStatus.textContent = `Lv.${state.profile.level}`;
      if (focusMiniStatus) focusMiniStatus.textContent = '0 / 0 · 00:00';
    }
  }

  function setMobileMenuOpen(isOpen) {
    if (!controlPanel || !mobileMenuBtn) return;
    controlPanel.classList.toggle('is-menu-open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.textContent = isOpen ? '閉じる ▴' : 'メニュー ▾';
    requestAnimationFrame(resizeCanvas);
  }

  /**
   * 画像のエッジ密度・色エントロピー・局所テクスチャ・透過率から複雑度(0..1)を解析
   */
  function analyzeImageComplexity(img) {
    const maxDim = 96;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(8, Math.round(img.naturalWidth * scale));
    const h = Math.max(8, Math.round(img.naturalHeight * scale));

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const aCtx = c.getContext('2d');
    aCtx.drawImage(img, 0, 0, w, h);

    let data;
    try {
      data = aCtx.getImageData(0, 0, w, h).data;
    } catch {
      return { score: 0.45, multiplier: 1.16, label: '繊細' };
    }

    const totalPixels = w * h;
    const buckets = new Uint32Array(64);
    let edgeSum = 0;
    let edgeCount = 0;
    let transparentCount = 0;
    let lumaSum = 0;
    let lumaSqSum = 0;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a < 32) {
          transparentCount++;
        } else {
          const bin = ((r >> 6) << 4) | ((g >> 6) << 2) | (b >> 6);
          buckets[bin]++;
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          lumaSum += luma;
          lumaSqSum += luma * luma;
        }

        if (x + 1 < w) {
          const j = i + 4;
          edgeSum += Math.abs(r - data[j]) + Math.abs(g - data[j + 1]) + Math.abs(b - data[j + 2]);
          edgeCount++;
        }
        if (y + 1 < h) {
          const j = i + w * 4;
          edgeSum += Math.abs(r - data[j]) + Math.abs(g - data[j + 1]) + Math.abs(b - data[j + 2]);
          edgeCount++;
        }
      }
    }

    const opaquePixels = Math.max(1, totalPixels - transparentCount);
    let entropy = 0;
    for (let k = 0; k < 64; k++) {
      if (buckets[k] > 0) {
        const p = buckets[k] / opaquePixels;
        entropy -= p * Math.log2(p);
      }
    }
    const colorEntropy = Math.min(1, entropy / 5.2);
    const edgeEnergy = Math.min(1, edgeCount > 0 ? edgeSum / edgeCount / 95 : 0);

    const meanLuma = lumaSum / opaquePixels;
    const lumaStd = Math.sqrt(Math.max(0, lumaSqSum / opaquePixels - meanLuma * meanLuma));
    const contrastScore = Math.min(1, lumaStd / 72);

    const alphaRatio = transparentCount / totalPixels;
    const alphaBonus = alphaRatio > 0.12 && alphaRatio < 0.88 ? 0.1 : 0;

    const score = Math.max(
      0.05,
      Math.min(1, edgeEnergy * 0.5 + colorEntropy * 0.35 + contrastScore * 0.15 + alphaBonus)
    );
    // 分割数側の比重を大きくするため、画像複雑度の係数は 1.02x 〜 1.35x の補正幅に抑える
    const multiplier = Number((1 + score * 0.35).toFixed(2));

    let label = '穏やか';
    if (score >= 0.82) label = '極緻密';
    else if (score >= 0.64) label = '緻密';
    else if (score >= 0.44) label = '繊細';
    else if (score >= 0.24) label = 'ほどよい';

    return { score, multiplier, label };
  }

  function calculatePuzzleDifficulty(rows, cols, complexity, opts = {}) {
    const comp = complexity || { score: 0.4, multiplier: 1.14, label: '繊細' };
    const pieces = rows * cols;
    const shapeMeta = getShapeMeta(opts.shapeType || state.shapeType);
    const shapeMult = shapeMeta.expMult || 1.0;
    const rotMult = state.rotationMode ? 1.35 : 1.0;
    const freeMult = state.freeMode ? 1.4 : 1.0;
    const masterMult = isAllAchievementsUnlocked() ? 1.2 : 1.0;

    // 縛りボーナス（クリア時のみ適用）
    const applySession = Boolean(opts.applySessionBonuses);
    const noGuideMult = applySession && !state.sessionStats.usedGuide ? 1.2 : 1.0;
    const noHintMult = applySession && !state.sessionStats.usedHint ? 1.1 : 1.0;
    const noEdgeMult = applySession && !state.sessionStats.usedEdgeOnly ? 1.1 : 1.0;
    const dailyBonusMult = opts.dailyCleared
      ? Number((1.5 + Math.min(0.5, Math.max(0, (opts.dailyStreak || 1) - 1) * 0.05)).toFixed(2))
      : 1.0;

    // 分割数（ピース数）をべき乗で重み付けし、ピース数が多いほど明確に高難度・高EXPになる設計
    const pieceWeight = Math.pow(pieces, 1.25);
    const index =
      pieceWeight *
      comp.multiplier *
      shapeMult *
      (state.rotationMode ? 1.25 : 1.0) *
      (state.freeMode ? 1.3 : 1.0);

    let rank = '入門';
    let stars = 1;
    if (index >= 315) {
      rank = '極み';
      stars = 6;
    } else if (index >= 200) {
      rank = '達人';
      stars = 5;
    } else if (index >= 105) {
      rank = '上級';
      stars = 4;
    } else if (index >= 52) {
      rank = '中級';
      stars = 3;
    } else if (index >= 20) {
      rank = '初級';
      stars = 2;
    }

    const basePieceExp = Math.pow(pieces, 1.55) * 1.45;
    const exp = Math.max(
      10,
      Math.round(
        basePieceExp *
          comp.multiplier *
          shapeMult *
          rotMult *
          freeMult *
          masterMult *
          noGuideMult *
          noHintMult *
          noEdgeMult *
          dailyBonusMult
      )
    );
    const starText = '★'.repeat(stars);

    const bonuses = [];
    if (shapeMult > 1) bonuses.push(`${shapeMeta.name} ×${shapeMult.toFixed(2)}`);
    if (rotMult > 1) bonuses.push(`回転あり ×${rotMult.toFixed(2)}`);
    if (freeMult > 1) bonuses.push(`枠なしハード ×${freeMult.toFixed(2)}`);
    if (noGuideMult > 1) bonuses.push('ガイドOFF ×1.20');
    if (noHintMult > 1) bonuses.push('ノーヒント ×1.10');
    if (noEdgeMult > 1) bonuses.push('枠のみ未使用 ×1.10');
    if (dailyBonusMult > 1) bonuses.push(`本日のお題達成 ×${dailyBonusMult.toFixed(2)}`);
    if (masterMult > 1) bonuses.push('金継ぎの加護 ×1.20');

    return {
      pieces,
      rank,
      stars,
      exp,
      complexity: comp,
      starText,
      shapeMeta,
      shapeMult,
      rotMult,
      freeMult,
      masterMult,
      noGuideMult,
      noHintMult,
      noEdgeMult,
      dailyBonusMult,
      bonuses
    };
  }

  function updateDifficultyBadge(rows = state.rows, cols = state.cols) {
    if (!state.image || !state.imageComplexity) {
      difficultyBadge.classList.add('hidden');
      return;
    }
    const r = clampInt(parseInt(rows, 10) || 4, MIN_GRID, MAX_GRID);
    const c = clampInt(parseInt(cols, 10) || 4, MIN_GRID, MAX_GRID);
    const diff = calculatePuzzleDifficulty(r, c, state.imageComplexity);
    difficultyBadge.classList.remove('hidden');
    difficultyText.textContent = `${diff.rank} ${diff.starText}`;
    const shapeLabel = diff.shapeMult > 1 ? ` × ${diff.shapeMeta.name}${diff.shapeMult.toFixed(2)}倍` : '';
    const rotLabel = state.rotationMode ? ' × 回転1.35倍' : '';
    const freeLabel = state.freeMode ? ' × 枠なし1.40倍' : '';
    const masterLabel = diff.masterMult > 1 ? ' × 金継ぎの加護1.2倍' : '';
    difficultyBadge.title = `難易度: ${diff.rank} ${diff.starText}（${diff.pieces}ピース × 画像複雑度 ${diff.complexity.multiplier.toFixed(2)}倍${shapeLabel}${rotLabel}${freeLabel}${masterLabel} → 基本報酬 +${diff.exp} EXP / ガイドOFF・ノーヒント等で追加ボーナス）`;
  }

  function awardPuzzleClearExp(rows, cols, dailyInfo = null) {
    const diff = calculatePuzzleDifficulty(rows, cols, state.imageComplexity, {
      applySessionBonuses: true,
      dailyCleared: Boolean(dailyInfo && dailyInfo.cleared),
      dailyStreak: dailyInfo ? dailyInfo.streak : 0
    });
    const prevLevel = state.profile.level;
    const prevExp = state.profile.exp;
    const prevNeeded = getRequiredExpForLevel(prevLevel);

    state.profile.totalExp += diff.exp;
    state.profile.totalClears += 1;

    const derived = deriveLevelStateFromTotalExp(state.profile.totalExp);
    state.profile.level = derived.level;
    state.profile.exp = derived.exp;
    savePlayerProfile();
    updateLevelUi();

    return {
      diff,
      gainedExp: diff.exp,
      prevLevel,
      prevExp,
      prevNeeded,
      newLevel: derived.level,
      newExp: derived.exp,
      newNeeded: getRequiredExpForLevel(derived.level),
      leveledUp: derived.level > prevLevel
    };
  }

  function updateClearExpDisplay(expResult) {
    const { diff, gainedExp, prevExp, prevNeeded, newLevel, newExp, newNeeded, leveledUp } = expResult;
    clearDifficultyDetail.textContent = `難易度: ${diff.rank} ${diff.starText}（${diff.shapeMeta.name}）`;
    clearExpGain.textContent = `+${gainedExp} EXP`;
    clearLevelLabel.textContent = leveledUp ? `Lv.${newLevel} UP!` : `Lv.${newLevel}`;
    clearExpProgress.textContent = `${newExp} / ${newNeeded}`;

    if (clearBonusTags) {
      clearBonusTags.innerHTML = '';
      if (diff.bonuses && diff.bonuses.length > 0) {
        for (const text of diff.bonuses) {
          const span = document.createElement('span');
          span.className = 'clear-bonus-tag';
          span.textContent = text;
          clearBonusTags.appendChild(span);
        }
        clearBonusTags.classList.remove('hidden');
      } else {
        clearBonusTags.classList.add('hidden');
      }
    }

    const startPct = leveledUp ? 0 : Math.min(100, (prevExp / prevNeeded) * 100);
    const endPct = Math.min(100, (newExp / newNeeded) * 100);

    clearExpFill.style.transition = 'none';
    clearExpFill.style.width = `${startPct.toFixed(1)}%`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        clearExpFill.style.transition = '';
        clearExpFill.style.width = `${endPct.toFixed(1)}%`;
      });
    });
  }

  function spawnLevelUpParticles() {
    levelUpParticles.innerHTML = '';
    const count = 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'levelup-particle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const dist = 110 + Math.random() * 140;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      const size = 5 + Math.random() * 6;
      const dur = 0.85 + Math.random() * 0.55;
      const delay = Math.random() * 0.16;

      p.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      p.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      p.style.setProperty('--size', `${size.toFixed(1)}px`);
      p.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      p.style.setProperty('--delay', `${delay.toFixed(2)}s`);
      levelUpParticles.appendChild(p);
    }
  }

  function showLevelUpEffect(expResult) {
    levelUpPrev.textContent = `Lv.${expResult.prevLevel}`;
    levelUpNext.textContent = `Lv.${expResult.newLevel}`;
    levelUpRankTitle.textContent = getRankTitleForLevel(expResult.newLevel);
    levelUpSub.textContent = `難易度「${expResult.diff.rank}」クリアで +${expResult.gainedExp} EXP 獲得！`;

    const unlocks = getNewUnlocksBetween(expResult.prevLevel, expResult.newLevel);
    levelUpUnlocks.innerHTML = '';
    if (unlocks.length > 0) {
      for (const text of unlocks) {
        const pill = document.createElement('div');
        pill.className = 'levelup-unlock-pill';
        pill.textContent = `✨ ${text}`;
        levelUpUnlocks.appendChild(pill);
      }
      levelUpUnlocks.classList.remove('hidden');
    } else {
      levelUpUnlocks.classList.add('hidden');
    }

    spawnLevelUpParticles();
    levelUpOverlay.classList.remove('hidden');
    setTimeout(() => {
      playLevelUpSound();
    }, 520);
  }

  function closeLevelUpOverlay() {
    levelUpOverlay.classList.add('hidden');
  }

  // =========================================================================
  // タイマー・進捗管理
  // =========================================================================
  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (state.timer.intervalId !== null) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
  }

  function startTimer(initialElapsedSec = 0) {
    stopTimer();
    const baseSec = Math.max(0, Math.floor(initialElapsedSec || 0));
    state.timer.startTime = Date.now() - baseSec * 1000;
    state.timer.elapsedSec = baseSec;
    timerText.textContent = formatTime(baseSec);
    state.timer.intervalId = setInterval(() => {
      state.timer.elapsedSec = Math.floor((Date.now() - state.timer.startTime) / 1000);
      timerText.textContent = formatTime(state.timer.elapsedSec);
      updateMobileQuickStatus();
    }, 500);
  }

  function updateProgress() {
    const total = state.pieces.length;
    const doneCount = getJoinedPieceCount();
    progressText.textContent = state.freeMode && !state.isCleared ? `結合 ${doneCount} / ${total}` : `${doneCount} / ${total}`;
    updateMobileQuickStatus();
  }

  // =========================================================================
  // キャンバスサイズ・盤面レイアウト計算
  // =========================================================================
  function calculateBoardRect() {
    if (!state.image || state.canvasWidth <= 0 || state.canvasHeight <= 0) {
      return { x: 0, y: 0, width: 0, height: 0 };
    }

    const imgW = state.image.naturalWidth;
    const imgH = state.image.naturalHeight;
    const imgRatio = imgW / imgH;

    // 周囲にピースを散らせる余白を残して盤面サイズを決定
    const isNarrow = state.canvasWidth < 700;
    const maxBoardW = state.canvasWidth * (isNarrow ? 0.82 : 0.66);
    const maxBoardH = state.canvasHeight * (isNarrow ? 0.62 : 0.78);

    let boardW = maxBoardW;
    let boardH = boardW / imgRatio;

    if (boardH > maxBoardH) {
      boardH = maxBoardH;
      boardW = boardH * imgRatio;
    }

    const x = (state.canvasWidth - boardW) / 2;
    const y = (state.canvasHeight - boardH) / 2;
    return { x, y, width: boardW, height: boardH };
  }

  function resizeCanvas() {
    const rect = canvasWrapper.getBoundingClientRect();
    const newW = Math.max(1, Math.floor(rect.width));
    const newH = Math.max(1, Math.floor(rect.height));
    const dpr = window.devicePixelRatio || 1;

    const prevBoard = { ...state.board };
    const hadPieces = state.pieces.length > 0 && prevBoard.width > 0 && prevBoard.height > 0;

    state.canvasWidth = newW;
    state.canvasHeight = newH;
    state.dpr = dpr;

    canvas.width = Math.round(newW * dpr);
    canvas.height = Math.round(newH * dpr);
    canvas.style.width = `${newW}px`;
    canvas.style.height = `${newH}px`;

    if (state.image) {
      state.board = calculateBoardRect();
      state.pieceWidth = state.board.width / state.cols;
      state.pieceHeight = state.board.height / state.rows;
      state.tabDepth = Math.min(state.pieceWidth, state.pieceHeight) * TAB_RATIO;
      state.pad = computeRequiredPad(state.pieces);

      if (hadPieces) {
        // 既存ピースの位置を新レイアウトに比例追従させ、オフスクリーン画像を再生成
        const scaleX = state.board.width / prevBoard.width;
        const scaleY = state.board.height / prevBoard.height;

        for (const piece of state.pieces) {
          piece.targetX = state.board.x + piece.col * state.pieceWidth;
          piece.targetY = state.board.y + piece.row * state.pieceHeight;

          if (piece.locked) {
            piece.x = piece.targetX;
            piece.y = piece.targetY;
          } else {
            const relX = piece.x - prevBoard.x;
            const relY = piece.y - prevBoard.y;
            piece.x = state.board.x + relX * scaleX;
            piece.y = state.board.y + relY * scaleY;
          }
          renderPieceOffscreen(piece);
        }

        // 未ロックグループを画面内にクランプ
        clampAllGroupsToCanvas();
        clampViewOffset();
        if (state.trayOpen) renderPieceTray();
      }
    }

    requestRender();
  }

  // =========================================================================
  // ピース形状（ジグソー・四角タイル・亀甲ヘキサ・陶片カット）パス生成
  // =========================================================================

  function createSeededRandom(seed) {
    let a = (seed >>> 0) || 1;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // 多角形を正規化盤面 [0..1]×[0..1] でクリッピング（Sutherland-Hodgman）
  function clipPolygonToUnitRect(poly) {
    const clipEdge = (pts, inside, intersect) => {
      if (pts.length === 0) return [];
      const out = [];
      for (let i = 0; i < pts.length; i++) {
        const curr = pts[i];
        const prev = pts[(i + pts.length - 1) % pts.length];
        const currIn = inside(curr);
        const prevIn = inside(prev);
        if (currIn) {
          if (!prevIn) out.push(intersect(prev, curr));
          out.push(curr);
        } else if (prevIn) {
          out.push(intersect(prev, curr));
        }
      }
      return out;
    };
    let pts = poly;
    pts = clipEdge(pts, (p) => p.x >= 0, (a, b) => {
      const t = (0 - a.x) / (b.x - a.x || 1e-9);
      return { x: 0, y: a.y + t * (b.y - a.y) };
    });
    pts = clipEdge(pts, (p) => p.x <= 1, (a, b) => {
      const t = (1 - a.x) / (b.x - a.x || 1e-9);
      return { x: 1, y: a.y + t * (b.y - a.y) };
    });
    pts = clipEdge(pts, (p) => p.y >= 0, (a, b) => {
      const t = (0 - a.y) / (b.y - a.y || 1e-9);
      return { x: a.x + t * (b.x - a.x), y: 0 };
    });
    pts = clipEdge(pts, (p) => p.y <= 1, (a, b) => {
      const t = (1 - a.y) / (b.y - a.y || 1e-9);
      return { x: a.x + t * (b.x - a.x), y: 1 };
    });
    return pts;
  }

  // 亀甲ヘキサ / 陶片カット用の正規化ポリゴン配列 [r][c] を生成
  function generateShapePolygons(shapeType, rows, cols, seed) {
    if (shapeType !== 'hex' && shapeType !== 'kintsugi') return null;

    if (shapeType === 'hex') {
      const cellW = 1 / cols;
      const cellH = 1 / Math.max(1, rows - 0.5);
      const e = cellW * 0.1667;
      const polys = Array.from({ length: rows }, () => new Array(cols));

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cellW;
          const cy = (r + (c % 2 === 1 ? 0.5 : 0)) * cellH;
          const raw = [];
          if (c === 0) {
            raw.push({ x: 0, y: cy - cellH * 0.5 });
          } else {
            raw.push({ x: cx - cellW * 0.5 - e, y: cy });
            raw.push({ x: cx - cellW * 0.5 + e, y: cy - cellH * 0.5 });
          }
          if (c === cols - 1) {
            raw.push({ x: 1, y: cy - cellH * 0.5 });
            raw.push({ x: 1, y: cy + cellH * 0.5 });
          } else {
            raw.push({ x: cx + cellW * 0.5 - e, y: cy - cellH * 0.5 });
            raw.push({ x: cx + cellW * 0.5 + e, y: cy });
            raw.push({ x: cx + cellW * 0.5 - e, y: cy + cellH * 0.5 });
          }
          if (c === 0) {
            raw.push({ x: 0, y: cy + cellH * 0.5 });
          } else {
            raw.push({ x: cx - cellW * 0.5 + e, y: cy + cellH * 0.5 });
          }
          polys[r][c] = clipPolygonToUnitRect(raw);
        }
      }
      return polys;
    }

    // kintsugi（不規則な陶片カット）：共有頂点と破断屈曲点で隙間なく分割
    const rand = createSeededRandom(seed);
    const V = Array.from({ length: rows + 1 }, (_, r) =>
      Array.from({ length: cols + 1 }, (_, c) => {
        const bx = c / cols;
        const by = r / rows;
        const isRowBorder = r === 0 || r === rows;
        const isColBorder = c === 0 || c === cols;
        if (isRowBorder && isColBorder) return { x: bx, y: by };
        if (isRowBorder) return { x: bx + (rand() - 0.5) * (0.32 / cols), y: by };
        if (isColBorder) return { x: bx, y: by + (rand() - 0.5) * (0.32 / rows) };
        return {
          x: bx + (rand() - 0.5) * (0.42 / cols),
          y: by + (rand() - 0.5) * (0.42 / rows)
        };
      })
    );

    const hMid = Array.from({ length: rows + 1 }, (_, r) =>
      Array.from({ length: cols }, (_, c) => {
        if (r === 0 || r === rows) return null;
        const a = V[r][c];
        const b = V[r][c + 1];
        return {
          x: (a.x + b.x) / 2 + (rand() - 0.5) * (0.08 / cols),
          y: (a.y + b.y) / 2 + (rand() - 0.5) * (0.16 / rows)
        };
      })
    );

    const vMid = Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols + 1 }, (_, c) => {
        if (c === 0 || c === cols) return null;
        const a = V[r][c];
        const b = V[r + 1][c];
        return {
          x: (a.x + b.x) / 2 + (rand() - 0.5) * (0.16 / cols),
          y: (a.y + b.y) / 2 + (rand() - 0.5) * (0.08 / rows)
        };
      })
    );

    const polys = Array.from({ length: rows }, () => new Array(cols));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const pts = [V[r][c]];
        if (hMid[r][c]) pts.push(hMid[r][c]);
        pts.push(V[r][c + 1]);
        if (vMid[r][c + 1]) pts.push(vMid[r][c + 1]);
        pts.push(V[r + 1][c + 1]);
        if (hMid[r + 1][c]) pts.push(hMid[r + 1][c]);
        pts.push(V[r + 1][c]);
        if (vMid[r][c]) pts.push(vMid[r][c]);
        polys[r][c] = pts;
      }
    }
    return polys;
  }

  function computeRequiredPad(pieces) {
    let maxOver = state.tabDepth * 1.35;
    if (pieces && pieces.length > 0 && state.board.width > 0 && state.board.height > 0) {
      const w = state.pieceWidth;
      const h = state.pieceHeight;
      for (const p of pieces) {
        if (!p.normPoly) continue;
        for (const v of p.normPoly) {
          const lx = v.x * state.board.width - p.col * w;
          const ly = v.y * state.board.height - p.row * h;
          if (-lx > maxOver) maxOver = -lx;
          if (lx - w > maxOver) maxOver = lx - w;
          if (-ly > maxOver) maxOver = -ly;
          if (ly - h > maxOver) maxOver = ly - h;
        }
      }
    }
    return Math.ceil(maxOver) + 6;
  }

  function getPieceNeighbors(piece) {
    const r = piece.row;
    const c = piece.col;
    const coords =
      state.shapeType === 'hex'
        ? c % 2 === 0
          ? [
              [r - 1, c],
              [r + 1, c],
              [r - 1, c - 1],
              [r, c - 1],
              [r - 1, c + 1],
              [r, c + 1]
            ]
          : [
              [r - 1, c],
              [r + 1, c],
              [r, c - 1],
              [r + 1, c - 1],
              [r, c + 1],
              [r + 1, c + 1]
            ]
        : [
            [r - 1, c],
            [r + 1, c],
            [r, c - 1],
            [r, c + 1]
          ];
    const result = [];
    for (const [nr, nc] of coords) {
      if (nr >= 0 && nr < state.rows && nc >= 0 && nc < state.cols) {
        const nb = state.pieceByGrid[nr] && state.pieceByGrid[nr][nc];
        if (nb) result.push(nb);
      }
    }
    return result;
  }

  /**
   * 1辺のジグソー曲線（または直線）をコンテキストへ追加する。
   * 対称な3次ベジェ曲線で構成しているため、隣接ピースで逆向きに描いても完全に一致する。
   * @param {CanvasRenderingContext2D} targetCtx 描画先コンテキスト
   * @param {number} x1 始点X
   * @param {number} y1 始点Y
   * @param {number} x2 終点X
   * @param {number} y2 終点Y
   * @param {number} sign 0=直線, +1=外側へ凸, -1=内側へ凹
   * @param {number} tabDepth タブの深さ(px)
   */
  function drawJigsawEdge(targetCtx, x1, y1, x2, y2, sign, tabDepth) {
    if (sign === 0) {
      targetCtx.lineTo(x2, y2);
      return;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len === 0) return;

    // 時計回りの外周に対して外向き法線ベクトル (ty, -tx)
    const nx = dy / len;
    const ny = -dx / len;
    const d = sign * tabDepth;

    // (u: 辺に沿った割合 0..1, v: 法線方向変位) を座標変換するヘルパー
    const px = (u, v) => x1 + dx * u + nx * v;
    const py = (u, v) => y1 + dy * u + ny * v;

    // 1. 左肩 → くびれ左（くびれ点でC1連続になるよう制御点を対称設計）
    targetCtx.bezierCurveTo(
      px(0.34, 0), py(0.34, 0),
      px(0.37, -0.05 * d), py(0.37, -0.05 * d),
      px(0.395, 0.20 * d), py(0.395, 0.20 * d)
    );

    // 2. くびれ左 → 頭頂
    targetCtx.bezierCurveTo(
      px(0.42, 0.45 * d), py(0.42, 0.45 * d),
      px(0.30, 1.00 * d), py(0.30, 1.00 * d),
      px(0.50, 1.00 * d), py(0.50, 1.00 * d)
    );

    // 3. 頭頂 → くびれ右（2の完全鏡像）
    targetCtx.bezierCurveTo(
      px(0.70, 1.00 * d), py(0.70, 1.00 * d),
      px(0.58, 0.45 * d), py(0.58, 0.45 * d),
      px(0.605, 0.20 * d), py(0.605, 0.20 * d)
    );

    // 4. くびれ右 → 右肩（1の完全鏡像）
    targetCtx.bezierCurveTo(
      px(0.63, -0.05 * d), py(0.63, -0.05 * d),
      px(0.66, 0), py(0.66, 0),
      x2, y2
    );
  }

  /**
   * ピース全体のクローズドパスを構築する（全形状対応）
   */
  function buildPiecePath(targetCtx, offsetX, offsetY, w, h, edges, tabDepth, piece = null) {
    if (piece && piece.normPoly && piece.normPoly.length >= 3) {
      const bw = state.board.width;
      const bh = state.board.height;
      const baseColX = piece.col * w;
      const baseRowY = piece.row * h;
      targetCtx.beginPath();
      piece.normPoly.forEach((v, idx) => {
        const vx = offsetX + (v.x * bw - baseColX);
        const vy = offsetY + (v.y * bh - baseRowY);
        if (idx === 0) targetCtx.moveTo(vx, vy);
        else targetCtx.lineTo(vx, vy);
      });
      targetCtx.closePath();
      return;
    }

    if (state.shapeType === 'square') {
      targetCtx.beginPath();
      targetCtx.rect(offsetX, offsetY, w, h);
      targetCtx.closePath();
      return;
    }

    targetCtx.beginPath();
    targetCtx.moveTo(offsetX, offsetY);
    // 上辺（左→右）
    drawJigsawEdge(targetCtx, offsetX, offsetY, offsetX + w, offsetY, edges.top, tabDepth);
    // 右辺（上→下）
    drawJigsawEdge(targetCtx, offsetX + w, offsetY, offsetX + w, offsetY + h, edges.right, tabDepth);
    // 下辺（右→左）
    drawJigsawEdge(targetCtx, offsetX + w, offsetY + h, offsetX, offsetY + h, edges.bottom, tabDepth);
    // 左辺（下→上）
    drawJigsawEdge(targetCtx, offsetX, offsetY + h, offsetX, offsetY, edges.left, tabDepth);
    targetCtx.closePath();
  }

  // 和紙質感テクスチャ（オフスクリーンCanvasで初回のみ生成）
  let washiTextureCanvas = null;

  function getWashiTextureCanvas() {
    if (washiTextureCanvas) return washiTextureCanvas;
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const wCtx = c.getContext('2d');

    // 微細な和紙の粒状感
    const imgData = wCtx.createImageData(size, size);
    const d = imgData.data;
    let seed = 918273;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < d.length; i += 4) {
      const v = nextRand() > 0.5 ? 248 : 30;
      d[i] = v;
      d[i + 1] = v === 248 ? 242 : 26;
      d[i + 2] = v === 248 ? 228 : 20;
      d[i + 3] = Math.floor(nextRand() * 24);
    }
    wCtx.putImageData(imgData, 0, 0);

    // 繊細な和紙繊維ストローク
    wCtx.lineCap = 'round';
    for (let i = 0; i < 42; i++) {
      const x1 = nextRand() * size;
      const y1 = nextRand() * size;
      const angle = nextRand() * Math.PI * 2;
      const len = 8 + nextRand() * 18;
      wCtx.strokeStyle = i % 3 === 0 ? 'rgba(255, 248, 232, 0.16)' : 'rgba(20, 16, 12, 0.08)';
      wCtx.lineWidth = 0.7 + nextRand() * 0.7;
      wCtx.beginPath();
      wCtx.moveTo(x1, y1);
      wCtx.quadraticCurveTo(
        x1 + Math.cos(angle + 0.4) * (len * 0.5),
        y1 + Math.sin(angle + 0.4) * (len * 0.5),
        x1 + Math.cos(angle) * len,
        y1 + Math.sin(angle) * len
      );
      wCtx.stroke();
    }

    washiTextureCanvas = c;
    return c;
  }

  /**
   * 各ピースのオフスクリーンCanvas（画像切り抜き＋和紙質感＋立体ベベル＋枠線）をレンダリング
   */
  function renderPieceOffscreen(piece) {
    const w = state.pieceWidth;
    const h = state.pieceHeight;
    const pad = state.pad;
    const dpr = state.dpr;

    const offW = Math.ceil(w + pad * 2);
    const offH = Math.ceil(h + pad * 2);

    if (!piece.canvas) {
      piece.canvas = document.createElement('canvas');
    }
    piece.canvas.width = Math.round(offW * dpr);
    piece.canvas.height = Math.round(offH * dpr);
    piece.offWidth = offW;
    piece.offHeight = offH;

    const pCtx = piece.canvas.getContext('2d');
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pCtx.clearRect(0, 0, offW, offH);

    // 1. ピース形状でクリッピングして元画像を描画
    pCtx.save();
    buildPiecePath(pCtx, pad, pad, w, h, piece.edges, state.tabDepth, piece);
    pCtx.clip();

    const drawX = pad - piece.col * w;
    const drawY = pad - piece.row * h;
    pCtx.drawImage(state.image, drawX, drawY, state.board.width, state.board.height);

    // 和紙の繊細な繊維質感＋立体ベベル（左上ハイライト＆右下シャドウ）
    if (state.paperTexture) {
      const pattern = pCtx.createPattern(getWashiTextureCanvas(), 'repeat');
      if (pattern) {
        pCtx.save();
        pCtx.globalAlpha = 0.22;
        pCtx.fillStyle = pattern;
        pCtx.fillRect(0, 0, offW, offH);
        pCtx.restore();
      }

      // 左上からの光沢ベベル
      pCtx.save();
      pCtx.translate(1.2, 1.2);
      buildPiecePath(pCtx, pad, pad, w, h, piece.edges, state.tabDepth, piece);
      pCtx.strokeStyle = 'rgba(255, 250, 236, 0.36)';
      pCtx.lineWidth = 2.2;
      pCtx.lineJoin = 'round';
      pCtx.stroke();
      pCtx.restore();

      // 右下への立体シャドウエッジ
      pCtx.save();
      pCtx.translate(-1.2, -1.2);
      buildPiecePath(pCtx, pad, pad, w, h, piece.edges, state.tabDepth, piece);
      pCtx.strokeStyle = 'rgba(10, 12, 18, 0.44)';
      pCtx.lineWidth = 2.2;
      pCtx.lineJoin = 'round';
      pCtx.stroke();
      pCtx.restore();
    } else {
      // 通常時の控えめな内側ハイライト
      pCtx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      pCtx.lineWidth = 2;
      pCtx.stroke();
    }
    pCtx.restore();

    // 2. 外周の輪郭線
    pCtx.save();
    buildPiecePath(pCtx, pad, pad, w, h, piece.edges, state.tabDepth, piece);
    pCtx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
    pCtx.lineWidth = 1.25;
    pCtx.lineJoin = 'round';
    pCtx.stroke();
    pCtx.restore();
  }

  function rerenderAllPiecesOffscreen() {
    if (!state.image || state.pieces.length === 0) return;
    for (const p of state.pieces) {
      renderPieceOffscreen(p);
    }
    if (state.trayOpen) renderPieceTray();
    requestRender();
  }

  // =========================================================================
  // パズル生成・シャッフル・整列・ヒント・途中経過自動セーブ
  // =========================================================================
  const SESSION_STORAGE_KEY = 'tsuginoma_session_v1';
  let saveSessionTimerId = null;

  function scheduleSaveSession() {
    if (!state.image || !state.currentImageId || state.isCleared || state.pieces.length === 0) return;
    if (saveSessionTimerId !== null) clearTimeout(saveSessionTimerId);
    saveSessionTimerId = setTimeout(() => {
      saveSessionTimerId = null;
      saveActiveSessionNow();
    }, 350);
  }

  function saveActiveSessionNow() {
    if (!state.image || !state.currentImageId || state.isCleared || state.pieces.length === 0) return;
    const b = state.board;
    if (b.width <= 0 || b.height <= 0) return;

    const payload = {
      version: 3,
      imageId: state.currentImageId,
      rows: state.rows,
      cols: state.cols,
      shapeType: state.shapeType,
      shapeSeed: state.shapeSeed,
      elapsedSec: state.timer.elapsedSec,
      rotationMode: state.rotationMode,
      freeMode: state.freeMode,
      pinnedPieceIds: Array.from(state.pinnedPieceIds),
      sessionStats: state.sessionStats,
      placementHistory: state.placementHistory,
      hEdges: state.hEdges,
      vEdges: state.vEdges,
      savedAt: Date.now(),
      pieces: state.pieces.map((p) => ({
        id: p.id,
        row: p.row,
        col: p.col,
        // 盤面基準の相対座標で保存し、異なる画面サイズでも正しく復元
        relX: (p.x - b.x) / b.width,
        relY: (p.y - b.y) / b.height,
        groupId: p.groupId,
        locked: p.locked,
        rotation: p.rotation || 0
      }))
    };

    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // 容量制限時などは無視
    }
  }

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.imageId || !Array.isArray(parsed.pieces) || parsed.pieces.length === 0) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function clearActiveSession() {
    if (saveSessionTimerId !== null) {
      clearTimeout(saveSessionTimerId);
      saveSessionTimerId = null;
    }
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // 無視
    }
    updateResumeButtonUi();
  }

  function updateResumeButtonUi() {
    const session = loadActiveSession();
    const matched = session && state.savedImages.find((img) => img.id === session.imageId);
    if (matched) {
      const lockedCount = session.pieces.filter((p) => p.locked).length;
      const totalCount = session.pieces.length;
      const label = session.freeMode
        ? `前回の続きから再開（${session.rows}×${session.cols}・枠なし）`
        : `前回の続きから再開（${session.rows}×${session.cols}・${lockedCount}/${totalCount}）`;
      resumeSessionBtn.classList.remove('hidden');
      resumeSessionBtn.textContent = label;
      if (titleResumeBtn) {
        const showOnTitle = !state.image;
        titleResumeBtn.classList.toggle('hidden', !showOnTitle);
        titleResumeBtn.textContent = label;
      }
    } else {
      resumeSessionBtn.classList.add('hidden');
      if (titleResumeBtn) titleResumeBtn.classList.add('hidden');
    }
  }

  function resumeSavedSession() {
    const session = loadActiveSession();
    if (!session) return;
    const entry = state.savedImages.find((item) => item.id === session.imageId);
    if (!entry) {
      clearActiveSession();
      return;
    }

    rowsInput.value = String(clampInt(session.rows, MIN_GRID, MAX_GRID));
    colsInput.value = String(clampInt(session.cols, MIN_GRID, MAX_GRID));
    syncPresetFromInputs();

    state.rotationMode = Boolean(session.rotationMode);
    rotationToggle.checked = state.rotationMode;

    state.freeMode = Boolean(session.freeMode);
    if (freeModeToggle) freeModeToggle.checked = state.freeMode;
    syncGuideUi();

    const restoredShape = PIECE_SHAPES.some((s) => s.id === session.shapeType) ? session.shapeType : 'jigsaw';
    state.shapeType = restoredShape;
    if (shapeSelect) shapeSelect.value = restoredShape;
    state.activeDaily = null;

    const img = new Image();
    img.onload = () => {
      entry.lastPlayedAt = Date.now();
      dbPutImage(entry);
      state.image = img;
      state.imageComplexity = analyzeImageComplexity(img);
      state.currentImageId = entry.id;
      startBtn.disabled = false;
      closeGallery();
      createPuzzle(session);
    };
    img.onerror = () => {
      showAppToast('前回の画像読み込みに失敗しました', 'error');
      clearActiveSession();
    };
    img.src = entry.dataUrl;
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
    }
    return { h, s, l, isGray: s < 0.13 || l < 0.08 || l > 0.94 };
  }

  function computePieceColors(rows, cols) {
    const samplePerCell = 4;
    const w = cols * samplePerCell;
    const h = rows * samplePerCell;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const sCtx = c.getContext('2d');
    sCtx.drawImage(state.image, 0, 0, w, h);
    let data;
    try {
      data = sCtx.getImageData(0, 0, w, h).data;
    } catch {
      return null;
    }

    const result = Array.from({ length: rows }, () => new Array(cols));
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;
        for (let dy = 0; dy < samplePerCell; dy++) {
          for (let dx = 0; dx < samplePerCell; dx++) {
            const px = col * samplePerCell + dx;
            const py = r * samplePerCell + dy;
            const idx = (py * w + px) * 4;
            if (data[idx + 3] > 24) {
              rSum += data[idx];
              gSum += data[idx + 1];
              bSum += data[idx + 2];
              count++;
            }
          }
        }
        if (count > 0) {
          result[r][col] = rgbToHsl(rSum / count, gSum / count, bSum / count);
        } else {
          result[r][col] = { h: 0, s: 0, l: 0.5, isGray: true };
        }
      }
    }
    return result;
  }

  function compareColorMeta(a, b) {
    const ca = a || { h: 0, s: 0, l: 0.5, isGray: true };
    const cb = b || { h: 0, s: 0, l: 0.5, isGray: true };
    if (ca.isGray !== cb.isGray) return ca.isGray ? 1 : -1;
    if (ca.isGray) return ca.l - cb.l;
    const hBucketA = Math.floor(ca.h / 18);
    const hBucketB = Math.floor(cb.h / 18);
    if (hBucketA !== hBucketB) return hBucketA - hBucketB;
    return ca.l - cb.l;
  }

  function createPuzzle(savedSession = null) {
    if (!state.image) return;

    stopTimelapseReplay(false);
    setPaused(false);

    state.rows = clampInt(
      savedSession ? savedSession.rows : parseInt(rowsInput.value, 10) || 4,
      MIN_GRID,
      MAX_GRID
    );
    state.cols = clampInt(
      savedSession ? savedSession.cols : parseInt(colsInput.value, 10) || 4,
      MIN_GRID,
      MAX_GRID
    );
    rowsInput.value = String(state.rows);
    colsInput.value = String(state.cols);

    const requestedShape = savedSession && savedSession.shapeType
      ? savedSession.shapeType
      : state.activeDaily && state.activeDaily.shape
        ? state.activeDaily.shape.id
        : (shapeSelect ? shapeSelect.value : state.shapeType);
    const shapeMeta = getShapeMeta(requestedShape);
    state.shapeType = (savedSession || state.activeDaily || isShapeUnlocked(shapeMeta)) ? shapeMeta.id : 'jigsaw';
    if (shapeSelect && isShapeUnlocked(getShapeMeta(state.shapeType))) {
      shapeSelect.value = state.shapeType;
    }
    state.shapeSeed = savedSession && Number.isFinite(savedSession.shapeSeed)
      ? savedSession.shapeSeed
      : Math.floor(Math.random() * 0x7fffffff) + 1;

    if (state.freeMode) {
      state.showGuide = false;
      if (guideToggle) guideToggle.checked = false;
    }
    syncGuideUi();

    state.isCleared = false;
    state.snapFlashes = [];
    state.snapParticles = [];
    state.combo = { count: 0, lastSnapTime: 0, popups: [] };
    state.activeHint = null;
    state.clearAnimation = null;
    state.hoverPiece = null;
    state.selectedGroupId = null;
    state.multiSelectedIds = new Set();
    state.marquee.active = false;
    state.pinnedPieceIds = new Set(
      savedSession && Array.isArray(savedSession.pinnedPieceIds) ? savedSession.pinnedPieceIds : []
    );
    setBoxSelectMode(false);
    setPanLockMode(false);
    state.lastClearSummary = null;
    state.undoStack = [];
    state.countedLockedIds = new Set();
    state.placementHistory = savedSession && Array.isArray(savedSession.placementHistory)
      ? savedSession.placementHistory
      : [];
    updateUndoBtn();
    state.sessionStats = savedSession && savedSession.sessionStats
      ? {
          usedGuide: Boolean(savedSession.sessionStats.usedGuide),
          usedEdgeOnly: Boolean(savedSession.sessionStats.usedEdgeOnly),
          usedHint: Boolean(savedSession.sessionStats.usedHint)
        }
      : {
          usedGuide: !state.freeMode && state.showGuide,
          usedEdgeOnly: state.edgeOnly,
          usedHint: false
        };

    resetView();
    setMobileMenuOpen(false);
    clearOverlay.classList.add('hidden');
    levelUpOverlay.classList.add('hidden');
    emptyOverlay.classList.add('hidden');
    zoomControls.classList.remove('hidden');
    playTools.classList.remove('hidden');
    rotationHintPill.classList.toggle('hidden', !state.rotationMode);
    if (rotateSelectedBtn) rotateSelectedBtn.classList.toggle('hidden', !state.rotationMode);
    if (previewFloatingImg) previewFloatingImg.src = state.image.src;
    syncPreviewFloating();
    updateDifficultyBadge(state.rows, state.cols);

    state.board = calculateBoardRect();
    state.pieceWidth = state.board.width / state.cols;
    state.pieceHeight = state.board.height / state.rows;
    state.tabDepth = Math.min(state.pieceWidth, state.pieceHeight) * TAB_RATIO;

    // 隣接する辺の凹凸符号を生成（再開時は保存済みを復元）
    const validSavedEdges =
      savedSession &&
      Array.isArray(savedSession.hEdges) &&
      savedSession.hEdges.length === state.rows - 1 &&
      Array.isArray(savedSession.vEdges) &&
      savedSession.vEdges.length === state.rows;

    const hEdges = validSavedEdges
      ? savedSession.hEdges
      : Array.from({ length: state.rows - 1 }, () =>
          Array.from({ length: state.cols }, () => (Math.random() < 0.5 ? 1 : -1))
        );
    const vEdges = validSavedEdges
      ? savedSession.vEdges
      : Array.from({ length: state.rows }, () =>
          Array.from({ length: state.cols - 1 }, () => (Math.random() < 0.5 ? 1 : -1))
        );

    state.hEdges = hEdges;
    state.vEdges = vEdges;

    const shapePolys = generateShapePolygons(state.shapeType, state.rows, state.cols, state.shapeSeed);
    const pieceColors = computePieceColors(state.rows, state.cols);

    const pieces = [];
    const pieceByGrid = Array.from({ length: state.rows }, () => new Array(state.cols));

    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        const id = r * state.cols + c;
        const edges = {
          top: r === 0 ? 0 : -hEdges[r - 1][c],
          right: c === state.cols - 1 ? 0 : vEdges[r][c],
          bottom: r === state.rows - 1 ? 0 : hEdges[r][c],
          left: c === 0 ? 0 : -vEdges[r][c - 1]
        };

        const targetX = state.board.x + c * state.pieceWidth;
        const targetY = state.board.y + r * state.pieceHeight;

        const piece = {
          id,
          row: r,
          col: c,
          targetX,
          targetY,
          x: targetX,
          y: targetY,
          groupId: id,
          locked: false,
          rotation: state.rotationMode ? Math.floor(Math.random() * 4) * 90 : 0,
          isEdge: r === 0 || r === state.rows - 1 || c === 0 || c === state.cols - 1,
          edges,
          normPoly: shapePolys ? shapePolys[r][c] : null,
          colorMeta: pieceColors ? pieceColors[r][c] : { h: 0, s: 0, l: 0.5, isGray: true },
          canvas: null,
          offWidth: 0,
          offHeight: 0
        };

        pieces.push(piece);
        pieceByGrid[r][c] = piece;
      }
    }

    state.pad = computeRequiredPad(pieces);
    for (const piece of pieces) {
      renderPieceOffscreen(piece);
    }

    if (savedSession && Array.isArray(savedSession.pieces) && savedSession.pieces.length === pieces.length) {
      const pieceById = new Map(pieces.map((p) => [p.id, p]));
      const restoredOrder = [];
      for (const sp of savedSession.pieces) {
        const p = pieceById.get(sp.id);
        if (!p) continue;
        p.groupId = sp.groupId;
        p.locked = Boolean(sp.locked);
        p.rotation = p.locked ? 0 : ([0, 90, 180, 270].includes(sp.rotation) ? sp.rotation : 0);
        if (p.locked) {
          p.x = p.targetX;
          p.y = p.targetY;
        } else {
          p.x = state.board.x + (Number(sp.relX) || 0) * state.board.width;
          p.y = state.board.y + (Number(sp.relY) || 0) * state.board.height;
        }
        restoredOrder.push(p);
      }
      state.pieces = restoredOrder.length === pieces.length ? restoredOrder : pieces;
      state.pieceByGrid = pieceByGrid;
      for (const p of state.pieces) {
        if (p.locked) state.countedLockedIds.add(p.id);
      }
      moveLockedPiecesToBack();
      clampAllGroupsToCanvas();
      updateProgress();
      startTimer(savedSession.elapsedSec || 0);
    } else {
      // 描画順をシャッフル（重なり順をランダムにする）
      for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
      }

      state.pieces = pieces;
      state.pieceByGrid = pieceByGrid;

      scatterPieces();
      updateProgress();
      startTimer(0);
      scheduleSaveSession();
    }

    if (state.trayOpen) renderPieceTray();
    requestRender();
  }

  // =========================================================================
  // Undo（一手戻す）機能
  // =========================================================================
  const MAX_UNDO_STEPS = 25;

  function updateUndoBtn() {
    if (!undoBtn) return;
    undoBtn.disabled = !state.image || state.isCleared || state.isPaused || state.undoStack.length === 0;
  }

  function captureUndoSnapshot() {
    if (!state.pieces || state.pieces.length === 0) return null;
    return {
      order: state.pieces.map((p) => p.id),
      pieces: state.pieces.map((p) => ({
        id: p.id,
        x: p.x,
        y: p.y,
        groupId: p.groupId,
        locked: p.locked,
        rotation: p.rotation || 0
      })),
      placementHistory: state.placementHistory.map((h) => ({ ids: [...h.ids], elapsedSec: h.elapsedSec }))
    };
  }

  function pushUndoSnapshot(snapshot) {
    if (!snapshot) return;
    state.undoStack.push(snapshot);
    if (state.undoStack.length > MAX_UNDO_STEPS) {
      state.undoStack.shift();
    }
    updateUndoBtn();
  }

  function performUndo() {
    if (!state.image || state.isCleared || state.isPaused || state.undoStack.length === 0) return;
    const snap = state.undoStack.pop();
    if (!snap) return;

    const byId = new Map(state.pieces.map((p) => [p.id, p]));
    for (const sp of snap.pieces) {
      const p = byId.get(sp.id);
      if (!p) continue;
      p.x = sp.x;
      p.y = sp.y;
      p.groupId = sp.groupId;
      p.locked = sp.locked;
      p.rotation = sp.rotation || 0;
    }
    const restoredOrder = [];
    for (const id of snap.order) {
      const p = byId.get(id);
      if (p) restoredOrder.push(p);
    }
    if (restoredOrder.length === state.pieces.length) {
      state.pieces = restoredOrder;
    }
    state.placementHistory = snap.placementHistory || [];
    state.activeHint = null;
    updateProgress();
    updateUndoBtn();
    if (state.trayOpen) renderPieceTray();
    playRotateSound();
    scheduleSaveSession();
    requestRender();
    showAppToast('直前の操作を元に戻しました');
  }

  /**
   * 未配置のピース（グループ単位）を盤面の外周へ綺麗に整列させる（色順ソート対応）
   */
  function arrangeUnplacedPieces(sortByColor = false) {
    if (!state.image || state.isCleared || state.isPaused || state.pieces.length === 0) return;

    const beforeSnap = captureUndoSnapshot();
    const visited = new Set();
    const groups = [];
    for (const piece of state.pieces) {
      if (piece.locked || !isPieceVisible(piece) || visited.has(piece.groupId)) continue;
      visited.add(piece.groupId);
      const members = getGroupPieces(piece.groupId);
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const m of members) {
        if (m.x < minX) minX = m.x;
        if (m.y < minY) minY = m.y;
        if (m.x + state.pieceWidth > maxX) maxX = m.x + state.pieceWidth;
        if (m.y + state.pieceHeight > maxY) maxY = m.y + state.pieceHeight;
      }
      groups.push({
        members,
        minX,
        minY,
        width: maxX - minX,
        height: maxY - minY,
        colorMeta: members[0].colorMeta
      });
    }

    if (groups.length === 0) return;

    if (sortByColor) {
      groups.sort((a, b) => compareColorMeta(a.colorMeta, b.colorMeta));
    }

    const b = state.board;
    const margin = Math.max(10, Math.ceil(state.tabDepth) + 6);
    const cellW = state.pieceWidth + Math.max(10, state.tabDepth * 1.1);
    const cellH = state.pieceHeight + Math.max(10, state.tabDepth * 1.1);
    const slots = [];

    const addZoneSlots = (x0, y0, x1, y1) => {
      if (x1 - x0 < state.pieceWidth * 0.7 || y1 - y0 < state.pieceHeight * 0.7) return;
      for (let y = y0; y <= y1 - state.pieceHeight + 1; y += cellH) {
        for (let x = x0; x <= x1 - state.pieceWidth + 1; x += cellW) {
          slots.push({ x, y });
        }
      }
    };

    // 左右・上下の余白スロットを作成
    addZoneSlots(margin, margin, b.x - margin, state.canvasHeight - margin);
    addZoneSlots(b.x + b.width + margin, margin, state.canvasWidth - margin, state.canvasHeight - margin);
    addZoneSlots(b.x, margin, b.x + b.width, b.y - margin);
    addZoneSlots(b.x, b.y + b.height + margin, b.x + b.width, state.canvasHeight - margin);

    // 余白スロットが足りない場合は外周リング上に均等配置
    if (slots.length < groups.length) {
      const needed = groups.length - slots.length;
      const maxX = Math.max(margin, state.canvasWidth - state.pieceWidth - margin);
      const maxY = Math.max(margin, state.canvasHeight - state.pieceHeight - margin);
      for (let i = 0; i < needed; i++) {
        const t = i / Math.max(1, needed);
        if (i % 2 === 0) {
          slots.push({ x: margin + (i % 4 === 0 ? 0 : maxX - margin), y: margin + t * (maxY - margin) });
        } else {
          slots.push({ x: margin + t * (maxX - margin), y: maxY });
        }
      }
    }

    groups.forEach((group, idx) => {
      const slot = slots[idx % slots.length];
      const shiftX = slot.x - group.minX;
      const shiftY = slot.y - group.minY;
      for (const p of group.members) {
        p.x += shiftX;
        p.y += shiftY;
      }
      clampGroupToCanvas(group.members);
    });

    pushUndoSnapshot(beforeSnap);
    playSnapSound(false);
    scheduleSaveSession();
    requestRender();
  }

  // =========================================================================
  // 集中モード・一時停止・完成図プレビュー・ピーストレイ・モバイル回転
  // =========================================================================
  function setFocusMode(enabled) {
    state.focusMode = Boolean(enabled);
    if (appContainer) appContainer.classList.toggle('is-focus-mode', state.focusMode);
    if (focusMiniBar) focusMiniBar.classList.toggle('hidden', !state.focusMode || !state.image);
    if (focusModeBtn) focusModeBtn.classList.toggle('is-active', state.focusMode);
    updateMobileQuickStatus();
    requestAnimationFrame(resizeCanvas);
  }

  function setPaused(paused) {
    if (!state.image || state.isCleared) {
      state.isPaused = false;
      if (pauseOverlay) pauseOverlay.classList.add('hidden');
      return;
    }
    const next = Boolean(paused);
    if (next === state.isPaused) return;
    state.isPaused = next;

    if (state.isPaused) {
      stopTimer();
      saveActiveSessionNow();
      const lockedCount = state.pieces.filter((p) => p.locked).length;
      if (pauseStatsText) {
        pauseStatsText.textContent = `完成: ${lockedCount} / ${state.pieces.length} ／ 経過時間: ${formatTime(state.timer.elapsedSec)}`;
      }
      if (pauseOverlay) pauseOverlay.classList.remove('hidden');
      if (pauseBtn) pauseBtn.classList.add('is-active');
    } else {
      if (pauseOverlay) pauseOverlay.classList.add('hidden');
      if (pauseBtn) pauseBtn.classList.remove('is-active');
      startTimer(state.timer.elapsedSec);
    }
    updateUndoBtn();
  }

  const PREVIEW_MIN_ZOOM = 1;
  const PREVIEW_MAX_ZOOM = 5;
  const previewActivePointers = new Map();
  let previewPinchState = null;

  function resetPreviewZoom() {
    state.previewView.scale = 1;
    state.previewView.x = 0;
    state.previewView.y = 0;
    state.previewView.panning = false;
    state.previewView.pointerId = null;
    previewActivePointers.clear();
    previewPinchState = null;
    applyPreviewTransform();
  }

  function clampPreviewPan() {
    if (!previewViewport || !previewFloatingImg) return;
    const scale = state.previewView.scale;
    if (scale <= 1.001) {
      state.previewView.x = 0;
      state.previewView.y = 0;
      return;
    }
    const vw = previewViewport.clientWidth || 1;
    const vh = previewViewport.clientHeight || 1;
    const natW = previewFloatingImg.naturalWidth || vw;
    const natH = previewFloatingImg.naturalHeight || vh;
    const fitScale = Math.min(vw / natW, vh / natH);
    const baseW = natW * fitScale;
    const baseH = natH * fitScale;
    const maxPanX = Math.max(0, (baseW * scale - vw) / 2 + 24);
    const maxPanY = Math.max(0, (baseH * scale - vh) / 2 + 24);
    state.previewView.x = Math.max(-maxPanX, Math.min(maxPanX, state.previewView.x));
    state.previewView.y = Math.max(-maxPanY, Math.min(maxPanY, state.previewView.y));
  }

  function applyPreviewTransform() {
    const pv = state.previewView;
    clampPreviewPan();
    const isZoomed = state.previewExpanded && pv.scale > 1.01;
    if (previewFloatingImg) {
      previewFloatingImg.style.transform = state.previewExpanded
        ? `translate(${pv.x.toFixed(1)}px, ${pv.y.toFixed(1)}px) scale(${pv.scale.toFixed(3)})`
        : '';
    }
    if (previewFloating) {
      previewFloating.classList.toggle('is-zoomed', isZoomed);
      previewFloating.classList.toggle('is-panning', isZoomed && pv.panning);
    }
    if (previewZoomResetBtn) {
      previewZoomResetBtn.textContent = `${Math.round(pv.scale * 100)}%`;
    }
    if (previewZoomOutBtn) previewZoomOutBtn.disabled = pv.scale <= PREVIEW_MIN_ZOOM + 0.001;
    if (previewZoomInBtn) previewZoomInBtn.disabled = pv.scale >= PREVIEW_MAX_ZOOM - 0.001;
  }

  function zoomPreviewAt(nextScale, clientX = null, clientY = null) {
    if (!state.previewExpanded || !previewViewport) return;
    const prevScale = state.previewView.scale;
    const clamped = Math.max(PREVIEW_MIN_ZOOM, Math.min(PREVIEW_MAX_ZOOM, nextScale));
    if (Math.abs(clamped - prevScale) < 0.0005) return;

    if (clientX !== null && clientY !== null) {
      const rect = previewViewport.getBoundingClientRect();
      const cx = clientX - (rect.left + rect.width / 2);
      const cy = clientY - (rect.top + rect.height / 2);
      const ratio = clamped / prevScale;
      state.previewView.x = cx - (cx - state.previewView.x) * ratio;
      state.previewView.y = cy - (cy - state.previewView.y) * ratio;
    } else {
      const ratio = clamped / prevScale;
      state.previewView.x *= ratio;
      state.previewView.y *= ratio;
    }
    state.previewView.scale = clamped;
    applyPreviewTransform();
  }

  function syncPreviewFloating() {
    if (!previewFloating) return;
    const show = Boolean(state.image && !state.isCleared && !state.isPaused && (state.previewPinned || state.previewPeek));
    if (!show) {
      state.previewExpanded = false;
      resetPreviewZoom();
    }
    previewFloating.classList.toggle('hidden', !show);
    previewFloating.classList.toggle('is-expanded', show && state.previewExpanded);
    if (previewZoomControls) {
      previewZoomControls.classList.toggle('hidden', !(show && state.previewExpanded));
    }
    if (!state.previewExpanded) {
      resetPreviewZoom();
    } else {
      applyPreviewTransform();
    }
    if (previewToggleBtn) previewToggleBtn.classList.toggle('is-active', state.previewPinned);
  }

  function setBoxSelectMode(enabled) {
    state.boxSelectMode = Boolean(enabled);
    if (state.boxSelectMode && state.panLockMode) {
      state.panLockMode = false;
      if (panLockBtn) {
        panLockBtn.classList.remove('is-active');
        panLockBtn.setAttribute('aria-pressed', 'false');
      }
    }
    if (!state.boxSelectMode) {
      state.marquee.active = false;
    }
    if (boxSelectBtn) {
      boxSelectBtn.classList.toggle('is-active', state.boxSelectMode);
    }
    canvas.style.cursor = state.boxSelectMode ? 'crosshair' : state.panLockMode ? 'grab' : 'default';
  }

  function setPanLockMode(enabled) {
    state.panLockMode = Boolean(enabled);
    if (state.panLockMode && state.boxSelectMode) {
      state.boxSelectMode = false;
      if (boxSelectBtn) boxSelectBtn.classList.remove('is-active');
    }
    if (panLockBtn) {
      panLockBtn.classList.toggle('is-active', state.panLockMode);
      panLockBtn.setAttribute('aria-pressed', String(state.panLockMode));
    }
    canvas.style.cursor = state.panLockMode ? 'grab' : state.boxSelectMode ? 'crosshair' : 'default';
  }

  function setTrayOpen(open) {
    state.trayOpen = Boolean(open && state.image && !state.isCleared);
    if (pieceTray) pieceTray.classList.toggle('hidden', !state.trayOpen);
    if (trayToggleBtn) trayToggleBtn.classList.toggle('is-active', state.trayOpen);
    if (state.trayOpen) renderPieceTray();
  }

  function renderPieceTray() {
    if (!pieceTrayList || !state.trayOpen) return;
    pieceTrayList.innerHTML = '';

    const unlockedItems = state.pieces.filter((p) => !p.locked);
    // ロック済みになったIDは仮置き集合から整理
    for (const pid of Array.from(state.pinnedPieceIds)) {
      if (!unlockedItems.some((p) => p.id === pid)) {
        state.pinnedPieceIds.delete(pid);
      }
    }
    if (trayPinnedCount) trayPinnedCount.textContent = String(state.pinnedPieceIds.size);

    let items = unlockedItems;
    if (state.trayFilter === 'edge') {
      items = items.filter((p) => p.isEdge);
    } else if (state.trayFilter === 'color') {
      items = [...items].sort((a, b) => compareColorMeta(a.colorMeta, b.colorMeta));
    } else if (state.trayFilter === 'pinned') {
      items = items.filter((p) => state.pinnedPieceIds.has(p.id));
    }

    if (trayCountText) trayCountText.textContent = `(${items.length})`;

    if (items.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'piece-tray-empty';
      empty.textContent =
        state.trayFilter === 'pinned'
          ? '仮置きしたピースはありません（各ピースの☆で仕分けできます）'
          : '表示できる未配置ピースはありません';
      pieceTrayList.appendChild(empty);
      return;
    }

    for (const piece of items) {
      const wrap = document.createElement('div');
      wrap.className = 'tray-piece-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tray-piece-btn';
      btn.title = 'クリックして盤面の近くへ呼び出す';

      const thumbCanvas = document.createElement('canvas');
      const maxDim = 52;
      const rot = piece.rotation || 0;
      const isQuarterTurn = rot === 90 || rot === 270;
      const srcW = isQuarterTurn ? piece.offHeight : piece.offWidth;
      const srcH = isQuarterTurn ? piece.offWidth : piece.offHeight;
      const scale = Math.min(maxDim / Math.max(1, srcW), maxDim / Math.max(1, srcH));
      const tw = Math.max(1, Math.round(srcW * scale));
      const th = Math.max(1, Math.round(srcH * scale));
      const drawW = piece.offWidth * scale;
      const drawH = piece.offHeight * scale;
      thumbCanvas.width = tw;
      thumbCanvas.height = th;
      const tCtx = thumbCanvas.getContext('2d');
      tCtx.translate(tw / 2, th / 2);
      if (rot) tCtx.rotate((rot * Math.PI) / 180);
      tCtx.drawImage(piece.canvas, -drawW / 2, -drawH / 2, drawW, drawH);
      btn.appendChild(thumbCanvas);

      if (piece.isEdge) {
        const dot = document.createElement('span');
        dot.className = 'tray-piece-edge-dot';
        dot.title = '枠ピース';
        btn.appendChild(dot);
      }

      btn.addEventListener('click', () => focusPieceFromTray(piece));

      const isPinned = state.pinnedPieceIds.has(piece.id);
      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = `tray-pin-btn${isPinned ? ' is-pinned' : ''}`;
      pinBtn.textContent = isPinned ? '★' : '☆';
      pinBtn.title = isPinned ? '仮置きから外す' : '仮置き（一時仕分け）に追加';
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.pinnedPieceIds.has(piece.id)) {
          state.pinnedPieceIds.delete(piece.id);
        } else {
          state.pinnedPieceIds.add(piece.id);
        }
        scheduleSaveSession();
        renderPieceTray();
      });

      wrap.appendChild(btn);
      wrap.appendChild(pinBtn);
      pieceTrayList.appendChild(wrap);
    }
  }

  function focusPieceFromTray(piece) {
    if (!piece || piece.locked || state.isCleared || state.isPaused) return;
    ensureAudioContext();
    pushUndoSnapshot(captureUndoSnapshot());

    if (state.edgeOnly && !isPieceVisible(piece)) {
      state.edgeOnly = false;
      edgeOnlyToggle.checked = false;
    }

    const group = getGroupPieces(piece.groupId);
    state.selectedGroupId = piece.groupId;

    // 現在のビューポート中央付近へグループを引き寄せる
    const viewCenter = screenToWorld(state.canvasWidth / 2, state.canvasHeight * 0.44);
    const shiftX = viewCenter.x - (piece.x + state.pieceWidth / 2);
    const shiftY = viewCenter.y - (piece.y + state.pieceHeight / 2);
    for (const p of group) {
      p.x += shiftX;
      p.y += shiftY;
    }
    clampGroupToCanvas(group);
    bringGroupToFront(group);
    triggerSnapFlash(group);
    playSnapSound(false);
    scheduleSaveSession();
    requestRender();
  }

  function rotateSelectedGroup() {
    if (!state.rotationMode || !state.image || state.isCleared || state.isPaused) return;
    let group = null;
    if (state.selectedGroupId !== null) {
      const candidate = getGroupPieces(state.selectedGroupId).filter((p) => !p.locked && isPieceVisible(p));
      if (candidate.length > 0) group = candidate;
    }
    if (!group) {
      // 最前面の未ロックピースをフォールバック対象にする
      for (let i = state.pieces.length - 1; i >= 0; i--) {
        const p = state.pieces[i];
        if (!p.locked && isPieceVisible(p)) {
          group = getGroupPieces(p.groupId);
          state.selectedGroupId = p.groupId;
          break;
        }
      }
    }
    if (group && group.length > 0) {
      rotateGroup90(group);
    }
  }

  /**
   * 1ピース・ヒント：通常時は未配置ピース1つと正解位置を、枠なし時は隣り合う未結合ペア2つを金色に光らせる
   */
  function triggerHint() {
    if (!state.image || state.isCleared || state.isPaused || state.pieces.length === 0) return;

    const candidates = state.pieces.filter((p) => !p.locked && isPieceVisible(p));
    if (candidates.length === 0) return;

    if (state.freeMode) {
      const pairs = [];
      for (const p of candidates) {
        for (const nb of getPieceNeighbors(p)) {
          if (nb && !nb.locked && nb.groupId !== p.groupId && isPieceVisible(nb)) {
            pairs.push([p, nb]);
          }
        }
      }
      if (pairs.length === 0) return;
      const [p1, p2] = pairs[Math.floor(Math.random() * pairs.length)];
      state.sessionStats.usedHint = true;
      state.selectedGroupId = p1.groupId;
      bringGroupToFront(getGroupPieces(p2.groupId));
      bringGroupToFront(getGroupPieces(p1.groupId));
      state.activeHint = {
        piece: p1,
        partner: p2,
        startTime: performance.now(),
        duration: 3000
      };
      playSnapSound(false);
      scheduleSaveSession();
      requestRender();
      return;
    }

    // すでにロック済みのピースに隣接するピースがあれば優先して選ぶ
    const adjacentToLocked = candidates.filter((p) =>
      getPieceNeighbors(p).some((nb) => nb.locked)
    );
    const pool = adjacentToLocked.length > 0 ? adjacentToLocked : candidates;
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    state.sessionStats.usedHint = true;
    state.selectedGroupId = chosen.groupId;
    bringGroupToFront(getGroupPieces(chosen.groupId));
    state.activeHint = {
      piece: chosen,
      partner: null,
      startTime: performance.now(),
      duration: 2800
    };
    playSnapSound(false);
    scheduleSaveSession();
    requestRender();
  }

  /**
   * グループを時計回りに90度回転させる（回転モード時）
   */
  function rotateGroup90(groupPieces) {
    if (!state.rotationMode || state.isCleared || groupPieces.length === 0) return;
    if (groupPieces.some((p) => p.locked)) return;

    pushUndoSnapshot(captureUndoSnapshot());
    let sumCx = 0;
    let sumCy = 0;
    const halfW = state.pieceWidth / 2;
    const halfH = state.pieceHeight / 2;

    for (const p of groupPieces) {
      sumCx += p.x + halfW;
      sumCy += p.y + halfH;
    }
    const gcx = sumCx / groupPieces.length;
    const gcy = sumCy / groupPieces.length;

    for (const p of groupPieces) {
      const cx = p.x + halfW;
      const cy = p.y + halfH;
      const newCx = gcx - (cy - gcy);
      const newCy = gcy + (cx - gcx);
      p.x = newCx - halfW;
      p.y = newCy - halfH;
      p.rotation = ((p.rotation || 0) + 90) % 360;
    }

    bringGroupToFront(groupPieces);
    clampGroupToCanvas(groupPieces);
    playRotateSound();
    triggerHaptic(8);
    handleSnapAfterDrop(groupPieces);
    if (state.trayOpen) renderPieceTray();
    scheduleSaveSession();
    requestRender();
  }

  /**
   * 各ピースを盤面の外側エリア優先（余白が狭い場合は画面全体）にランダム配置する
   */
  function scatterPieces() {
    const margin = Math.max(8, Math.ceil(state.tabDepth) + 4);
    const maxX = Math.max(margin, state.canvasWidth - state.pieceWidth - margin);
    const maxY = Math.max(margin, state.canvasHeight - state.pieceHeight - margin);

    const b = state.board;
    const zones = [];

    // 左余白ゾーン
    if (b.x - state.pieceWidth - margin * 2 > 10) {
      zones.push({
        xMin: margin,
        xMax: b.x - state.pieceWidth - margin,
        yMin: margin,
        yMax: maxY
      });
    }
    // 右余白ゾーン
    const rightStart = b.x + b.width + margin;
    if (maxX - rightStart > 10) {
      zones.push({
        xMin: rightStart,
        xMax: maxX,
        yMin: margin,
        yMax: maxY
      });
    }
    // 上余白ゾーン
    if (b.y - state.pieceHeight - margin * 2 > 10) {
      zones.push({
        xMin: margin,
        xMax: maxX,
        yMin: margin,
        yMax: b.y - state.pieceHeight - margin
      });
    }
    // 下余白ゾーン
    const bottomStart = b.y + b.height + margin;
    if (maxY - bottomStart > 10) {
      zones.push({
        xMin: margin,
        xMax: maxX,
        yMin: bottomStart,
        yMax: maxY
      });
    }

    for (const piece of state.pieces) {
      if (zones.length > 0) {
        const zone = zones[Math.floor(Math.random() * zones.length)];
        piece.x = randomRange(zone.xMin, zone.xMax);
        piece.y = randomRange(zone.yMin, zone.yMax);
      } else {
        // 画面が狭く外周ゾーンが確保できない場合はキャンバス全体へ散らす
        piece.x = randomRange(margin, maxX);
        piece.y = randomRange(margin, maxY);
      }
      clampGroupToCanvas([piece]);
    }
  }

  // =========================================================================
  // グループ管理・境界クランプ・表示フィルター
  // =========================================================================
  function getGroupPieces(groupId) {
    return state.pieces.filter((p) => p.groupId === groupId);
  }

  /**
   * 「枠のみ」フィルターON時にピースを表示・操作対象とするか判定
   */
  function isPieceVisible(piece) {
    if (!state.edgeOnly) return true;
    if (piece.locked) return true;
    if (piece.isEdge) return true;
    // 同じグループに枠ピースが含まれていれば一緒に表示する
    return state.pieces.some((p) => p.groupId === piece.groupId && p.isEdge);
  }

  /**
   * グループ全体がキャンバスの外へ見失われないよう境界クランプを行う
   */
  function clampGroupToCanvas(groupPieces) {
    if (groupPieces.length === 0) return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const p of groupPieces) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x + state.pieceWidth > maxX) maxX = p.x + state.pieceWidth;
      if (p.y + state.pieceHeight > maxY) maxY = p.y + state.pieceHeight;
    }

    const padMargin = 6;
    let shiftX = 0;
    let shiftY = 0;

    // グループ幅がキャンバス幅より小さい場合は全体が収まるように制限
    if (maxX - minX <= state.canvasWidth - padMargin * 2) {
      if (minX < padMargin) shiftX = padMargin - minX;
      else if (maxX > state.canvasWidth - padMargin) shiftX = state.canvasWidth - padMargin - maxX;
    } else {
      // キャンバスより大きい場合でも掴める領域を必ず残す
      const keepVisible = Math.min(state.pieceWidth, 40);
      if (maxX < keepVisible) shiftX = keepVisible - maxX;
      else if (minX > state.canvasWidth - keepVisible) shiftX = state.canvasWidth - keepVisible - minX;
    }

    if (maxY - minY <= state.canvasHeight - padMargin * 2) {
      if (minY < padMargin) shiftY = padMargin - minY;
      else if (maxY > state.canvasHeight - padMargin) shiftY = state.canvasHeight - padMargin - maxY;
    } else {
      const keepVisible = Math.min(state.pieceHeight, 40);
      if (maxY < keepVisible) shiftY = keepVisible - maxY;
      else if (minY > state.canvasHeight - keepVisible) shiftY = state.canvasHeight - keepVisible - minY;
    }

    if (shiftX !== 0 || shiftY !== 0) {
      for (const p of groupPieces) {
        p.x += shiftX;
        p.y += shiftY;
      }
    }
  }

  function clampAllGroupsToCanvas() {
    const visitedGroups = new Set();
    for (const piece of state.pieces) {
      if (piece.locked || visitedGroups.has(piece.groupId)) continue;
      visitedGroups.add(piece.groupId);
      clampGroupToCanvas(getGroupPieces(piece.groupId));
    }
  }

  // 指定グループを最前面（配列末尾）へ移動
  function bringGroupToFront(groupPieces) {
    const groupSet = new Set(groupPieces);
    const others = state.pieces.filter((p) => !groupSet.has(p));
    state.pieces = [...others, ...groupPieces];
  }

  // ロックされたピースを配列の先頭側（未ロックピースの背面）へ移動
  function moveLockedPiecesToBack() {
    const locked = state.pieces.filter((p) => p.locked);
    const unlocked = state.pieces.filter((p) => !p.locked);
    state.pieces = [...locked, ...unlocked];
  }

  // =========================================================================
  // パズル領域の拡大縮小・パン制御
  // =========================================================================
  const activePointers = new Map();
  let pinchState = null;

  function updateZoomUi() {
    const pct = Math.round(state.view.scale * 100);
    zoomResetBtn.textContent = `${pct}%`;
    zoomOutBtn.disabled = state.view.scale <= MIN_ZOOM + 0.001;
    zoomInBtn.disabled = state.view.scale >= MAX_ZOOM - 0.001;
  }

  function clampViewOffset() {
    const w = state.canvasWidth;
    const h = state.canvasHeight;
    if (w <= 0 || h <= 0) return;

    const scaledW = w * state.view.scale;
    const scaledH = h * state.view.scale;
    const margin = 80;

    const minX = margin - scaledW;
    const maxX = w - margin;
    const minY = margin - scaledH;
    const maxY = h - margin;

    state.view.offsetX = Math.max(minX, Math.min(maxX, state.view.offsetX));
    state.view.offsetY = Math.max(minY, Math.min(maxY, state.view.offsetY));
  }

  function zoomAtScreenPoint(nextScale, screenX, screenY) {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextScale));
    const prevScale = state.view.scale;
    if (Math.abs(clamped - prevScale) < 0.0001) return;

    const worldX = (screenX - state.view.offsetX) / prevScale;
    const worldY = (screenY - state.view.offsetY) / prevScale;

    state.view.scale = clamped;
    state.view.offsetX = screenX - worldX * clamped;
    state.view.offsetY = screenY - worldY * clamped;
    clampViewOffset();
    updateZoomUi();
    requestRender();
  }

  function zoomByFactor(factor) {
    if (!state.image) return;
    zoomAtScreenPoint(state.view.scale * factor, state.canvasWidth / 2, state.canvasHeight / 2);
  }

  function resetView() {
    state.view.scale = 1;
    state.view.offsetX = 0;
    state.view.offsetY = 0;
    state.view.panning = false;
    state.view.panPointerId = null;
    updateZoomUi();
    requestRender();
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - state.view.offsetX) / state.view.scale,
      y: (sy - state.view.offsetY) / state.view.scale
    };
  }

  // =========================================================================
  // ヒット判定 & ドラッグ＆ドロップ（Pointer Events API）
  // =========================================================================
  function getScreenPointerPos(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  function getPointerPos(event) {
    const screen = getScreenPointerPos(event);
    return screenToWorld(screen.x, screen.y);
  }

  function isPointInPiece(piece, x, y) {
    let lx = x;
    let ly = y;
    if (piece.rotation) {
      const cx = piece.x + state.pieceWidth / 2;
      const cy = piece.y + state.pieceHeight / 2;
      const rad = (-piece.rotation * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const dx = x - cx;
      const dy = y - cy;
      lx = cx + dx * cos - dy * sin;
      ly = cy + dx * sin + dy * cos;
    }

    // まずタブを含めたバウンディングボックスで高速に除外
    if (
      lx < piece.x - state.pad ||
      lx > piece.x + state.pieceWidth + state.pad ||
      ly < piece.y - state.pad ||
      ly > piece.y + state.pieceHeight + state.pad
    ) {
      return false;
    }
    // 正確なピース形状のパス内判定
    buildPiecePath(hitCtx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth, piece);
    return hitCtx.isPointInPath(lx, ly);
  }

  function findTopPieceAt(x, y) {
    for (let i = state.pieces.length - 1; i >= 0; i--) {
      const piece = state.pieces[i];
      if (piece.locked || !isPieceVisible(piece)) continue;
      if (isPointInPiece(piece, x, y)) {
        return piece;
      }
    }
    return null;
  }

  function onWheelZoom(event) {
    if (!state.image) return;
    event.preventDefault();
    const screen = getScreenPointerPos(event);
    const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12;
    zoomAtScreenPoint(state.view.scale * factor, screen.x, screen.y);
  }

  function onPointerDown(event) {
    if (!state.image || state.pieces.length === 0 || state.isPaused || (state.timelapse && state.timelapse.active)) return;
    if (event.pointerType === 'mouse' && event.button !== 0 && event.button !== 1 && event.button !== 2) return;

    ensureAudioContext();
    const screen = getScreenPointerPos(event);
    const pos = screenToWorld(screen.x, screen.y);

    // 回転モード時の右クリックで対象グループを90°回転
    if (event.pointerType === 'mouse' && event.button === 2) {
      if (state.rotationMode && !state.isCleared) {
        const rightPiece = findTopPieceAt(pos.x, pos.y);
        if (rightPiece) {
          rotateGroup90(getGroupPieces(rightPiece.groupId));
        }
      }
      return;
    }

    activePointers.set(event.pointerId, screen);

    // 2本指ピンチズーム開始
    if (activePointers.size === 2) {
      if (state.drag.active) {
        state.drag.active = false;
        state.drag.pointerId = null;
        state.drag.groupPieces = [];
      }
      state.view.panning = false;
      state.view.panPointerId = null;

      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchState = {
        lastDist: Math.max(1, dist),
        lastMidX: (pts[0].x + pts[1].x) / 2,
        lastMidY: (pts[0].y + pts[1].y) / 2
      };
      canvas.setPointerCapture(event.pointerId);
      return;
    }

    const isMiddleClick = event.pointerType === 'mouse' && event.button === 1;

    // 視点移動専用モードON（または中クリック）のときは常に背景パン移動
    if (isMiddleClick || state.panLockMode) {
      state.view.panning = true;
      state.view.panPointerId = event.pointerId;
      state.view.panLastX = screen.x;
      state.view.panLastY = screen.y;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
      return;
    }

    // 範囲選択モードON、またはShift+左ドラッグで複数ピース矩形選択
    if (!state.isCleared && (state.boxSelectMode || event.shiftKey)) {
      const hitSelected = findTopPieceAt(pos.x, pos.y);
      // 範囲選択モードONでも、既に複数選択済みのピースを掴んだ場合はそのまままとめて移動する
      if (!(hitSelected && state.multiSelectedIds.has(hitSelected.id) && !event.shiftKey)) {
        state.marquee.active = true;
        state.marquee.pointerId = event.pointerId;
        state.marquee.startX = pos.x;
        state.marquee.startY = pos.y;
        state.marquee.currentX = pos.x;
        state.marquee.currentY = pos.y;
        canvas.setPointerCapture(event.pointerId);
        canvas.style.cursor = 'crosshair';
        requestRender();
        return;
      }
    }

    const targetPiece = !state.isCleared ? findTopPieceAt(pos.x, pos.y) : null;

    if (!targetPiece) {
      // 背景クリックで複数選択を解除しつつパン移動
      if (state.multiSelectedIds.size > 0) {
        state.multiSelectedIds.clear();
        requestRender();
      }
      state.view.panning = true;
      state.view.panPointerId = event.pointerId;
      state.view.panLastX = screen.x;
      state.view.panLastY = screen.y;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
      return;
    }

    let dragPieces;
    let isMultiMove = false;
    if (state.multiSelectedIds.size > 0 && state.multiSelectedIds.has(targetPiece.id)) {
      dragPieces = state.pieces.filter((p) => !p.locked && state.multiSelectedIds.has(p.id));
      const distinctGroups = new Set(dragPieces.map((p) => p.groupId));
      isMultiMove = distinctGroups.size > 1;
    } else {
      if (state.multiSelectedIds.size > 0) {
        state.multiSelectedIds.clear();
      }
      dragPieces = getGroupPieces(targetPiece.groupId);
    }

    const dragSnapshot = captureUndoSnapshot();
    state.selectedGroupId = targetPiece.groupId;
    bringGroupToFront(dragPieces);

    state.drag.active = true;
    state.drag.isMultiMove = isMultiMove;
    state.drag.pointerId = event.pointerId;
    state.drag.groupPieces = dragPieces;
    state.drag.startScreenX = screen.x;
    state.drag.startScreenY = screen.y;
    state.drag.moved = false;
    state.drag.lastX = pos.x;
    state.drag.lastY = pos.y;
    state.drag.startSnapshot = dragSnapshot;

    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = 'grabbing';
    requestRender();
  }

  function onPointerMove(event) {
    const screen = getScreenPointerPos(event);
    if (activePointers.has(event.pointerId)) {
      activePointers.set(event.pointerId, screen);
    }

    // ピンチズーム＆2本指パン中
    if (pinchState && activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      const dist = Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;

      state.view.offsetX += midX - pinchState.lastMidX;
      state.view.offsetY += midY - pinchState.lastMidY;

      const factor = dist / pinchState.lastDist;
      pinchState.lastDist = dist;
      pinchState.lastMidX = midX;
      pinchState.lastMidY = midY;

      zoomAtScreenPoint(state.view.scale * factor, midX, midY);
      return;
    }

    // 範囲選択矩形ドラッグ中
    if (state.marquee.active && event.pointerId === state.marquee.pointerId) {
      const pos = screenToWorld(screen.x, screen.y);
      state.marquee.currentX = pos.x;
      state.marquee.currentY = pos.y;
      requestRender();
      return;
    }

    // 背景パン移動中
    if (state.view.panning && event.pointerId === state.view.panPointerId) {
      state.view.offsetX += screen.x - state.view.panLastX;
      state.view.offsetY += screen.y - state.view.panLastY;
      state.view.panLastX = screen.x;
      state.view.panLastY = screen.y;
      clampViewOffset();
      requestRender();
      return;
    }

    const pos = screenToWorld(screen.x, screen.y);

    if (!state.drag.active) {
      // ホバー時のカーソル変更＆Rキー回転用にホバー対象を記録
      if (state.panLockMode) {
        state.hoverPiece = null;
        canvas.style.cursor = 'grab';
      } else if (state.boxSelectMode) {
        const hoverPiece = !state.isCleared ? findTopPieceAt(pos.x, pos.y) : null;
        state.hoverPiece = hoverPiece;
        canvas.style.cursor = hoverPiece && state.multiSelectedIds.has(hoverPiece.id) ? 'grab' : 'crosshair';
      } else if (!state.isCleared && state.pieces.length > 0) {
        const hoverPiece = findTopPieceAt(pos.x, pos.y);
        state.hoverPiece = hoverPiece;
        canvas.style.cursor = hoverPiece ? 'grab' : state.view.scale !== 1 ? 'move' : 'default';
      } else if (state.image && state.view.scale !== 1) {
        state.hoverPiece = null;
        canvas.style.cursor = 'move';
      }
      return;
    }

    if (event.pointerId !== state.drag.pointerId) return;

    if (!state.drag.moved && Math.hypot(screen.x - state.drag.startScreenX, screen.y - state.drag.startScreenY) > 5) {
      state.drag.moved = true;
    }

    const dx = pos.x - state.drag.lastX;
    const dy = pos.y - state.drag.lastY;
    state.drag.lastX = pos.x;
    state.drag.lastY = pos.y;

    for (const piece of state.drag.groupPieces) {
      piece.x += dx;
      piece.y += dy;
    }

    clampGroupToCanvas(state.drag.groupPieces);
    requestRender();
  }

  function onPointerUpOrCancel(event) {
    activePointers.delete(event.pointerId);
    if (activePointers.size < 2) {
      pinchState = null;
    }

    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (state.marquee.active && event.pointerId === state.marquee.pointerId) {
      const minX = Math.min(state.marquee.startX, state.marquee.currentX);
      const maxX = Math.max(state.marquee.startX, state.marquee.currentX);
      const minY = Math.min(state.marquee.startY, state.marquee.currentY);
      const maxY = Math.max(state.marquee.startY, state.marquee.currentY);
      state.marquee.active = false;
      state.marquee.pointerId = null;

      state.multiSelectedIds.clear();
      if (maxX - minX > 6 || maxY - minY > 6) {
        const hitGroupIds = new Set();
        for (const p of state.pieces) {
          if (p.locked || !isPieceVisible(p)) continue;
          const cx = p.x + state.pieceWidth / 2;
          const cy = p.y + state.pieceHeight / 2;
          if (cx >= minX && cx <= maxX && cy >= minY && cy <= maxY) {
            hitGroupIds.add(p.groupId);
          }
        }
        for (const p of state.pieces) {
          if (!p.locked && hitGroupIds.has(p.groupId)) {
            state.multiSelectedIds.add(p.id);
          }
        }
        if (state.multiSelectedIds.size > 0) {
          showAppToast(`${state.multiSelectedIds.size}ピースを選択中（ドラッグでまとめて移動・背景タップで解除）`);
        }
      }
      canvas.style.cursor = state.boxSelectMode ? 'crosshair' : 'default';
      requestRender();
      return;
    }

    if (state.view.panning && event.pointerId === state.view.panPointerId) {
      state.view.panning = false;
      state.view.panPointerId = null;
      canvas.style.cursor = state.panLockMode ? 'grab' : state.view.scale !== 1 ? 'move' : 'default';
      return;
    }

    if (!state.drag.active || event.pointerId !== state.drag.pointerId) return;

    const droppedGroup = state.drag.groupPieces;
    const isMultiMove = Boolean(state.drag.isMultiMove);
    const wasTap = !state.drag.moved;
    const startSnapshot = state.drag.startSnapshot;
    state.drag.active = false;
    state.drag.isMultiMove = false;
    state.drag.pointerId = null;
    state.drag.groupPieces = [];
    state.drag.startSnapshot = null;
    canvas.style.cursor = state.boxSelectMode ? 'crosshair' : 'default';

    // 複数グループの一括移動（退避）
    if (isMultiMove) {
      if (!wasTap && startSnapshot) {
        pushUndoSnapshot(startSnapshot);
        clampAllGroupsToCanvas();
        scheduleSaveSession();
      }
      requestRender();
      return;
    }

    // 回転モード時は移動なしの短タップ／クリックでも90°回転
    if (state.rotationMode && wasTap && event.type === 'pointerup') {
      rotateGroup90(droppedGroup);
      return;
    }

    if (!wasTap && startSnapshot) {
      pushUndoSnapshot(startSnapshot);
    }

    handleSnapAfterDrop(droppedGroup);
    scheduleSaveSession();
    requestRender();
  }

  // =========================================================================
  // スナップ（盤面吸着 & 隣接ピース合体）・コンボ演出・クリア判定
  // =========================================================================
  function registerSnapCombo(pieces) {
    const now = performance.now();
    if (now - state.combo.lastSnapTime <= 4500) {
      state.combo.count += 1;
    } else {
      state.combo.count = 1;
    }
    state.combo.lastSnapTime = now;

    if (state.combo.count >= 2 && pieces && pieces.length > 0) {
      let sx = 0;
      let sy = 0;
      for (const p of pieces) {
        sx += p.x + state.pieceWidth / 2;
        sy += p.y + state.pieceHeight / 2;
      }
      state.combo.popups.push({
        x: sx / pieces.length,
        y: sy / pieces.length - state.pieceHeight * 0.35,
        count: state.combo.count,
        startTime: now,
        duration: 1150
      });
    }
    return state.combo.count;
  }

  function triggerSnapFlash(pieces, comboCount = 0) {
    const now = performance.now();
    const isMasterGold = isAllAchievementsUnlocked() && state.profile.goldSnapEffect !== false;
    const isComboGold = comboCount >= 2;
    const useGoldSnap = isMasterGold || isComboGold;
    for (const p of pieces) {
      state.snapFlashes.push({
        piece: p,
        startTime: now,
        duration: useGoldSnap ? 420 + Math.min(220, comboCount * 30) : 280,
        gold: useGoldSnap
      });
      if (useGoldSnap) {
        const cx = p.x + state.pieceWidth / 2;
        const cy = p.y + state.pieceHeight / 2;
        const baseCount = pieces.length > 4 ? 4 : isMasterGold ? 12 : 6;
        const count = Math.min(18, baseCount + (comboCount >= 2 ? Math.min(6, comboCount) : 0));
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 28 + Math.random() * 68;
          state.snapParticles.push({
            x: cx + (Math.random() - 0.5) * state.pieceWidth * 0.7,
            y: cy + (Math.random() - 0.5) * state.pieceHeight * 0.7,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 18,
            size: 3 + Math.random() * 4.5,
            phase: Math.random() * Math.PI * 2,
            startTime: now,
            duration: 520 + Math.random() * 340
          });
        }
      }
    }
  }

  function lockGroupToBoard(groupPieces) {
    const newlyLockedIds = [];
    for (const p of groupPieces) {
      if (!p.locked) newlyLockedIds.push(p.id);
      p.x = p.targetX;
      p.y = p.targetY;
      p.rotation = 0;
      p.locked = true;
      state.pinnedPieceIds.delete(p.id);
      state.multiSelectedIds.delete(p.id);
    }
    if (newlyLockedIds.length > 0) {
      state.placementHistory.push({
        ids: newlyLockedIds,
        elapsedSec: state.timer.elapsedSec
      });
      let firstTimeCount = 0;
      for (const id of newlyLockedIds) {
        if (!state.countedLockedIds.has(id)) {
          state.countedLockedIds.add(id);
          firstTimeCount++;
        }
      }
      if (firstTimeCount > 0) {
        state.profile.totalPiecesPlaced = (state.profile.totalPiecesPlaced || 0) + firstTimeCount;
        savePlayerProfile();
      }
    }
    if (groupPieces.some((p) => p.groupId === state.selectedGroupId)) {
      state.selectedGroupId = null;
    }
    moveLockedPiecesToBack();
    const comboCount = registerSnapCombo(groupPieces);
    triggerSnapFlash(groupPieces, comboCount);
    playSnapSound(true, false, comboCount);
    triggerHaptic(14);
    updateProgress();
    if (state.trayOpen) renderPieceTray();
    checkClear();
  }

  function handleSnapAfterDrop(groupPieces) {
    if (groupPieces.length === 0) return;

    const snapThreshold = Math.max(MIN_SNAP_PX, Math.min(state.pieceWidth, state.pieceHeight) * SNAP_RATIO);

    // 1. 盤面上の正解位置への吸着チェック（枠なしモード時は無効・向きが0°のときのみ吸着）
    const leader = groupPieces[0];
    if (!state.freeMode && (leader.rotation || 0) === 0) {
      const distToBoard = Math.hypot(leader.x - leader.targetX, leader.y - leader.targetY);
      if (distToBoard <= snapThreshold) {
        lockGroupToBoard(groupPieces);
        return;
      }
    }

    // 2. 隣接する別グループとの合体チェック（全形状・連鎖合体・回転一致も考慮）
    let currentGroupId = leader.groupId;
    let currentGroup = groupPieces;
    let mergedAny = false;
    let becameLocked = false;

    let foundMerge = true;
    while (foundMerge) {
      foundMerge = false;

      for (const piece of currentGroup) {
        const pieceRot = piece.rotation || 0;
        const rad = (pieceRot * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);

        for (const neighbor of getPieceNeighbors(piece)) {
          if (!neighbor || neighbor.groupId === currentGroupId) continue;
          if (!isPieceVisible(neighbor)) continue;
          if ((neighbor.rotation || 0) !== pieceRot) continue;

          // neighbor の現在位置から見た piece の理想位置（全形状・回転対応）
          const baseDx = piece.targetX - neighbor.targetX;
          const baseDy = piece.targetY - neighbor.targetY;
          const rotDx = baseDx * cos - baseDy * sin;
          const rotDy = baseDx * sin + baseDy * cos;
          const expectedX = neighbor.x + rotDx;
          const expectedY = neighbor.y + rotDy;
          const dist = Math.hypot(piece.x - expectedX, piece.y - expectedY);

          if (dist <= snapThreshold) {
            const shiftX = expectedX - piece.x;
            const shiftY = expectedY - piece.y;

            for (const p of currentGroup) {
              p.x += shiftX;
              p.y += shiftY;
            }

            if (neighbor.locked && !state.freeMode) {
              // 既にロック済みのピースに吸着した場合はそのまま盤面確定
              becameLocked = true;
              mergedAny = true;
              lockGroupToBoard(currentGroup);
              return;
            } else {
              // 未ロック同士の合体：グループIDを統一
              const targetGroupId = neighbor.groupId;
              for (const p of currentGroup) {
                p.groupId = targetGroupId;
              }
              currentGroupId = targetGroupId;
              state.selectedGroupId = targetGroupId;
              currentGroup = getGroupPieces(currentGroupId);
              bringGroupToFront(currentGroup);
              clampGroupToCanvas(currentGroup);
              mergedAny = true;
              foundMerge = true;
              break;
            }
          }
        }
        if (foundMerge) break;
      }
    }

    if (mergedAny && !becameLocked) {
      // 全ピースが1つのグループに完成したら盤面中央へ自動吸着してクリア（枠なしモード時は回転角を問わず完成）
      if (
        currentGroup.length === state.pieces.length &&
        (state.freeMode || (currentGroup[0].rotation || 0) === 0)
      ) {
        lockGroupToBoard(currentGroup);
      } else {
        const comboCount = registerSnapCombo(currentGroup);
        triggerSnapFlash(currentGroup, comboCount);
        playSnapSound(false, false, comboCount);
        triggerHaptic([12, 22, 16]);
        if (state.freeMode) updateProgress();
      }
    }
  }

  // 完成時の金継ぎフラッシュ＆金箔舞い散りアニメーションを開始
  function startClearKintsugiAnimation() {
    const flakes = [];
    const b = state.board;
    for (let i = 0; i < 64; i++) {
      flakes.push({
        x: b.x - 40 + Math.random() * (b.width + 80),
        y: b.y - 30 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 42,
        vy: 55 + Math.random() * 95,
        size: 4 + Math.random() * 7,
        phase: Math.random() * Math.PI * 2,
        spin: 3 + Math.random() * 5,
        alpha: 0.75 + Math.random() * 0.25
      });
    }
    state.clearAnimation = {
      startTime: performance.now(),
      seamDuration: 1500,
      totalDuration: 3600,
      flakes
    };
  }

  function checkClear() {
    if (state.isCleared || state.pieces.length === 0) return;
    const allLocked = state.pieces.every((p) => p.locked);
    if (!allLocked) return;

    state.isCleared = true;
    state.activeHint = null;
    state.previewPeek = false;
    setTrayOpen(false);
    syncPreviewFloating();
    stopTimer();
    clearActiveSession();
    playTools.classList.add('hidden');

    // 枠のみフィルターがONだった場合は完成図が綺麗に見えるよう解除
    if (state.edgeOnly) {
      state.edgeOnly = false;
      edgeOnlyToggle.checked = false;
    }

    // デイリーお題の達成チェック＆戦績統計の更新
    const dailyInfo = evaluateDailyClear();
    recordStatsOnClear(state.rows, state.cols, state.timer.elapsedSec, dailyInfo);
    state.undoStack = [];
    updateUndoBtn();

    clearPieces.textContent = String(state.pieces.length);
    clearTime.textContent = formatTime(state.timer.elapsedSec);
    updateClearRecordDisplay(recordClearForCurrentImage(state.rows, state.cols, state.timer.elapsedSec));
    const expResult = awardPuzzleClearExp(state.rows, state.cols, dailyInfo);
    updateClearExpDisplay(expResult);
    evaluateAchievementsOnClear(state.rows, state.cols, state.timer.elapsedSec);

    const currentEntry = state.savedImages.find((item) => item.id === state.currentImageId);
    state.lastClearSummary = {
      imageName: currentEntry ? currentEntry.name : 'ツギノマ作品',
      rows: state.rows,
      cols: state.cols,
      pieces: state.pieces.length,
      shapeName: getShapeMeta(state.shapeType).name,
      elapsedSec: state.timer.elapsedSec,
      diff: expResult.diff,
      level: state.profile.level,
      rankTitle: getRankTitleForLevel(state.profile.level)
    };

    startClearKintsugiAnimation();
    playClearFanfare();
    triggerHaptic([20, 45, 25, 45, 60]);

    // 金継ぎフラッシュと金箔演出を鑑賞できるようわずかに待ってからモーダルを表示
    setTimeout(() => {
      if (!state.isCleared) return;
      clearOverlay.classList.remove('hidden');
      if (expResult.leveledUp) {
        showLevelUpEffect(expResult);
      }
    }, 900);

    requestRender();
  }

  // =========================================================================
  // クリア後タイムラプス再生 & 記念シェア画像出力
  // =========================================================================
  function startTimelapseReplay() {
    if (!state.image || !state.isCleared || state.pieces.length === 0) return;

    let steps = state.placementHistory.filter((s) => Array.isArray(s.ids) && s.ids.length > 0);
    if (steps.length === 0) {
      const sorted = [...state.pieces].sort((a, b) => a.id - b.id);
      steps = sorted.map((p) => ({ ids: [p.id], elapsedSec: 0 }));
    }

    const totalPlayMs = Math.max(1800, Math.min(4800, steps.length * 160));
    const stepMs = totalPlayMs / steps.length;

    clearOverlay.classList.add('hidden');
    levelUpOverlay.classList.add('hidden');
    resetView();
    if (timelapseBanner) timelapseBanner.classList.remove('hidden');
    if (timelapseStatusText) timelapseStatusText.textContent = '完成タイムラプス再生中...';

    state.timelapse = {
      active: true,
      startTime: performance.now(),
      steps,
      stepMs,
      totalPlayMs,
      holdMs: 1100
    };
    requestRender();
  }

  function stopTimelapseReplay(reopenClear = true) {
    if (!state.timelapse) return;
    state.timelapse = null;
    if (timelapseBanner) timelapseBanner.classList.add('hidden');
    if (reopenClear && state.isCleared) {
      clearOverlay.classList.remove('hidden');
    }
    requestRender();
  }

  function downloadShareImage() {
    if (!state.image || !state.lastClearSummary) return;

    const summary = state.lastClearSummary;
    const cardW = 1200;
    const cardH = 900;
    const c = document.createElement('canvas');
    c.width = cardW;
    c.height = cardH;
    const sCtx = c.getContext('2d');

    // 背景：和モダン墨色グラデーション
    const bgGrad = sCtx.createRadialGradient(cardW * 0.5, cardH * 0.42, 60, cardW * 0.5, cardH * 0.5, 760);
    bgGrad.addColorStop(0, '#1e222e');
    bgGrad.addColorStop(0.65, '#12141b');
    bgGrad.addColorStop(1, '#090a0e');
    sCtx.fillStyle = bgGrad;
    sCtx.fillRect(0, 0, cardW, cardH);

    // 外枠：金継ぎ二重罫線
    sCtx.strokeStyle = 'rgba(226, 190, 114, 0.55)';
    sCtx.lineWidth = 3;
    sCtx.strokeRect(24, 24, cardW - 48, cardH - 48);
    sCtx.strokeStyle = 'rgba(226, 190, 114, 0.22)';
    sCtx.lineWidth = 1.5;
    sCtx.strokeRect(36, 36, cardW - 72, cardH - 72);

    // ヘッダータイトル
    sCtx.fillStyle = '#e2be72';
    sCtx.font = '700 28px "Yu Mincho", "Hiragino Mincho ProN", Georgia, serif';
    sCtx.textAlign = 'center';
    sCtx.fillText('✦  ツギノマ  —  TUGINOMA  ✦', cardW / 2, 86);

    // 完成画像の配置エリア
    const frameX = 110;
    const frameY = 116;
    const frameMaxW = cardW - 220;
    const frameMaxH = 540;
    const imgRatio = state.image.naturalWidth / state.image.naturalHeight;
    let drawW = frameMaxW;
    let drawH = drawW / imgRatio;
    if (drawH > frameMaxH) {
      drawH = frameMaxH;
      drawW = drawH * imgRatio;
    }
    const drawX = frameX + (frameMaxW - drawW) / 2;
    const drawY = frameY + (frameMaxH - drawH) / 2;

    // 影＆完成図描画
    sCtx.save();
    sCtx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    sCtx.shadowBlur = 28;
    sCtx.shadowOffsetY = 10;
    sCtx.drawImage(state.image, drawX, drawY, drawW, drawH);
    sCtx.restore();

    // 完成図の金縁フレーム
    sCtx.strokeStyle = '#f3d285';
    sCtx.lineWidth = 4;
    sCtx.strokeRect(drawX - 2, drawY - 2, drawW + 4, drawH + 4);

    // フッター情報エリア
    const infoY = 708;
    sCtx.fillStyle = '#f3ede0';
    sCtx.font = '700 26px -apple-system, BlinkMacSystemFont, "Yu Gothic UI", sans-serif';
    const titleStr = summary.imageName.length > 28 ? `${summary.imageName.slice(0, 28)}…` : summary.imageName;
    sCtx.fillText(titleStr, cardW / 2, infoY);

    sCtx.fillStyle = '#e2be72';
    sCtx.font = '700 22px -apple-system, BlinkMacSystemFont, "Yu Gothic UI", sans-serif';
    sCtx.fillText(
      `${summary.rows}×${summary.cols}（${summary.pieces}ピース・${summary.shapeName}）   ／   クリア時間 ${formatTime(summary.elapsedSec)}   ／   難易度 ${summary.diff.rank} ${summary.diff.starText}`,
      cardW / 2,
      infoY + 42
    );

    const bonusSummary = summary.diff.bonuses && summary.diff.bonuses.length > 0
      ? summary.diff.bonuses.join(' ・ ')
      : '標準ルールクリア';
    sCtx.fillStyle = '#a39c8e';
    sCtx.font = '500 17px -apple-system, BlinkMacSystemFont, "Yu Gothic UI", sans-serif';
    sCtx.fillText(bonusSummary, cardW / 2, infoY + 80);

    const now = new Date();
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
    sCtx.fillStyle = 'rgba(226, 190, 114, 0.72)';
    sCtx.font = '600 16px -apple-system, BlinkMacSystemFont, "Yu Gothic UI", sans-serif';
    sCtx.fillText(`Lv.${summary.level} ${summary.rankTitle}   |   ${dateStr}`, cardW / 2, infoY + 116);

    const pad2 = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}_${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;
    const link = document.createElement('a');
    link.href = c.toDataURL('image/png');
    link.download = `TuginoMA_clear_${stamp}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showAppToast('記念画像を保存しました', 'success');
  }

  // =========================================================================
  // 描画ループ
  // =========================================================================
  function requestRender() {
    if (state.needsRender) return;
    state.needsRender = true;
    requestAnimationFrame(render);
  }

  function render(now) {
    state.needsRender = false;
    const dpr = state.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, state.canvasWidth, state.canvasHeight);

    if (!state.image) return;

    // パズル領域のみの拡大縮小・パン変換を適用
    ctx.save();
    ctx.translate(state.view.offsetX, state.view.offsetY);
    ctx.scale(state.view.scale, state.view.scale);

    const b = state.board;

    // 1. 盤面ベース領域の描画（枠なしハードモードの未クリア時は枠を出さない）
    if (!state.freeMode || state.isCleared || (state.timelapse && state.timelapse.active)) {
      ctx.save();
      ctx.fillStyle = 'rgba(17, 19, 24, 0.74)';
      ctx.fillRect(b.x, b.y, b.width, b.height);

      // ガイド画像（透過完成図）の描画
      if ((!state.freeMode && state.showGuide) || (state.timelapse && state.timelapse.active)) {
        ctx.save();
        ctx.globalAlpha = state.timelapse && state.timelapse.active ? 0.14 : state.guideOpacity;
        ctx.drawImage(state.image, b.x, b.y, b.width, b.height);
        ctx.restore();
      }

      // 盤面の外枠線
      ctx.strokeStyle = state.isCleared ? 'rgba(107, 191, 138, 0.85)' : 'rgba(226, 190, 114, 0.36)';
      ctx.lineWidth = state.isCleared ? 2.5 : 1.5;
      ctx.strokeRect(b.x, b.y, b.width, b.height);
      ctx.restore();
    }

    const currentTime = now || performance.now();

    // タイムラプス再生モードの専用描画
    if (state.timelapse && state.timelapse.active) {
      const tl = state.timelapse;
      const elapsed = currentTime - tl.startTime;
      if (elapsed >= tl.totalPlayMs + tl.holdMs) {
        ctx.restore();
        stopTimelapseReplay(true);
        return;
      }

      const shownSteps = Math.min(tl.steps.length, Math.floor(elapsed / tl.stepMs) + 1);
      const visibleIds = new Set();
      let latestIds = new Set();
      for (let i = 0; i < shownSteps; i++) {
        const stepIds = tl.steps[i].ids;
        for (const id of stepIds) visibleIds.add(id);
        if (i === shownSteps - 1) latestIds = new Set(stepIds);
      }

      if (timelapseStatusText) {
        timelapseStatusText.textContent =
          elapsed < tl.totalPlayMs
            ? `完成タイムラプス再生中 (${visibleIds.size} / ${state.pieces.length})`
            : 'パズル完成！';
      }

      for (const piece of state.pieces) {
        if (!visibleIds.has(piece.id)) continue;
        ctx.drawImage(
          piece.canvas,
          piece.targetX - state.pad,
          piece.targetY - state.pad,
          piece.offWidth,
          piece.offHeight
        );
        if (latestIds.has(piece.id) && elapsed < tl.totalPlayMs) {
          const stepLocal = (elapsed % tl.stepMs) / tl.stepMs;
          const flashAlpha = (1 - stepLocal) * 0.55;
          ctx.save();
          buildPiecePath(ctx, piece.targetX, piece.targetY, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth, piece);
          ctx.fillStyle = `rgba(248, 224, 152, ${flashAlpha.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 244, 196, ${(flashAlpha * 1.4).toFixed(3)})`;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();
        }
      }

      ctx.restore();
      requestRender();
      return;
    }

    // 2. 各ピースの描画
    const draggedSet = state.drag.active ? new Set(state.drag.groupPieces) : null;

    for (const piece of state.pieces) {
      if (!isPieceVisible(piece)) continue;

      const isDragged = draggedSet && draggedSet.has(piece);
      const cx = piece.x + state.pieceWidth / 2;
      const cy = piece.y + state.pieceHeight / 2;
      const rotRad = ((piece.rotation || 0) * Math.PI) / 180;

      ctx.save();
      if (rotRad !== 0) {
        ctx.translate(cx, cy);
        ctx.rotate(rotRad);
        ctx.translate(-cx, -cy);
      }

      if (!piece.locked) {
        if (isDragged) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
          ctx.shadowBlur = 16;
          ctx.shadowOffsetX = 4;
          ctx.shadowOffsetY = 8;
        } else {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
          ctx.shadowBlur = 6;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 3;
        }
      }

      // 枠強調ON時は透過部分にも薄い下地を敷き、重なったピースの形状を視認しやすくする
      if (state.emphasizeOutline && !state.isCleared) {
        buildPiecePath(ctx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth, piece);
        ctx.fillStyle = piece.locked
          ? 'rgba(226, 190, 114, 0.07)'
          : isDragged
            ? 'rgba(226, 190, 114, 0.18)'
            : 'rgba(237, 226, 204, 0.12)';
        ctx.fill();
      }

      ctx.drawImage(
        piece.canvas,
        piece.x - state.pad,
        piece.y - state.pad,
        piece.offWidth,
        piece.offHeight
      );
      ctx.restore();

      // 陶片カットモードでロックされたピースはほのかな金継ぎラインを描画
      if (state.shapeType === 'kintsugi' && piece.locked && !state.isCleared) {
        ctx.save();
        buildPiecePath(ctx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth, piece);
        ctx.strokeStyle = 'rgba(243, 210, 133, 0.52)';
        ctx.lineWidth = 1.4;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
      }

      // 複数範囲選択中ピースの金色ハイライト
      if (!piece.locked && !state.isCleared && state.multiSelectedIds.has(piece.id)) {
        ctx.save();
        if (rotRad !== 0) {
          ctx.translate(cx, cy);
          ctx.rotate(rotRad);
          ctx.translate(-cx, -cy);
        }
        buildPiecePath(ctx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth, piece);
        ctx.fillStyle = 'rgba(243, 210, 133, 0.16)';
        ctx.fill();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.restore();
      }

      // 枠強調ON時の高コントラスト輪郭線（暗い画像・明るい画像・透過画像のいずれでも見やすい二重線）
      if (state.emphasizeOutline && !state.isCleared) {
        ctx.save();
        if (rotRad !== 0) {
          ctx.translate(cx, cy);
          ctx.rotate(rotRad);
          ctx.translate(-cx, -cy);
        }
        buildPiecePath(ctx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth, piece);
        ctx.lineJoin = 'round';
        if (piece.locked) {
          ctx.strokeStyle = 'rgba(226, 190, 114, 0.48)';
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(17, 19, 24, 0.92)';
          ctx.lineWidth = isDragged ? 4.4 : 3.4;
          ctx.stroke();
          ctx.strokeStyle = isDragged ? '#fef08a' : '#e2be72';
          ctx.lineWidth = isDragged ? 2.2 : 1.6;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 2.5 完成時に継ぎ目・和紙ベベルをスッと溶け込ませて一枚絵を美しく表示
    if (state.isCleared && (!state.timelapse || !state.timelapse.active)) {
      let blend = 1;
      if (state.clearAnimation) {
        const elapsed = currentTime - state.clearAnimation.startTime;
        blend = Math.max(0, Math.min(1, (elapsed - 180) / 950));
      }
      if (blend > 0) {
        ctx.save();
        ctx.globalAlpha = blend;
        ctx.drawImage(state.image, b.x, b.y, b.width, b.height);
        ctx.restore();
      }
    }

    // 2.6 範囲選択ドラッグ中の金色矩形描画
    if (state.marquee.active) {
      const rx = Math.min(state.marquee.startX, state.marquee.currentX);
      const ry = Math.min(state.marquee.startY, state.marquee.currentY);
      const rw = Math.abs(state.marquee.currentX - state.marquee.startX);
      const rh = Math.abs(state.marquee.currentY - state.marquee.startY);
      ctx.save();
      ctx.fillStyle = 'rgba(226, 190, 114, 0.14)';
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeStyle = 'rgba(243, 210, 133, 0.9)';
      ctx.lineWidth = 1.6 / Math.max(0.5, state.view.scale);
      ctx.setLineDash([6 / Math.max(0.5, state.view.scale), 4 / Math.max(0.5, state.view.scale)]);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    // 3. スナップ時のフラッシュ演出描画
    if (state.snapFlashes.length > 0) {
      const remaining = [];

      for (const flash of state.snapFlashes) {
        const progress = (currentTime - flash.startTime) / flash.duration;
        if (progress < 1) {
          remaining.push(flash);
          const alpha = (1 - progress) * 0.55;
          const p = flash.piece;
          const cx = p.x + state.pieceWidth / 2;
          const cy = p.y + state.pieceHeight / 2;

          ctx.save();
          if (p.rotation) {
            ctx.translate(cx, cy);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.translate(-cx, -cy);
          }
          buildPiecePath(ctx, p.x, p.y, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth, p);
          ctx.fillStyle = flash.gold
            ? `rgba(248, 220, 132, ${(alpha * 0.95).toFixed(3)})`
            : `rgba(255, 246, 209, ${alpha.toFixed(3)})`;
          ctx.fill();
          if (flash.gold) {
            ctx.strokeStyle = `rgba(255, 244, 196, ${(alpha * 1.4).toFixed(3)})`;
            ctx.lineWidth = 2.6;
            ctx.shadowColor = 'rgba(243, 210, 133, 0.95)';
            ctx.shadowBlur = 12;
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      state.snapFlashes = remaining;
      if (state.snapFlashes.length > 0) {
        requestRender();
      }
    }

    // 3.5 全実績特典：金箔スナップパーティクル描画
    if (state.snapParticles.length > 0) {
      const alive = [];
      for (const sp of state.snapParticles) {
        const elapsed = currentTime - sp.startTime;
        if (elapsed < sp.duration) {
          alive.push(sp);
          const sec = elapsed / 1000;
          const t = elapsed / sp.duration;
          const alpha = (1 - t) * 0.92;
          const px = sp.x + sp.vx * sec;
          const py = sp.y + sp.vy * sec + 42 * sec * sec;
          const flip = Math.cos(sec * 9 + sp.phase);

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(sec * 4 + sp.phase);
          ctx.scale(Math.max(0.25, Math.abs(flip)), 1);
          ctx.fillStyle = flip >= 0
            ? `rgba(255, 236, 168, ${alpha.toFixed(3)})`
            : `rgba(218, 174, 80, ${alpha.toFixed(3)})`;
          ctx.fillRect(-sp.size / 2, -sp.size / 2, sp.size, sp.size * 0.72);
          ctx.restore();
        }
      }
      state.snapParticles = alive;
      if (state.snapParticles.length > 0) {
        requestRender();
      }
    }

    // 4. 1ピース・ヒントの金色ハイライト描画
    if (state.activeHint) {
      const elapsed = currentTime - state.activeHint.startTime;
      const p = state.activeHint.piece;
      const partner = state.activeHint.partner;
      if (
        elapsed >= state.activeHint.duration ||
        p.locked ||
        (partner && (partner.locked || partner.groupId === p.groupId))
      ) {
        state.activeHint = null;
      } else {
        const pulse = 0.55 + 0.45 * Math.sin(elapsed * 0.012);
        const fade = elapsed > state.activeHint.duration - 500
          ? (state.activeHint.duration - elapsed) / 500
          : 1;
        const alpha = pulse * fade;

        if (partner) {
          // 枠なしモード：結合できる隣接パートナーピースを金色に発光
          const p2cx = partner.x + state.pieceWidth / 2;
          const p2cy = partner.y + state.pieceHeight / 2;
          ctx.save();
          if (partner.rotation) {
            ctx.translate(p2cx, p2cy);
            ctx.rotate((partner.rotation * Math.PI) / 180);
            ctx.translate(-p2cx, -p2cy);
          }
          buildPiecePath(ctx, partner.x, partner.y, state.pieceWidth, state.pieceHeight, partner.edges, state.tabDepth, partner);
          ctx.fillStyle = `rgba(243, 210, 133, ${(alpha * 0.24).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 243, 196, ${(alpha * 0.95).toFixed(3)})`;
          ctx.lineWidth = 3.2;
          ctx.shadowColor = 'rgba(243, 210, 133, 0.95)';
          ctx.shadowBlur = 16;
          ctx.stroke();
          ctx.restore();
        } else {
          // 通常モード：盤面上の正解位置を金色に発光
          ctx.save();
          buildPiecePath(ctx, p.targetX, p.targetY, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth, p);
          ctx.fillStyle = `rgba(243, 210, 133, ${(alpha * 0.28).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 243, 196, ${(alpha * 0.95).toFixed(3)})`;
          ctx.lineWidth = 3;
          ctx.shadowColor = 'rgba(243, 210, 133, 0.9)';
          ctx.shadowBlur = 14;
          ctx.stroke();
          ctx.restore();
        }

        // 対象ピースを金色に発光
        const pcx = p.x + state.pieceWidth / 2;
        const pcy = p.y + state.pieceHeight / 2;
        ctx.save();
        if (p.rotation) {
          ctx.translate(pcx, pcy);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.translate(-pcx, -pcy);
        }
        buildPiecePath(ctx, p.x, p.y, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth, p);
        ctx.strokeStyle = `rgba(255, 243, 196, ${(alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        ctx.shadowColor = 'rgba(243, 210, 133, 0.95)';
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();

        // ピースと案内先を結ぶ淡い金色の点線
        const destX = partner ? partner.x + state.pieceWidth / 2 : p.targetX + state.pieceWidth / 2;
        const destY = partner ? partner.y + state.pieceHeight / 2 : p.targetY + state.pieceHeight / 2;
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = `rgba(243, 210, 133, ${(alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(pcx, pcy);
        ctx.lineTo(destX, destY);
        ctx.stroke();
        ctx.restore();

        requestRender();
      }
    }

    // 4.5 連続吸着コンボの和モダンテキストポップアップ描画
    if (state.combo.popups.length > 0) {
      const alivePopups = [];
      for (const pop of state.combo.popups) {
        const elapsed = currentTime - pop.startTime;
        if (elapsed < pop.duration) {
          alivePopups.push(pop);
          const t = elapsed / pop.duration;
          const easeOut = 1 - Math.pow(1 - t, 3);
          const alpha = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
          const py = pop.y - easeOut * 34;

          ctx.save();
          ctx.font = '700 18px "Yu Mincho", "Hiragino Mincho ProN", serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = `rgba(17, 19, 24, ${(alpha * 0.8).toFixed(3)})`;
          ctx.fillText(`${pop.count}連鎖 ✦`, pop.x + 1.5, py + 1.5);
          ctx.fillStyle = `rgba(254, 240, 178, ${alpha.toFixed(3)})`;
          ctx.shadowColor = 'rgba(226, 190, 114, 0.9)';
          ctx.shadowBlur = 10;
          ctx.fillText(`${pop.count}連鎖 ✦`, pop.x, py);
          ctx.restore();
        }
      }
      state.combo.popups = alivePopups;
      if (state.combo.popups.length > 0) {
        requestRender();
      }
    }

    // 5. 完成時の金継ぎフラッシュ＆金箔演出描画
    if (state.clearAnimation) {
      const anim = state.clearAnimation;
      const elapsed = currentTime - anim.startTime;
      if (elapsed >= anim.totalDuration) {
        state.clearAnimation = null;
      } else {
        // 継ぎ目全体がふわりと金色に光って消える金継ぎ演出
        if (elapsed < anim.seamDuration) {
          const t = elapsed / anim.seamDuration;
          const seamAlpha = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
          ctx.save();
          ctx.strokeStyle = `rgba(255, 238, 178, ${(seamAlpha * 0.9).toFixed(3)})`;
          ctx.lineWidth = 2.6;
          ctx.lineJoin = 'round';
          ctx.shadowColor = 'rgba(243, 210, 133, 0.95)';
          ctx.shadowBlur = 16;
          for (const p of state.pieces) {
            buildPiecePath(ctx, p.targetX, p.targetY, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth, p);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 金箔パーティクルが優雅に舞う演出
        const sec = elapsed / 1000;
        const flakeFade = elapsed > anim.totalDuration - 900
          ? (anim.totalDuration - elapsed) / 900
          : 1;
        for (const f of anim.flakes) {
          const fx = f.x + f.vx * sec + Math.sin(sec * 2.4 + f.phase) * 16;
          const fy = f.y + f.vy * sec;
          const flip = Math.cos(sec * f.spin + f.phase);
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(sec * 1.4 + f.phase);
          ctx.scale(Math.max(0.2, Math.abs(flip)), 1);
          ctx.fillStyle = flip >= 0
            ? `rgba(248, 224, 152, ${(f.alpha * flakeFade).toFixed(3)})`
            : `rgba(218, 176, 86, ${(f.alpha * flakeFade).toFixed(3)})`;
          ctx.fillRect(-f.size / 2, -f.size / 2, f.size, f.size * 0.75);
          ctx.restore();
        }

        requestRender();
      }
    }

    ctx.restore();
  }

  // =========================================================================
  // 保存済み画像・ピース別クリア記録の永続化（IndexedDB）
  // =========================================================================
  const DB_NAME = 'jigsaw_puzzle_db';
  const DB_VERSION = 1;
  const DB_STORE = 'images';
  let dbPromise = null;

  function openImageDb() {
    if (dbPromise) return dbPromise;
    if (!window.indexedDB) {
      return Promise.resolve(null);
    }
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(DB_STORE)) {
            db.createObjectStore(DB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function dbGetAllImages() {
    const db = await openImageDb();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE, 'readonly');
      const req = tx.objectStore(DB_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async function dbPutImage(entry) {
    const db = await openImageDb();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  async function dbDeleteImage(id) {
    const db = await openImageDb();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  async function dbClearImages() {
    const db = await openImageDb();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  // DataURL文字列から軽量なフィンガープリントを生成（重複登録防止用）
  function computeImageHash(dataUrl) {
    let hash = 2166136261;
    const step = Math.max(1, Math.floor(dataUrl.length / 4096));
    for (let i = 0; i < dataUrl.length; i += step) {
      hash ^= dataUrl.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `${dataUrl.length}_${(hash >>> 0).toString(16)}`;
  }

  function createThumbnailDataUrl(img) {
    const maxW = 320;
    const maxH = 240;
    const scale = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = w;
    thumbCanvas.height = h;
    const tCtx = thumbCanvas.getContext('2d');
    tCtx.drawImage(img, 0, 0, w, h);
    try {
      return thumbCanvas.toDataURL('image/jpeg', 0.8);
    } catch {
      return img.src;
    }
  }

  function getPieceRecordKey(rows, cols) {
    return `${rows}x${cols}`;
  }

  function getSortedRecords(recordsObj) {
    if (!recordsObj) return [];
    return Object.values(recordsObj).sort((a, b) => {
      if (a.pieces !== b.pieces) return a.pieces - b.pieces;
      return a.rows - b.rows;
    });
  }

  function recordClearForCurrentImage(rows, cols, elapsedSec) {
    const entry = state.savedImages.find((item) => item.id === state.currentImageId);
    if (!entry) return null;

    if (!entry.records) entry.records = {};
    const key = getPieceRecordKey(rows, cols);
    const prev = entry.records[key];
    const isNewBest = !prev || elapsedSec < prev.bestTime;

    entry.records[key] = {
      rows,
      cols,
      pieces: rows * cols,
      bestTime: prev ? Math.min(prev.bestTime, elapsedSec) : elapsedSec,
      clearCount: prev ? prev.clearCount + 1 : 1,
      lastClearedAt: Date.now()
    };
    entry.lastPlayedAt = Date.now();
    dbPutImage(entry);

    if (!galleryOverlay.classList.contains('hidden')) {
      renderGallery();
    }

    return {
      key,
      record: entry.records[key],
      isNewBest
    };
  }

  function updateClearRecordDisplay(result) {
    if (!result) {
      clearRecordText.classList.add('hidden');
      return;
    }
    const { record, isNewBest } = result;
    const gridLabel = `${record.rows}×${record.cols} (${record.pieces}ピース)`;
    clearRecordText.classList.remove('hidden');
    clearRecordText.classList.toggle('is-new', isNewBest);
    if (isNewBest) {
      clearRecordText.textContent = `NEW RECORD! ${gridLabel} ベスト: ${formatTime(record.bestTime)}（クリア ${record.clearCount}回）`;
    } else {
      clearRecordText.textContent = `${gridLabel} ベスト: ${formatTime(record.bestTime)}（クリア ${record.clearCount}回）`;
    }
  }

  function updateSavedCountUi() {
    const count = state.savedImages.length;
    savedCountBadge.textContent = String(count);
    if (randomChallengeBtn) randomChallengeBtn.disabled = count === 0;
    emptyGalleryBtn.classList.toggle('hidden', count === 0);
    if (emptyRandomBtn) emptyRandomBtn.classList.toggle('hidden', count === 0);
    if (count > 0) {
      emptyGalleryBtn.textContent = `保存済みから挑戦 (${count})`;
    }
    updateSettingsUi();
    renderDailyChallengeCard();
  }

  function updateSettingsUi() {
    const imgCount = state.savedImages.length;
    const { level, totalExp } = state.profile;
    const achCount = (state.profile.achievements || []).length;
    const totalPieces = state.profile.totalPiecesPlaced || 0;
    const canExport = imgCount > 0 || totalExp > 0 || achCount > 0;
    settingsExportBtn.disabled = !canExport;
    resetImagesBtn.disabled = imgCount === 0;
    resetLevelBtn.disabled = level <= 1 && totalExp <= 0;
    if (resetAchievementsBtn) resetAchievementsBtn.disabled = achCount === 0 && totalPieces === 0;
    settingsImagesSummary.textContent = `保存済み画像: ${imgCount}件`;
    settingsLevelSummary.textContent = `現在: Lv.${level}（${getRankTitleForLevel(level)} ／ 累計 ${totalExp} EXP）`;
    if (settingsAchievementsSummary) {
      settingsAchievementsSummary.textContent = `達成数: ${achCount} / ${ACHIEVEMENTS.length}（累計配置 ${totalPieces}P）`;
    }
    if (snapSoundSelect) snapSoundSelect.value = state.profile.snapSound || 'classic';
    if (rotateSoundSelect) rotateSoundSelect.value = state.profile.rotateSound || 'tick';
    syncSoundUi();
  }

  function openSettings() {
    setMobileMenuOpen(false);
    updateSettingsUi();
    settingsOverlay.classList.remove('hidden');
  }

  function closeSettings() {
    settingsOverlay.classList.add('hidden');
  }

  async function resetAllSavedImages() {
    if (state.savedImages.length === 0) return;
    const confirmed = await showConfirmDialog({
      title: '取り込んだ画像のリセット',
      message: `取り込んだ画像（${state.savedImages.length}件）とすべてのクリア記録をリセットしますか？\nこの操作は元に戻せません。`,
      confirmText: 'リセットする',
      danger: true
    });
    if (!confirmed) return;

    await dbClearImages();
    state.savedImages = [];
    clearActiveSession();
    resetToEmptyState();
    updateSavedCountUi();
    if (!galleryOverlay.classList.contains('hidden')) {
      renderGallery();
    }
    showAppToast('取り込んだ画像とクリア記録をリセットしました', 'success');
  }

  async function resetPlayerLevel() {
    if (state.profile.level <= 1 && state.profile.totalExp <= 0) return;
    const confirmed = await showConfirmDialog({
      title: 'レベルのリセット',
      message: `現在のレベル（Lv.${state.profile.level} ／ 累計 ${state.profile.totalExp} EXP）を Lv.1 にリセットしますか？\nこの操作は元に戻せません。`,
      confirmText: 'リセットする',
      danger: true
    });
    if (!confirmed) return;

    state.profile = {
      level: 1,
      exp: 0,
      totalExp: 0,
      totalClears: 0,
      totalPiecesPlaced: state.profile.totalPiecesPlaced || 0,
      bgTheme: 'shippo',
      goldSnapEffect: state.profile.goldSnapEffect !== false,
      snapSound: state.profile.snapSound || 'classic',
      rotateSound: state.profile.rotateSound || 'tick',
      soundVolume: state.profile.soundVolume !== undefined ? state.profile.soundVolume : 0.8,
      guideOpacity: state.profile.guideOpacity !== undefined ? state.profile.guideOpacity : 0.24,
      dailyStreak: state.profile.dailyStreak || 0,
      lastDailyDate: state.profile.lastDailyDate || '',
      achievements: state.profile.achievements || [],
      stats: normalizeStats(state.profile.stats)
    };
    savePlayerProfile();
    updateLevelUi();
    updateAchievementsUi();
    showAppToast('レベルと経験値をリセットしました', 'success');
  }

  async function resetPlayerAchievements() {
    const achCount = (state.profile.achievements || []).length;
    const totalPieces = state.profile.totalPiecesPlaced || 0;
    if (achCount === 0 && totalPieces === 0) return;

    const confirmed = await showConfirmDialog({
      title: '実績のリセット',
      message: `達成済みの実績（${achCount} / ${ACHIEVEMENTS.length}）と累計配置ピース数（${totalPieces}P）をリセットしますか？\nこの操作は元に戻せません。`,
      confirmText: 'リセットする',
      danger: true
    });
    if (!confirmed) return;

    state.profile.achievements = [];
    state.profile.totalPiecesPlaced = 0;
    savePlayerProfile();
    updateLevelUi();
    updateAchievementsUi();
    updateDifficultyBadge(state.rows, state.cols);
    showAppToast('実績をリセットしました', 'success');
  }

  function resetToEmptyState() {
    stopTimer();
    stopTimelapseReplay(false);
    setPaused(false);
    setFocusMode(false);
    setTrayOpen(false);
    state.previewPinned = false;
    state.previewPeek = false;
    state.activeDaily = null;
    state.selectedGroupId = null;
    state.lastClearSummary = null;
    state.placementHistory = [];
    state.undoStack = [];
    state.countedLockedIds = new Set();
    updateUndoBtn();
    state.image = null;
    state.imageComplexity = null;
    state.currentImageId = null;
    state.pieces = [];
    state.pieceByGrid = [];
    state.snapFlashes = [];
    state.snapParticles = [];
    state.activeHint = null;
    state.clearAnimation = null;
    state.isCleared = false;
    state.drag.active = false;
    state.drag.pointerId = null;
    state.drag.groupPieces = [];
    startBtn.disabled = true;
    progressText.textContent = '0 / 0';
    timerText.textContent = '00:00';
    clearOverlay.classList.add('hidden');
    levelUpOverlay.classList.add('hidden');
    emptyOverlay.classList.remove('hidden');
    zoomControls.classList.add('hidden');
    playTools.classList.add('hidden');
    syncPreviewFloating();
    updateDifficultyBadge();
    updateResumeButtonUi();
    updateMobileQuickStatus();
    renderDailyChallengeCard();
    resetView();
    requestRender();
  }

  function playSavedImage(id, presetRows, presetCols, dailyContext = null) {
    const entry = state.savedImages.find((item) => item.id === id);
    if (!entry) return;

    state.activeDaily = dailyContext || null;
    if (Number.isInteger(presetRows) && Number.isInteger(presetCols)) {
      rowsInput.value = String(clampInt(presetRows, MIN_GRID, MAX_GRID));
      colsInput.value = String(clampInt(presetCols, MIN_GRID, MAX_GRID));
      syncPresetFromInputs();
    }

    const img = new Image();
    img.onload = () => {
      entry.lastPlayedAt = Date.now();
      dbPutImage(entry);
      state.image = img;
      state.imageComplexity = analyzeImageComplexity(img);
      state.currentImageId = entry.id;
      startBtn.disabled = false;
      closeGallery();
      createPuzzle();
    };
    img.onerror = () => {
      showAppToast('保存済み画像の読み込みに失敗しました', 'error');
    };
    img.src = entry.dataUrl;
  }

  async function toggleImageFavorite(id) {
    const entry = state.savedImages.find((item) => item.id === id);
    if (!entry) return;
    entry.favorite = !entry.favorite;
    await dbPutImage(entry);
    renderGallery();
  }

  async function renameSavedImage(id, rawName) {
    const entry = state.savedImages.find((item) => item.id === id);
    if (!entry) return false;
    const nextName = String(rawName || '').trim();
    if (!nextName) {
      showAppToast('タイトルを入力してください', 'error');
      return false;
    }
    if (nextName === entry.name) {
      renderGallery();
      return true;
    }
    entry.name = nextName;
    await dbPutImage(entry);
    if (state.lastClearSummary && state.currentImageId === id) {
      state.lastClearSummary.imageName = nextName;
    }
    renderDailyChallengeCard();
    renderGallery();
    showAppToast(`タイトルを「${nextName}」に変更しました`, 'success');
    return true;
  }

  async function deleteSavedImage(id) {
    const entry = state.savedImages.find((item) => item.id === id);
    if (!entry) return;

    const confirmed = await showConfirmDialog({
      title: '画像の削除',
      message: `「${entry.name}」とこの画像のクリア記録を削除しますか？`,
      confirmText: '削除する',
      danger: true
    });
    if (!confirmed) return;

    await dbDeleteImage(id);
    state.savedImages = state.savedImages.filter((item) => item.id !== id);
    const activeSession = loadActiveSession();
    if (activeSession && activeSession.imageId === id) {
      clearActiveSession();
    }
    updateSavedCountUi();

    if (state.currentImageId === id) {
      resetToEmptyState();
    }
    renderGallery();
    showAppToast(`「${entry.name}」を削除しました`);
  }

  function getEntryTotalClears(entry) {
    if (!entry || !entry.records) return 0;
    return Object.values(entry.records).reduce((sum, rec) => sum + (rec.clearCount || 0), 0);
  }

  function renderGallery() {
    galleryList.innerHTML = '';

    if (state.savedImages.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'gallery-empty';
      empty.textContent = '保存済みの画像はまだありません。画像を読み込むと自動的に保存されます。';
      galleryList.appendChild(empty);
      return;
    }

    const query = (state.galleryFilter.query || '').trim().toLowerCase();
    const favOnly = Boolean(state.galleryFilter.favOnly);
    const sortKey = state.galleryFilter.sort || 'recent';

    let filtered = state.savedImages.filter((entry) => {
      if (favOnly && !entry.favorite) return false;
      if (query && !(entry.name || '').toLowerCase().includes(query)) return false;
      return true;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'gallery-empty';
      empty.textContent = '条件に一致する画像がありません。検索条件やお気に入りフィルタを変更してください。';
      galleryList.appendChild(empty);
      return;
    }

    const sorted = [...filtered].sort((a, b) => {
      if (Boolean(a.favorite) !== Boolean(b.favorite)) {
        return a.favorite ? -1 : 1;
      }
      if (sortKey === 'newest') {
        return (b.createdAt || 0) - (a.createdAt || 0);
      }
      if (sortKey === 'clears') {
        const diff = getEntryTotalClears(b) - getEntryTotalClears(a);
        if (diff !== 0) return diff;
      }
      if (sortKey === 'uncleared') {
        const aCleared = getEntryTotalClears(a) > 0 ? 1 : 0;
        const bCleared = getEntryTotalClears(b) > 0 ? 1 : 0;
        if (aCleared !== bCleared) return aCleared - bCleared;
      }
      if (sortKey === 'name') {
        return (a.name || '').localeCompare(b.name || '', 'ja');
      }
      return (b.lastPlayedAt || b.createdAt || 0) - (a.lastPlayedAt || a.createdAt || 0);
    });

    for (const entry of sorted) {
      const isActive = entry.id === state.currentImageId;
      const item = document.createElement('div');
      item.className = `gallery-item${isActive ? ' is-active' : ''}${entry.favorite ? ' is-favorite' : ''}`;

      const thumb = document.createElement('img');
      thumb.className = 'gallery-thumb';
      thumb.src = entry.thumbnailUrl || entry.dataUrl;
      thumb.alt = entry.name;

      const info = document.createElement('div');
      info.className = 'gallery-info';

      const head = document.createElement('div');
      head.className = 'gallery-item-head';

      const nameWrap = document.createElement('div');
      nameWrap.className = 'gallery-name-wrap';

      const renderNameView = () => {
        nameWrap.innerHTML = '';
        const nameSpan = document.createElement('span');
        nameSpan.className = 'gallery-item-name';
        nameSpan.textContent = entry.name;
        nameSpan.title = `${entry.name}（ダブルクリックでタイトル変更）`;
        nameSpan.addEventListener('dblclick', startInlineRename);
        nameWrap.appendChild(nameSpan);

        const renameBtn = document.createElement('button');
        renameBtn.type = 'button';
        renameBtn.className = 'gallery-rename-btn';
        renameBtn.textContent = '✎';
        renameBtn.title = 'タイトルを変更';
        renameBtn.setAttribute('aria-label', `${entry.name} のタイトルを変更`);
        renameBtn.addEventListener('click', startInlineRename);
        nameWrap.appendChild(renameBtn);

        if (isActive) {
          const tag = document.createElement('span');
          tag.className = 'gallery-active-tag';
          tag.textContent = '選択中';
          nameWrap.appendChild(tag);
        }
      };

      const startInlineRename = () => {
        nameWrap.innerHTML = '';
        const form = document.createElement('form');
        form.className = 'gallery-rename-form';

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'gallery-rename-input';
        input.value = entry.name || '';
        input.maxLength = 60;
        input.setAttribute('aria-label', '新しい画像タイトル');

        const saveBtn = document.createElement('button');
        saveBtn.type = 'submit';
        saveBtn.className = 'btn btn-primary btn-sm';
        saveBtn.textContent = '保存';

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'btn btn-secondary btn-sm';
        cancelBtn.textContent = '取消';
        cancelBtn.addEventListener('click', renderNameView);

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            renderNameView();
          }
        });

        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          const ok = await renameSavedImage(entry.id, input.value);
          if (!ok) {
            input.focus();
          }
        });

        form.appendChild(input);
        form.appendChild(saveBtn);
        form.appendChild(cancelBtn);
        nameWrap.appendChild(form);
        input.focus();
        input.select();
      };

      renderNameView();

      const actions = document.createElement('div');
      actions.className = 'gallery-item-actions';

      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = `fav-star-btn${entry.favorite ? ' is-fav' : ''}`;
      favBtn.textContent = entry.favorite ? '★' : '☆';
      favBtn.title = entry.favorite ? 'お気に入りを解除' : 'お気に入りに登録';
      favBtn.setAttribute('aria-pressed', String(Boolean(entry.favorite)));
      favBtn.addEventListener('click', () => toggleImageFavorite(entry.id));

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'btn btn-secondary btn-sm';
      viewBtn.textContent = '鑑賞';
      viewBtn.title = '和風額縁ビューアで鑑賞';
      viewBtn.addEventListener('click', () => {
        const totalClears = getEntryTotalClears(entry);
        const recs = getSortedRecords(entry.records);
        const bestMeta = recs.length > 0
          ? `クリア記録 ${recs.length}種（計${totalClears}回） ／ 最大 ${recs[recs.length - 1].pieces}ピース`
          : '未クリア作品';
        openArtworkViewer({
          title: entry.name,
          imageUrl: entry.dataUrl,
          meta: bestMeta
        });
      });

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'btn btn-accent btn-sm';
      playBtn.textContent = '挑戦する';
      playBtn.addEventListener('click', () => {
        ensureAudioContext();
        playSavedImage(entry.id);
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn btn-danger btn-sm';
      deleteBtn.textContent = '削除';
      deleteBtn.addEventListener('click', () => {
        deleteSavedImage(entry.id);
      });

      actions.appendChild(favBtn);
      actions.appendChild(viewBtn);
      actions.appendChild(playBtn);
      actions.appendChild(deleteBtn);
      head.appendChild(nameWrap);
      head.appendChild(actions);

      const recordsWrap = document.createElement('div');
      recordsWrap.className = 'gallery-records';

      const records = getSortedRecords(entry.records);
      if (records.length === 0) {
        const none = document.createElement('span');
        none.className = 'gallery-no-records';
        none.textContent = 'クリア記録なし';
        recordsWrap.appendChild(none);
      } else {
        for (const rec of records) {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'record-pill';
          pill.title = `${rec.rows}×${rec.cols} (${rec.pieces}ピース) で再挑戦`;

          const gridSpan = document.createElement('span');
          gridSpan.className = 'record-pill-grid';
          gridSpan.textContent = `${rec.rows}×${rec.cols} (${rec.pieces}P)`;

          const timeSpan = document.createElement('span');
          timeSpan.className = 'record-pill-time';
          timeSpan.textContent = formatTime(rec.bestTime);

          const countSpan = document.createElement('span');
          countSpan.className = 'record-pill-count';
          countSpan.textContent = `${rec.clearCount}回`;

          pill.appendChild(gridSpan);
          pill.appendChild(timeSpan);
          pill.appendChild(countSpan);
          pill.addEventListener('click', () => {
            ensureAudioContext();
            playSavedImage(entry.id, rec.rows, rec.cols);
          });
          recordsWrap.appendChild(pill);
        }
      }

      info.appendChild(head);
      info.appendChild(recordsWrap);
      item.appendChild(thumb);
      item.appendChild(info);
      galleryList.appendChild(item);
    }
  }

  function openGallery() {
    setMobileMenuOpen(false);
    renderGallery();
    galleryOverlay.classList.remove('hidden');
  }

  function closeGallery() {
    galleryOverlay.classList.add('hidden');
  }

  function exportSaveData() {
    if (state.savedImages.length === 0 && state.profile.totalExp === 0) {
      showAppToast('出力する保存データがありません', 'error');
      return;
    }

    const now = new Date();
    const pad2 = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}_${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;

    const payload = {
      app: 'TuginoMA',
      version: 2,
      exportedAt: now.toISOString(),
      profile: state.profile,
      images: state.savedImages
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TuginoMA_save_${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showAppToast('セーブデータを出力しました', 'success');
  }

  function sanitizeImportedRecords(rawRecords) {
    const cleaned = {};
    if (!rawRecords || typeof rawRecords !== 'object') return cleaned;

    for (const rec of Object.values(rawRecords)) {
      if (!rec || typeof rec !== 'object') continue;
      const rows = clampInt(parseInt(rec.rows, 10), MIN_GRID, MAX_GRID);
      const cols = clampInt(parseInt(rec.cols, 10), MIN_GRID, MAX_GRID);
      const bestTime = Number(rec.bestTime);
      const clearCount = Math.max(1, parseInt(rec.clearCount, 10) || 1);
      if (!Number.isFinite(rows) || !Number.isFinite(cols) || !Number.isFinite(bestTime) || bestTime < 0) {
        continue;
      }
      const key = getPieceRecordKey(rows, cols);
      cleaned[key] = {
        rows,
        cols,
        pieces: rows * cols,
        bestTime: Math.floor(bestTime),
        clearCount,
        lastClearedAt: Number.isFinite(rec.lastClearedAt) ? rec.lastClearedAt : Date.now()
      };
    }
    return cleaned;
  }

  function mergeRecords(baseRecords, incomingRecords) {
    const merged = { ...(baseRecords || {}) };
    for (const [key, inc] of Object.entries(incomingRecords)) {
      const prev = merged[key];
      if (!prev) {
        merged[key] = { ...inc };
      } else {
        merged[key] = {
          rows: prev.rows,
          cols: prev.cols,
          pieces: prev.pieces,
          bestTime: Math.min(prev.bestTime, inc.bestTime),
          clearCount: Math.max(prev.clearCount, inc.clearCount),
          lastClearedAt: Math.max(prev.lastClearedAt || 0, inc.lastClearedAt || 0)
        };
      }
    }
    return merged;
  }

  function importSaveData(file) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      let parsed;
      try {
        parsed = JSON.parse(e.target.result);
      } catch {
        showAppToast('JSONファイルの形式が正しくありません', 'error');
        return;
      }

      if (!parsed || (parsed.app !== 'TuginoMA' && parsed.app !== 'tsuginoma' && parsed.app !== 'jigsaw_puzzle') || !Array.isArray(parsed.images)) {
        showAppToast('ツギノマのセーブデータではありません', 'error');
        return;
      }

      let addedCount = 0;
      let mergedCount = 0;
      const now = Date.now();

      for (const raw of parsed.images) {
        if (!raw || typeof raw.dataUrl !== 'string' || !raw.dataUrl.startsWith('data:image/')) {
          continue;
        }

        const hash = typeof raw.hash === 'string' && raw.hash ? raw.hash : computeImageHash(raw.dataUrl);
        const incomingRecords = sanitizeImportedRecords(raw.records);
        const existing = state.savedImages.find((item) => item.hash === hash);

        if (existing) {
          existing.records = mergeRecords(existing.records, incomingRecords);
          existing.favorite = Boolean(existing.favorite || raw.favorite);
          existing.lastPlayedAt = Math.max(existing.lastPlayedAt || 0, Number(raw.lastPlayedAt) || 0);
          await dbPutImage(existing);
          mergedCount++;
        } else {
          const hasIdCollision = raw.id && state.savedImages.some((item) => item.id === raw.id);
          const entry = {
            id:
              typeof raw.id === 'string' && raw.id && !hasIdCollision
                ? raw.id
                : `img_${now}_${Math.random().toString(36).slice(2, 8)}`,
            hash,
            name: typeof raw.name === 'string' && raw.name.trim() ? raw.name : '画像',
            favorite: Boolean(raw.favorite),
            isSample: Boolean(raw.isSample),
            dataUrl: raw.dataUrl,
            thumbnailUrl:
              typeof raw.thumbnailUrl === 'string' && raw.thumbnailUrl.startsWith('data:image/')
                ? raw.thumbnailUrl
                : raw.dataUrl,
            createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : now,
            lastPlayedAt: Number.isFinite(raw.lastPlayedAt) ? raw.lastPlayedAt : now,
            records: incomingRecords
          };
          state.savedImages.push(entry);
          await dbPutImage(entry);
          addedCount++;
        }
      }

      let profileUpdated = false;
      if (parsed.profile) {
        const incExp = Number.isFinite(parsed.profile.totalExp) ? Math.floor(parsed.profile.totalExp) : 0;
        const incPieces = Math.max(0, parseInt(parsed.profile.totalPiecesPlaced, 10) || 0);
        const incAch = Array.isArray(parsed.profile.achievements)
          ? parsed.profile.achievements.filter((x) => typeof x === 'string')
          : [];
        const mergedAch = Array.from(new Set([...(state.profile.achievements || []), ...incAch]));
        const curStats = normalizeStats(state.profile.stats);
        const incStats = normalizeStats(parsed.profile.stats);
        const mergedStats = {
          totalPlaySec: Math.max(curStats.totalPlaySec, incStats.totalPlaySec),
          fastestClearSec:
            curStats.fastestClearSec === null
              ? incStats.fastestClearSec
              : incStats.fastestClearSec === null
                ? curStats.fastestClearSec
                : Math.min(curStats.fastestClearSec, incStats.fastestClearSec),
          fastestClearMeta:
            curStats.fastestClearSec === null || (incStats.fastestClearSec !== null && incStats.fastestClearSec < curStats.fastestClearSec)
              ? incStats.fastestClearMeta
              : curStats.fastestClearMeta,
          maxPiecesCleared: Math.max(curStats.maxPiecesCleared, incStats.maxPiecesCleared),
          bestDailyStreak: Math.max(curStats.bestDailyStreak, incStats.bestDailyStreak),
          shapeClears: {
            jigsaw: Math.max(curStats.shapeClears.jigsaw, incStats.shapeClears.jigsaw),
            square: Math.max(curStats.shapeClears.square, incStats.shapeClears.square),
            hex: Math.max(curStats.shapeClears.hex, incStats.shapeClears.hex),
            kintsugi: Math.max(curStats.shapeClears.kintsugi, incStats.shapeClears.kintsugi)
          },
          rotationClears: Math.max(curStats.rotationClears, incStats.rotationClears),
          noGuideClears: Math.max(curStats.noGuideClears, incStats.noGuideClears),
          noHintClears: Math.max(curStats.noHintClears, incStats.noHintClears),
          dailyClears: Math.max(curStats.dailyClears, incStats.dailyClears)
        };

        if (
          incExp > state.profile.totalExp ||
          incPieces > (state.profile.totalPiecesPlaced || 0) ||
          mergedAch.length > (state.profile.achievements || []).length ||
          mergedStats.totalPlaySec > curStats.totalPlaySec
        ) {
          const finalTotalExp = Math.max(state.profile.totalExp, incExp);
          const derived = deriveLevelStateFromTotalExp(finalTotalExp);
          state.profile = {
            level: derived.level,
            exp: derived.exp,
            totalExp: finalTotalExp,
            totalClears: Math.max(state.profile.totalClears, parseInt(parsed.profile.totalClears, 10) || 0),
            totalPiecesPlaced: Math.max(state.profile.totalPiecesPlaced || 0, incPieces),
            bgTheme: typeof parsed.profile.bgTheme === 'string' ? parsed.profile.bgTheme : state.profile.bgTheme,
            goldSnapEffect: parsed.profile.goldSnapEffect !== undefined ? Boolean(parsed.profile.goldSnapEffect) : state.profile.goldSnapEffect,
            snapSound: typeof parsed.profile.snapSound === 'string' ? parsed.profile.snapSound : state.profile.snapSound,
            rotateSound: typeof parsed.profile.rotateSound === 'string' ? parsed.profile.rotateSound : state.profile.rotateSound,
            soundVolume: Number.isFinite(parsed.profile.soundVolume) ? Math.max(0, Math.min(1, parsed.profile.soundVolume)) : state.profile.soundVolume,
            guideOpacity: Number.isFinite(parsed.profile.guideOpacity) ? Math.max(0.08, Math.min(0.65, parsed.profile.guideOpacity)) : state.profile.guideOpacity,
            dailyStreak: Math.max(state.profile.dailyStreak || 0, parseInt(parsed.profile.dailyStreak, 10) || 0),
            lastDailyDate: typeof parsed.profile.lastDailyDate === 'string' && parsed.profile.lastDailyDate > (state.profile.lastDailyDate || '')
              ? parsed.profile.lastDailyDate
              : (state.profile.lastDailyDate || ''),
            achievements: mergedAch,
            stats: mergedStats
          };
          state.soundVolume = state.profile.soundVolume;
          state.guideOpacity = state.profile.guideOpacity;
          syncSoundUi();
          syncGuideUi();
          savePlayerProfile();
          updateLevelUi();
          updateAchievementsUi();
          profileUpdated = true;
        }
      }

      updateSavedCountUi();
      renderGallery();

      if (addedCount === 0 && mergedCount === 0 && !profileUpdated) {
        showAppToast('読み込める新しいセーブデータが見つかりませんでした', 'info');
      } else {
        const parts = [`新規追加: ${addedCount}件`, `既存統合: ${mergedCount}件`];
        if (profileUpdated) {
          parts.push(`Lv.${state.profile.level}`);
        }
        showAppToast(`セーブデータを読み込みました（${parts.join(' ／ ')}）`, 'success');
      }
    };
    reader.onerror = () => {
      showAppToast('セーブデータの読み込みに失敗しました', 'error');
    };
    reader.readAsText(file);
  }

  async function loadSavedImages() {
    const stored = await dbGetAllImages();
    const existingHashes = new Set(state.savedImages.map((item) => item.hash));
    for (const item of stored) {
      if (!existingHashes.has(item.hash)) {
        state.savedImages.push(item);
      }
    }
    updateSavedCountUi();
    updateResumeButtonUi();
    initSampleGallery();
  }

  // =========================================================================
  // 初回用サンプル画像（内蔵和モダンアート 3種）
  // =========================================================================
  const SAMPLE_ARTWORKS = [
    {
      id: 'sample_pagoda',
      name: '月下の五重塔',
      draw(sCtx, w, h) {
        // 夜空グラデーション
        const sky = sCtx.createLinearGradient(0, 0, 0, h * 0.78);
        sky.addColorStop(0, '#0b1026');
        sky.addColorStop(0.55, '#1d2748');
        sky.addColorStop(1, '#3b2f4a');
        sCtx.fillStyle = sky;
        sCtx.fillRect(0, 0, w, h);

        // 星空
        for (let i = 0; i < 95; i++) {
          const sx = ((i * 197) % w);
          const sy = ((i * 113) % Math.floor(h * 0.55));
          const sr = (i % 3 === 0) ? 2.1 : 1.1;
          sCtx.fillStyle = `rgba(255, 244, 214, ${0.35 + (i % 5) * 0.13})`;
          sCtx.beginPath();
          sCtx.arc(sx, sy, sr, 0, Math.PI * 2);
          sCtx.fill();
        }

        // 満月と光輪
        const mx = w * 0.68;
        const my = h * 0.28;
        const glow = sCtx.createRadialGradient(mx, my, 20, mx, my, 190);
        glow.addColorStop(0, 'rgba(255, 242, 198, 0.95)');
        glow.addColorStop(0.35, 'rgba(243, 210, 133, 0.35)');
        glow.addColorStop(1, 'rgba(243, 210, 133, 0)');
        sCtx.fillStyle = glow;
        sCtx.fillRect(0, 0, w, h);
        sCtx.fillStyle = '#fff5d6';
        sCtx.beginPath();
        sCtx.arc(mx, my, 76, 0, Math.PI * 2);
        sCtx.fill();

        // 遠山シルエット
        sCtx.fillStyle = '#181e36';
        sCtx.beginPath();
        sCtx.moveTo(0, h * 0.72);
        sCtx.quadraticCurveTo(w * 0.22, h * 0.52, w * 0.48, h * 0.68);
        sCtx.quadraticCurveTo(w * 0.75, h * 0.5, w, h * 0.66);
        sCtx.lineTo(w, h);
        sCtx.lineTo(0, h);
        sCtx.closePath();
        sCtx.fill();

        // 湖面と月の反射
        const water = sCtx.createLinearGradient(0, h * 0.72, 0, h);
        water.addColorStop(0, '#141a30');
        water.addColorStop(1, '#090d1a');
        sCtx.fillStyle = water;
        sCtx.fillRect(0, h * 0.72, w, h * 0.28);
        for (let i = 0; i < 16; i++) {
          const rw = 120 - i * 5;
          const ry = h * 0.74 + i * 11;
          sCtx.fillStyle = `rgba(243, 210, 133, ${0.32 - i * 0.016})`;
          sCtx.fillRect(mx - rw / 2 + Math.sin(i) * 10, ry, rw, 3);
        }

        // 五重塔シルエット
        const px = w * 0.34;
        const baseY = h * 0.74;
        sCtx.fillStyle = '#0e111b';
        sCtx.fillRect(px - 10, baseY - 335, 20, 60); // 相輪
        for (let tier = 0; tier < 5; tier++) {
          const ty = baseY - 48 - tier * 52;
          const rw = 135 - tier * 16;
          sCtx.fillRect(px - rw * 0.36, ty, rw * 0.72, 34);
          sCtx.beginPath();
          sCtx.moveTo(px - rw * 0.65, ty + 8);
          sCtx.quadraticCurveTo(px - rw * 0.45, ty - 6, px, ty - 14);
          sCtx.quadraticCurveTo(px + rw * 0.45, ty - 6, px + rw * 0.65, ty + 8);
          sCtx.lineTo(px + rw * 0.48, ty + 16);
          sCtx.lineTo(px - rw * 0.48, ty + 16);
          sCtx.closePath();
          sCtx.fill();
          // ほのかな灯り
          sCtx.fillStyle = 'rgba(243, 210, 133, 0.75)';
          sCtx.fillRect(px - 6, ty + 18, 12, 10);
          sCtx.fillStyle = '#0e111b';
        }

        // 桜の枝と花びら
        sCtx.strokeStyle = '#1b1320';
        sCtx.lineWidth = 10;
        sCtx.beginPath();
        sCtx.moveTo(0, h * 0.2);
        sCtx.quadraticCurveTo(w * 0.16, h * 0.26, w * 0.28, h * 0.18);
        sCtx.stroke();
        for (let i = 0; i < 65; i++) {
          const bx = (i * 53) % w;
          const by = i < 32 ? (h * 0.08 + (i * 29) % (h * 0.24)) : (h * 0.18 + (i * 41) % (h * 0.65));
          sCtx.save();
          sCtx.translate(bx, by);
          sCtx.rotate((i * 0.7) % Math.PI);
          sCtx.fillStyle = i % 2 === 0 ? 'rgba(249, 168, 212, 0.85)' : 'rgba(253, 213, 232, 0.78)';
          sCtx.beginPath();
          sCtx.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2);
          sCtx.fill();
          sCtx.restore();
        }
      }
    },
    {
      id: 'sample_fuji',
      name: '金波の富士',
      draw(sCtx, w, h) {
        // 朱金夕焼け空
        const sky = sCtx.createLinearGradient(0, 0, 0, h * 0.7);
        sky.addColorStop(0, '#1e1b2e');
        sky.addColorStop(0.42, '#7c2d3b');
        sky.addColorStop(0.75, '#c8603a');
        sky.addColorStop(1, '#ecc174');
        sCtx.fillStyle = sky;
        sCtx.fillRect(0, 0, w, h);

        // 夕日
        sCtx.fillStyle = '#fde6a8';
        sCtx.beginPath();
        sCtx.arc(w * 0.24, h * 0.32, 68, 0, Math.PI * 2);
        sCtx.fill();

        // 金色の霞雲
        sCtx.fillStyle = 'rgba(243, 210, 133, 0.26)';
        sCtx.fillRect(w * 0.06, h * 0.22, w * 0.32, 16);
        sCtx.fillRect(w * 0.56, h * 0.16, w * 0.36, 18);
        sCtx.fillRect(w * 0.64, h * 0.26, w * 0.28, 12);

        // 富士山
        sCtx.fillStyle = '#242b47';
        sCtx.beginPath();
        sCtx.moveTo(w * 0.06, h * 0.72);
        sCtx.quadraticCurveTo(w * 0.36, h * 0.6, w * 0.45, h * 0.26);
        sCtx.lineTo(w * 0.55, h * 0.26);
        sCtx.quadraticCurveTo(w * 0.64, h * 0.6, w * 0.94, h * 0.72);
        sCtx.closePath();
        sCtx.fill();

        // 山頂の雪冠
        sCtx.fillStyle = '#f8f2e4';
        sCtx.beginPath();
        sCtx.moveTo(w * 0.45, h * 0.26);
        sCtx.lineTo(w * 0.55, h * 0.26);
        sCtx.lineTo(w * 0.61, h * 0.42);
        sCtx.lineTo(w * 0.54, h * 0.38);
        sCtx.lineTo(w * 0.5, h * 0.44);
        sCtx.lineTo(w * 0.45, h * 0.38);
        sCtx.lineTo(w * 0.39, h * 0.42);
        sCtx.closePath();
        sCtx.fill();

        // 重なる浮世絵モダン金波
        const waveColors = ['#182946', '#1f3a5c', '#132238', '#0d1728'];
        for (let row = 0; row < 4; row++) {
          const baseY = h * 0.66 + row * 56;
          sCtx.fillStyle = waveColors[row];
          sCtx.beginPath();
          sCtx.moveTo(0, h);
          sCtx.lineTo(0, baseY);
          for (let x = 0; x <= w; x += 24) {
            const wy = baseY + Math.sin(x * 0.018 + row * 1.4) * 26;
            sCtx.lineTo(x, wy);
          }
          sCtx.lineTo(w, h);
          sCtx.closePath();
          sCtx.fill();

          sCtx.strokeStyle = row % 2 === 0 ? '#f3d285' : '#ede2cc';
          sCtx.lineWidth = 4;
          sCtx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const wy = baseY + Math.sin(x * 0.018 + row * 1.4) * 26;
            if (x === 0) sCtx.moveTo(x, wy);
            else sCtx.lineTo(x, wy);
          }
          sCtx.stroke();
        }

        // 舞う鶴シルエット
        const cranes = [[w * 0.72, h * 0.36, 1], [w * 0.8, h * 0.31, 0.78], [w * 0.65, h * 0.42, 0.65]];
        sCtx.strokeStyle = '#fdf4df';
        sCtx.lineWidth = 3.2;
        for (const [cx, cy, sc] of cranes) {
          sCtx.beginPath();
          sCtx.moveTo(cx - 24 * sc, cy + 4 * sc);
          sCtx.quadraticCurveTo(cx - 10 * sc, cy - 14 * sc, cx, cy);
          sCtx.quadraticCurveTo(cx + 10 * sc, cy - 14 * sc, cx + 24 * sc, cy + 4 * sc);
          sCtx.stroke();
        }
      }
    },
    {
      id: 'sample_bamboo',
      name: '静寂の竹林',
      draw(sCtx, w, h) {
        // 朝霧の翡翠グラデーション
        const bg = sCtx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#0d1f1c');
        bg.addColorStop(0.5, '#1b3b32');
        bg.addColorStop(1, '#0c1614');
        sCtx.fillStyle = bg;
        sCtx.fillRect(0, 0, w, h);

        // 差し込む朝日の光条
        sCtx.save();
        for (let i = 0; i < 4; i++) {
          const gx = w * (0.2 + i * 0.22);
          const beam = sCtx.createLinearGradient(gx, 0, gx + 120, h);
          beam.addColorStop(0, 'rgba(243, 224, 162, 0.2)');
          beam.addColorStop(1, 'rgba(243, 224, 162, 0)');
          sCtx.fillStyle = beam;
          sCtx.beginPath();
          sCtx.moveTo(gx, 0);
          sCtx.lineTo(gx + 80, 0);
          sCtx.lineTo(gx + 220, h);
          sCtx.lineTo(gx + 90, h);
          sCtx.closePath();
          sCtx.fill();
        }
        sCtx.restore();

        // 奥〜手前の竹林
        const stalks = [
          [70, 22, '#1f4a3c'], [155, 16, '#2d6652'], [240, 28, '#17382d'],
          [340, 18, '#36755d'], [440, 14, '#245243'], [570, 20, '#2a5f4c'],
          [680, 30, '#16352a'], [790, 22, '#2f6a54'], [885, 26, '#1a3f33']
        ];
        for (const [bx, bw, col] of stalks) {
          sCtx.fillStyle = col;
          sCtx.fillRect(bx, 0, bw, h);
          sCtx.fillStyle = 'rgba(226, 206, 145, 0.28)';
          sCtx.fillRect(bx + 3, 0, 3, h);
          // 竹の節
          sCtx.fillStyle = '#0d211b';
          for (let y = 75; y < h; y += 92) {
            sCtx.fillRect(bx - 2, y, bw + 4, 4);
            sCtx.fillStyle = 'rgba(226, 210, 152, 0.35)';
            sCtx.fillRect(bx - 1, y + 4, bw + 2, 2);
            sCtx.fillStyle = '#0d211b';
          }
        }

        // 石灯籠と温かい灯火
        const lx = w * 0.52;
        const ly = h * 0.72;
        const lampGlow = sCtx.createRadialGradient(lx, ly - 50, 8, lx, ly - 50, 150);
        lampGlow.addColorStop(0, 'rgba(255, 232, 160, 0.9)');
        lampGlow.addColorStop(0.4, 'rgba(226, 190, 114, 0.3)');
        lampGlow.addColorStop(1, 'rgba(226, 190, 114, 0)');
        sCtx.fillStyle = lampGlow;
        sCtx.fillRect(0, 0, w, h);

        sCtx.fillStyle = '#2d3336';
        sCtx.fillRect(lx - 20, ly, 40, 120);
        sCtx.fillRect(lx - 38, ly - 14, 76, 18);
        sCtx.fillRect(lx - 28, ly - 76, 56, 62);
        sCtx.fillStyle = '#fff3c4';
        sCtx.fillRect(lx - 16, ly - 64, 32, 38);
        // 笠屋根
        sCtx.fillStyle = '#23282b';
        sCtx.beginPath();
        sCtx.moveTo(lx - 58, ly - 74);
        sCtx.quadraticCurveTo(lx, ly - 118, lx + 58, ly - 74);
        sCtx.closePath();
        sCtx.fill();

        // 舞う蛍・金の光粒
        for (let i = 0; i < 42; i++) {
          const fx = (i * 89 + 40) % w;
          const fy = (i * 67 + 50) % h;
          const fr = 2 + (i % 3) * 1.4;
          sCtx.fillStyle = `rgba(250, 232, 160, ${0.4 + (i % 4) * 0.15})`;
          sCtx.beginPath();
          sCtx.arc(fx, fy, fr, 0, Math.PI * 2);
          sCtx.fill();
        }
      }
    },
    {
      id: 'sample_karesansui',
      name: '紅葉の枯山水',
      unlockLevel: 2,
      unlockClears: 2,
      draw(sCtx, w, h) {
        // 白砂の下地グラデーション
        const sand = sCtx.createLinearGradient(0, 0, 0, h);
        sand.addColorStop(0, '#cfc8b8');
        sand.addColorStop(0.55, '#dcd5c7');
        sand.addColorStop(1, '#c3bbab');
        sCtx.fillStyle = sand;
        sCtx.fillRect(0, 0, w, h);

        // 枯山水の砂紋（平行波紋）
        sCtx.strokeStyle = 'rgba(138, 128, 112, 0.36)';
        sCtx.lineWidth = 3;
        for (let y = 26; y < h; y += 22) {
          sCtx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const wy = y + Math.sin(x * 0.014 + y * 0.03) * 7;
            if (x === 0) sCtx.moveTo(x, wy);
            else sCtx.lineTo(x, wy);
          }
          sCtx.stroke();
        }

        // 庭石周りの同心円砂紋
        const stones = [
          { x: w * 0.34, y: h * 0.56, rx: 92, ry: 56 },
          { x: w * 0.68, y: h * 0.44, rx: 74, ry: 46 },
          { x: w * 0.52, y: h * 0.68, rx: 52, ry: 32 }
        ];
        for (const st of stones) {
          for (let ring = 1; ring <= 4; ring++) {
            sCtx.strokeStyle = `rgba(122, 113, 98, ${0.38 - ring * 0.06})`;
            sCtx.lineWidth = 2.6;
            sCtx.beginPath();
            sCtx.ellipse(st.x, st.y, st.rx + ring * 20, st.ry + ring * 14, 0, 0, Math.PI * 2);
            sCtx.stroke();
          }
        }

        // 苔と庭石
        for (const st of stones) {
          sCtx.fillStyle = 'rgba(62, 92, 54, 0.86)';
          sCtx.beginPath();
          sCtx.ellipse(st.x, st.y + 8, st.rx * 1.12, st.ry * 0.96, 0, 0, Math.PI * 2);
          sCtx.fill();

          const rockGrad = sCtx.createRadialGradient(st.x - st.rx * 0.25, st.y - st.ry * 0.25, 8, st.x, st.y, st.rx);
          rockGrad.addColorStop(0, '#5a6066');
          rockGrad.addColorStop(0.6, '#393e44');
          rockGrad.addColorStop(1, '#23272c');
          sCtx.fillStyle = rockGrad;
          sCtx.beginPath();
          sCtx.ellipse(st.x, st.y - 6, st.rx * 0.88, st.ry * 0.78, -0.1, 0, Math.PI * 2);
          sCtx.fill();
        }

        // 上部から伸びる楓の枝
        sCtx.strokeStyle = '#33241c';
        sCtx.lineWidth = 12;
        sCtx.lineCap = 'round';
        sCtx.beginPath();
        sCtx.moveTo(0, h * 0.14);
        sCtx.quadraticCurveTo(w * 0.26, h * 0.24, w * 0.56, h * 0.1);
        sCtx.stroke();
        sCtx.lineWidth = 7;
        sCtx.beginPath();
        sCtx.moveTo(w * 0.22, h * 0.19);
        sCtx.quadraticCurveTo(w * 0.34, h * 0.32, w * 0.45, h * 0.26);
        sCtx.stroke();

        // 紅葉の葉（枝先＋白砂に舞い散る紅葉）
        const drawMaple = (mx, my, sc, rot, col) => {
          sCtx.save();
          sCtx.translate(mx, my);
          sCtx.rotate(rot);
          sCtx.fillStyle = col;
          for (let k = -2; k <= 2; k++) {
            sCtx.save();
            sCtx.rotate(k * 0.52);
            sCtx.beginPath();
            sCtx.moveTo(0, 0);
            sCtx.quadraticCurveTo(-5 * sc, -12 * sc, 0, -24 * sc * (1 - Math.abs(k) * 0.16));
            sCtx.quadraticCurveTo(5 * sc, -12 * sc, 0, 0);
            sCtx.fill();
            sCtx.restore();
          }
          sCtx.restore();
        };
        const mapleCols = ['#b91c1c', '#dc2626', '#ea580c', '#d97706', '#991b1b'];
        for (let i = 0; i < 68; i++) {
          const isTop = i < 42;
          const mx = isTop ? ((i * 73) % (w * 0.72)) : ((i * 119 + 60) % w);
          const my = isTop ? (20 + (i * 37) % (h * 0.3)) : (h * 0.34 + (i * 61) % (h * 0.6));
          drawMaple(mx, my, isTop ? 1.15 : 0.72, (i * 0.8) % (Math.PI * 2), mapleCols[i % mapleCols.length]);
        }
      }
    },
    {
      id: 'sample_shrine',
      name: '雪化粧の朱社',
      unlockLevel: 4,
      unlockClears: 4,
      draw(sCtx, w, h) {
        // 冬の藍空
        const sky = sCtx.createLinearGradient(0, 0, 0, h * 0.75);
        sky.addColorStop(0, '#0f172a');
        sky.addColorStop(0.55, '#1e3252');
        sky.addColorStop(1, '#475f7d');
        sCtx.fillStyle = sky;
        sCtx.fillRect(0, 0, w, h);

        // 遠景の雪杉林
        sCtx.fillStyle = '#18293d';
        for (let i = 0; i < 14; i++) {
          const tx = i * (w / 12) - 20;
          const th = 220 + (i % 3) * 60;
          sCtx.beginPath();
          sCtx.moveTo(tx, h * 0.7);
          sCtx.lineTo(tx + 46, h * 0.7 - th);
          sCtx.lineTo(tx + 92, h * 0.7);
          sCtx.closePath();
          sCtx.fill();
        }

        // 雪の斜面と石段
        const snow = sCtx.createLinearGradient(0, h * 0.62, 0, h);
        snow.addColorStop(0, '#dbe6f2');
        snow.addColorStop(1, '#a9bdd4');
        sCtx.fillStyle = snow;
        sCtx.fillRect(0, h * 0.64, w, h * 0.36);

        // 中央の参道石段
        for (let step = 0; step < 7; step++) {
          const sy = h * 0.66 + step * 34;
          const sw = 240 + step * 44;
          sCtx.fillStyle = step % 2 === 0 ? '#64748b' : '#526175';
          sCtx.fillRect(w / 2 - sw / 2, sy, sw, 26);
          sCtx.fillStyle = 'rgba(241, 245, 249, 0.85)';
          sCtx.fillRect(w / 2 - sw / 2, sy, sw, 6);
        }

        // 朱塗りの大鳥居
        const cx = w / 2;
        const baseY = h * 0.67;
        sCtx.fillStyle = '#b91c1c';
        sCtx.fillRect(cx - 170, baseY - 310, 34, 310);
        sCtx.fillRect(cx + 136, baseY - 310, 34, 310);
        // 貫（ぬき）
        sCtx.fillRect(cx - 215, baseY - 245, 430, 26);
        // 笠木
        sCtx.beginPath();
        sCtx.moveTo(cx - 260, baseY - 318);
        sCtx.quadraticCurveTo(cx, baseY - 294, cx + 260, baseY - 318);
        sCtx.lineTo(cx + 245, baseY - 285);
        sCtx.quadraticCurveTo(cx, baseY - 268, cx - 245, baseY - 285);
        sCtx.closePath();
        sCtx.fill();
        // 額束
        sCtx.fillStyle = '#18181b';
        sCtx.fillRect(cx - 22, baseY - 290, 44, 66);
        sCtx.strokeStyle = '#e2be72';
        sCtx.lineWidth = 3;
        sCtx.strokeRect(cx - 20, baseY - 288, 40, 62);

        // 鳥居に積もった雪
        sCtx.fillStyle = '#f8fafc';
        sCtx.beginPath();
        sCtx.moveTo(cx - 256, baseY - 318);
        sCtx.quadraticCurveTo(cx, baseY - 296, cx + 256, baseY - 318);
        sCtx.lineTo(cx + 250, baseY - 306);
        sCtx.quadraticCurveTo(cx, baseY - 284, cx - 250, baseY - 306);
        sCtx.closePath();
        sCtx.fill();
        sCtx.fillRect(cx - 210, baseY - 250, 420, 8);

        // 左右の灯籠と暖かい灯り
        for (const side of [-1, 1]) {
          const lx = cx + side * 275;
          const ly = h * 0.72;
          const glow = sCtx.createRadialGradient(lx, ly - 44, 6, lx, ly - 44, 115);
          glow.addColorStop(0, 'rgba(255, 232, 165, 0.92)');
          glow.addColorStop(0.45, 'rgba(245, 190, 96, 0.25)');
          glow.addColorStop(1, 'rgba(245, 190, 96, 0)');
          sCtx.fillStyle = glow;
          sCtx.fillRect(0, 0, w, h);

          sCtx.fillStyle = '#334155';
          sCtx.fillRect(lx - 14, ly - 10, 28, 74);
          sCtx.fillRect(lx - 24, ly - 64, 48, 54);
          sCtx.fillStyle = '#fef3c7';
          sCtx.fillRect(lx - 12, ly - 54, 24, 32);
          sCtx.fillStyle = '#f8fafc';
          sCtx.beginPath();
          sCtx.moveTo(lx - 38, ly - 64);
          sCtx.quadraticCurveTo(lx, ly - 94, lx + 38, ly - 64);
          sCtx.closePath();
          sCtx.fill();
        }

        // 舞い降る粉雪
        for (let i = 0; i < 140; i++) {
          const sx = (i * 83 + 17) % w;
          const sy = (i * 61 + 29) % h;
          const sr = 1.6 + (i % 4) * 1.1;
          sCtx.fillStyle = `rgba(255, 255, 255, ${0.42 + (i % 4) * 0.14})`;
          sCtx.beginPath();
          sCtx.arc(sx, sy, sr, 0, Math.PI * 2);
          sCtx.fill();
        }
      }
    },
    {
      id: 'sample_fireworks',
      name: '夏夜の打ち上げ花火',
      unlockLevel: 5,
      unlockDailyClears: 1,
      draw(sCtx, w, h) {
        // 夏の夜空
        const sky = sCtx.createLinearGradient(0, 0, 0, h * 0.74);
        sky.addColorStop(0, '#070b1a');
        sky.addColorStop(0.6, '#101935');
        sky.addColorStop(1, '#1d2444');
        sCtx.fillStyle = sky;
        sCtx.fillRect(0, 0, w, h);

        // 大輪の花火描画ヘルパー
        const drawBurst = (fx, fy, radius, rays, innerCol, outerCol) => {
          const glow = sCtx.createRadialGradient(fx, fy, 4, fx, fy, radius * 1.2);
          glow.addColorStop(0, innerCol);
          glow.addColorStop(0.45, outerCol.replace('1)', '0.28)'));
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          sCtx.fillStyle = glow;
          sCtx.beginPath();
          sCtx.arc(fx, fy, radius * 1.2, 0, Math.PI * 2);
          sCtx.fill();

          for (let i = 0; i < rays; i++) {
            const ang = (Math.PI * 2 * i) / rays;
            const len = radius * (0.72 + (i % 3) * 0.14);
            const ex = fx + Math.cos(ang) * len;
            const ey = fy + Math.sin(ang) * len + 10;
            const grad = sCtx.createLinearGradient(fx, fy, ex, ey);
            grad.addColorStop(0, innerCol);
            grad.addColorStop(1, outerCol);
            sCtx.strokeStyle = grad;
            sCtx.lineWidth = i % 2 === 0 ? 3 : 1.8;
            sCtx.beginPath();
            sCtx.moveTo(fx, fy);
            sCtx.quadraticCurveTo(
              fx + Math.cos(ang) * len * 0.55,
              fy + Math.sin(ang) * len * 0.55 - 4,
              ex,
              ey
            );
            sCtx.stroke();

            sCtx.fillStyle = '#fffbe6';
            sCtx.beginPath();
            sCtx.arc(ex, ey, 2.5, 0, Math.PI * 2);
            sCtx.fill();
          }
        };

        drawBurst(w * 0.3, h * 0.3, 145, 36, 'rgba(255, 245, 196, 1)', 'rgba(245, 180, 66, 1)');
        drawBurst(w * 0.68, h * 0.25, 168, 42, 'rgba(255, 228, 236, 1)', 'rgba(244, 63, 94, 1)');
        drawBurst(w * 0.52, h * 0.44, 108, 28, 'rgba(209, 250, 229, 1)', 'rgba(52, 211, 153, 1)');
        drawBurst(w * 0.84, h * 0.42, 86, 24, 'rgba(224, 242, 254, 1)', 'rgba(96, 165, 250, 1)');

        // 川面と映り込み
        const river = sCtx.createLinearGradient(0, h * 0.72, 0, h);
        river.addColorStop(0, '#0d152a');
        river.addColorStop(1, '#060a14');
        sCtx.fillStyle = river;
        sCtx.fillRect(0, h * 0.72, w, h * 0.28);

        const reflections = [
          [w * 0.3, 'rgba(245, 190, 82, 0.34)'],
          [w * 0.68, 'rgba(244, 88, 120, 0.34)'],
          [w * 0.52, 'rgba(72, 216, 162, 0.26)']
        ];
        for (const [rx, col] of reflections) {
          sCtx.fillStyle = col;
          for (let k = 0; k < 14; k++) {
            const rw = 110 - k * 5;
            sCtx.fillRect(rx - rw / 2 + Math.sin(k * 1.3) * 14, h * 0.75 + k * 11, rw, 3.5);
          }
        }

        // 屋形船シルエットと赤い提灯
        const bx = w * 0.48;
        const by = h * 0.82;
        sCtx.fillStyle = '#090d16';
        sCtx.beginPath();
        sCtx.moveTo(bx - 125, by);
        sCtx.lineTo(bx + 125, by);
        sCtx.lineTo(bx + 98, by + 26);
        sCtx.lineTo(bx - 98, by + 26);
        sCtx.closePath();
        sCtx.fill();
        sCtx.fillRect(bx - 82, by - 34, 164, 34);
        for (let i = -3; i <= 3; i++) {
          const lx = bx + i * 24;
          sCtx.fillStyle = '#f87171';
          sCtx.beginPath();
          sCtx.ellipse(lx, by - 16, 5.5, 8, 0, 0, Math.PI * 2);
          sCtx.fill();
          sCtx.fillStyle = '#fef08a';
          sCtx.beginPath();
          sCtx.arc(lx, by - 16, 2.2, 0, Math.PI * 2);
          sCtx.fill();
        }
      }
    },
    {
      id: 'sample_chidori',
      name: '蒼海の波千鳥',
      unlockLevel: 6,
      unlockClears: 7,
      draw(sCtx, w, h) {
        // 群青〜藍の空と満月
        const sky = sCtx.createLinearGradient(0, 0, 0, h * 0.65);
        sky.addColorStop(0, '#0a1931');
        sky.addColorStop(0.58, '#16355c');
        sky.addColorStop(1, '#2a5885');
        sCtx.fillStyle = sky;
        sCtx.fillRect(0, 0, w, h);

        // 金色の満月と雲帯
        const mx = w * 0.72;
        const my = h * 0.26;
        const moonGlow = sCtx.createRadialGradient(mx, my, 16, mx, my, 175);
        moonGlow.addColorStop(0, 'rgba(255, 240, 186, 0.95)');
        moonGlow.addColorStop(0.42, 'rgba(226, 190, 114, 0.3)');
        moonGlow.addColorStop(1, 'rgba(226, 190, 114, 0)');
        sCtx.fillStyle = moonGlow;
        sCtx.fillRect(0, 0, w, h);
        sCtx.fillStyle = '#fef3c7';
        sCtx.beginPath();
        sCtx.arc(mx, my, 66, 0, Math.PI * 2);
        sCtx.fill();

        // 青海波の重なり（和柄モダン）
        const wavePalette = ['#1d4e78', '#153b5e', '#102e4b', '#0b223a', '#071729'];
        for (let row = 0; row < 5; row++) {
          const cy = h * 0.56 + row * 68;
          const r = 64;
          const step = r * 1.85;
          const offset = (row % 2) * (step / 2);
          for (let cx = -step + offset; cx <= w + step; cx += step) {
            sCtx.fillStyle = wavePalette[row];
            sCtx.beginPath();
            sCtx.arc(cx, cy, r, Math.PI, 0);
            sCtx.lineTo(cx + r, h);
            sCtx.lineTo(cx - r, h);
            sCtx.closePath();
            sCtx.fill();

            for (let ring = 0; ring < 3; ring++) {
              sCtx.strokeStyle =
                ring === 0
                  ? 'rgba(243, 210, 133, 0.72)'
                  : `rgba(219, 234, 254, ${0.42 - ring * 0.1})`;
              sCtx.lineWidth = ring === 0 ? 3 : 2;
              sCtx.beginPath();
              sCtx.arc(cx, cy, r - ring * 14, Math.PI, 0);
              sCtx.stroke();
            }
          }
        }

        // 波しぶき
        for (let i = 0; i < 65; i++) {
          const sx = (i * 97 + 23) % w;
          const sy = h * 0.48 + (i * 43) % (h * 0.42);
          sCtx.fillStyle = `rgba(240, 249, 255, ${0.35 + (i % 4) * 0.15})`;
          sCtx.beginPath();
          sCtx.arc(sx, sy, 2 + (i % 3) * 1.4, 0, Math.PI * 2);
          sCtx.fill();
        }

        // 波間を舞う千鳥の群れ
        const drawChidori = (x, y, sc, col) => {
          sCtx.save();
          sCtx.translate(x, y);
          sCtx.scale(sc, sc);
          sCtx.fillStyle = col;
          sCtx.beginPath();
          sCtx.moveTo(-26, 6);
          sCtx.quadraticCurveTo(-12, -16, 0, -4);
          sCtx.quadraticCurveTo(10, -18, 28, -2);
          sCtx.quadraticCurveTo(12, 0, 4, 8);
          sCtx.quadraticCurveTo(-6, 12, -26, 6);
          sCtx.closePath();
          sCtx.fill();
          sCtx.restore();
        };
        const birds = [
          [w * 0.22, h * 0.34, 1.25, '#fef3c7'],
          [w * 0.34, h * 0.28, 1.0, '#f8fafc'],
          [w * 0.45, h * 0.38, 1.15, '#fde68a'],
          [w * 0.16, h * 0.44, 0.85, '#e2e8f0'],
          [w * 0.56, h * 0.32, 0.92, '#fef3c7'],
          [w * 0.38, h * 0.48, 0.78, '#f8fafc']
        ];
        for (const [bx, by, sc, col] of birds) {
          drawChidori(bx, by, sc, col);
        }
      }
    },
    {
      id: 'sample_hyakka',
      name: '金箔の百花繚乱',
      requiresAllAchievements: true,
      draw(sCtx, w, h) {
        // 漆黒と金の屏風グラデーション
        const bg = sCtx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#14100d');
        bg.addColorStop(0.45, '#3b2b14');
        bg.addColorStop(0.85, '#6e4e1e');
        bg.addColorStop(1, '#1c150c');
        sCtx.fillStyle = bg;
        sCtx.fillRect(0, 0, w, h);

        // 金箔の屏風パネル＆雲霞
        for (let i = 0; i < 6; i++) {
          sCtx.strokeStyle = 'rgba(246, 217, 138, 0.18)';
          sCtx.lineWidth = 2;
          sCtx.strokeRect(i * (w / 6), 0, w / 6, h);
        }
        for (let i = 0; i < 120; i++) {
          const gx = (i * 137) % w;
          const gy = (i * 89) % h;
          const gs = 6 + (i % 5) * 4;
          sCtx.fillStyle = `rgba(250, 224, 145, ${0.08 + (i % 4) * 0.04})`;
          sCtx.fillRect(gx, gy, gs, gs * 0.75);
        }

        // うねる金の流水（琳派風）
        for (let k = 0; k < 5; k++) {
          sCtx.strokeStyle = k % 2 === 0 ? 'rgba(250, 226, 152, 0.52)' : 'rgba(210, 158, 66, 0.45)';
          sCtx.lineWidth = 10 - k * 1.4;
          sCtx.beginPath();
          const yBase = h * 0.52 + k * 24;
          for (let x = 0; x <= w; x += 20) {
            const y = yBase + Math.sin(x * 0.012 + k * 0.6) * 48;
            if (x === 0) sCtx.moveTo(x, y);
            else sCtx.lineTo(x, y);
          }
          sCtx.stroke();
        }

        // 細密な花々（紅椿・白菊・金牡丹）
        const drawBlossom = (cx, cy, r, petals, color1, color2) => {
          sCtx.save();
          sCtx.translate(cx, cy);
          for (let i = 0; i < petals; i++) {
            sCtx.rotate((Math.PI * 2) / petals);
            const grad = sCtx.createRadialGradient(0, -r * 0.45, 2, 0, -r * 0.45, r * 0.65);
            grad.addColorStop(0, color2);
            grad.addColorStop(1, color1);
            sCtx.fillStyle = grad;
            sCtx.beginPath();
            sCtx.ellipse(0, -r * 0.52, r * 0.28, r * 0.52, 0, 0, Math.PI * 2);
            sCtx.fill();
            sCtx.strokeStyle = 'rgba(255, 240, 185, 0.45)';
            sCtx.lineWidth = 1.2;
            sCtx.stroke();
          }
          sCtx.fillStyle = '#fde68a';
          sCtx.beginPath();
          sCtx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
          sCtx.fill();
          sCtx.restore();
        };

        const leaves = [
          [180, 240, 0.5], [290, 320, -0.4], [480, 210, 0.7], [650, 330, -0.6],
          [790, 230, 0.4], [240, 520, -0.3], [560, 540, 0.6], [760, 500, -0.5]
        ];
        for (const [lx, ly, rot] of leaves) {
          sCtx.save();
          sCtx.translate(lx, ly);
          sCtx.rotate(rot);
          sCtx.fillStyle = '#1f5440';
          sCtx.beginPath();
          sCtx.ellipse(0, 0, 58, 22, 0, 0, Math.PI * 2);
          sCtx.fill();
          sCtx.strokeStyle = 'rgba(243, 210, 133, 0.5)';
          sCtx.lineWidth = 1.5;
          sCtx.beginPath();
          sCtx.moveTo(-48, 0);
          sCtx.lineTo(48, 0);
          sCtx.stroke();
          sCtx.restore();
        }

        drawBlossom(210, 210, 82, 8, '#b91c1c', '#fca5a5');
        drawBlossom(470, 185, 76, 14, '#d97706', '#fef3c7');
        drawBlossom(750, 215, 86, 10, '#be123c', '#fecdd3');
        drawBlossom(335, 395, 70, 16, '#cbd5e1', '#ffffff');
        drawBlossom(625, 415, 88, 12, '#991b1b', '#fda4af');
        drawBlossom(190, 545, 72, 14, '#b45309', '#fde68a');
        drawBlossom(495, 565, 78, 8, '#9f1239', '#fbcfe8');
        drawBlossom(805, 545, 74, 16, '#e2e8f0', '#fffbeb');

        // 舞う金箔と紅花びら
        for (let i = 0; i < 90; i++) {
          const px = (i * 71 + 19) % w;
          const py = (i * 53 + 27) % h;
          sCtx.save();
          sCtx.translate(px, py);
          sCtx.rotate((i * 0.9) % Math.PI);
          sCtx.fillStyle = i % 3 === 0 ? 'rgba(255, 240, 175, 0.85)' : 'rgba(244, 114, 182, 0.72)';
          sCtx.beginPath();
          sCtx.ellipse(0, 0, 7, 3.5, 0, 0, Math.PI * 2);
          sCtx.fill();
          sCtx.restore();
        }
      }
    }
  ];

  function isSampleArtworkUnlocked(art) {
    if (!art) return false;
    if (art.requiresAllAchievements) return isAllAchievementsUnlocked();
    if (!art.unlockLevel && !art.unlockClears && !art.unlockDailyClears) return true;
    if (art.unlockLevel && state.profile.level >= art.unlockLevel) return true;
    if (art.unlockClears && (state.profile.totalClears || 0) >= art.unlockClears) return true;
    if (art.unlockDailyClears && ((state.profile.stats && state.profile.stats.dailyClears) || 0) >= art.unlockDailyClears) {
      return true;
    }
    return false;
  }

  function getSampleUnlockLabel(art) {
    if (art.requiresAllAchievements) return '全実績達成';
    const conds = [];
    if (art.unlockLevel) conds.push(`Lv.${art.unlockLevel}`);
    if (art.unlockClears) conds.push(`累計${art.unlockClears}勝`);
    if (art.unlockDailyClears) conds.push(`お題${art.unlockDailyClears}回`);
    return conds.join(' / ');
  }

  function isSampleArtworkCleared(art) {
    const sampleName = `${art.name}（サンプル）`;
    return state.savedImages.some(
      (entry) =>
        (entry.sampleId === art.id || entry.name === sampleName) &&
        getEntryTotalClears(entry) > 0
    );
  }

  function generateSampleArtworkDataUrl(artwork, width = 960, height = 720) {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    const sCtx = c.getContext('2d');
    artwork.draw(sCtx, width, height);
    return c.toDataURL('image/png');
  }

  function loadSampleArtwork(artwork, dailyContext = null) {
    ensureAudioContext();
    state.activeDaily = dailyContext || null;
    const dataUrl = generateSampleArtworkDataUrl(artwork, 960, 720);
    const img = new Image();
    img.onload = async () => {
      const hash = computeImageHash(dataUrl);
      let entry = state.savedImages.find((item) => item.hash === hash);
      const now = Date.now();

      if (entry) {
        entry.lastPlayedAt = now;
        entry.sampleId = artwork.id;
      } else {
        entry = {
          id: `img_${now}_${Math.random().toString(36).slice(2, 8)}`,
          hash,
          sampleId: artwork.id,
          name: `${artwork.name}（サンプル）`,
          isSample: true,
          dataUrl,
          thumbnailUrl: createThumbnailDataUrl(img),
          createdAt: now,
          lastPlayedAt: now,
          records: {}
        };
        state.savedImages.push(entry);
      }

      await dbPutImage(entry);
      updateSavedCountUi();

      state.image = img;
      state.imageComplexity = analyzeImageComplexity(img);
      state.currentImageId = entry.id;
      startBtn.disabled = false;
      closeGallery();
      createPuzzle();
    };
    img.src = dataUrl;
  }

  // =========================================================================
  // デイリーお題（日替わりチャレンジ & 連続達成ストリーク）
  // =========================================================================
  function getTodayDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function isYesterdayKey(prevKey, todayKey) {
    if (!prevKey || !todayKey) return false;
    const [py, pm, pd] = prevKey.split('-').map(Number);
    const [ty, tm, td] = todayKey.split('-').map(Number);
    if (!py || !ty) return false;
    const prevDate = new Date(py, pm - 1, pd);
    const todayDate = new Date(ty, tm - 1, td);
    const diffDays = Math.round((todayDate - prevDate) / 86400000);
    return diffDays === 1;
  }

  function isSampleImageEntry(entry) {
    return Boolean(
      entry &&
        (entry.isSample || (typeof entry.name === 'string' && entry.name.endsWith('（サンプル）')))
    );
  }

  function getDailyChallenge(dateKey = getTodayDateKey()) {
    let h = 2166136261;
    for (let i = 0; i < dateKey.length; i++) {
      h ^= dateKey.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const rand = createSeededRandom(h >>> 0);

    // ユーザーが保存した画像（サンプル以外）がある場合は必ずその中から選択
    const userSavedImages = state.savedImages.filter((item) => !isSampleImageEntry(item));
    let savedImage = null;
    let artwork = null;
    if (userSavedImages.length > 0) {
      const sortedSaved = [...userSavedImages].sort((a, b) => (a.id || '').localeCompare(b.id || ''));
      savedImage = sortedSaved[Math.floor(rand() * sortedSaved.length)] || sortedSaved[0];
    } else {
      const pool = SAMPLE_ARTWORKS.filter((a) => isSampleArtworkUnlocked(a));
      artwork = pool[Math.floor(rand() * pool.length)] || SAMPLE_ARTWORKS[0];
    }

    const grids = [
      { rows: 4, cols: 4 },
      { rows: 5, cols: 4 },
      { rows: 5, cols: 5 },
      { rows: 6, cols: 5 },
      { rows: 6, cols: 6 }
    ];
    const grid = grids[Math.floor(rand() * grids.length)];
    const shape = PIECE_SHAPES[Math.floor(rand() * PIECE_SHAPES.length)];
    const conditions = [
      { id: 'rotation', label: '回転あり', rotation: true, noGuide: false, noHint: false },
      { id: 'no_guide', label: 'ガイドOFF挑戦', rotation: false, noGuide: true, noHint: false },
      { id: 'no_hint', label: 'ノーヒント挑戦', rotation: false, noGuide: false, noHint: true },
      { id: 'standard', label: '標準ルール', rotation: false, noGuide: false, noHint: false }
    ];
    const condition = conditions[Math.floor(rand() * conditions.length)];

    return {
      dateKey,
      savedImage,
      artwork,
      title: savedImage ? savedImage.name : artwork.name,
      rows: grid.rows,
      cols: grid.cols,
      shape,
      condition
    };
  }

  function renderDailyChallengeCard() {
    if (!dailyChallengeCard || !dailyThumb) return;
    const challenge = getDailyChallenge();
    const completedToday = state.profile.lastDailyDate === challenge.dateKey;
    const streak = state.profile.dailyStreak || 0;

    dailyChallengeCard.classList.toggle('is-completed', completedToday);
    dailyThumb.src = challenge.savedImage
      ? (challenge.savedImage.thumbnailUrl || challenge.savedImage.dataUrl)
      : generateSampleArtworkDataUrl(challenge.artwork, 160, 120);
    dailyStreakBadge.textContent = completedToday ? `達成済 ✓（連続 ${streak}日）` : `連続 ${streak}日`;
    dailyTitleText.textContent = `${challenge.title}（${challenge.rows}×${challenge.cols}・${challenge.shape.name}）`;
    dailyCondText.textContent = `条件: ${challenge.condition.label} ／ 初回達成でEXP 1.5倍＋連続ボーナス`;
    startDailyBtn.textContent = completedToday ? 'もう一度遊ぶ' : 'お題に挑戦';
  }

  function startDailyChallenge() {
    const challenge = getDailyChallenge();
    rowsInput.value = String(challenge.rows);
    colsInput.value = String(challenge.cols);
    syncPresetFromInputs();

    state.shapeType = challenge.shape.id;
    if (shapeSelect && isShapeUnlocked(challenge.shape)) {
      shapeSelect.value = challenge.shape.id;
    }

    state.rotationMode = challenge.condition.rotation;
    rotationToggle.checked = state.rotationMode;

    if (challenge.condition.noGuide) {
      state.showGuide = false;
      guideToggle.checked = false;
      syncGuideUi();
    }

    if (challenge.savedImage) {
      playSavedImage(challenge.savedImage.id, challenge.rows, challenge.cols, challenge);
    } else if (challenge.artwork) {
      loadSampleArtwork(challenge.artwork, challenge);
    }
  }

  function startRandomChallenge() {
    if (state.savedImages.length === 0) {
      showAppToast('保存済みの画像がありません', 'info');
      return;
    }
    ensureAudioContext();

    // 2件以上ある場合は直前と異なる画像を優先してランダム選出
    const candidates =
      state.savedImages.length > 1 && state.currentImageId
        ? state.savedImages.filter((item) => item.id !== state.currentImageId)
        : state.savedImages;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || state.savedImages[0];

    const gridPool = [
      [3, 3],
      [4, 4],
      [5, 5],
      [6, 6],
      [7, 7],
      [8, 8]
    ];
    const [rows, cols] = gridPool[Math.floor(Math.random() * gridPool.length)];

    playSavedImage(chosen.id, rows, cols);
    showAppToast(`ランダム挑戦：「${chosen.name}」（${rows}×${cols}）`);
  }

  function evaluateDailyClear() {
    if (!state.activeDaily) return null;
    const challenge = state.activeDaily;
    const todayKey = getTodayDateKey();
    if (challenge.dateKey !== todayKey) return null;
    if (state.rows !== challenge.rows || state.cols !== challenge.cols) return null;

    const cond = challenge.condition;
    if (cond.rotation && !state.rotationMode) return null;
    if (cond.noGuide && state.sessionStats.usedGuide) return null;
    if (cond.noHint && state.sessionStats.usedHint) return null;

    const alreadyDoneToday = state.profile.lastDailyDate === todayKey;
    if (alreadyDoneToday) {
      return { cleared: false, streak: state.profile.dailyStreak || 0 };
    }

    const nextStreak = isYesterdayKey(state.profile.lastDailyDate, todayKey)
      ? (state.profile.dailyStreak || 0) + 1
      : 1;
    state.profile.dailyStreak = nextStreak;
    state.profile.lastDailyDate = todayKey;
    savePlayerProfile();
    renderDailyChallengeCard();
    return { cleared: true, streak: nextStreak };
  }

  function initSampleGallery() {
    if (!sampleGrid) return;
    sampleGrid.innerHTML = '';
    let unlockedCount = 0;

    for (const art of SAMPLE_ARTWORKS) {
      const isUnlocked = isSampleArtworkUnlocked(art);
      if (isUnlocked) unlockedCount++;
      const isCleared = isUnlocked && isSampleArtworkCleared(art);
      const unlockLabel = getSampleUnlockLabel(art);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sample-card${art.requiresAllAchievements ? ' is-special' : ''}${!isUnlocked ? ' is-locked' : ''}`;
      btn.disabled = !isUnlocked;
      btn.title = !isUnlocked
        ? `${unlockLabel} で解放：${art.name}`
        : `和風画廊「${art.name}」でパズルを開始`;

      const thumb = document.createElement('img');
      thumb.className = 'sample-thumb';
      thumb.src = generateSampleArtworkDataUrl(art, 240, 180);
      thumb.alt = art.name;
      btn.appendChild(thumb);

      if (isCleared) {
        const clearedBadge = document.createElement('span');
        clearedBadge.className = 'sample-cleared-badge';
        clearedBadge.textContent = '★ 済';
        btn.appendChild(clearedBadge);
      }

      const label = document.createElement('span');
      label.className = 'sample-name';
      label.textContent = !isUnlocked ? `🔒 ${art.name}` : art.requiresAllAchievements ? `✦ ${art.name}` : art.name;
      btn.appendChild(label);

      if (!isUnlocked && unlockLabel) {
        const req = document.createElement('span');
        req.className = 'sample-req-label';
        req.textContent = unlockLabel;
        btn.appendChild(req);
      }

      if (isUnlocked) {
        btn.addEventListener('click', () => loadSampleArtwork(art));
      }
      sampleGrid.appendChild(btn);
    }

    if (sampleGalleryCount) {
      sampleGalleryCount.textContent = `${unlockedCount} / ${SAMPLE_ARTWORKS.length} 解放`;
    }
  }

  // =========================================================================
  // 画像読み込み & トリミング（切り抜き）モーダル
  // =========================================================================
  const cropState = {
    img: null,
    originalDataUrl: '',
    fileName: '画像',
    aspectRatio: null, // null = free/full, number = width/height
    rect: { x: 0, y: 0, w: 1, h: 1 }, // 正規化 [0..1]
    dispW: 1,
    dispH: 1,
    mode: null, // 'move' | 'nw' | 'ne' | 'sw' | 'se'
    pointerId: null,
    startPx: 0,
    startPy: 0,
    startRect: null
  };

  async function commitLoadedImageDataUrl(dataUrl, fileName) {
    const img = new Image();
    img.onload = async () => {
      const hash = computeImageHash(dataUrl);
      let entry = state.savedImages.find((item) => item.hash === hash);
      const now = Date.now();

      if (entry) {
        entry.lastPlayedAt = now;
      } else {
        entry = {
          id: `img_${now}_${Math.random().toString(36).slice(2, 8)}`,
          hash,
          name: fileName || '画像',
          dataUrl,
          thumbnailUrl: createThumbnailDataUrl(img),
          createdAt: now,
          lastPlayedAt: now,
          records: {}
        };
        state.savedImages.push(entry);
      }

      await dbPutImage(entry);
      updateSavedCountUi();

      state.activeDaily = null;
      state.image = img;
      state.imageComplexity = analyzeImageComplexity(img);
      state.currentImageId = entry.id;
      startBtn.disabled = false;
      closeGallery();
      createPuzzle();
    };
    img.onerror = () => {
      showAppToast('画像の読み込みに失敗しました。別の画像でお試しください', 'error');
    };
    img.src = dataUrl;
  }

  function openCropModal(img, originalDataUrl, fileName) {
    if (!cropOverlay || !cropCanvas) {
      commitLoadedImageDataUrl(originalDataUrl, fileName);
      return;
    }
    cropState.img = img;
    cropState.originalDataUrl = originalDataUrl;
    cropState.fileName = fileName || '画像';
    cropState.aspectRatio = null;
    cropState.rect = { x: 0, y: 0, w: 1, h: 1 };
    cropState.mode = null;

    if (cropRatios) {
      cropRatios.querySelectorAll('button').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.ratio === 'full');
      });
    }

    cropOverlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      setupCropCanvasSize();
      drawCropCanvas();
    });
  }

  function closeCropModal() {
    if (cropOverlay) cropOverlay.classList.add('hidden');
    cropState.img = null;
    cropState.mode = null;
  }

  function setupCropCanvasSize() {
    if (!cropState.img || !cropCanvas) return;
    const stage = cropCanvas.parentElement;
    const maxW = Math.max(220, (stage ? stage.clientWidth : 560) - 28);
    const maxH = Math.max(180, (stage ? stage.clientHeight : 320) - 28);
    const imgRatio = cropState.img.naturalWidth / cropState.img.naturalHeight;
    let w = maxW;
    let h = w / imgRatio;
    if (h > maxH) {
      h = maxH;
      w = h * imgRatio;
    }
    cropState.dispW = Math.max(1, Math.round(w));
    cropState.dispH = Math.max(1, Math.round(h));
    const dpr = window.devicePixelRatio || 1;
    cropCanvas.width = Math.round(cropState.dispW * dpr);
    cropCanvas.height = Math.round(cropState.dispH * dpr);
    cropCanvas.style.width = `${cropState.dispW}px`;
    cropCanvas.style.height = `${cropState.dispH}px`;
  }

  function setCropRatioMode(ratioKey) {
    if (!cropState.img) return;
    const imgRatio = cropState.img.naturalWidth / cropState.img.naturalHeight;
    if (ratioKey === 'full') {
      cropState.aspectRatio = null;
      cropState.rect = { x: 0, y: 0, w: 1, h: 1 };
    } else if (ratioKey === 'free') {
      cropState.aspectRatio = null;
    } else {
      const targetRatio = Number(ratioKey);
      if (Number.isFinite(targetRatio) && targetRatio > 0) {
        cropState.aspectRatio = targetRatio;
        let w = 0.88;
        let h = (w * imgRatio) / targetRatio;
        if (h > 0.88) {
          h = 0.88;
          w = (h * targetRatio) / imgRatio;
        }
        cropState.rect = { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
      }
    }
    drawCropCanvas();
  }

  function drawCropCanvas() {
    if (!cropState.img || !cropCanvas) return;
    const cCtx = cropCanvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = cropState.dispW;
    const h = cropState.dispH;
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cCtx.clearRect(0, 0, w, h);

    cCtx.drawImage(cropState.img, 0, 0, w, h);

    const rx = cropState.rect.x * w;
    const ry = cropState.rect.y * h;
    const rw = cropState.rect.w * w;
    const rh = cropState.rect.h * h;

    // 外側を暗幕で覆う
    cCtx.fillStyle = 'rgba(8, 10, 14, 0.62)';
    cCtx.fillRect(0, 0, w, ry);
    cCtx.fillRect(0, ry + rh, w, h - (ry + rh));
    cCtx.fillRect(0, ry, rx, rh);
    cCtx.fillRect(rx + rw, ry, w - (rx + rw), rh);

    // 三分割ガイド線
    cCtx.strokeStyle = 'rgba(243, 210, 133, 0.32)';
    cCtx.lineWidth = 1;
    cCtx.beginPath();
    cCtx.moveTo(rx + rw / 3, ry);
    cCtx.lineTo(rx + rw / 3, ry + rh);
    cCtx.moveTo(rx + (rw * 2) / 3, ry);
    cCtx.lineTo(rx + (rw * 2) / 3, ry + rh);
    cCtx.moveTo(rx, ry + rh / 3);
    cCtx.lineTo(rx + rw, ry + rh / 3);
    cCtx.moveTo(rx, ry + (rh * 2) / 3);
    cCtx.lineTo(rx + rw, ry + (rh * 2) / 3);
    cCtx.stroke();

    // 選択枠＆四隅ハンドル
    cCtx.strokeStyle = '#f3d285';
    cCtx.lineWidth = 2;
    cCtx.strokeRect(rx, ry, rw, rh);

    const hs = 10;
    cCtx.fillStyle = '#fff3c4';
    const corners = [
      [rx, ry],
      [rx + rw, ry],
      [rx, ry + rh],
      [rx + rw, ry + rh]
    ];
    for (const [cx, cy] of corners) {
      cCtx.fillRect(cx - hs / 2, cy - hs / 2, hs, hs);
    }

    if (cropSizeMeta) {
      const pxW = Math.max(1, Math.round(cropState.rect.w * cropState.img.naturalWidth));
      const pxH = Math.max(1, Math.round(cropState.rect.h * cropState.img.naturalHeight));
      cropSizeMeta.textContent = `出力サイズ: ${pxW} × ${pxH} px`;
    }
  }

  function applyCropAndStart() {
    if (!cropState.img) return;
    const img = cropState.img;
    const r = cropState.rect;
    const isFull = r.x <= 0.002 && r.y <= 0.002 && r.w >= 0.996 && r.h >= 0.996;
    const name = cropState.fileName;
    const origUrl = cropState.originalDataUrl;

    if (isFull) {
      closeCropModal();
      commitLoadedImageDataUrl(origUrl, name);
      return;
    }

    const sx = Math.round(r.x * img.naturalWidth);
    const sy = Math.round(r.y * img.naturalHeight);
    const sw = Math.max(16, Math.round(r.w * img.naturalWidth));
    const sh = Math.max(16, Math.round(r.h * img.naturalHeight));

    const outCanvas = document.createElement('canvas');
    outCanvas.width = sw;
    outCanvas.height = sh;
    outCanvas.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    const croppedUrl = outCanvas.toDataURL('image/png');
    const baseName = name.replace(/\.[^.]+$/, '');
    closeCropModal();
    commitLoadedImageDataUrl(croppedUrl, `${baseName}（切抜）`);
  }

  function loadImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showAppToast('画像ファイルを選択してください', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const img = new Image();
      img.onload = () => {
        openCropModal(img, dataUrl, file.name || '画像');
      };
      img.onerror = () => {
        showAppToast('画像の読み込みに失敗しました。別の画像でお試しください', 'error');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  // =========================================================================
  // ユーティリティ
  // =========================================================================
  function clampInt(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function randomRange(min, max) {
    if (max <= min) return min;
    return min + Math.random() * (max - min);
  }

  // =========================================================================
  // イベントリスナー登録
  // =========================================================================
  if (brandHomeBtn) {
    const returnToTitle = () => {
      setMobileMenuOpen(false);
      openTitleScreenFromApp();
    };
    brandHomeBtn.addEventListener('click', returnToTitle);
    brandHomeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        returnToTitle();
      }
    });
  }

  selectImageBtn.addEventListener('click', () => imageInput.click());
  emptySelectBtn.addEventListener('click', () => imageInput.click());
  mobileMenuBtn.addEventListener('click', () => {
    setMobileMenuOpen(!controlPanel.classList.contains('is-menu-open'));
  });
  openGalleryBtn.addEventListener('click', openGallery);
  emptyGalleryBtn.addEventListener('click', openGallery);
  if (randomChallengeBtn) randomChallengeBtn.addEventListener('click', startRandomChallenge);
  if (emptyRandomBtn) emptyRandomBtn.addEventListener('click', startRandomChallenge);
  if (galleryToSettingsBtn) {
    galleryToSettingsBtn.addEventListener('click', () => {
      closeGallery();
      openSettings();
    });
  }
  if (gallerySearchInput) {
    gallerySearchInput.addEventListener('input', () => {
      state.galleryFilter.query = gallerySearchInput.value;
      renderGallery();
    });
  }
  if (galleryFavOnlyBtn) {
    galleryFavOnlyBtn.addEventListener('click', () => {
      state.galleryFilter.favOnly = !state.galleryFilter.favOnly;
      galleryFavOnlyBtn.classList.toggle('is-active', state.galleryFilter.favOnly);
      galleryFavOnlyBtn.setAttribute('aria-pressed', String(state.galleryFilter.favOnly));
      galleryFavOnlyBtn.textContent = state.galleryFilter.favOnly ? '★ お気に入りのみ' : '☆ お気に入りのみ';
      renderGallery();
    });
  }
  if (gallerySortSelect) {
    gallerySortSelect.addEventListener('change', () => {
      state.galleryFilter.sort = gallerySortSelect.value;
      renderGallery();
    });
  }
  if (openStatsBtn) openStatsBtn.addEventListener('click', openStats);
  if (closeStatsBtn) closeStatsBtn.addEventListener('click', closeStats);
  if (statsOverlay) {
    statsOverlay.addEventListener('click', (e) => {
      if (e.target === statsOverlay) closeStats();
    });
  }
  if (closeViewerBtn) closeViewerBtn.addEventListener('click', closeArtworkViewer);
  if (viewerOverlay) {
    viewerOverlay.addEventListener('click', (e) => {
      if (e.target === viewerOverlay) closeArtworkViewer();
    });
  }
  if (viewerSaveFramedBtn) viewerSaveFramedBtn.addEventListener('click', downloadFramedArtwork);
  if (viewerFrameBar) {
    viewerFrameBar.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        setViewerFrame(btn.dataset.frame);
        saveUserPreferences();
      });
    });
  }
  if (confirmOkBtn) confirmOkBtn.addEventListener('click', () => resolveConfirmDialog(true));
  if (confirmCancelBtn) confirmCancelBtn.addEventListener('click', () => resolveConfirmDialog(false));
  if (confirmOverlay) {
    confirmOverlay.addEventListener('click', (e) => {
      if (e.target === confirmOverlay) resolveConfirmDialog(false);
    });
  }
  importSaveInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      importSaveData(file);
    }
    importSaveInput.value = '';
  });
  closeGalleryBtn.addEventListener('click', closeGallery);
  galleryOverlay.addEventListener('click', (e) => {
    if (e.target === galleryOverlay) {
      closeGallery();
    }
  });
  openSettingsBtn.addEventListener('click', openSettings);
  closeSettingsBtn.addEventListener('click', closeSettings);
  settingsOverlay.addEventListener('click', (e) => {
    if (e.target === settingsOverlay) {
      closeSettings();
    }
  });
  settingsImportBtn.addEventListener('click', () => importSaveInput.click());
  settingsExportBtn.addEventListener('click', exportSaveData);
  resetImagesBtn.addEventListener('click', resetAllSavedImages);
  resetLevelBtn.addEventListener('click', resetPlayerLevel);
  if (resetAchievementsBtn) resetAchievementsBtn.addEventListener('click', resetPlayerAchievements);
  goldSnapToggle.addEventListener('change', () => {
    if (!isAllAchievementsUnlocked()) return;
    state.profile.goldSnapEffect = goldSnapToggle.checked;
    savePlayerProfile();
  });
  if (paperTextureToggle) {
    paperTextureToggle.addEventListener('change', () => {
      state.paperTexture = paperTextureToggle.checked;
      saveUserPreferences();
      rerenderAllPiecesOffscreen();
    });
  }
  if (hapticsToggle) {
    hapticsToggle.addEventListener('change', () => {
      state.hapticsEnabled = hapticsToggle.checked;
      saveUserPreferences();
      if (state.hapticsEnabled) triggerHaptic(12);
    });
  }
  const onAmbientTypeChange = (val) => {
    ensureAudioContext();
    switchAmbientType(val);
  };
  const onAmbientVolumeInput = (val) => {
    state.ambientVolume = Math.max(0, Math.min(1, Number(val) / 100));
    syncAmbientUi();
    saveUserPreferences();
    if (state.ambient.isPlaying) {
      updateAmbientGain(0.08);
    } else if (state.ambientType !== 'off' && state.ambientVolume > 0) {
      ensureAudioContext();
      startAmbient();
    }
  };
  if (ambientSelect) ambientSelect.addEventListener('change', () => onAmbientTypeChange(ambientSelect.value));
  if (settingsAmbientSelect) settingsAmbientSelect.addEventListener('change', () => onAmbientTypeChange(settingsAmbientSelect.value));
  if (ambientVolume) ambientVolume.addEventListener('input', () => onAmbientVolumeInput(ambientVolume.value));
  if (settingsAmbientVolume) settingsAmbientVolume.addEventListener('input', () => onAmbientVolumeInput(settingsAmbientVolume.value));
  snapSoundSelect.addEventListener('change', () => {
    state.profile.snapSound = snapSoundSelect.value;
    savePlayerProfile();
    playSnapSound(true, true);
  });
  previewSnapSoundBtn.addEventListener('click', () => {
    playSnapSound(true, true);
  });
  rotateSoundSelect.addEventListener('change', () => {
    state.profile.rotateSound = rotateSoundSelect.value;
    savePlayerProfile();
    playRotateSound(true);
  });
  previewRotateSoundBtn.addEventListener('click', () => {
    playRotateSound(true);
  });

  imageInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      loadImageFile(file);
    }
    // 同じファイルを再選択できるようにリセット
    imageInput.value = '';
  });

  // プリセット選択と数値入力の連動
  presetSelect.addEventListener('change', () => {
    const val = presetSelect.value;
    if (val !== 'custom') {
      const [r, c] = val.split('x').map(Number);
      rowsInput.value = String(r);
      colsInput.value = String(c);
      updateDifficultyBadge(r, c);
      saveUserPreferences();
    }
  });

  function syncPresetFromInputs() {
    const key = `${rowsInput.value}x${colsInput.value}`;
    const hasPreset = Array.from(presetSelect.options).some((opt) => opt.value === key);
    presetSelect.value = hasPreset ? key : 'custom';
    updateDifficultyBadge(rowsInput.value, colsInput.value);
  }

  rowsInput.addEventListener('input', () => {
    syncPresetFromInputs();
    saveUserPreferences();
  });
  colsInput.addEventListener('input', () => {
    syncPresetFromInputs();
    saveUserPreferences();
  });

  if (shapeSelect) {
    shapeSelect.addEventListener('change', () => {
      const meta = getShapeMeta(shapeSelect.value);
      if (!isShapeUnlocked(meta)) {
        shapeSelect.value = state.shapeType;
        return;
      }
      state.shapeType = meta.id;
      saveUserPreferences();
      updateDifficultyBadge(rowsInput.value, colsInput.value);
      if (state.image && !state.isCleared && state.pieces.length > 0) {
        state.activeDaily = null;
        createPuzzle();
      }
    });
  }

  startBtn.addEventListener('click', () => {
    ensureAudioContext();
    state.activeDaily = null;
    createPuzzle();
  });

  replayBtn.addEventListener('click', () => {
    ensureAudioContext();
    createPuzzle();
  });

  closeClearBtn.addEventListener('click', () => {
    clearOverlay.classList.add('hidden');
  });

  if (clearViewerBtn) {
    clearViewerBtn.addEventListener('click', () => {
      if (!state.image) return;
      const summary = state.lastClearSummary;
      const title = summary ? summary.imageName : 'ツギノマ作品';
      const meta = summary
        ? `${summary.rows}×${summary.cols}（${summary.pieces}ピース・${summary.shapeName}） ／ クリア時間 ${formatTime(summary.elapsedSec)}`
        : '';
      openArtworkViewer({ title, imageUrl: state.image.src, meta });
    });
  }

  if (replayTimelapseBtn) {
    replayTimelapseBtn.addEventListener('click', () => {
      ensureAudioContext();
      startTimelapseReplay();
    });
  }

  if (stopTimelapseBtn) {
    stopTimelapseBtn.addEventListener('click', () => {
      stopTimelapseReplay(true);
    });
  }

  if (shareImageBtn) {
    shareImageBtn.addEventListener('click', () => {
      downloadShareImage();
    });
  }

  clearSelectImageBtn.addEventListener('click', () => imageInput.click());
  clearOpenGalleryBtn.addEventListener('click', openGallery);

  closeLevelUpBtn.addEventListener('click', closeLevelUpOverlay);
  levelUpOverlay.addEventListener('click', (e) => {
    if (e.target === levelUpOverlay) {
      closeLevelUpOverlay();
    }
  });

  guideToggle.addEventListener('change', () => {
    state.showGuide = guideToggle.checked;
    if (state.showGuide) state.sessionStats.usedGuide = true;
    syncGuideUi();
    saveUserPreferences();
    scheduleSaveSession();
    requestRender();
  });

  if (guideOpacity) {
    guideOpacity.addEventListener('input', () => {
      state.guideOpacity = Math.max(0.08, Math.min(0.65, Number(guideOpacity.value) / 100));
      state.profile.guideOpacity = state.guideOpacity;
      savePlayerProfile();
      saveUserPreferences();
      syncGuideUi();
      requestRender();
    });
  }

  edgeOnlyToggle.addEventListener('change', () => {
    state.edgeOnly = edgeOnlyToggle.checked;
    if (state.edgeOnly) state.sessionStats.usedEdgeOnly = true;
    scheduleSaveSession();
    requestRender();
  });

  outlineToggle.addEventListener('change', () => {
    state.emphasizeOutline = outlineToggle.checked;
    saveUserPreferences();
    requestRender();
  });

  rotationToggle.addEventListener('change', () => {
    state.rotationMode = rotationToggle.checked;
    rotationHintPill.classList.toggle('hidden', !state.rotationMode);
    if (rotateSelectedBtn) rotateSelectedBtn.classList.toggle('hidden', !state.rotationMode);
    saveUserPreferences();
    updateDifficultyBadge(rowsInput.value, colsInput.value);
    if (state.image && !state.isCleared && state.pieces.length > 0) {
      createPuzzle();
    }
  });

  if (freeModeToggle) {
    freeModeToggle.addEventListener('change', () => {
      state.freeMode = freeModeToggle.checked;
      syncGuideUi();
      saveUserPreferences();
      updateDifficultyBadge(rowsInput.value, colsInput.value);
      if (state.image && !state.isCleared && state.pieces.length > 0) {
        state.activeDaily = null;
        createPuzzle();
      }
    });
  }

  if (boxSelectBtn) {
    boxSelectBtn.addEventListener('click', () => {
      setBoxSelectMode(!state.boxSelectMode);
      if (!state.boxSelectMode && state.multiSelectedIds.size > 0) {
        state.multiSelectedIds.clear();
        requestRender();
      }
    });
  }

  if (panLockBtn) {
    panLockBtn.addEventListener('click', () => {
      setPanLockMode(!state.panLockMode);
    });
  }

  if (undoBtn) {
    undoBtn.addEventListener('click', () => {
      ensureAudioContext();
      performUndo();
    });
  }

  arrangeBtn.addEventListener('click', () => {
    ensureAudioContext();
    arrangeUnplacedPieces(false);
  });

  if (colorSortBtn) {
    colorSortBtn.addEventListener('click', () => {
      ensureAudioContext();
      arrangeUnplacedPieces(true);
    });
  }

  if (trayToggleBtn) {
    trayToggleBtn.addEventListener('click', () => {
      setTrayOpen(!state.trayOpen);
    });
  }

  if (closeTrayBtn) {
    closeTrayBtn.addEventListener('click', () => setTrayOpen(false));
  }

  if (pieceTray) {
    pieceTray.querySelectorAll('.tray-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.trayFilter = btn.dataset.trayFilter || 'all';
        pieceTray.querySelectorAll('.tray-tab-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderPieceTray();
      });
    });
  }

  hintBtn.addEventListener('click', () => {
    ensureAudioContext();
    triggerHint();
  });

  if (previewToggleBtn) {
    previewToggleBtn.addEventListener('click', () => {
      state.previewPinned = !state.previewPinned;
      syncPreviewFloating();
    });
  }

  if (closePreviewBtn) {
    closePreviewBtn.addEventListener('click', () => {
      state.previewPinned = false;
      state.previewPeek = false;
      state.previewExpanded = false;
      syncPreviewFloating();
    });
  }

  if (previewShrinkBtn) {
    previewShrinkBtn.addEventListener('click', () => {
      state.previewExpanded = false;
      syncPreviewFloating();
    });
  }

  if (previewZoomInBtn) {
    previewZoomInBtn.addEventListener('click', () => zoomPreviewAt(state.previewView.scale * 1.3));
  }
  if (previewZoomOutBtn) {
    previewZoomOutBtn.addEventListener('click', () => zoomPreviewAt(state.previewView.scale / 1.3));
  }
  if (previewZoomResetBtn) {
    previewZoomResetBtn.addEventListener('click', resetPreviewZoom);
  }

  if (previewFloatingImg) {
    previewFloatingImg.addEventListener('dragstart', (e) => e.preventDefault());
  }

  if (previewViewport) {
    previewViewport.addEventListener('dragstart', (e) => e.preventDefault());

    previewViewport.addEventListener(
      'wheel',
      (e) => {
        if (!state.previewExpanded) return;
        e.preventDefault();
        e.stopPropagation();
        const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
        zoomPreviewAt(state.previewView.scale * factor, e.clientX, e.clientY);
      },
      { passive: false }
    );

    previewViewport.addEventListener('dblclick', (e) => {
      if (!state.previewExpanded) return;
      e.preventDefault();
      if (state.previewView.scale > 1.05) {
        resetPreviewZoom();
      } else {
        zoomPreviewAt(2.2, e.clientX, e.clientY);
      }
    });

    previewViewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      previewActivePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (state.previewExpanded && previewActivePointers.size === 2) {
        state.previewView.panning = false;
        state.previewView.pointerId = null;
        const pts = Array.from(previewActivePointers.values());
        previewPinchState = {
          lastDist: Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
          lastMidX: (pts[0].x + pts[1].x) / 2,
          lastMidY: (pts[0].y + pts[1].y) / 2
        };
        previewViewport.setPointerCapture(e.pointerId);
        return;
      }

      state.previewView.pointerId = e.pointerId;
      state.previewView.startX = e.clientX;
      state.previewView.startY = e.clientY;
      state.previewView.lastX = e.clientX;
      state.previewView.lastY = e.clientY;
      state.previewView.moved = false;
      state.previewView.panning = state.previewExpanded && state.previewView.scale > 1.01;
      previewViewport.setPointerCapture(e.pointerId);
      applyPreviewTransform();
    });

    previewViewport.addEventListener('pointermove', (e) => {
      if (previewActivePointers.has(e.pointerId)) {
        previewActivePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (previewPinchState && previewActivePointers.size === 2 && state.previewExpanded) {
        const pts = Array.from(previewActivePointers.values());
        const dist = Math.max(1, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        state.previewView.x += midX - previewPinchState.lastMidX;
        state.previewView.y += midY - previewPinchState.lastMidY;
        const factor = dist / previewPinchState.lastDist;
        previewPinchState.lastDist = dist;
        previewPinchState.lastMidX = midX;
        previewPinchState.lastMidY = midY;
        state.previewView.moved = true;
        zoomPreviewAt(state.previewView.scale * factor, midX, midY);
        return;
      }

      if (e.pointerId !== state.previewView.pointerId) return;
      if (Math.hypot(e.clientX - state.previewView.startX, e.clientY - state.previewView.startY) > 5) {
        state.previewView.moved = true;
      }
      if (state.previewView.panning) {
        state.previewView.x += e.clientX - state.previewView.lastX;
        state.previewView.y += e.clientY - state.previewView.lastY;
        state.previewView.lastX = e.clientX;
        state.previewView.lastY = e.clientY;
        applyPreviewTransform();
      }
    });

    const endPreviewPointer = (e) => {
      previewActivePointers.delete(e.pointerId);
      if (previewActivePointers.size < 2) {
        previewPinchState = null;
      }
      if (previewViewport.hasPointerCapture(e.pointerId)) {
        previewViewport.releasePointerCapture(e.pointerId);
      }
      if (e.pointerId !== state.previewView.pointerId) return;

      const wasTap = !state.previewView.moved && e.type === 'pointerup';
      state.previewView.panning = false;
      state.previewView.pointerId = null;

      if (wasTap) {
        if (!state.previewExpanded) {
          state.previewExpanded = true;
          syncPreviewFloating();
          return;
        }
        if (state.previewView.scale <= 1.01) {
          state.previewExpanded = false;
          syncPreviewFloating();
          return;
        }
      }
      applyPreviewTransform();
    };
    previewViewport.addEventListener('pointerup', endPreviewPointer);
    previewViewport.addEventListener('pointercancel', endPreviewPointer);
  }

  if (rotateSelectedBtn) {
    rotateSelectedBtn.addEventListener('click', () => {
      ensureAudioContext();
      rotateSelectedGroup();
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => setPaused(!state.isPaused));
  }

  if (resumePauseBtn) {
    resumePauseBtn.addEventListener('click', () => setPaused(false));
  }

  if (focusModeBtn) {
    focusModeBtn.addEventListener('click', () => setFocusMode(!state.focusMode));
  }

  if (exitFocusBtn) {
    exitFocusBtn.addEventListener('click', () => setFocusMode(false));
  }

  if (startDailyBtn) {
    startDailyBtn.addEventListener('click', () => {
      ensureAudioContext();
      startDailyChallenge();
    });
  }

  // トリミングモーダルの操作イベント
  if (cancelCropBtn) cancelCropBtn.addEventListener('click', closeCropModal);
  if (cropUseOriginalBtn) {
    cropUseOriginalBtn.addEventListener('click', () => {
      if (!cropState.img) return;
      const origUrl = cropState.originalDataUrl;
      const name = cropState.fileName;
      closeCropModal();
      commitLoadedImageDataUrl(origUrl, name);
    });
  }
  if (cropApplyBtn) cropApplyBtn.addEventListener('click', applyCropAndStart);
  if (cropRatios) {
    cropRatios.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        cropRatios.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
        setCropRatioMode(btn.dataset.ratio);
      });
    });
  }
  if (cropCanvas) {
    cropCanvas.addEventListener('pointerdown', (e) => {
      if (!cropState.img) return;
      const bounds = cropCanvas.getBoundingClientRect();
      const px = (e.clientX - bounds.left) / Math.max(1, bounds.width);
      const py = (e.clientY - bounds.top) / Math.max(1, bounds.height);
      const r = cropState.rect;
      const hitTolX = 16 / Math.max(1, bounds.width);
      const hitTolY = 16 / Math.max(1, bounds.height);

      let mode = null;
      if (Math.abs(px - r.x) <= hitTolX && Math.abs(py - r.y) <= hitTolY) mode = 'nw';
      else if (Math.abs(px - (r.x + r.w)) <= hitTolX && Math.abs(py - r.y) <= hitTolY) mode = 'ne';
      else if (Math.abs(px - r.x) <= hitTolX && Math.abs(py - (r.y + r.h)) <= hitTolY) mode = 'sw';
      else if (Math.abs(px - (r.x + r.w)) <= hitTolX && Math.abs(py - (r.y + r.h)) <= hitTolY) mode = 'se';
      else if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) mode = 'move';

      if (!mode) return;
      cropState.mode = mode;
      cropState.pointerId = e.pointerId;
      cropState.startPx = px;
      cropState.startPy = py;
      cropState.startRect = { ...r };
      cropCanvas.setPointerCapture(e.pointerId);
    });

    cropCanvas.addEventListener('pointermove', (e) => {
      if (!cropState.mode || e.pointerId !== cropState.pointerId || !cropState.img) return;
      const bounds = cropCanvas.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - bounds.left) / Math.max(1, bounds.width)));
      const py = Math.max(0, Math.min(1, (e.clientY - bounds.top) / Math.max(1, bounds.height)));
      const sr = cropState.startRect;
      const minSize = 0.1;

      if (cropState.mode === 'move') {
        const dx = px - cropState.startPx;
        const dy = py - cropState.startPy;
        cropState.rect.x = Math.max(0, Math.min(1 - sr.w, sr.x + dx));
        cropState.rect.y = Math.max(0, Math.min(1 - sr.h, sr.y + dy));
      } else {
        let left = sr.x;
        let top = sr.y;
        let right = sr.x + sr.w;
        let bottom = sr.y + sr.h;

        if (cropState.mode.includes('w')) left = Math.min(right - minSize, px);
        if (cropState.mode.includes('e')) right = Math.max(left + minSize, px);
        if (cropState.mode.includes('n')) top = Math.min(bottom - minSize, py);
        if (cropState.mode.includes('s')) bottom = Math.max(top + minSize, py);

        let w = right - left;
        let h = bottom - top;

        if (cropState.aspectRatio) {
          const imgRatio = cropState.img.naturalWidth / cropState.img.naturalHeight;
          const desiredH = (w * imgRatio) / cropState.aspectRatio;
          if (cropState.mode.includes('n')) {
            top = Math.max(0, bottom - desiredH);
            h = bottom - top;
            w = (h * cropState.aspectRatio) / imgRatio;
            if (cropState.mode.includes('w')) left = Math.max(0, right - w);
          } else {
            bottom = Math.min(1, top + desiredH);
            h = bottom - top;
            w = (h * cropState.aspectRatio) / imgRatio;
            if (cropState.mode.includes('w')) left = Math.max(0, right - w);
          }
          if (left + w > 1) w = 1 - left;
          h = (w * imgRatio) / cropState.aspectRatio;
          if (top + h > 1) {
            h = 1 - top;
            w = (h * cropState.aspectRatio) / imgRatio;
          }
        }

        cropState.rect = {
          x: Math.max(0, left),
          y: Math.max(0, top),
          w: Math.max(minSize, Math.min(1 - Math.max(0, left), w)),
          h: Math.max(minSize, Math.min(1 - Math.max(0, top), h))
        };
      }
      drawCropCanvas();
    });

    const endCropDrag = (e) => {
      if (cropState.pointerId === e.pointerId) {
        if (cropCanvas.hasPointerCapture(e.pointerId)) {
          cropCanvas.releasePointerCapture(e.pointerId);
        }
        cropState.mode = null;
        cropState.pointerId = null;
      }
    };
    cropCanvas.addEventListener('pointerup', endCropDrag);
    cropCanvas.addEventListener('pointercancel', endCropDrag);
  }

  resumeSessionBtn.addEventListener('click', () => {
    ensureAudioContext();
    resumeSavedSession();
  });

  openAchievementsBtn.addEventListener('click', openAchievements);
  closeAchievementsBtn.addEventListener('click', closeAchievements);
  achievementsOverlay.addEventListener('click', (e) => {
    if (e.target === achievementsOverlay) {
      closeAchievements();
    }
  });

  // キーボードショートカット（Ctrl+Z: 戻す / R: 回転 / Space長押し: 完成図確認 / P: 一時停止 / F: 集中モード / Esc: モーダル閉じる）
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) {
      return;
    }

    if (e.key === 'Escape') {
      if (confirmOverlay && !confirmOverlay.classList.contains('hidden')) {
        resolveConfirmDialog(false);
      } else if (state.previewExpanded) {
        state.previewExpanded = false;
        syncPreviewFloating();
      } else if (viewerOverlay && !viewerOverlay.classList.contains('hidden')) {
        closeArtworkViewer();
      } else if (statsOverlay && !statsOverlay.classList.contains('hidden')) {
        closeStats();
      } else if (state.timelapse && state.timelapse.active) {
        stopTimelapseReplay(true);
      } else if (state.isPaused) {
        setPaused(false);
      } else if (cropOverlay && !cropOverlay.classList.contains('hidden')) {
        closeCropModal();
      } else if (!settingsOverlay.classList.contains('hidden')) {
        closeSettings();
      } else if (!galleryOverlay.classList.contains('hidden')) {
        closeGallery();
      } else if (!achievementsOverlay.classList.contains('hidden')) {
        closeAchievements();
      } else if (state.multiSelectedIds.size > 0 || state.boxSelectMode) {
        state.multiSelectedIds.clear();
        setBoxSelectMode(false);
        requestRender();
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z') && !e.shiftKey) {
      if (state.image && !state.isCleared && !state.isPaused && state.undoStack.length > 0) {
        e.preventDefault();
        ensureAudioContext();
        performUndo();
      }
      return;
    }

    if (!state.image) return;

    if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      setFocusMode(!state.focusMode);
      return;
    }

    if (state.isCleared) return;

    if ((e.key === 'p' || e.key === 'P') && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      setPaused(!state.isPaused);
      return;
    }

    if (e.code === 'Space' && !e.repeat && !state.isPaused) {
      e.preventDefault();
      state.previewPeek = true;
      syncPreviewFloating();
      return;
    }

    if (!state.rotationMode || state.isPaused) return;
    if (e.key !== 'r' && e.key !== 'R') return;
    const targetGroup = state.drag.active
      ? state.drag.groupPieces
      : state.hoverPiece && !state.hoverPiece.locked
        ? getGroupPieces(state.hoverPiece.groupId)
        : null;
    if (targetGroup && targetGroup.length > 0) {
      e.preventDefault();
      ensureAudioContext();
      rotateGroup90(targetGroup);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && state.previewPeek) {
      state.previewPeek = false;
      syncPreviewFloating();
    }
  });

  window.addEventListener('beforeunload', saveActiveSessionNow);

  soundToggle.addEventListener('change', () => {
    state.soundEnabled = soundToggle.checked;
    syncSoundUi();
    saveUserPreferences();
  });

  function setSoundVolumeFromSlider(val) {
    state.soundVolume = Math.max(0, Math.min(1, Number(val) / 100));
    state.profile.soundVolume = state.soundVolume;
    updateSfxGain();
    syncSoundUi();
    savePlayerProfile();
    saveUserPreferences();
  }

  if (soundVolume) {
    soundVolume.addEventListener('input', () => setSoundVolumeFromSlider(soundVolume.value));
  }
  if (settingsSoundVolume) {
    settingsSoundVolume.addEventListener('input', () => setSoundVolumeFromSlider(settingsSoundVolume.value));
    settingsSoundVolume.addEventListener('change', () => playSnapSound(true, true));
  }

  bgmToggle.addEventListener('change', () => {
    state.bgmEnabled = bgmToggle.checked;
    syncBgmUi();
    saveUserPreferences();
    if (state.bgmEnabled) {
      startBgm();
    } else {
      stopBgm();
    }
  });

  bgmTrackSelect.addEventListener('change', () => {
    switchBgmTrack(bgmTrackSelect.value);
    saveUserPreferences();
  });

  bgmVolume.addEventListener('input', () => {
    state.bgmVolume = Number(bgmVolume.value) / 100;
    syncBgmUi();
    saveUserPreferences();
    if (state.bgmEnabled) {
      if (!state.bgm.isPlaying) {
        startBgm();
      } else {
        updateBgmGain(0.08);
      }
    }
  });

  // ブラウザの自動再生制限に合わせ、最初のユーザー操作でBGM・環境音を開始
  function handleFirstGesture(event) {
    if (event.target && event.target.closest && event.target.closest('.bgm-toggle-label')) {
      return;
    }
    if (state.bgmEnabled && !state.bgm.isPlaying) {
      startBgm();
    }
    if (state.ambientType && state.ambientType !== 'off' && !state.ambient.isPlaying) {
      startAmbient();
    }
  }

  window.addEventListener('pointerdown', handleFirstGesture);
  window.addEventListener('keydown', handleFirstGesture);
  window.addEventListener('drop', handleFirstGesture);

  // タブが非表示の間はBGM・環境音を一時停止＆途中経過を自動保存し、復帰時に再開
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      saveActiveSessionNow();
      if (state.bgm.isPlaying) {
        stopBgm(0.15);
      }
      if (state.ambient.isPlaying) {
        stopAmbient(0.15);
      }
    } else if (state.audioCtx) {
      if (state.bgmEnabled) startBgm();
      if (state.ambientType && state.ambientType !== 'off') startAmbient();
    }
  });

  // キャンバスへの Pointer Events & ズーム操作登録
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUpOrCancel);
  canvas.addEventListener('pointercancel', onPointerUpOrCancel);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', onWheelZoom, { passive: false });

  zoomInBtn.addEventListener('click', () => zoomByFactor(1.2));
  zoomOutBtn.addEventListener('click', () => zoomByFactor(1 / 1.2));
  zoomResetBtn.addEventListener('click', resetView);

  // 画面への画像ドラッグ＆ドロップ読み込み（外部ファイルドラッグのみ反応）
  let dragDepth = 0;

  function isFileDragEvent(e) {
    return Boolean(e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files'));
  }

  window.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  window.addEventListener('drop', (e) => {
    e.preventDefault();
  });

  canvasWrapper.addEventListener('dragenter', (e) => {
    if (!isFileDragEvent(e)) return;
    e.preventDefault();
    dragDepth++;
    canvasWrapper.classList.add('drag-over');
  });

  canvasWrapper.addEventListener('dragleave', (e) => {
    if (!isFileDragEvent(e)) return;
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      canvasWrapper.classList.remove('drag-over');
    }
  });

  canvasWrapper.addEventListener('dragover', (e) => {
    if (!isFileDragEvent(e)) return;
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'copy';
    }
  });

  canvasWrapper.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    canvasWrapper.classList.remove('drag-over');
    if (!isFileDragEvent(e)) return;
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      loadImageFile(file);
    }
  });

  // ウィンドウリサイズ追従
  let resizeTimerId = null;
  window.addEventListener('resize', () => {
    if (resizeTimerId !== null) clearTimeout(resizeTimerId);
    resizeTimerId = setTimeout(() => {
      resizeTimerId = null;
      resizeCanvas();
      if (cropOverlay && !cropOverlay.classList.contains('hidden') && cropState.img) {
        setupCropCanvasSize();
        drawCropCanvas();
      }
    }, 80);
  });

  // =========================================================================
  // 起動時スプラッシュ演出（Created by Uruu → Gemini → タイトル画面 → 本編）
  // =========================================================================
  let titleActiveCleanup = null;

  function updateTitleOverlayExtras(fromApp = false) {
    if (titlePromptText) {
      if (fromApp && state.image && !state.isCleared) {
        titlePromptText.textContent = 'クリック / タップでパズルへ戻る';
      } else {
        titlePromptText.textContent = 'クリック / タップしてはじめる';
      }
    }
    updateResumeButtonUi();
  }

  function openTitleScreenFromApp() {
    if (!titleOverlay) return;
    if (state.image && !state.isCleared && !state.isPaused && state.timer.intervalId !== null) {
      saveActiveSessionNow();
      stopTimer();
      state.titlePausedTimer = true;
    } else {
      state.titlePausedTimer = false;
    }
    showTitleScreen(true);
  }

  function showTitleScreen(fromApp = false) {
    if (!titleOverlay) return;
    if (titleActiveCleanup) {
      titleActiveCleanup();
      titleActiveCleanup = null;
    }

    let canDismiss = false;
    let dismissed = false;

    updateTitleOverlayExtras(fromApp);
    titleOverlay.classList.remove('hidden', 'is-fading-out', 'is-active');
    requestAnimationFrame(() => {
      titleOverlay.classList.add('is-active');
    });

    // スプラッシュスキップ直後の誤爆（クリックスルー）を防ぐ待機時間
    const readyTimerId = setTimeout(() => {
      canDismiss = true;
    }, fromApp ? 180 : 320);

    const cleanup = () => {
      clearTimeout(readyTimerId);
      titleOverlay.removeEventListener('pointerdown', onTitleDismiss);
      titleOverlay.removeEventListener('click', onTitleDismiss);
      window.removeEventListener('keydown', onTitleKeyDown);
      if (titleResumeBtn) {
        titleResumeBtn.removeEventListener('pointerdown', onTitleResumePointer);
        titleResumeBtn.removeEventListener('click', onTitleResumeClick);
      }
    };
    titleActiveCleanup = cleanup;

    const closeOverlay = (afterClose = null) => {
      if (dismissed) return;
      dismissed = true;
      cleanup();
      titleActiveCleanup = null;

      titleOverlay.classList.add('is-fading-out');
      setTimeout(() => {
        titleOverlay.classList.add('hidden');
        if (state.titlePausedTimer) {
          state.titlePausedTimer = false;
          if (state.image && !state.isCleared && !state.isPaused) {
            startTimer(state.timer.elapsedSec);
          }
        }
        if (afterClose) afterClose();
      }, 580);
    };

    const onTitleDismiss = (e) => {
      if (e && e.target && titleResumeBtn && e.target.closest && e.target.closest('#titleResumeBtn')) {
        return;
      }
      if (!canDismiss || dismissed) return;
      if (e && e.type === 'pointerdown') {
        e.preventDefault();
      }
      closeOverlay();
    };

    const onTitleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      onTitleDismiss(e);
    };

    const onTitleResumePointer = (e) => {
      e.stopPropagation();
    };

    const onTitleResumeClick = (e) => {
      e.stopPropagation();
      if (!canDismiss || dismissed) return;
      ensureAudioContext();
      closeOverlay(() => {
        resumeSavedSession();
      });
    };

    titleOverlay.addEventListener('pointerdown', onTitleDismiss);
    titleOverlay.addEventListener('click', onTitleDismiss);
    window.addEventListener('keydown', onTitleKeyDown);
    if (titleResumeBtn) {
      titleResumeBtn.addEventListener('pointerdown', onTitleResumePointer);
      titleResumeBtn.addEventListener('click', onTitleResumeClick);
    }
  }

  function runSplashSequence() {
    if (!splashOverlay || !splashSceneCreator || !splashSceneGemini) {
      showTitleScreen();
      return;
    }

    const scenes = [splashSceneCreator, splashSceneGemini];
    const timers = [];
    let finished = false;

    const schedule = (fn, delayMs) => {
      const id = setTimeout(fn, delayMs);
      timers.push(id);
      return id;
    };

    const finishSplash = (e) => {
      if (finished) return;
      if (e && e.type === 'pointerdown') {
        e.preventDefault();
      }
      finished = true;
      for (const id of timers) clearTimeout(id);
      splashOverlay.removeEventListener('pointerdown', finishSplash);
      splashOverlay.removeEventListener('click', finishSplash);
      window.removeEventListener('keydown', onSplashKeyDown);

      showTitleScreen();
      splashOverlay.classList.add('is-fading-out');
      setTimeout(() => {
        splashOverlay.classList.add('hidden');
      }, 620);
    };

    const onSplashKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      finishSplash(e);
    };

    splashOverlay.addEventListener('pointerdown', finishSplash);
    splashOverlay.addEventListener('click', finishSplash);
    window.addEventListener('keydown', onSplashKeyDown);

    // シーン1: Created by Uruu -> シーン2: Gemini -> タイトル画面へ遷移
    const showDuration = 1650;
    const leaveDuration = 500;
    const gapDuration = 180;
    let offset = 180;

    scenes.forEach((scene, index) => {
      schedule(() => {
        scene.classList.remove('is-leaving');
        scene.classList.add('is-active');
      }, offset);

      offset += showDuration;

      schedule(() => {
        scene.classList.remove('is-active');
        scene.classList.add('is-leaving');
      }, offset);

      offset += leaveDuration;
      if (index < scenes.length - 1) {
        offset += gapDuration;
      }
    });

    schedule(() => finishSplash(), offset + 80);
  }

  // 初期化
  loadPlayerProfile();
  initSampleGallery();
  resizeCanvas();
  loadSavedImages();
  runSplashSequence();

  // PWA Service Worker 登録＆キャッシュ更新の自動検知
  let pendingSwWorker = null;
  let swRefreshing = false;

  function showPwaUpdateBanner(worker) {
    pendingSwWorker = worker;
    if (pwaUpdateBanner) pwaUpdateBanner.classList.remove('hidden');
  }

  function hidePwaUpdateBanner() {
    if (pwaUpdateBanner) pwaUpdateBanner.classList.add('hidden');
  }

  if (pwaUpdateNowBtn) {
    pwaUpdateNowBtn.addEventListener('click', () => {
      hidePwaUpdateBanner();
      if (pendingSwWorker) {
        pendingSwWorker.postMessage({ type: 'SKIP_WAITING' });
      } else {
        window.location.reload();
      }
    });
  }

  if (pwaUpdateDismissBtn) {
    pwaUpdateDismissBtn.addEventListener('click', hidePwaUpdateBanner);
  }

  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swRefreshing) return;
      swRefreshing = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          if (reg.waiting && navigator.serviceWorker.controller) {
            showPwaUpdateBanner(reg.waiting);
          }

          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                showPwaUpdateBanner(installing);
              }
            });
          });

          // タブ復帰時および30分ごとに最新キャッシュを確認
          document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
              reg.update().catch(() => {});
            }
          });
          setInterval(() => {
            reg.update().catch(() => {});
          }, 30 * 60 * 1000);
        })
        .catch(() => {});
    });
  }
})();
