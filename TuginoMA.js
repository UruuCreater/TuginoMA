(() => {
  'use strict';

  // DOM要素の取得
  const appContainer = document.querySelector('.app-container');
  const controlPanel = document.getElementById('controlPanel');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileQuickStatus = document.getElementById('mobileQuickStatus');
  const canvasWrapper = document.getElementById('canvasWrapper');
  const canvas = document.getElementById('puzzleCanvas');
  const ctx = canvas.getContext('2d');

  const imageInput = document.getElementById('imageInput');
  const selectImageBtn = document.getElementById('selectImageBtn');
  const openGalleryBtn = document.getElementById('openGalleryBtn');
  const savedCountBadge = document.getElementById('savedCountBadge');
  const emptySelectBtn = document.getElementById('emptySelectBtn');
  const emptyGalleryBtn = document.getElementById('emptyGalleryBtn');
  const resumeSessionBtn = document.getElementById('resumeSessionBtn');
  const sampleGrid = document.getElementById('sampleGrid');
  const presetSelect = document.getElementById('presetSelect');
  const rowsInput = document.getElementById('rowsInput');
  const colsInput = document.getElementById('colsInput');
  const startBtn = document.getElementById('startBtn');
  const guideToggle = document.getElementById('guideToggle');
  const edgeOnlyToggle = document.getElementById('edgeOnlyToggle');
  const outlineToggle = document.getElementById('outlineToggle');
  const rotationToggle = document.getElementById('rotationToggle');
  const soundToggle = document.getElementById('soundToggle');
  const bgmChip = document.getElementById('bgmChip');
  const bgmToggle = document.getElementById('bgmToggle');
  const bgmTrackSelect = document.getElementById('bgmTrackSelect');
  const bgmVolume = document.getElementById('bgmVolume');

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
  const levelUpOverlay = document.getElementById('levelUpOverlay');
  const levelUpParticles = document.getElementById('levelUpParticles');
  const levelUpPrev = document.getElementById('levelUpPrev');
  const levelUpNext = document.getElementById('levelUpNext');
  const levelUpRankTitle = document.getElementById('levelUpRankTitle');
  const levelUpSub = document.getElementById('levelUpSub');
  const levelUpUnlocks = document.getElementById('levelUpUnlocks');
  const closeLevelUpBtn = document.getElementById('closeLevelUpBtn');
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
  const snapSoundSelect = document.getElementById('snapSoundSelect');
  const previewSnapSoundBtn = document.getElementById('previewSnapSoundBtn');
  const rotateSoundSelect = document.getElementById('rotateSoundSelect');
  const previewRotateSoundBtn = document.getElementById('previewRotateSoundBtn');
  const playTools = document.getElementById('playTools');
  const arrangeBtn = document.getElementById('arrangeBtn');
  const hintBtn = document.getElementById('hintBtn');
  const rotationHintPill = document.getElementById('rotationHintPill');
  const replayBtn = document.getElementById('replayBtn');
  const closeClearBtn = document.getElementById('closeClearBtn');
  const clearSelectImageBtn = document.getElementById('clearSelectImageBtn');
  const clearOpenGalleryBtn = document.getElementById('clearOpenGalleryBtn');
  const galleryOverlay = document.getElementById('galleryOverlay');
  const galleryList = document.getElementById('galleryList');
  const importSaveInput = document.getElementById('importSaveInput');
  const importSaveBtn = document.getElementById('importSaveBtn');
  const exportSaveBtn = document.getElementById('exportSaveBtn');
  const closeGalleryBtn = document.getElementById('closeGalleryBtn');
  const openSettingsBtn = document.getElementById('openSettingsBtn');
  const settingsOverlay = document.getElementById('settingsOverlay');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const settingsImportBtn = document.getElementById('settingsImportBtn');
  const settingsExportBtn = document.getElementById('settingsExportBtn');
  const resetImagesBtn = document.getElementById('resetImagesBtn');
  const resetLevelBtn = document.getElementById('resetLevelBtn');
  const settingsImagesSummary = document.getElementById('settingsImagesSummary');
  const settingsLevelSummary = document.getElementById('settingsLevelSummary');
  const splashOverlay = document.getElementById('splashOverlay');
  const splashSceneCreator = document.getElementById('splashSceneCreator');
  const splashSceneGemini = document.getElementById('splashSceneGemini');
  const zoomControls = document.getElementById('zoomControls');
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
      achievements: []
    },
    rows: 4,
    cols: 4,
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
    edgeOnly: false,
    emphasizeOutline: false,
    rotationMode: false,
    soundEnabled: true,
    bgmEnabled: true,
    bgmTrackId: 'lofi',
    bgmVolume: 0.5,
    isCleared: false,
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
      lastY: 0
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

  // ピース配置（吸着・ロック）時の効果音を生成して再生
  function playSnapSound(isLock, forcePreview = false) {
    if (!forcePreview && !state.soundEnabled) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const soundType = state.profile.snapSound || 'classic';

    if (soundType === 'wood') {
      // 木駒（コツン）：温かみのある木製クリック＋胴鳴り
      const body = audioCtx.createOscillator();
      const bodyGain = audioCtx.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(isLock ? 290 : 240, now);
      body.frequency.exponentialRampToValueAtTime(isLock ? 155 : 130, now + 0.065);
      bodyGain.gain.setValueAtTime(0.001, now);
      bodyGain.gain.linearRampToValueAtTime(0.24, now + 0.004);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      body.connect(bodyGain);
      bodyGain.connect(audioCtx.destination);
      body.start(now);
      body.stop(now + 0.09);

      const tap = audioCtx.createOscillator();
      const tapGain = audioCtx.createGain();
      tap.type = 'triangle';
      tap.frequency.setValueAtTime(isLock ? 1050 : 860, now);
      tap.frequency.exponentialRampToValueAtTime(420, now + 0.024);
      tapGain.gain.setValueAtTime(0.001, now);
      tapGain.gain.linearRampToValueAtTime(0.14, now + 0.002);
      tapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      tap.connect(tapGain);
      tapGain.connect(audioCtx.destination);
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
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.075, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.001, t + (idx === 0 ? 0.28 : 0.2));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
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
      osc.frequency.setValueAtTime(isLock ? 587.33 : 440, now);
      filter.type = 'lowpass';
      filter.Q.setValueAtTime(2.0, now);
      filter.frequency.setValueAtTime(3200, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.18);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
      return;
    }

    if (soundType === 'bubble') {
      // 水滴（ポチャン）：柔らかく跳ねるピッチ上昇
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isLock ? 460 : 380, now);
      osc.frequency.exponentialRampToValueAtTime(isLock ? 1020 : 760, now + 0.085);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.19, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
      return;
    }

    // 標準（カチッ）
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    const startFreq = isLock ? 580 : 480;
    const endFreq = isLock ? 920 : 680;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.045);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  // ピース回転時の効果音を生成して再生
  function playRotateSound(forcePreview = false) {
    if (!forcePreview && !state.soundEnabled) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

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
      gain.connect(audioCtx.destination);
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
      gain.connect(audioCtx.destination);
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
      gain.connect(audioCtx.destination);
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
      gain.connect(audioCtx.destination);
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
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // パズル完成時のファンファーレを生成して再生
  function playClearFanfare() {
    if (!state.soundEnabled) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    duckBgmForFanfare();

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
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + note.duration + 0.02);
    });
  }

  // レベルアップ時の華やかな金継ぎチャイム演出音
  function playLevelUpSound() {
    if (!state.soundEnabled) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;

    duckBgmForFanfare();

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
      gain.connect(audioCtx.destination);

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
  // 難易度解析・経験値・レベルアップ・アンロック・実績システム
  // =========================================================================
  const PROFILE_STORAGE_KEY = 'tsuginoma_profile_v1';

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

  const ACHIEVEMENTS = [
    { id: 'first_clear', icon: '✦', title: 'はじめての継ぎ', desc: 'パズルを初めて完成させる' },
    { id: 'no_guide', icon: '☾', title: '記憶の継ぎ師', desc: 'ガイドをOFFのままパズルをクリアする' },
    { id: 'no_assist', icon: '❖', title: '自力の極み', desc: 'ヒント・枠のみを使わずにクリアする' },
    { id: 'rotation_master', icon: '↻', title: '回転の達人', desc: '回転ありモードでクリアする' },
    { id: 'grid_100', icon: '百', title: '百片の境地', desc: '100ピース以上のパズルをクリアする' },
    { id: 'speed_clear', icon: '⚡', title: '電光石火', desc: '16ピース以上を45秒以内でクリアする' },
    { id: 'pieces_500', icon: '✿', title: '五百の軌跡', desc: '累計500ピースを盤面へ配置する' },
    { id: 'level_5', icon: '★', title: '熟練の証', desc: 'レベル5に到達する' }
  ];

  let toastTimerId = null;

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
    }

    applyBackgroundTheme(state.profile.bgTheme);
    renderBgThemeSelector();
    initSampleGallery();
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
            achievements: Array.isArray(parsed.achievements) ? parsed.achievements.filter((x) => typeof x === 'string') : []
          };
        }
      }
    } catch {
      // localStorage利用不可時はデフォルト状態を使用
    }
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

  function updateMobileQuickStatus() {
    if (!mobileQuickStatus) return;
    if (state.image && state.pieces.length > 0) {
      const lockedCount = state.pieces.filter((p) => p.locked).length;
      mobileQuickStatus.textContent = `${lockedCount}/${state.pieces.length} · ${formatTime(state.timer.elapsedSec)}`;
    } else {
      mobileQuickStatus.textContent = `Lv.${state.profile.level}`;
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

  function calculatePuzzleDifficulty(rows, cols, complexity) {
    const comp = complexity || { score: 0.4, multiplier: 1.14, label: '繊細' };
    const pieces = rows * cols;
    const rotMult = state.rotationMode ? 1.35 : 1.0;
    const masterMult = isAllAchievementsUnlocked() ? 1.2 : 1.0;

    // 分割数（ピース数）をべき乗で重み付けし、ピース数が多いほど明確に高難度・高EXPになる設計
    const pieceWeight = Math.pow(pieces, 1.25);
    const index = pieceWeight * comp.multiplier * (state.rotationMode ? 1.25 : 1.0);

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
    const exp = Math.max(10, Math.round(basePieceExp * comp.multiplier * rotMult * masterMult));
    const starText = '★'.repeat(stars);

    return { pieces, rank, stars, exp, complexity: comp, starText, rotMult, masterMult };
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
    const rotLabel = state.rotationMode ? ' × 回転1.35倍' : '';
    const masterLabel = diff.masterMult > 1 ? ' × 金継ぎの加護1.2倍' : '';
    difficultyBadge.title = `難易度: ${diff.rank} ${diff.starText}（${diff.pieces}ピース × 画像複雑度 ${diff.complexity.multiplier.toFixed(2)}倍${rotLabel}${masterLabel} → クリア報酬 +${diff.exp} EXP）`;
  }

  function awardPuzzleClearExp(rows, cols) {
    const diff = calculatePuzzleDifficulty(rows, cols, state.imageComplexity);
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
    const bonusNote = diff.masterMult > 1 ? '（金継ぎの加護+20%）' : '';
    clearDifficultyDetail.textContent = `難易度: ${diff.rank} ${diff.starText}${bonusNote}`;
    clearExpGain.textContent = `+${gainedExp} EXP`;
    clearLevelLabel.textContent = leveledUp ? `Lv.${newLevel} UP!` : `Lv.${newLevel}`;
    clearExpProgress.textContent = `${newExp} / ${newNeeded}`;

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
    const lockedCount = state.pieces.filter((p) => p.locked).length;
    progressText.textContent = `${lockedCount} / ${total}`;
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
      state.pad = Math.ceil(state.tabDepth * 1.35) + 4;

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
      }
    }

    requestRender();
  }

  // =========================================================================
  // ジグソー形状（ベジェ曲線）パス生成
  // =========================================================================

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
   * ピース全体のクローズドパスを構築する
   */
  function buildPiecePath(targetCtx, offsetX, offsetY, w, h, edges, tabDepth) {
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

  /**
   * 各ピースのオフスクリーンCanvas（画像切り抜き＋枠線）をレンダリング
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

    // 1. ジグソー形状でクリッピングして元画像を描画
    pCtx.save();
    buildPiecePath(pCtx, pad, pad, w, h, piece.edges, state.tabDepth);
    pCtx.clip();

    const drawX = pad - piece.col * w;
    const drawY = pad - piece.row * h;
    pCtx.drawImage(state.image, drawX, drawY, state.board.width, state.board.height);

    // 立体感を出すための内側のわずかなハイライト・陰影
    pCtx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    pCtx.lineWidth = 2;
    pCtx.stroke();
    pCtx.restore();

    // 2. 外周の輪郭線
    pCtx.save();
    buildPiecePath(pCtx, pad, pad, w, h, piece.edges, state.tabDepth);
    pCtx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
    pCtx.lineWidth = 1.25;
    pCtx.lineJoin = 'round';
    pCtx.stroke();
    pCtx.restore();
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
      version: 1,
      imageId: state.currentImageId,
      rows: state.rows,
      cols: state.cols,
      elapsedSec: state.timer.elapsedSec,
      rotationMode: state.rotationMode,
      sessionStats: state.sessionStats,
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
      resumeSessionBtn.classList.remove('hidden');
      resumeSessionBtn.textContent = `前回の続きから再開（${session.rows}×${session.cols}・${lockedCount}/${totalCount}）`;
    } else {
      resumeSessionBtn.classList.add('hidden');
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
      alert('前回の画像読み込みに失敗しました。');
      clearActiveSession();
    };
    img.src = entry.dataUrl;
  }

  function createPuzzle(savedSession = null) {
    if (!state.image) return;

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

    state.isCleared = false;
    state.snapFlashes = [];
    state.snapParticles = [];
    state.activeHint = null;
    state.clearAnimation = null;
    state.hoverPiece = null;
    state.sessionStats = savedSession && savedSession.sessionStats
      ? {
          usedGuide: Boolean(savedSession.sessionStats.usedGuide),
          usedEdgeOnly: Boolean(savedSession.sessionStats.usedEdgeOnly),
          usedHint: Boolean(savedSession.sessionStats.usedHint)
        }
      : {
          usedGuide: state.showGuide,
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
    updateDifficultyBadge(state.rows, state.cols);

    state.board = calculateBoardRect();
    state.pieceWidth = state.board.width / state.cols;
    state.pieceHeight = state.board.height / state.rows;
    state.tabDepth = Math.min(state.pieceWidth, state.pieceHeight) * TAB_RATIO;
    state.pad = Math.ceil(state.tabDepth * 1.35) + 4;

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
          canvas: null,
          offWidth: 0,
          offHeight: 0
        };

        renderPieceOffscreen(piece);
        pieces.push(piece);
        pieceByGrid[r][c] = piece;
      }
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

    requestRender();
  }

  /**
   * 未配置のピース（グループ単位）を盤面の外周へ綺麗に整列させる
   */
  function arrangeUnplacedPieces() {
    if (!state.image || state.isCleared || state.pieces.length === 0) return;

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
      groups.push({ members, minX, minY, width: maxX - minX, height: maxY - minY });
    }

    if (groups.length === 0) return;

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

    playSnapSound(false);
    scheduleSaveSession();
    requestRender();
  }

  /**
   * 1ピース・ヒント：未配置ピース1つと正解位置を金色に光らせる
   */
  function triggerHint() {
    if (!state.image || state.isCleared || state.pieces.length === 0) return;

    const candidates = state.pieces.filter((p) => !p.locked && isPieceVisible(p));
    if (candidates.length === 0) return;

    // すでにロック済みのピースに隣接するピースがあれば優先して選ぶ
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const adjacentToLocked = candidates.filter((p) =>
      dirs.some(([dr, dc]) => {
        const nr = p.row + dr;
        const nc = p.col + dc;
        return (
          nr >= 0 &&
          nr < state.rows &&
          nc >= 0 &&
          nc < state.cols &&
          state.pieceByGrid[nr][nc].locked
        );
      })
    );
    const pool = adjacentToLocked.length > 0 ? adjacentToLocked : candidates;
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    state.sessionStats.usedHint = true;
    bringGroupToFront(getGroupPieces(chosen.groupId));
    state.activeHint = {
      piece: chosen,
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
    handleSnapAfterDrop(groupPieces);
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
    // 正確なジグソー形状のパス内判定
    buildPiecePath(hitCtx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth);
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
    if (!state.image || state.pieces.length === 0) return;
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
    const targetPiece = !state.isCleared && !isMiddleClick ? findTopPieceAt(pos.x, pos.y) : null;

    if (!targetPiece) {
      // ピース以外の背景ドラッグ（または中ボタン）でパズル領域をパン移動
      state.view.panning = true;
      state.view.panPointerId = event.pointerId;
      state.view.panLastX = screen.x;
      state.view.panLastY = screen.y;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
      return;
    }

    const groupPieces = getGroupPieces(targetPiece.groupId);
    bringGroupToFront(groupPieces);

    state.drag.active = true;
    state.drag.pointerId = event.pointerId;
    state.drag.groupPieces = groupPieces;
    state.drag.startScreenX = screen.x;
    state.drag.startScreenY = screen.y;
    state.drag.moved = false;
    state.drag.lastX = pos.x;
    state.drag.lastY = pos.y;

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
      if (!state.isCleared && state.pieces.length > 0) {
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

    if (state.view.panning && event.pointerId === state.view.panPointerId) {
      state.view.panning = false;
      state.view.panPointerId = null;
      canvas.style.cursor = state.view.scale !== 1 ? 'move' : 'default';
      return;
    }

    if (!state.drag.active || event.pointerId !== state.drag.pointerId) return;

    const droppedGroup = state.drag.groupPieces;
    const wasTap = !state.drag.moved;
    state.drag.active = false;
    state.drag.pointerId = null;
    state.drag.groupPieces = [];
    canvas.style.cursor = 'default';

    // 回転モード時は移動なしの短タップ／クリックでも90°回転
    if (state.rotationMode && wasTap && event.type === 'pointerup') {
      rotateGroup90(droppedGroup);
      return;
    }

    handleSnapAfterDrop(droppedGroup);
    scheduleSaveSession();
    requestRender();
  }

  // =========================================================================
  // スナップ（盤面吸着 & 隣接ピース合体）・クリア判定
  // =========================================================================
  function triggerSnapFlash(pieces) {
    const now = performance.now();
    const useGoldSnap = isAllAchievementsUnlocked() && state.profile.goldSnapEffect !== false;
    for (const p of pieces) {
      state.snapFlashes.push({
        piece: p,
        startTime: now,
        duration: useGoldSnap ? 420 : 280,
        gold: useGoldSnap
      });
      if (useGoldSnap) {
        const cx = p.x + state.pieceWidth / 2;
        const cy = p.y + state.pieceHeight / 2;
        const count = pieces.length > 4 ? 4 : 12;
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
    let newlyLocked = 0;
    for (const p of groupPieces) {
      if (!p.locked) newlyLocked++;
      p.x = p.targetX;
      p.y = p.targetY;
      p.rotation = 0;
      p.locked = true;
    }
    if (newlyLocked > 0) {
      state.profile.totalPiecesPlaced = (state.profile.totalPiecesPlaced || 0) + newlyLocked;
      savePlayerProfile();
    }
    moveLockedPiecesToBack();
    triggerSnapFlash(groupPieces);
    playSnapSound(true);
    updateProgress();
    checkClear();
  }

  function handleSnapAfterDrop(groupPieces) {
    if (groupPieces.length === 0) return;

    const snapThreshold = Math.max(MIN_SNAP_PX, Math.min(state.pieceWidth, state.pieceHeight) * SNAP_RATIO);

    // 1. 盤面上の正解位置への吸着チェック（向きが0°のときのみ吸着）
    const leader = groupPieces[0];
    if ((leader.rotation || 0) === 0) {
      const distToBoard = Math.hypot(leader.x - leader.targetX, leader.y - leader.targetY);
      if (distToBoard <= snapThreshold) {
        lockGroupToBoard(groupPieces);
        return;
      }
    }

    // 2. 隣接する別グループとの合体チェック（連鎖合体・回転一致も考慮）
    const directions = [
      { dr: -1, dc: 0 },
      { dr: 1, dc: 0 },
      { dr: 0, dc: -1 },
      { dr: 0, dc: 1 }
    ];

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

        for (const dir of directions) {
          const nr = piece.row + dir.dr;
          const nc = piece.col + dir.dc;
          if (nr < 0 || nr >= state.rows || nc < 0 || nc >= state.cols) continue;

          const neighbor = state.pieceByGrid[nr][nc];
          if (!neighbor || neighbor.groupId === currentGroupId) continue;
          if (!isPieceVisible(neighbor)) continue;
          if ((neighbor.rotation || 0) !== pieceRot) continue;

          // neighbor の現在位置から見た piece の理想位置（回転対応）
          const baseDx = -dir.dc * state.pieceWidth;
          const baseDy = -dir.dr * state.pieceHeight;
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

            if (neighbor.locked) {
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
      // 全ピースが1つのグループに完成し向きも正しければ自動的に盤面中央へ吸着してクリア
      if (currentGroup.length === state.pieces.length && (currentGroup[0].rotation || 0) === 0) {
        lockGroupToBoard(currentGroup);
      } else {
        triggerSnapFlash(currentGroup);
        playSnapSound(false);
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
    stopTimer();
    clearActiveSession();
    playTools.classList.add('hidden');

    // 枠のみフィルターがONだった場合は完成図が綺麗に見えるよう解除
    if (state.edgeOnly) {
      state.edgeOnly = false;
      edgeOnlyToggle.checked = false;
    }

    clearPieces.textContent = String(state.pieces.length);
    clearTime.textContent = formatTime(state.timer.elapsedSec);
    updateClearRecordDisplay(recordClearForCurrentImage(state.rows, state.cols, state.timer.elapsedSec));
    const expResult = awardPuzzleClearExp(state.rows, state.cols);
    updateClearExpDisplay(expResult);
    evaluateAchievementsOnClear(state.rows, state.cols, state.timer.elapsedSec);

    startClearKintsugiAnimation();
    playClearFanfare();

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

    // 1. 盤面ベース領域の描画
    ctx.save();
    ctx.fillStyle = 'rgba(17, 19, 24, 0.74)';
    ctx.fillRect(b.x, b.y, b.width, b.height);

    // ガイド画像（透過完成図）の描画
    if (state.showGuide) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.drawImage(state.image, b.x, b.y, b.width, b.height);
      ctx.restore();
    }

    // 盤面の外枠線
    ctx.strokeStyle = state.isCleared ? 'rgba(107, 191, 138, 0.85)' : 'rgba(226, 190, 114, 0.36)';
    ctx.lineWidth = state.isCleared ? 2.5 : 1.5;
    ctx.strokeRect(b.x, b.y, b.width, b.height);
    ctx.restore();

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
        buildPiecePath(ctx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth);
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

      // 枠強調ON時の高コントラスト輪郭線（暗い画像・明るい画像・透過画像のいずれでも見やすい二重線）
      if (state.emphasizeOutline && !state.isCleared) {
        ctx.save();
        if (rotRad !== 0) {
          ctx.translate(cx, cy);
          ctx.rotate(rotRad);
          ctx.translate(-cx, -cy);
        }
        buildPiecePath(ctx, piece.x, piece.y, state.pieceWidth, state.pieceHeight, piece.edges, state.tabDepth);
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

    const currentTime = now || performance.now();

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
          buildPiecePath(ctx, p.x, p.y, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth);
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
      if (elapsed >= state.activeHint.duration || p.locked) {
        state.activeHint = null;
      } else {
        const pulse = 0.55 + 0.45 * Math.sin(elapsed * 0.012);
        const fade = elapsed > state.activeHint.duration - 500
          ? (state.activeHint.duration - elapsed) / 500
          : 1;
        const alpha = pulse * fade;

        // 盤面上の正解位置を金色に発光
        ctx.save();
        buildPiecePath(ctx, p.targetX, p.targetY, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth);
        ctx.fillStyle = `rgba(243, 210, 133, ${(alpha * 0.28).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 243, 196, ${(alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = 3;
        ctx.shadowColor = 'rgba(243, 210, 133, 0.9)';
        ctx.shadowBlur = 14;
        ctx.stroke();
        ctx.restore();

        // 対象ピースを金色に発光
        const pcx = p.x + state.pieceWidth / 2;
        const pcy = p.y + state.pieceHeight / 2;
        ctx.save();
        if (p.rotation) {
          ctx.translate(pcx, pcy);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.translate(-pcx, -pcy);
        }
        buildPiecePath(ctx, p.x, p.y, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth);
        ctx.strokeStyle = `rgba(255, 243, 196, ${(alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        ctx.shadowColor = 'rgba(243, 210, 133, 0.95)';
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();

        // ピースと正解位置を結ぶ淡い金色の点線
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = `rgba(243, 210, 133, ${(alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(pcx, pcy);
        ctx.lineTo(p.targetX + state.pieceWidth / 2, p.targetY + state.pieceHeight / 2);
        ctx.stroke();
        ctx.restore();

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
            buildPiecePath(ctx, p.targetX, p.targetY, state.pieceWidth, state.pieceHeight, p.edges, state.tabDepth);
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
    const canExport = count > 0 || state.profile.totalExp > 0;
    savedCountBadge.textContent = String(count);
    exportSaveBtn.disabled = !canExport;
    emptyGalleryBtn.classList.toggle('hidden', count === 0);
    if (count > 0) {
      emptyGalleryBtn.textContent = `保存済みから挑戦 (${count})`;
    }
    updateSettingsUi();
  }

  function updateSettingsUi() {
    const imgCount = state.savedImages.length;
    const { level, totalExp } = state.profile;
    const canExport = imgCount > 0 || totalExp > 0;
    settingsExportBtn.disabled = !canExport;
    exportSaveBtn.disabled = !canExport;
    resetImagesBtn.disabled = imgCount === 0;
    resetLevelBtn.disabled = level <= 1 && totalExp <= 0;
    settingsImagesSummary.textContent = `保存済み画像: ${imgCount}件`;
    settingsLevelSummary.textContent = `現在: Lv.${level}（${getRankTitleForLevel(level)} ／ 累計 ${totalExp} EXP）`;
    if (snapSoundSelect) snapSoundSelect.value = state.profile.snapSound || 'classic';
    if (rotateSoundSelect) rotateSoundSelect.value = state.profile.rotateSound || 'tick';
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
    if (!confirm(`取り込んだ画像（${state.savedImages.length}件）とすべてのクリア記録をリセットしますか？\nこの操作は元に戻せません。`)) {
      return;
    }

    await dbClearImages();
    state.savedImages = [];
    clearActiveSession();
    resetToEmptyState();
    updateSavedCountUi();
    if (!galleryOverlay.classList.contains('hidden')) {
      renderGallery();
    }
    alert('取り込んだ画像とクリア記録をリセットしました。');
  }

  function resetPlayerLevel() {
    if (state.profile.level <= 1 && state.profile.totalExp <= 0) return;
    if (!confirm(`現在のレベル（Lv.${state.profile.level} ／ 累計 ${state.profile.totalExp} EXP）を Lv.1 にリセットしますか？\nこの操作は元に戻せません。`)) {
      return;
    }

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
      achievements: state.profile.achievements || []
    };
    savePlayerProfile();
    updateLevelUi();
    updateAchievementsUi();
    alert('レベルと経験値をリセットしました。');
  }

  function resetToEmptyState() {
    stopTimer();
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
    updateDifficultyBadge();
    updateResumeButtonUi();
    updateMobileQuickStatus();
    resetView();
    requestRender();
  }

  function playSavedImage(id, presetRows, presetCols) {
    const entry = state.savedImages.find((item) => item.id === id);
    if (!entry) return;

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
      alert('保存済み画像の読み込みに失敗しました。');
    };
    img.src = entry.dataUrl;
  }

  async function deleteSavedImage(id) {
    const entry = state.savedImages.find((item) => item.id === id);
    if (!entry) return;

    if (!confirm(`「${entry.name}」とこの画像のクリア記録を削除しますか？`)) {
      return;
    }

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

    const sorted = [...state.savedImages].sort(
      (a, b) => (b.lastPlayedAt || b.createdAt || 0) - (a.lastPlayedAt || a.createdAt || 0)
    );

    for (const entry of sorted) {
      const isActive = entry.id === state.currentImageId;
      const item = document.createElement('div');
      item.className = `gallery-item${isActive ? ' is-active' : ''}`;

      const thumb = document.createElement('img');
      thumb.className = 'gallery-thumb';
      thumb.src = entry.thumbnailUrl || entry.dataUrl;
      thumb.alt = entry.name;

      const info = document.createElement('div');
      info.className = 'gallery-info';

      const head = document.createElement('div');
      head.className = 'gallery-item-head';

      const nameWrap = document.createElement('div');
      const nameSpan = document.createElement('span');
      nameSpan.className = 'gallery-item-name';
      nameSpan.textContent = entry.name;
      nameSpan.title = entry.name;
      nameWrap.appendChild(nameSpan);

      if (isActive) {
        const tag = document.createElement('span');
        tag.className = 'gallery-active-tag';
        tag.textContent = '選択中';
        nameWrap.appendChild(tag);
      }

      const actions = document.createElement('div');
      actions.className = 'gallery-item-actions';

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
      alert('出力する保存データがありません。');
      return;
    }

    const now = new Date();
    const pad2 = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}_${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;

    const payload = {
      app: 'TuginoMA',
      version: 1,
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
        alert('JSONファイルの形式が正しくありません。');
        return;
      }

      if (!parsed || (parsed.app !== 'TuginoMA' && parsed.app !== 'tsuginoma' && parsed.app !== 'jigsaw_puzzle') || !Array.isArray(parsed.images)) {
        alert('ツギノマのセーブデータではありません。');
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

        if (
          incExp > state.profile.totalExp ||
          incPieces > (state.profile.totalPiecesPlaced || 0) ||
          mergedAch.length > (state.profile.achievements || []).length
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
            achievements: mergedAch
          };
          savePlayerProfile();
          updateLevelUi();
          updateAchievementsUi();
          profileUpdated = true;
        }
      }

      updateSavedCountUi();
      renderGallery();

      if (addedCount === 0 && mergedCount === 0 && !profileUpdated) {
        alert('読み込める新しいセーブデータが見つかりませんでした。');
      } else {
        const parts = [`新規追加: ${addedCount}件`, `既存統合: ${mergedCount}件`];
        if (profileUpdated) {
          parts.push(`レベル復元: Lv.${state.profile.level}`);
        }
        alert(`セーブデータを読み込みました（${parts.join(' ／ ')}）`);
      }
    };
    reader.onerror = () => {
      alert('セーブデータの読み込みに失敗しました。');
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

  function generateSampleArtworkDataUrl(artwork, width = 960, height = 720) {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    const sCtx = c.getContext('2d');
    artwork.draw(sCtx, width, height);
    return c.toDataURL('image/png');
  }

  function loadSampleArtwork(artwork) {
    ensureAudioContext();
    const dataUrl = generateSampleArtworkDataUrl(artwork, 960, 720);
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
          name: `${artwork.name}（サンプル）`,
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

  function initSampleGallery() {
    if (!sampleGrid) return;
    sampleGrid.innerHTML = '';
    const isMaster = isAllAchievementsUnlocked();
    for (const art of SAMPLE_ARTWORKS) {
      const isLocked = Boolean(art.requiresAllAchievements && !isMaster);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sample-card${art.requiresAllAchievements ? ' is-special' : ''}${isLocked ? ' is-locked' : ''}`;
      btn.disabled = isLocked;
      btn.title = isLocked
        ? `全実績コンプリートで解放：${art.name}`
        : `サンプル「${art.name}」でパズルを開始`;

      const thumb = document.createElement('img');
      thumb.className = 'sample-thumb';
      thumb.src = generateSampleArtworkDataUrl(art, 240, 180);
      thumb.alt = art.name;

      const label = document.createElement('span');
      label.className = 'sample-name';
      label.textContent = isLocked ? `🔒 ${art.name}` : art.requiresAllAchievements ? `✦ ${art.name}` : art.name;

      btn.appendChild(thumb);
      btn.appendChild(label);
      if (!isLocked) {
        btn.addEventListener('click', () => loadSampleArtwork(art));
      }
      sampleGrid.appendChild(btn);
    }
  }

  // =========================================================================
  // 画像読み込み処理（ファイル選択 & ドラッグ＆ドロップ）
  // =========================================================================
  function loadImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      alert('画像ファイルを選択してください。');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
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
            name: file.name || '画像',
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
      img.onerror = () => {
        alert('画像の読み込みに失敗しました。別の画像でお試しください。');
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
  selectImageBtn.addEventListener('click', () => imageInput.click());
  emptySelectBtn.addEventListener('click', () => imageInput.click());
  mobileMenuBtn.addEventListener('click', () => {
    setMobileMenuOpen(!controlPanel.classList.contains('is-menu-open'));
  });
  openGalleryBtn.addEventListener('click', openGallery);
  emptyGalleryBtn.addEventListener('click', openGallery);
  importSaveBtn.addEventListener('click', () => importSaveInput.click());
  importSaveInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      importSaveData(file);
    }
    importSaveInput.value = '';
  });
  exportSaveBtn.addEventListener('click', exportSaveData);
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
  goldSnapToggle.addEventListener('change', () => {
    if (!isAllAchievementsUnlocked()) return;
    state.profile.goldSnapEffect = goldSnapToggle.checked;
    savePlayerProfile();
  });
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
    }
  });

  function syncPresetFromInputs() {
    const key = `${rowsInput.value}x${colsInput.value}`;
    const hasPreset = Array.from(presetSelect.options).some((opt) => opt.value === key);
    presetSelect.value = hasPreset ? key : 'custom';
    updateDifficultyBadge(rowsInput.value, colsInput.value);
  }

  rowsInput.addEventListener('input', syncPresetFromInputs);
  colsInput.addEventListener('input', syncPresetFromInputs);

  startBtn.addEventListener('click', () => {
    ensureAudioContext();
    createPuzzle();
  });

  replayBtn.addEventListener('click', () => {
    ensureAudioContext();
    createPuzzle();
  });

  closeClearBtn.addEventListener('click', () => {
    clearOverlay.classList.add('hidden');
  });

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
    scheduleSaveSession();
    requestRender();
  });

  edgeOnlyToggle.addEventListener('change', () => {
    state.edgeOnly = edgeOnlyToggle.checked;
    if (state.edgeOnly) state.sessionStats.usedEdgeOnly = true;
    scheduleSaveSession();
    requestRender();
  });

  outlineToggle.addEventListener('change', () => {
    state.emphasizeOutline = outlineToggle.checked;
    requestRender();
  });

  rotationToggle.addEventListener('change', () => {
    state.rotationMode = rotationToggle.checked;
    rotationHintPill.classList.toggle('hidden', !state.rotationMode);
    updateDifficultyBadge(rowsInput.value, colsInput.value);
    if (state.image && !state.isCleared && state.pieces.length > 0) {
      createPuzzle();
    }
  });

  arrangeBtn.addEventListener('click', () => {
    ensureAudioContext();
    arrangeUnplacedPieces();
  });

  hintBtn.addEventListener('click', () => {
    ensureAudioContext();
    triggerHint();
  });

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

  // 回転モード時の R キーショートカット（ドラッグ中またはホバー中ピースを回転）
  window.addEventListener('keydown', (e) => {
    if (!state.rotationMode || !state.image || state.isCleared) return;
    if (e.key !== 'r' && e.key !== 'R') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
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

  window.addEventListener('beforeunload', saveActiveSessionNow);

  soundToggle.addEventListener('change', () => {
    state.soundEnabled = soundToggle.checked;
  });

  bgmToggle.addEventListener('change', () => {
    state.bgmEnabled = bgmToggle.checked;
    syncBgmUi();
    if (state.bgmEnabled) {
      startBgm();
    } else {
      stopBgm();
    }
  });

  bgmTrackSelect.addEventListener('change', () => {
    switchBgmTrack(bgmTrackSelect.value);
  });

  bgmVolume.addEventListener('input', () => {
    state.bgmVolume = Number(bgmVolume.value) / 100;
    syncBgmUi();
    if (state.bgmEnabled) {
      if (!state.bgm.isPlaying) {
        startBgm();
      } else {
        updateBgmGain(0.08);
      }
    }
  });

  // ブラウザの自動再生制限に合わせ、最初のユーザー操作でBGMを開始
  function handleFirstGesture(event) {
    if (event.target && event.target.closest && event.target.closest('.bgm-toggle-label')) {
      return;
    }
    if (state.bgmEnabled && !state.bgm.isPlaying) {
      startBgm();
    }
  }

  window.addEventListener('pointerdown', handleFirstGesture);
  window.addEventListener('keydown', handleFirstGesture);
  window.addEventListener('drop', handleFirstGesture);

  // タブが非表示の間はBGMを一時停止＆途中経過を自動保存し、復帰時に再開
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      saveActiveSessionNow();
      if (state.bgm.isPlaying) {
        stopBgm(0.15);
      }
    } else if (state.bgmEnabled && state.audioCtx) {
      startBgm();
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

  // 画面への画像ドラッグ＆ドロップ読み込み
  let dragDepth = 0;

  window.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  window.addEventListener('drop', (e) => {
    e.preventDefault();
  });

  canvasWrapper.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    canvasWrapper.classList.add('drag-over');
  });

  canvasWrapper.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      canvasWrapper.classList.remove('drag-over');
    }
  });

  canvasWrapper.addEventListener('dragover', (e) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'copy';
    }
  });

  canvasWrapper.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    canvasWrapper.classList.remove('drag-over');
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
    }, 80);
  });

  // =========================================================================
  // 起動時スプラッシュ演出（Created by Uruu → Gemini → ゲーム画面）
  // =========================================================================
  function runSplashSequence() {
    if (!splashOverlay || !splashSceneCreator || !splashSceneGemini) return;

    const scenes = [splashSceneCreator, splashSceneGemini];
    const timers = [];
    let finished = false;

    const schedule = (fn, delayMs) => {
      const id = setTimeout(fn, delayMs);
      timers.push(id);
      return id;
    };

    const finishSplash = () => {
      if (finished) return;
      finished = true;
      for (const id of timers) clearTimeout(id);
      splashOverlay.removeEventListener('pointerdown', finishSplash);
      splashOverlay.removeEventListener('click', finishSplash);
      window.removeEventListener('keydown', onSplashKeyDown);

      splashOverlay.classList.add('is-fading-out');
      setTimeout(() => {
        splashOverlay.classList.add('hidden');
      }, 620);
    };

    const onSplashKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      finishSplash();
    };

    splashOverlay.addEventListener('pointerdown', finishSplash);
    splashOverlay.addEventListener('click', finishSplash);
    window.addEventListener('keydown', onSplashKeyDown);

    // シーン1: Created by Uruu -> シーン2: Gemini -> フェードアウト遷移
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

    schedule(finishSplash, offset + 80);
  }

  // 初期化
  loadPlayerProfile();
  initSampleGallery();
  resizeCanvas();
  loadSavedImages();
  runSplashSequence();

  // PWA Service Worker 登録（HTTPS または localhost 環境のみで有効化）
  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
