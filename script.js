(() => {
  'use strict';

  const STORAGE_KEY = 'sal-sovanna-little-journey-v1';
  const DB_NAME = 'sal-sovanna-local-diary';
  const DB_STORE = 'files';
  const blankId = () => (globalThis.crypto?.randomUUID?.() || `file-${Date.now()}-${Math.random().toString(16).slice(2)}`);
  const firstDatePhoto = { id: 'asset:firstmeet.png', caption: 'First meet', alt: 'First meet' };
  const chipMongPhoto = { id: 'asset:heldhand.jpg', caption: 'Held hands', alt: 'Held hands' };
  const removedMemoryIds = new Set(['one-month', 'homemade-pasta', 'christmas', 'learning-and-growing']);
  const makeupFavorites = [
    { icon: '👁️', title: 'Eyelashes', note: 'A makeup favorite' },
    { icon: '🌸', title: 'Blush', note: 'A makeup favorite' }
  ];
  const legacyStarterDreams = ['Travel to Switzerland', 'Go on more dates', 'Take more photobooth pictures', 'Celebrate more anniversaries', 'Share more experiences', 'Make more memories'];
  const legacySecretMessage = 'One memory at a time. One day at a time. ♡';
  const starter = {
    schemaVersion: 7,
    homeTitle: 'Sal & Sovanna',
    homeSubtitle: 'Our Little Journey',
    homeDescription: 'Every little moment became a part of our story.',
    secretMessage: 'To: My dearest Sovannaaaaaa 💌\n\nThis is for youuuuu, my Sovannaaaaaa. I realllyyy love u sooo muchhh bbebeeeee. No matter how many pages our story has, you\'ll always be my favourite part of it.\n\nForever yours,\nSal ♡',
    music: null,
    memories: [
      { id: 'first-date', date: 'September 28, 2026', tag: 'OUR FIRST-DATE MEMORY', title: 'A little beginning', description: 'Sal picked Sovanna up. They went to eat meatballs and visited Lucky Mart. One of the earliest date memories shared.', location: '', note: '', photos: [{ ...firstDatePhoto }] },
      { id: 'chip-mong', date: 'October 6, 2026', tag: 'A DAY TO REMEMBER', title: 'Chip Mong Mall', description: 'They spent time together at Chip Mong Mall.', location: 'Chip Mong Mall', note: '', photos: [{ ...chipMongPhoto }] },
      { id: 'aeon-mall-3', date: 'October 13 onward, 2026', tag: 'THE PHOTOBOOTH CHAPTER', title: 'AEON Mall 3', description: 'They ate sushi, walked around together, took photobooth pictures, and watched a movie. They held hands during a ghost scene.', location: 'AEON Mall 3', note: '', photos: [{ id: 'asset:first date.png', caption: 'First-date photobooth', alt: 'First-date photobooth' }, { id: 'asset:firstdate1.jpg', caption: 'First date 1', alt: 'First date 1' }, { id: 'asset:ourfirstphotobooth3.jpg', caption: 'Our first photobooth', alt: 'Our first photobooth' }], videos: [] },
    ],
    favorites: [
      { icon: '✿', title: 'Lilies', note: 'Her favorite flowers' },
      { icon: '♡', title: 'Pink', note: 'A color she loves' },
      { icon: '🍵', title: 'Matcha & milk tea', note: 'Favorite drinks' },
      { icon: '🍑', title: 'Peach', note: 'Her favorite fruit' },
      { icon: '🍗', title: 'Chicken nuggets', note: 'A favorite food' },
      { icon: '🐕', title: 'Dog', note: 'Her favorite animal' },
      { icon: '⛸', title: 'Ice skating', note: 'A hobby she enjoys' },
      { icon: '✧', title: 'Gojo', note: 'From Jujutsu Kaisen' },
      { icon: '☼', title: 'Anua skincare', note: 'A skincare favorite' },
      ...makeupFavorites.map((favorite) => ({ ...favorite })),
      { icon: '⌁', title: 'Switzerland', note: 'A dream destination' }
    ],
    salFavorites: [
      { icon: '🌹', title: 'Rose', note: 'His favorite flower' },
      { icon: '❤️', title: 'Red', note: 'His favorite color' },
      { icon: '🧋', title: 'Iced latte & matcha', note: 'Favorite drinks' },
      { icon: '🍊', title: 'Orange', note: 'His favorite fruit' },
      { icon: '🥟', title: 'Nom pao', note: 'A favorite food' },
      { icon: '🐕', title: 'Dogs & foxes', note: 'Favorite animals' },
      { icon: '🏊', title: 'Swimming', note: 'His favorite sport' },
      { icon: '🐒', title: 'Wukong', note: 'A favorite character' },
      { icon: '🗾', title: 'Japan', note: 'A dream destination' }
    ],
    dreams: ['Live together and build our own home', 'Wake up beside each other every morning', 'Grow together through every stage of life', "Support each other's dreams", 'Celebrate countless anniversaries', 'Take silly pictures and photobooth photos', 'Cook, laugh, and enjoy the little things', "Hold each other's hands through difficult days", 'Grow old together and never stop choosing each other', "Look back one day and smile at the life we've built"],
    letters: []
  };

  const photoAssets = [
    { file: 'aniversary1week.jpg', caption: 'One-week anniversary letter' },
    { file: 'emartdate.png', caption: 'E-Mart date' },
    { file: 'first date.png', caption: 'First-date photobooth' },
    { file: 'firstdate1.jpg', caption: 'First date 1' },
    { file: 'firstfardatezoo.png', caption: 'A little zoo day' },
    { file: 'firstmeet.png', caption: 'First meet' },
    { file: 'firstchatever.jpg', caption: 'Our first chat', gallery: false },
    { file: 'guiatarback.png', caption: 'Guitar detail' },
    { file: 'guitar.png', caption: 'Decorated guitar' },
    { file: 'heldhand.jpg', caption: 'Held hands' },
    { file: 'hernail.png', caption: 'Her nails' },
    { file: 'memory.jpg', caption: 'A little memory' },
    { file: 'memory1.jpg', caption: 'Memory 1' },
    { file: 'memory2.jpg', caption: 'Memory 2' },
    { file: 'memory3.jpg', caption: 'Memory 3' },
    { file: 'memory4.jpg', caption: 'Memory 4' },
    { file: 'memory5.jpg', caption: 'Memory 5' },
    { file: 'memory6.jpg', caption: 'Memory 6' },
    { file: 'memory7.jpg', caption: 'Memory 7' },
    { file: 'ourfirstphotobooth3.jpg', caption: 'Our first photobooth' },
    { file: 'ourfavfoodplace.jpg', caption: 'Our favorite food place' },
    { file: 'sal as kid.png', caption: 'Sal as a kid', gallery: false },
    { file: 'sovannaaskid.jpg', caption: 'Sovanna as a kid', gallery: false },
    { file: 'sendingheart1.png', caption: 'Sending a heart · 1' },
    { file: 'sendingheart2.jpg', caption: 'Sending a heart · 2' },
    { file: 'sendingheart3.jpg', caption: 'Sending a heart · 3' },
    { file: 'sendingheart4.jpg', caption: 'Sending a heart · 4' },
    { file: 'sheee.png', caption: 'A little dog moment' },
    { file: 'shemadebreakfastforme.jpg', caption: 'Breakfast she made for me' },
    { file: 'shemadebreakfastforme1.jpg', caption: 'Breakfast she made for me · 1' },
    { file: 'shemadebreakfastforme2.jpg', caption: 'Breakfast she made for me · 2' }
  ].map((photo) => ({ ...photo, id: `asset:${photo.file}`, src: `${photo.file}` }));
  const albumPhotos = photoAssets.filter((photo) => /^memory[1-5]\.jpg$/.test(photo.file));
  const videoAssets = [
    { file: 'coffeedate.mp4', poster: 'icon.png', caption: 'Coffee date video' },
    { file: 'ourfirstphotobooth.mp4', poster: 'ourfirstphotobooth3.jpg', caption: 'Our first photobooth video' },
    { file: 'ourfirstphotobooth1.mp4', poster: 'first date.png', caption: 'Another first photobooth video' },
    { file: 'zoodate.mp4', poster: 'firstfardatezoo.png', caption: 'Zoo date video' }
  ].map((video) => ({ ...video, src: `${video.file}` }));
  const aeonPhotoAssets = [
    { id: 'asset:first date.png', caption: 'First-date photobooth', alt: 'First-date photobooth' },
    { id: 'asset:firstdate1.jpg', caption: 'First date 1', alt: 'First date 1' },
    { id: 'asset:ourfirstphotobooth3.jpg', caption: 'Our first photobooth', alt: 'Our first photobooth' }
  ];
  const favoriteCardImages = new Map([
    ['lilies', 'icon.png'],
    ['pink', 'pinkcolor.png'],
    ['matcha & milk tea', 'her fav drink.png'],
    ['rose', 'rose.png'],
    ['iced latte & matcha', 'fav drink.png'],
    ['dog', 'fav animal copy.png'],
    ['dogs & foxes', 'fav animal.png'],
    ['nom pao', 'fav food.png'],
    ['wukong', 'wukong.png'],
    ['japan', 'japan.jpg'],
    ['gojo', 'her fav gojo.png'],
    ['anua skincare', 'her skin care fav.png'],
    ['switzerland', 'her fav country.png']
  ]);
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const cleanText = (value, fallback = '') => typeof value === 'string' ? value : fallback;
  const normalize = (value) => {
    if (!value || !Array.isArray(value.memories) || !Array.isArray(value.favorites) || !Array.isArray(value.dreams) || !Array.isArray(value.letters)) throw new Error('This file does not look like a diary backup.');
    const profileDetails = new Set(['reaksmey sovanna', '16 years old', 'scorpio', 'soth sitvisal']);
    const removedFavoriteTitles = new Set(['basketball', 'avoids alcohol', 'avoids smoking', 'makeup', 'boba & milk tea', ...profileDetails]);
    const favorites = value.favorites.map((item) => ({ icon: cleanText(item.icon, '✿'), title: cleanText(item.title), note: cleanText(item.note) })).filter((item) => !removedFavoriteTitles.has(item.title.toLowerCase())).map((item) => {
      if (item.title.toLowerCase() === 'strawberry milk') return { icon: '🍑', title: 'Peach', note: 'Her favorite fruit' };
      if (item.title.toLowerCase() === 'matcha') return { ...item, title: 'Matcha & milk tea', note: 'Favorite drinks' };
      if (item.title.toLowerCase() === 'dogs & cats') return { icon: '🐕', title: 'Dog', note: 'Her favorite animal' };
      return item;
    });
    if (Number(value.schemaVersion || 0) < 4) for (const favorite of makeupFavorites) if (!favorites.some((item) => item.title.toLowerCase() === favorite.title.toLowerCase())) favorites.push({ ...favorite });
    const salFavorites = (Array.isArray(value.salFavorites) ? value.salFavorites : starter.salFavorites).map((item) => ({ icon: cleanText(item.icon, '♡'), title: cleanText(item.title), note: cleanText(item.note) })).filter((item) => item.title);
    const savedDreams = value.dreams.map((item) => cleanText(item)).filter(Boolean);
    const dreams = savedDreams.length === legacyStarterDreams.length && legacyStarterDreams.every((dream, index) => savedDreams[index] === dream) ? [...starter.dreams] : savedDreams;
    const savedSecretMessage = cleanText(value.secretMessage, starter.secretMessage);
    const secretMessage = savedSecretMessage === legacySecretMessage ? starter.secretMessage : savedSecretMessage;
    return {
      schemaVersion: 7,
      homeTitle: cleanText(value.homeTitle, starter.homeTitle), homeSubtitle: cleanText(value.homeSubtitle, starter.homeSubtitle),
      homeDescription: cleanText(value.homeDescription, starter.homeDescription), secretMessage,
      music: value.music && typeof value.music.id === 'string' ? { id: value.music.id, name: cleanText(value.music.name) } : null,
      memories: value.memories.filter((item) => !removedMemoryIds.has(item.id)).map((item) => {
        const photos = Array.isArray(item.photos) ? item.photos.map((photo) => ({ id: cleanText(photo.id), caption: cleanText(photo.caption), alt: cleanText(photo.alt) })).filter((photo) => photo.id) : [];
        if (item.id === 'first-date' && !photos.some((photo) => photo.id === firstDatePhoto.id)) photos.unshift({ ...firstDatePhoto });
        if (item.id === 'chip-mong' && !photos.some((photo) => photo.id === chipMongPhoto.id)) photos.unshift({ ...chipMongPhoto });
        if (item.id === 'aeon-mall-3') {
          for (const photo of aeonPhotoAssets) if (!photos.some((existing) => existing.id === photo.id)) photos.push({ ...photo });
          for (let index = photos.length - 1; index >= 0; index--) if (!aeonPhotoAssets.some((photo) => photo.id === photos[index].id)) photos.splice(index, 1);
        }
        const videos = item.id === 'aeon-mall-3' ? [] : Array.isArray(item.videos) ? item.videos.filter((file) => videoAssets.some((video) => video.file === file)) : [];
        return { id: cleanText(item.id, blankId()), date: cleanText(item.date), tag: cleanText(item.tag), title: cleanText(item.title), description: cleanText(item.description), location: cleanText(item.location), note: cleanText(item.note), photos, videos };
      }),
      favorites,
      salFavorites,
      dreams,
      letters: value.letters.map((item) => ({ id: cleanText(item.id, blankId()), title: cleanText(item.title), from: cleanText(item.from), date: cleanText(item.date), body: cleanText(item.body) }))
    };
  };

  let state;
  try { state = normalize(JSON.parse(localStorage.getItem(STORAGE_KEY)) || starter); }
  catch { state = clone(starter); }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* The page still renders if browser storage is unavailable. */ }

  const byId = (id) => document.getElementById(id);
  const timeline = byId('timeline-list');
  const gallery = byId('photo-grid');
  const objectUrls = new Map();
  let selectedMemoryId = '';
  let selectedLetterId = '';
  let lightboxPhotos = [];
  let lightboxIndex = 0;
  let lightboxContext = '';
  let lightboxRequest = 0;
  let pendingAudioId = '';
  let audioUrl = '';
  let observer;

  function database() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) { reject(new Error('This browser does not support local photo storage.')); return; }
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => { if (!request.result.objectStoreNames.contains(DB_STORE)) request.result.createObjectStore(DB_STORE, { keyPath: 'id' }); };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open local storage.'));
    });
  }
  async function dbAction(mode, action) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(DB_STORE, mode);
      const store = transaction.objectStore(DB_STORE);
      let request;
      try { request = action(store); } catch (error) { db.close(); reject(error); return; }
      transaction.oncomplete = () => { db.close(); resolve(request?.result); };
      transaction.onerror = () => { db.close(); reject(transaction.error || request?.error); };
      transaction.onabort = () => { db.close(); reject(transaction.error || new Error('Local storage request was stopped.')); };
    });
  }
  const putFile = (record) => dbAction('readwrite', (store) => store.put(record));
  const getFile = (id) => dbAction('readonly', (store) => store.get(id));
  const deleteFile = (id) => dbAction('readwrite', (store) => store.delete(id));
  const clearFiles = () => dbAction('readwrite', (store) => store.clear());

  function status(message) {
    const target = byId('editor-status');
    if (target) target.textContent = message;
  }
  function saveState(message = 'Saved on this browser.') {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); status(message); }
    catch { status('Could not save text changes. Download a backup or clear browser storage.'); }
  }
  function revealNewNodes(root = document) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { root.querySelectorAll('.reveal').forEach((node) => node.classList.add('visible')); return; }
    if (!observer) observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .1 });
    root.querySelectorAll('.reveal:not(.visible)').forEach((node) => observer.observe(node));
  }

  async function photoUrl(id) {
    if (objectUrls.has(id)) return objectUrls.get(id);
    if (id.startsWith('asset:')) {
      const photo = photoAssets.find((item) => item.id === id);
      return encodeURI(photo?.src || `${id.slice(6)}`);
    }
    const record = await getFile(id);
    if (!record?.blob) return '';
    const url = URL.createObjectURL(record.blob);
    objectUrls.set(id, url);
    return url;
  }
  async function displayPhotos() {
    const images = [...document.querySelectorAll('[data-photo-id]')];
    await Promise.all(images.map(async (img) => {
      try { const url = await photoUrl(img.dataset.photoId); if (url && img.isConnected) img.src = url; }
      catch { /* Missing local files are skipped without breaking the page. */ }
    }));
    document.querySelectorAll('.memory-content').forEach((card) => {
      if (!card.querySelector('.memory-photo-row') && !card.querySelector('.memory-empty-photo')) {
        const empty = document.createElement('div'); empty.className = 'memory-empty-photo'; empty.textContent = 'A little photo can go here'; card.append(empty);
      }
    });
  }

  function renderMemories() {
    timeline.innerHTML = state.memories.map((memory) => {
      const photoThumbs = memory.photos.map((photo, index) => `<button class="memory-thumb" type="button" data-open-photo="${escapeHTML(photo.id)}" aria-label="Open photograph ${index + 1}: ${escapeHTML(photo.caption || memory.title)}"><img data-photo-id="${escapeHTML(photo.id)}" alt="${escapeHTML(photo.alt || photo.caption || memory.title)}" loading="lazy"></button>`);
      const videoThumbs = (memory.videos || []).map((file) => {
        const video = videoAssets.find((item) => item.file === file);
        return video ? `<button class="memory-thumb memory-video-thumb" type="button" data-open-video="${escapeHTML(video.file)}" aria-label="Play ${escapeHTML(video.caption)}"><img data-photo-id="${escapeHTML(`asset:${video.poster}`)}" alt="" loading="lazy"><span class="video-play-icon" aria-hidden="true">▶</span></button>` : '';
      });
      const allMediaThumbs = [...photoThumbs, ...videoThumbs].join('');
      const photos = allMediaThumbs ? `<div class="memory-photo-row${memory.id === 'aeon-mall-3' ? ' photobooth-strip' : ''}">${allMediaThumbs}</div>` : '';
      const detail = [memory.location ? `<span><b>Place</b> ${escapeHTML(memory.location)}</span>` : '', memory.note ? `<span><b>Note</b> ${escapeHTML(memory.note)}</span>` : ''].filter(Boolean).join(' · ');
      return `<article class="memory-card reveal"><div class="memory-date"><strong>${escapeHTML(memory.date)}</strong></div><div class="memory-content"><span class="memory-tag">${escapeHTML(memory.tag || 'A MEMORY')}</span><h3>${escapeHTML(memory.title)}</h3><p>${escapeHTML(memory.description)}</p>${detail ? `<p class="memory-detail">${detail}</p>` : ''}${photos}</div></article>`;
    }).join('');
    renderMemoryEditorList();
    revealNewNodes(timeline);
    displayPhotos();
  }

  function renderGallery() {
    const uploaded = state.memories.flatMap((memory) => memory.photos.filter((photo) => !photo.id.startsWith('asset:')).map((photo) => ({ ...photo, memoryTitle: memory.title, date: memory.date })));
    const individualPhotos = photoAssets.filter((photo) => photo.gallery !== false && !albumPhotos.some((albumPhoto) => albumPhoto.id === photo.id));
    const albumCard = `<button class="gallery-item album-cover reveal" type="button" data-open-album="memory-1-5" aria-label="Open album Memory 1 to 5, containing five photographs"><img data-photo-id="${escapeHTML(albumPhotos[0].id)}" alt="Cover photograph for Memory 1 to 5 album" loading="lazy"><span class="album-count">05 photographs</span><span class="gallery-caption"><strong>Memory 1–5</strong><small>Open the album · five photographs</small></span></button>`;
    const photoCards = individualPhotos.map((photo, index) => `<button class="gallery-item reveal" type="button" data-open-photo="${escapeHTML(photo.id)}" aria-label="View photograph ${index + 1}: ${escapeHTML(photo.caption)}"><img data-photo-id="${escapeHTML(photo.id)}" alt="${escapeHTML(photo.caption)}" loading="lazy"><span class="gallery-caption"><strong>${escapeHTML(photo.caption)}</strong></span></button>`).join('');
    const uploadCards = uploaded.map((photo, index) => `<button class="gallery-item reveal" type="button" data-open-photo="${escapeHTML(photo.id)}" aria-label="View uploaded photograph ${index + 1}: ${escapeHTML(photo.caption || photo.memoryTitle)}"><img data-photo-id="${escapeHTML(photo.id)}" alt="${escapeHTML(photo.alt || photo.caption || photo.memoryTitle)}" loading="lazy"><span class="gallery-caption"><strong>${escapeHTML(photo.caption || photo.memoryTitle)}</strong><small>${escapeHTML(photo.date)}</small></span></button>`).join('');
    const videoCards = videoAssets.map((video) => `<button class="gallery-item video-cover reveal" type="button" data-open-video="${escapeHTML(video.file)}" aria-label="Play ${escapeHTML(video.caption)}"><img data-photo-id="${escapeHTML(`asset:${video.poster}`)}" alt="" loading="lazy"><span class="video-play-icon" aria-hidden="true">▶</span><span class="gallery-caption"><strong>${escapeHTML(video.caption)}</strong><small>Play video</small></span></button>`).join('');
    gallery.innerHTML = albumCard + photoCards + uploadCards + videoCards;
    byId('gallery-empty').hidden = true;
    revealNewNodes(gallery);
    displayPhotos();
  }

  function renderFavoriteCards(gridId, favorites) {
    byId(gridId).innerHTML = favorites.map((favorite) => {
      const image = favoriteCardImages.get(favorite.title.toLowerCase());
      const media = image
        ? `<span class="favorite-image-frame${favorite.title.toLowerCase() === 'dog' ? ' favorite-image-frame-dog' : ''}"><img class="favorite-card-image" src="${escapeHTML(encodeURI(image))}" alt="${escapeHTML(favorite.title)}" loading="lazy"></span>`
        : `<span class="favorite-icon" aria-hidden="true">${escapeHTML(favorite.icon || '♡')}</span>`;
      return `<article class="favorite-card reveal${image ? ' has-image' : ''}">${media}<h3>${escapeHTML(favorite.title)}</h3><p>${escapeHTML(favorite.note)}</p></article>`;
    }).join('');
    revealNewNodes(byId(gridId));
  }

  function renderFavorites() {
    renderFavoriteCards('favorite-grid', state.favorites);
    renderFavoriteCards('sal-favorite-grid', state.salFavorites);
  }

  function renderLetters() {
    const list = byId('letters-list');
    if (list) {
      list.innerHTML = state.letters.map((letter) => `<article class="letter-card reveal"><small class="letter-date">${escapeHTML(letter.date || 'A LITTLE NOTE')} · FROM ${escapeHTML(letter.from)}</small><h3>${escapeHTML(letter.title)}</h3><p>${escapeHTML(letter.body)}</p><p class="letter-signature">With care, ${escapeHTML(letter.from)} ♡</p><button class="letter-edit" type="button" data-edit-letter="${escapeHTML(letter.id)}">Edit this letter</button></article>`).join('');
      byId('letters-empty').hidden = state.letters.length > 0;
      revealNewNodes(list);
    }
    renderLetterEditorList();
  }

  function renderDreams() {
    byId('dream-list').innerHTML = state.dreams.map((dream) => `<li class="reveal"><span aria-hidden="true">♡</span>${escapeHTML(dream)}</li>`).join('');
    revealNewNodes(byId('dream-list'));
  }

  function renderSecretLetter() {
    const message = byId('secret-message');
    const blocks = state.secretMessage.split(/\r?\n\s*\r?\n/).map((part) => part.trim()).filter(Boolean);
    const greeting = blocks.shift() || '';
    const signoffBlock = blocks.at(-1) || '';
    const hasSalSignoff = /^Forever yours,\s*\r?\n/i.test(signoffBlock);
    const signoff = hasSalSignoff ? blocks.pop() : '';
    const body = blocks.join('\n\n');
    const lines = (value) => escapeHTML(value).replace(/\r?\n/g, '<br>');
    message.innerHTML = `${greeting ? `<span class="secret-letter-greeting"><strong>${lines(greeting)}</strong></span>` : ''}${body ? `<span class="secret-letter-body">${lines(body)}</span>` : ''}${signoff ? `<span class="secret-letter-signoff">${lines(signoff).replace(/Sal ♡$/, '<strong>Sal ♡</strong>')}</span>` : ''}`;
  }

  function renderHome() {
    const titleParts = state.homeTitle.split('&');
    if (titleParts.length > 1) byId('hero-title').innerHTML = `${escapeHTML(titleParts.shift().trim())} <i>&amp;</i> ${escapeHTML(titleParts.join('&').trim())}`;
    else byId('hero-title').textContent = state.homeTitle;
    document.querySelector('.hero-kicker').textContent = state.homeSubtitle;
    byId('hero-description').textContent = state.homeDescription;
    renderSecretLetter();
    document.title = `${state.homeTitle} — ${state.homeSubtitle}`;
  }

  const relationshipStart = Date.UTC(2026, 9, 9);
  let relationshipCounterTimer = 0;
  function updateRelationshipCounter() {
    const counter = byId('relationship-days');
    if (!counter) return;
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const daysTogether = Math.max(1, Math.floor((today - relationshipStart) / 86400000) + 1);
    counter.textContent = new Intl.NumberFormat().format(daysTogether);
    clearTimeout(relationshipCounterTimer);
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
    relationshipCounterTimer = setTimeout(updateRelationshipCounter, nextMidnight - now.getTime() + 80);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateRelationshipCounter(); });

  function renderAll() {
    renderHome(); renderMemories(); renderGallery(); renderFavorites(); renderLetters(); renderDreams();
  }

  const editor = byId('editor-dialog');
  function openEditor(tab = 'memories') {
    editor.showModal(); document.body.classList.add('dialog-open'); switchTab(tab);
  }
  function closeDialog(dialog) { dialog.close(); if (![...document.querySelectorAll('dialog[open]')].length) document.body.classList.remove('dialog-open'); }
  document.querySelectorAll('[data-open-editor]').forEach((button) => button.addEventListener('click', () => openEditor(button.dataset.tab || 'memories')));
  document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
  document.querySelectorAll('dialog').forEach((dialog) => dialog.addEventListener('close', () => { if (![...document.querySelectorAll('dialog[open]')].length) document.body.classList.remove('dialog-open'); }));

  function switchTab(name) {
    document.querySelectorAll('.editor-tab').forEach((button) => { const active = button.dataset.tab === name; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); });
    document.querySelectorAll('.editor-pane').forEach((pane) => { const active = pane.dataset.pane === name; pane.classList.toggle('active', active); pane.hidden = !active; });
  }
  document.querySelectorAll('.editor-tab').forEach((button) => button.addEventListener('click', () => switchTab(button.dataset.tab)));

  function renderMemoryEditorList() {
    byId('memory-editor-list').innerHTML = state.memories.map((memory, index) => `<div class="editor-memory-row"><button type="button" class="editor-list-item${memory.id === selectedMemoryId ? ' active' : ''}" data-select-memory="${escapeHTML(memory.id)}"><strong>${escapeHTML(memory.title)}</strong><small>${escapeHTML(memory.date)}</small></button><span class="memory-order-actions"><button type="button" data-move-memory="${escapeHTML(memory.id)}" data-direction="-1" aria-label="Move ${escapeHTML(memory.title)} earlier" ${index === 0 ? 'disabled' : ''}>↑</button><button type="button" data-move-memory="${escapeHTML(memory.id)}" data-direction="1" aria-label="Move ${escapeHTML(memory.title)} later" ${index === state.memories.length - 1 ? 'disabled' : ''}>↓</button></span></div>`).join('');
  }
  function fillMemoryForm(memory) {
    const form = byId('memory-form'); form.reset();
    form.elements.id.value = memory?.id || '';
    ['title', 'date', 'tag', 'description', 'location', 'note'].forEach((key) => { form.elements[key].value = memory?.[key] || ''; });
    selectedMemoryId = memory?.id || '';
    byId('delete-memory').disabled = !memory;
    renderMemoryEditorList(); renderUploadedPhotos(memory?.photos || []);
  }
  async function renderUploadedPhotos(photos) {
    const list = byId('uploaded-list'); list.innerHTML = '';
    for (const photo of photos) {
      const row = document.createElement('div'); row.className = 'uploaded-photo';
      const img = document.createElement('img'); img.alt = photo.alt || photo.caption || 'Uploaded memory photograph';
      const caption = document.createElement('input'); caption.type = 'text'; caption.maxLength = 100; caption.placeholder = 'Caption'; caption.value = photo.caption || ''; caption.dataset.captionId = photo.id;
      const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Remove photograph'; remove.addEventListener('click', async () => { const input = byId('memory-form').elements.id; const memory = state.memories.find((item) => item.id === input.value); if (memory) { memory.photos = memory.photos.filter((item) => item.id !== photo.id); saveState('Photograph removed.'); renderMemories(); renderGallery(); } else pendingPhotos = pendingPhotos.filter((item) => item.id !== photo.id); await deleteFile(photo.id).catch(() => {}); if (objectUrls.has(photo.id)) URL.revokeObjectURL(objectUrls.get(photo.id)); objectUrls.delete(photo.id); await renderUploadedPhotos(memory?.photos || pendingPhotos); });
      try { img.src = await photoUrl(photo.id); } catch { /* A photo may be absent from this browser. */ }
      row.append(img, caption, remove); list.append(row);
    }
  }
  let pendingPhotos = [];
  byId('new-memory').addEventListener('click', () => { pendingPhotos = []; fillMemoryForm(null); status('Add the details for your new memory.'); });
  byId('memory-editor-list').addEventListener('click', (event) => {
    const moveButton = event.target.closest('[data-move-memory]');
    if (moveButton) {
      const index = state.memories.findIndex((item) => item.id === moveButton.dataset.moveMemory); const nextIndex = index + Number(moveButton.dataset.direction);
      if (index < 0 || nextIndex < 0 || nextIndex >= state.memories.length) return;
      [state.memories[index], state.memories[nextIndex]] = [state.memories[nextIndex], state.memories[index]];
      saveState('Memory order saved.'); renderAll(); fillMemoryForm(state.memories.find((item) => item.id === selectedMemoryId)); return;
    }
    const button = event.target.closest('[data-select-memory]'); if (!button) return; pendingPhotos = []; fillMemoryForm(state.memories.find((item) => item.id === button.dataset.selectMemory));
  });

  async function resizeImage(file) {
    let bitmap;
    try { bitmap = await createImageBitmap(file); }
    catch { throw new Error(`Could not read ${file.name}. Try another image file.`); }
    const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext('2d'); context.drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', .84));
    if (!blob) throw new Error(`Could not prepare ${file.name}.`);
    return blob;
  }
  byId('memory-photos').addEventListener('change', async (event) => {
    const files = [...event.target.files]; event.target.value = '';
    if (files.length) status(`Preparing ${files.length} photograph${files.length === 1 ? '' : 's'}…`);
    for (const file of files) {
      try {
        const blob = await resizeImage(file); status(`Saving ${file.name}…`); const id = blankId(); await putFile({ id, blob, type: blob.type, name: file.name });
        const photo = { id, caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), alt: file.name };
        const memory = state.memories.find((item) => item.id === byId('memory-form').elements.id.value);
        if (memory) memory.photos.push(photo); else pendingPhotos.push(photo);
        await renderUploadedPhotos(memory?.photos || pendingPhotos);
        status(`Added ${file.name}. Save the memory to keep its caption.`);
      } catch (error) { status(error.message || 'Could not add that photograph.'); }
    }
  });

  byId('memory-form').addEventListener('submit', (event) => {
    event.preventDefault(); const form = event.currentTarget; const id = form.elements.id.value || blankId();
    const current = state.memories.find((item) => item.id === id);
    const photos = current ? current.photos : [...pendingPhotos];
    document.querySelectorAll('#uploaded-list [data-caption-id]').forEach((input) => { const photo = photos.find((item) => item.id === input.dataset.captionId); if (photo) photo.caption = input.value.trim(); });
    const memory = { id, date: form.elements.date.value.trim(), tag: form.elements.tag.value.trim(), title: form.elements.title.value.trim(), description: form.elements.description.value.trim(), location: form.elements.location.value.trim(), note: form.elements.note.value.trim(), photos, videos: current?.videos || [] };
    if (current) state.memories = state.memories.map((item) => item.id === id ? memory : item); else state.memories.push(memory);
    pendingPhotos = []; selectedMemoryId = id; saveState('Memory saved on this browser.'); renderAll(); fillMemoryForm(memory);
  });
  byId('delete-memory').addEventListener('click', async () => {
    const memory = state.memories.find((item) => item.id === selectedMemoryId); if (!memory || !confirm(`Delete “${memory.title}” and its photo references?`)) return;
    for (const photo of memory.photos) { await deleteFile(photo.id).catch(() => {}); if (objectUrls.has(photo.id)) URL.revokeObjectURL(objectUrls.get(photo.id)); objectUrls.delete(photo.id); }
    state.memories = state.memories.filter((item) => item.id !== memory.id); selectedMemoryId = ''; saveState('Memory deleted.'); renderAll(); fillMemoryForm(null);
  });

  function renderLetterEditorList() {
    byId('letter-editor-list').innerHTML = state.letters.map((letter) => `<button type="button" class="editor-list-item${letter.id === selectedLetterId ? ' active' : ''}" data-select-letter="${escapeHTML(letter.id)}"><strong>${escapeHTML(letter.title)}</strong><small>From ${escapeHTML(letter.from)}</small></button>`).join('');
  }
  function fillLetterForm(letter) {
    const form = byId('letter-form'); form.reset(); form.elements.id.value = letter?.id || '';
    ['title', 'from', 'date', 'body'].forEach((key) => { form.elements[key].value = letter?.[key] || ''; });
    selectedLetterId = letter?.id || ''; byId('delete-letter').disabled = !letter; renderLetterEditorList();
  }
  byId('new-letter').addEventListener('click', () => { fillLetterForm(null); status('Write a new letter or note.'); });
  byId('letter-editor-list').addEventListener('click', (event) => { const button = event.target.closest('[data-select-letter]'); if (button) fillLetterForm(state.letters.find((letter) => letter.id === button.dataset.selectLetter)); });
  byId('letter-form').addEventListener('submit', (event) => {
    event.preventDefault(); const form = event.currentTarget; const id = form.elements.id.value || blankId();
    const letter = { id, title: form.elements.title.value.trim(), from: form.elements.from.value.trim(), date: form.elements.date.value.trim(), body: form.elements.body.value.trim() };
    if (state.letters.some((item) => item.id === id)) state.letters = state.letters.map((item) => item.id === id ? letter : item); else state.letters.push(letter);
    selectedLetterId = id; saveState('Letter saved on this browser.'); renderLetters(); fillLetterForm(letter);
  });
  byId('delete-letter').addEventListener('click', () => { const letter = state.letters.find((item) => item.id === selectedLetterId); if (!letter || !confirm(`Delete “${letter.title}”?`)) return; state.letters = state.letters.filter((item) => item.id !== letter.id); selectedLetterId = ''; saveState('Letter deleted.'); renderLetters(); fillLetterForm(null); });
  const publicLetterList = byId('letters-list');
  if (publicLetterList) publicLetterList.addEventListener('click', (event) => { const button = event.target.closest('[data-edit-letter]'); if (!button) return; openEditor('letters'); fillLetterForm(state.letters.find((item) => item.id === button.dataset.editLetter)); });

  function detailsToForm() {
    const form = byId('details-form'); form.elements.homeTitle.value = state.homeTitle; form.elements.homeSubtitle.value = state.homeSubtitle; form.elements.homeDescription.value = state.homeDescription; form.elements.secretMessage.value = state.secretMessage;
    form.elements.favorites.value = state.favorites.map((item) => `${item.icon} | ${item.title} | ${item.note}`).join('\n'); form.elements.salFavorites.value = state.salFavorites.map((item) => `${item.icon} | ${item.title} | ${item.note}`).join('\n'); form.elements.dreams.value = state.dreams.join('\n');
    byId('music-file-name').textContent = state.music?.name || 'Using loopmusic.mp3';
  }
  byId('details-form').addEventListener('submit', (event) => {
    event.preventDefault(); const form = event.currentTarget;
    state.homeTitle = form.elements.homeTitle.value.trim() || starter.homeTitle; state.homeSubtitle = form.elements.homeSubtitle.value.trim() || starter.homeSubtitle; state.homeDescription = form.elements.homeDescription.value.trim() || starter.homeDescription; state.secretMessage = form.elements.secretMessage.value.trim() || starter.secretMessage;
    state.favorites = form.elements.favorites.value.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => { const [icon = '✿', title = '', ...rest] = line.split('|').map((part) => part.trim()); return { icon, title: title || 'A favorite', note: rest.join(' | ') }; });
    state.salFavorites = form.elements.salFavorites.value.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => { const [icon = '♡', title = '', ...rest] = line.split('|').map((part) => part.trim()); return { icon, title: title || 'A favorite', note: rest.join(' | ') }; });
    state.dreams = form.elements.dreams.value.split('\n').map((line) => line.trim()).filter(Boolean);
    saveState('Details saved on this browser.'); renderAll();
  });

  byId('music-file').addEventListener('change', async (event) => {
    const file = event.target.files?.[0]; if (!file) return; const id = blankId();
    try { await putFile({ id, blob: file, type: file.type, name: file.name }); pendingAudioId = id; state.music = { id, name: file.name }; byId('music-file-name').textContent = file.name; await loadMusic(id, file.name); saveState('Music saved on this browser.'); }
    catch (error) { status(error.message || 'Could not save that music file.'); }
    event.target.value = '';
  });

  async function loadMusic(id, name) {
    const record = await getFile(id); if (!record?.blob) throw new Error('The saved music file is not available in this browser.');
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = URL.createObjectURL(record.blob); const audio = byId('music-audio'); audio.src = audioUrl;
    byId('music-title').textContent = name || record.name || 'A quiet little soundtrack'; byId('music-status').textContent = 'Press play when you are ready'; byId('music-toggle').disabled = false;
  }
  const audio = byId('music-audio');
  function usePackagedMusic() {
    if (audioUrl) URL.revokeObjectURL(audioUrl); audioUrl = '';
    audio.pause(); audio.src = 'loopmusic.mp3'; audio.load();
    byId('music-title').textContent = 'A quiet little soundtrack'; byId('music-status').textContent = 'Press play when you are ready'; byId('music-toggle').disabled = false;
  }
  async function startMusicOnEntry() {
    try {
      await audio.play();
      sessionStorage.setItem('journey-music-playing', 'yes');
      byId('music-icon').textContent = 'Ⅱ';
      byId('music-toggle').setAttribute('aria-label', 'Pause music');
      byId('music-status').textContent = 'Playing';
    } catch {
      byId('music-icon').textContent = '♫';
      byId('music-toggle').setAttribute('aria-label', 'Play music');
      byId('music-status').textContent = 'Tap play to start music';
    }
  }
  const storedVolume = sessionStorage.getItem('journey-music-volume'); if (storedVolume !== null) byId('music-volume').value = storedVolume;
  audio.volume = Number(byId('music-volume').value);
  byId('music-volume').addEventListener('input', (event) => { audio.volume = Number(event.target.value); sessionStorage.setItem('journey-music-volume', event.target.value); });
  byId('music-toggle').addEventListener('click', async () => {
    if (!audio.src) return;
    if (audio.paused) { try { await audio.play(); sessionStorage.setItem('journey-music-playing', 'yes'); byId('music-icon').textContent = 'Ⅱ'; byId('music-toggle').setAttribute('aria-label', 'Pause music'); byId('music-status').textContent = 'Playing'; } catch { byId('music-status').textContent = 'Could not play this file'; } }
    else { audio.pause(); sessionStorage.setItem('journey-music-playing', 'no'); byId('music-icon').textContent = '♫'; byId('music-toggle').setAttribute('aria-label', 'Play music'); byId('music-status').textContent = 'Paused'; }
  });
  audio.addEventListener('ended', () => { sessionStorage.setItem('journey-music-playing', 'no'); byId('music-icon').textContent = '♫'; byId('music-toggle').setAttribute('aria-label', 'Play music'); byId('music-status').textContent = 'Finished'; });

  async function fileAsDataUrl(blob) { return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(reader.error); reader.readAsDataURL(blob); }); }
  function dataUrlAsBlob(dataUrl) { const [metadata, content] = dataUrl.split(','); const type = metadata.match(/data:([^;]+)/)?.[1] || 'application/octet-stream'; const raw = atob(content); const bytes = new Uint8Array(raw.length); for (let index = 0; index < raw.length; index++) bytes[index] = raw.charCodeAt(index); return new Blob([bytes], { type }); }
  byId('export-backup').addEventListener('click', async () => {
    try {
      const ids = [...new Set([...state.memories.flatMap((memory) => memory.photos.map((photo) => photo.id)), state.music?.id].filter(Boolean))];
      const files = [];
      for (const id of ids) { const record = await getFile(id); if (record?.blob) files.push({ id, name: record.name || '', type: record.type || record.blob.type, dataUrl: await fileAsDataUrl(record.blob) }); }
      const backup = { format: 'sal-sovanna-diary', version: 1, exportedAt: new Date().toISOString(), state, files };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'sal-sovanna-diary-backup.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); byId('backup-status').textContent = 'Backup downloaded. Keep the file somewhere private.';
    } catch (error) { byId('backup-status').textContent = error.message || 'Could not create the backup.'; }
  });
  byId('import-backup').addEventListener('change', async (event) => {
    const file = event.target.files?.[0]; if (!file) return; event.target.value = '';
    try {
      const backup = JSON.parse(await file.text()); const restored = normalize(backup.state); if (!Array.isArray(backup.files)) throw new Error('The backup is missing its uploaded files list.');
      await clearFiles(); for (const item of backup.files) { if (!item.id || !item.dataUrl) continue; const blob = dataUrlAsBlob(item.dataUrl); await putFile({ id: item.id, blob, type: item.type || blob.type, name: item.name || '' }); }
      objectUrls.forEach((url) => URL.revokeObjectURL(url)); objectUrls.clear(); state = restored; pendingAudioId = ''; saveState('Diary backup restored on this browser.'); renderAll(); detailsToForm(); fillMemoryForm(null); fillLetterForm(null);
      const audioFile = state.music ? backup.files.find((item) => item.id === state.music.id) : null; if (audioFile) { pendingAudioId = audioFile.id; await loadMusic(audioFile.id, audioFile.name); byId('music-file-name').textContent = audioFile.name; } else usePackagedMusic();
      byId('backup-status').textContent = 'Backup restored.';
    } catch (error) { byId('backup-status').textContent = error.message || 'Could not restore this backup.'; }
  });
  byId('reset-diary').addEventListener('click', async () => {
    if (!confirm('Restore the original starter diary on this browser? Your current edits and photos will be removed.')) return;
    await clearFiles(); objectUrls.forEach((url) => URL.revokeObjectURL(url)); objectUrls.clear(); state = clone(starter); pendingAudioId = ''; saveState('Starter content restored.'); renderAll(); detailsToForm(); fillMemoryForm(null); fillLetterForm(null); usePackagedMusic(); byId('backup-status').textContent = '';
  });

  function photoRecords() {
    const albumIds = new Set(albumPhotos.map((photo) => photo.id));
    const staticPhotos = photoAssets.filter((photo) => !albumIds.has(photo.id)).map((photo) => ({ ...photo, memoryTitle: photo.caption, date: '' }));
    const uploadedPhotos = state.memories.flatMap((memory) => memory.photos.filter((photo) => !photo.id.startsWith('asset:')).map((photo) => ({ ...photo, memoryTitle: memory.title, date: memory.date })));
    return [...staticPhotos, ...uploadedPhotos];
  }
  function showPhotoSet(photos, index, context = '') {
    lightboxPhotos = photos; lightboxIndex = index; lightboxContext = context;
    if (!lightboxPhotos.length) return;
    updateLightbox(); byId('lightbox').showModal(); document.body.classList.add('dialog-open');
  }
  function openPhoto(id) {
    const photos = photoRecords(); const index = photos.findIndex((photo) => photo.id === id);
    if (index >= 0) showPhotoSet(photos, index);
  }
  function openAlbum(id) { if (id === 'memory-1-5') showPhotoSet(albumPhotos, 0, 'MEMORY 1–5 ALBUM'); }
  async function updateLightbox() {
    const photo = lightboxPhotos[lightboxIndex]; if (!photo) return; const requestId = ++lightboxRequest; const img = byId('lightbox-image'); const figure = img.closest('figure');
    figure.classList.add('changing');
    const url = await photoUrl(photo.id); if (requestId !== lightboxRequest) return;
    img.src = url; img.alt = photo.alt || photo.caption || photo.memoryTitle;
    byId('lightbox-caption').textContent = photo.caption || photo.memoryTitle;
    byId('lightbox-date').textContent = lightboxContext ? `${lightboxContext} · ${lightboxIndex + 1} OF ${lightboxPhotos.length}` : photo.date;
    byId('lightbox-count').textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
    requestAnimationFrame(() => requestAnimationFrame(() => { if (requestId === lightboxRequest) figure.classList.remove('changing'); }));
  }
  function stepLightbox(direction) { if (!lightboxPhotos.length) return; lightboxIndex = (lightboxIndex + direction + lightboxPhotos.length) % lightboxPhotos.length; updateLightbox(); }
  document.addEventListener('click', (event) => {
    const album = event.target.closest('[data-open-album]'); if (album) { openAlbum(album.dataset.openAlbum); return; }
    const video = event.target.closest('[data-open-video]'); if (video) { openVideo(video.dataset.openVideo); return; }
    const photo = event.target.closest('[data-open-photo]'); if (photo) openPhoto(photo.dataset.openPhoto);
  });
  byId('lightbox').addEventListener('click', (event) => { if (event.target === byId('lightbox')) closeDialog(byId('lightbox')); });
  document.querySelector('.lightbox-prev').addEventListener('click', () => stepLightbox(-1)); document.querySelector('.lightbox-next').addEventListener('click', () => stepLightbox(1));
  document.addEventListener('keydown', (event) => { if (!byId('lightbox').open) return; if (event.key === 'ArrowLeft') stepLightbox(-1); if (event.key === 'ArrowRight') stepLightbox(1); });

  function openVideo(file) {
    const item = videoAssets.find((video) => video.file === file); if (!item) return;
    const player = byId('gallery-video'); player.src = encodeURI(item.src); player.load(); byId('gallery-video-caption').textContent = item.caption;
    byId('video-dialog').showModal(); document.body.classList.add('dialog-open');
  }
  const videoDialog = byId('video-dialog');
  videoDialog.addEventListener('click', (event) => { if (event.target === videoDialog) closeDialog(videoDialog); });
  videoDialog.addEventListener('close', () => { const player = byId('gallery-video'); player.pause(); player.removeAttribute('src'); player.load(); });

  const secretDialog = byId('secret-dialog');
  byId('secret-flower').addEventListener('click', () => { byId('envelope').classList.remove('open'); byId('envelope-hint').textContent = 'Tap the envelope to open your letter'; secretDialog.showModal(); document.body.classList.add('dialog-open'); });
  byId('envelope').addEventListener('click', (event) => { const envelope = event.currentTarget; envelope.classList.toggle('open'); byId('envelope-hint').textContent = envelope.classList.contains('open') ? 'A little reminder, kept just for you ♡' : 'Tap the envelope to open your letter'; });
  secretDialog.addEventListener('click', (event) => { if (event.target === secretDialog) closeDialog(secretDialog); });

  const menuButton = document.querySelector('.menu-toggle'); const nav = byId('site-nav');
  menuButton.addEventListener('click', () => { const open = !nav.classList.contains('open'); nav.classList.toggle('open', open); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); }));

  const topButton = document.querySelector('.top-button');
  window.addEventListener('scroll', () => topButton.classList.toggle('visible', window.scrollY > 550), { passive: true });
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

  const clickSound = byId('ui-click-sound');
  document.addEventListener('click', () => {
    if (clickSound.readyState > 0) clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
  }, true);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const petalField = document.querySelector('.petal-field'); let petalCount = 0;
    setInterval(() => {
      if (document.hidden || petalCount >= 8) return;
      const petal = document.createElement('span');
      const flower = document.createElement('img');
      const fallDuration = 22000 + Math.random() * 14000;
      petal.className = 'falling-lily'; petal.setAttribute('aria-hidden', 'true');
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty('--size', `${42 + Math.random() * 32}px`);
      petal.style.setProperty('--drift', `${-55 + Math.random() * 110}px`);
      petal.style.animationDuration = `${fallDuration}ms`;
      flower.src = 'fall.png'; flower.alt = ''; flower.className = 'falling-lily-image';
      flower.style.animationDuration = `${5500 + Math.random() * 6500}ms`;
      flower.style.animationDelay = `${-Math.random() * 5000}ms`;
      petal.append(flower); petalField.append(petal); petalCount++;
      setTimeout(() => { petal.remove(); petalCount--; }, fallDuration + 1000);
    }, 2600);
  }

  updateRelationshipCounter(); detailsToForm(); fillMemoryForm(state.memories[0] || null); fillLetterForm(null); renderAll(); revealNewNodes(document);
  if (state.music?.id) {
    pendingAudioId = state.music.id;
    loadMusic(state.music.id, state.music.name).then(() => {
      byId('music-file-name').textContent = state.music.name || 'Music ready';
      startMusicOnEntry();
    }).catch(() => {
      usePackagedMusic();
      startMusicOnEntry();
    });
  } else {
    usePackagedMusic();
    startMusicOnEntry();
  }
  setTimeout(() => byId('loader').classList.add('done'), 320);
})();
