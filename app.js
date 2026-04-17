
(() => {
  const K = { vehicles: 'garageVehiclesWeb', profile: 'garageProfileWeb' };
  const LEGACY_DEFAULT_IMAGE = '../miniprogram/images/default_lambo_gt3_evo2.jpg';
  const DEFAULT_IMAGE = './assets/default-lambo-huracan-gt3-evo2.jpg';
  const T = {
    sortInitial: '\u9996\u5b57\u6bcd\u6392\u5e8f', sortPurchaseDate: '\u8d2d\u5165\u65f6\u95f4', sortVehicleBrand: '\u8f66\u8f86\u54c1\u724c', sortModelBrand: '\u8f66\u6a21\u54c1\u724c',
    fieldVehicleBrand: '\u8f66\u8f86\u54c1\u724c', fieldModelBrand: '\u8f66\u6a21\u54c1\u724c', fieldColor: '\u989c\u8272', fieldTags: '\u5206\u7c7b\u6807\u7b7e', all: '\u5168\u90e8', unnamed: '\u672a\u547d\u540d\u8f66\u8f86', noModelBrand: '\u672a\u586b\u5199\u8f66\u6a21\u54c1\u724c', cover: '\u5c01\u9762', noMatchedTags: '\u6682\u65e0\u5339\u914d\u6807\u7b7e',
    expandColors: '\u5c55\u5f00\u989c\u8272\u6807\u7b7e', collapseColors: '\u6536\u8d77\u989c\u8272\u6807\u7b7e', expandTags: '\u5c55\u5f00\u5206\u7c7b\u6807\u7b7e', collapseTags: '\u6536\u8d77\u5206\u7c7b\u6807\u7b7e',
    metaModelBrand: '\u8f66\u6a21\u54c1\u724c', metaSerialNumber: '\u7f16\u53f7', metaVehicleBrand: '\u8f66\u8f86\u54c1\u724c', metaSpecificModel: '\u5177\u4f53\u578b\u53f7', metaColor: '\u989c\u8272', metaTags: '\u5206\u7c7b\u6807\u7b7e', metaPurchaseDate: '\u8d2d\u5165\u65f6\u95f4', metaPurchasePrice: '\u8d2d\u5165\u4ef7\u683c', note: '\u5907\u6ce8', edit: '\u7f16\u8f91', del: '\u5220\u9664', confirmDelete: '\u786e\u8ba4\u5220\u9664', confirmDeleteSuffix: '\u5417\uff1f', needOneField: '\u81f3\u5c11\u586b\u5199\u4e00\u9879\u5185\u5bb9\u518d\u4fdd\u5b58\u3002',
    profileSaved: '\u5df2\u4fdd\u5b58', profileUnsaved: '\u672a\u4fdd\u5b58', profileCount: '\u5df2\u6536\u5f55\u8f66\u8f86\uff1a', profileCars: '\u53f0', profileStatus: '\u8d44\u6599\u72b6\u6001\uff1a', profileUpdated: '\u6700\u8fd1\u66f4\u65b0\uff1a'
  };
  const SORTS = [
    { key: 'initial', label: T.sortInitial },
    { key: 'purchaseDate', label: T.sortPurchaseDate },
    { key: 'vehicleBrand', label: T.sortVehicleBrand },
    { key: 'modelBrand', label: T.sortModelBrand }
  ];
  const FIELDS = [
    { key: 'vehicleBrand', label: T.fieldVehicleBrand },
    { key: 'modelBrand', label: T.fieldModelBrand },
    { key: 'color', label: T.fieldColor },
    { key: 'tags', label: T.fieldTags }
  ];
  const defaults = [{
    id: 1, images: [DEFAULT_IMAGE], coverImage: DEFAULT_IMAGE, modelBrand: 'MINI GT', serialNumber: '1064', vehicleBrand: '\u5170\u535a\u57fa\u5c3c', specificModel: '\u98d3\u98ceGT3 EVO2', colorText: '\u7d2b\u8272\u3001\u7eff\u8272', colors: ['\u7d2b\u8272', '\u7eff\u8272'], tagText: 'GT3', tags: ['GT3'], purchaseDate: '2025-11-11', purchasePrice: '', note: ''
  }];
  const state = { currentTab: 'garage', searchKeyword: '', sortKey: 'initial', categoryField: 'vehicleBrand', categoryValue: 'all', vehicles: [], profile: null, addImages: [], showAddColors: false, showAddTags: false, detailVehicleId: null, detailImageIndex: 0, editSession: null };
  const el = {
    navItems: Array.from(document.querySelectorAll('[data-tab]')), pages: Array.from(document.querySelectorAll('[data-page]')), jumpAddButton: document.getElementById('jumpAddButton'), searchInput: document.getElementById('searchInput'), sortToggle: document.getElementById('sortToggle'), sortPanel: document.getElementById('sortPanel'), sortCurrentText: document.getElementById('sortCurrentText'), categoryToggle: document.getElementById('categoryToggle'), categoryPanel: document.getElementById('categoryPanel'), categoryCurrentText: document.getElementById('categoryCurrentText'), categoryFieldOptions: document.getElementById('categoryFieldOptions'), categoryValueOptions: document.getElementById('categoryValueOptions'), garageGrid: document.getElementById('garageGrid'), garageEmptyState: document.getElementById('garageEmptyState'), vehicleForm: document.getElementById('vehicleForm'), imageInput: document.getElementById('imageInput'), imagePreviewList: document.getElementById('imagePreviewList'), colorTextInput: document.getElementById('colorTextInput'), tagTextInput: document.getElementById('tagTextInput'), toggleColorSuggestions: document.getElementById('toggleColorSuggestions'), colorSuggestionList: document.getElementById('colorSuggestionList'), toggleTagSuggestions: document.getElementById('toggleTagSuggestions'), tagSuggestionList: document.getElementById('tagSuggestionList'), resetVehicleButton: document.getElementById('resetVehicleButton'), detailModal: document.getElementById('detailModal'), detailContent: document.getElementById('detailContent'), editModal: document.getElementById('editModal'), editVehicleForm: document.getElementById('editVehicleForm'), editorFormTemplate: document.getElementById('editorFormTemplate'), profileAvatarInput: document.getElementById('profileAvatarInput'), profileAvatarImage: document.getElementById('profileAvatarImage'), profileAvatarPlaceholder: document.getElementById('profileAvatarPlaceholder'), profileNicknameInput: document.getElementById('profileNicknameInput'), profileStats: document.getElementById('profileStats'), saveProfileButton: document.getElementById('saveProfileButton'), logoutProfileButton: document.getElementById('logoutProfileButton')
  };
  const parse = (k, d) => { try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : d; } catch (_e) { return d; } };
  const saveVehicles = () => localStorage.setItem(K.vehicles, JSON.stringify(state.vehicles));
  const saveProfile = () => localStorage.setItem(K.profile, JSON.stringify(state.profile));
  const uniq = (values) => Array.from(new Set(values.map((item) => String(item || '').trim()).filter(Boolean)));
  const splitItems = (input) => uniq(String(input || '').split(/[\uFF0C,\u3001\s]+/));
  const normalizeTags = (input) => splitItems(input);
  const esc = (value) => String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const titleOf = (vehicle) => `${String(vehicle.vehicleBrand || '').trim()}${String(vehicle.specificModel || '').trim()}`.trim() || T.unnamed;
  const normalizeImagePath = (src) => String(src || '').trim() === LEGACY_DEFAULT_IMAGE ? DEFAULT_IMAGE : String(src || '').trim();
  function normalizeVehicle(vehicle, index) {
    const images = uniq([...(Array.isArray(vehicle.images) ? vehicle.images : []), vehicle.coverImage || '', vehicle.image || ''].map(normalizeImagePath));
    const colors = Array.isArray(vehicle.colors) && vehicle.colors.length ? uniq(vehicle.colors) : splitItems(vehicle.colorText || vehicle.color || '');
    const tags = Array.isArray(vehicle.tags) && vehicle.tags.length ? uniq(vehicle.tags) : normalizeTags(vehicle.tagText || '');
    return { id: vehicle.id || Date.now() + index, images: images.length ? images : [DEFAULT_IMAGE], coverImage: images[0] || DEFAULT_IMAGE, modelBrand: String(vehicle.modelBrand || '').trim(), serialNumber: String(vehicle.serialNumber || '').trim(), vehicleBrand: String(vehicle.vehicleBrand || vehicle.brand || '').trim(), specificModel: String(vehicle.specificModel || vehicle.name || '').trim(), colorText: colors.join('\u3001'), colors, tagText: tags.join('\u3001'), tags, purchaseDate: String(vehicle.purchaseDate || '').trim(), purchasePrice: String(vehicle.purchasePrice || '').trim(), note: String(vehicle.note || '').trim() };
  }
  const loadVehicles = () => (Array.isArray(parse(K.vehicles, null)) && parse(K.vehicles, null)?.length ? parse(K.vehicles, null) : defaults).map(normalizeVehicle);
  const loadProfile = () => parse(K.profile, { nickname: '', avatar: '', loggedIn: false, updatedAt: '' });
  const sortLabel = (key) => (SORTS.find((item) => item.key === key) || { label: T.sortInitial }).label;
  const fieldLabel = (key) => (FIELDS.find((item) => item.key === key) || { label: T.fieldVehicleBrand }).label;
  const compareText = (a, b) => String(a || '').localeCompare(String(b || ''), 'zh-Hans-CN-u-co-pinyin');
  function sortVehicles(vehicles) {
    const list = [...vehicles];
    list.sort((a, b) => {
      if (state.sortKey === 'purchaseDate') return String(b.purchaseDate || '').localeCompare(String(a.purchaseDate || '')) || compareText(titleOf(a), titleOf(b));
      if (state.sortKey === 'vehicleBrand') return compareText(a.vehicleBrand, b.vehicleBrand) || compareText(titleOf(a), titleOf(b));
      if (state.sortKey === 'modelBrand') return compareText(a.modelBrand, b.modelBrand) || compareText(titleOf(a), titleOf(b));
      return compareText(titleOf(a), titleOf(b));
    });
    return list;
  }
  const matchKeyword = (vehicle, keyword) => !keyword || [titleOf(vehicle), vehicle.modelBrand, vehicle.serialNumber, vehicle.vehicleBrand, vehicle.specificModel, vehicle.colorText, vehicle.tagText, vehicle.purchaseDate, vehicle.purchasePrice, vehicle.note].join(' ').toLowerCase().includes(keyword.toLowerCase());
  function matchCategory(vehicle) {
    if (state.categoryValue === 'all') return true;
    if (state.categoryField === 'color') return vehicle.colors.includes(state.categoryValue);
    if (state.categoryField === 'tags') return vehicle.tags.includes(state.categoryValue);
    return String(vehicle[state.categoryField] || '') === state.categoryValue;
  }
  const filteredVehicles = () => sortVehicles(state.vehicles.filter((vehicle) => matchKeyword(vehicle, state.searchKeyword) && matchCategory(vehicle)));
  function categoryValues(field) {
    if (field === 'color') return uniq(state.vehicles.flatMap((vehicle) => vehicle.colors));
    if (field === 'tags') return uniq(state.vehicles.flatMap((vehicle) => vehicle.tags));
    return uniq(state.vehicles.map((vehicle) => vehicle[field]));
  }
  const allColors = () => uniq(state.vehicles.flatMap((vehicle) => vehicle.colors).concat(['\u7d2b\u8272', '\u7eff\u8272', '\u7ea2\u8272', '\u767d\u8272', '\u9ed1\u8272', '\u84dd\u8272']));
  const allTags = () => uniq(state.vehicles.flatMap((vehicle) => vehicle.tags).concat(['GT3', '\u8d5b\u9053', '\u9650\u91cf', '\u6536\u85cf', '\u7ecf\u5178']));
  const joinDisplay = (values) => uniq(values).join('\u3001');
  function formVehicle(formData, images) {
    const colors = splitItems(formData.get('colorText'));
    const tags = normalizeTags(formData.get('tagText'));
    return normalizeVehicle({ id: Date.now(), images, coverImage: images[0] || DEFAULT_IMAGE, modelBrand: formData.get('modelBrand'), serialNumber: formData.get('serialNumber'), vehicleBrand: formData.get('vehicleBrand'), specificModel: formData.get('specificModel'), colorText: joinDisplay(colors), colors, tagText: joinDisplay(tags), tags, purchaseDate: formData.get('purchaseDate'), purchasePrice: formData.get('purchasePrice'), note: formData.get('note') });
  }
  const hasContent = (vehicle) => Boolean(vehicle.images.length || vehicle.modelBrand || vehicle.serialNumber || vehicle.vehicleBrand || vehicle.specificModel || vehicle.colorText || vehicle.tagText || vehicle.purchaseDate || vehicle.purchasePrice || vehicle.note);
  function switchTab(tab) {
    state.currentTab = tab;
    el.navItems.forEach((item) => item.classList.toggle('nav-item-active', item.dataset.tab === tab));
    el.pages.forEach((page) => page.classList.toggle('page-active', page.dataset.page === tab));
  }
  function renderSortPanel() {
    el.sortCurrentText.textContent = sortLabel(state.sortKey);
    el.sortPanel.innerHTML = SORTS.map((option) => `<button class="chip ${option.key === state.sortKey ? 'chip-active' : ''}" type="button" data-sort-key="${option.key}">${esc(option.label)}</button>`).join('');
  }
  function renderCategoryPanel() {
    const values = categoryValues(state.categoryField);
    const current = state.categoryValue === 'all' ? T.all : state.categoryValue;
    el.categoryCurrentText.textContent = `${fieldLabel(state.categoryField)} / ${current}`;
    el.categoryFieldOptions.innerHTML = FIELDS.map((field) => `<button class="chip ${field.key === state.categoryField ? 'chip-active' : ''}" type="button" data-category-field="${field.key}">${esc(field.label)}</button>`).join('');
    const valueChips = [`<button class="chip ${state.categoryValue === 'all' ? 'chip-active' : ''}" type="button" data-category-value="all">${T.all}</button>`].concat(values.map((value) => `<button class="chip ${value === state.categoryValue ? 'chip-active' : ''}" type="button" data-category-value="${esc(value)}">${esc(value)}</button>`));
    el.categoryValueOptions.innerHTML = valueChips.join('');
  }
  function renderGarage() {
    const vehicles = filteredVehicles();
    el.garageGrid.innerHTML = vehicles.map((vehicle) => `<article class="vehicle-card" data-vehicle-card="${vehicle.id}"><img class="vehicle-card-cover" src="${esc(vehicle.coverImage)}" alt="${esc(titleOf(vehicle))}" /><div class="vehicle-card-body"><h3 class="vehicle-card-title">${esc(titleOf(vehicle))}</h3>${vehicle.modelBrand ? `<p class="vehicle-card-meta vehicle-card-model-brand">${T.metaModelBrand}：${esc(vehicle.modelBrand)}</p>` : ''}${vehicle.serialNumber ? `<p class="vehicle-card-meta">${T.metaSerialNumber}：${esc(vehicle.serialNumber)}</p>` : ''}${vehicle.purchaseDate ? `<p class="vehicle-card-meta">${T.metaPurchaseDate}：${esc(vehicle.purchaseDate)}</p>` : ''}${vehicle.purchasePrice ? `<p class="vehicle-card-price">${T.metaPurchasePrice}：${esc(vehicle.purchasePrice)}</p>` : ''}</div></article>`).join('');
    el.garageEmptyState.classList.toggle('hidden', vehicles.length > 0);
  }
  function renderAddImages() {
    el.imagePreviewList.innerHTML = state.addImages.map((src, index) => `<div class="thumb-item"><img src="${esc(src)}" alt="image ${index + 1}" />${index === 0 ? `<span class="thumb-badge">${T.cover}</span>` : ''}<button class="thumb-remove" type="button" data-remove-add-image="${index}">×</button></div>`).join('');
  }
  function renderSuggestionList(container, items, activeValue) {
    const key = String(activeValue || '').trim().toLowerCase();
    const filtered = !key ? items : items.filter((item) => item.toLowerCase().includes(key));
    container.innerHTML = filtered.length ? filtered.map((item) => `<button class="chip" type="button" data-pick-value="${esc(item)}">${esc(item)}</button>`).join('') : `<span class="form-hint">${T.noMatchedTags}</span>`;
  }
  function renderAddSuggestions() {
    el.toggleColorSuggestions.textContent = state.showAddColors ? T.collapseColors : T.expandColors;
    el.toggleTagSuggestions.textContent = state.showAddTags ? T.collapseTags : T.expandTags;
    el.colorSuggestionList.classList.toggle('hidden', !state.showAddColors);
    el.tagSuggestionList.classList.toggle('hidden', !state.showAddTags);
    if (state.showAddColors) renderSuggestionList(el.colorSuggestionList, allColors(), el.colorTextInput.value);
    if (state.showAddTags) renderSuggestionList(el.tagSuggestionList, allTags(), el.tagTextInput.value);
  }
  function appendToken(input, value) {
    const current = splitItems(input.value);
    if (!current.includes(value)) current.push(value);
    input.value = joinDisplay(current);
  }
  function closePanels(event) {
    if (!event.target.closest('#sortToggle, #sortPanel')) el.sortPanel.classList.add('hidden');
    if (!event.target.closest('#categoryToggle, #categoryPanel')) el.categoryPanel.classList.add('hidden');
  }
  function openDetail(vehicleId, imageIndex = 0) {
    state.detailVehicleId = vehicleId;
    state.detailImageIndex = imageIndex;
    renderDetail();
    el.detailModal.classList.remove('hidden');
  }
  const closeDetail = () => el.detailModal.classList.add('hidden');
  function renderDetail() {
    const vehicle = state.vehicles.find((item) => String(item.id) === String(state.detailVehicleId));
    if (!vehicle) { closeDetail(); return; }
    const images = vehicle.images.length ? vehicle.images : [DEFAULT_IMAGE];
    const currentImage = images[state.detailImageIndex] || images[0];
    const metaItems = [[T.metaModelBrand, vehicle.modelBrand], [T.metaSerialNumber, vehicle.serialNumber], [T.metaVehicleBrand, vehicle.vehicleBrand], [T.metaSpecificModel, vehicle.specificModel], [T.metaColor, vehicle.colorText], [T.metaTags, vehicle.tagText], [T.metaPurchaseDate, vehicle.purchaseDate], [T.metaPurchasePrice, vehicle.purchasePrice]].filter(([, value]) => value);
    el.detailContent.innerHTML = `<div class="detail-layout"><div><img class="detail-gallery-main" src="${esc(currentImage)}" alt="${esc(titleOf(vehicle))}" /><div class="detail-thumbs">${images.map((image, index) => `<button class="detail-thumb ${index === state.detailImageIndex ? 'detail-thumb-active' : ''}" type="button" data-detail-thumb="${index}"><img src="${esc(image)}" alt="thumb ${index + 1}" /></button>`).join('')}</div></div><div><div class="detail-header"><div><h3 class="detail-title">${esc(titleOf(vehicle))}</h3><p class="detail-subtitle">${esc(vehicle.modelBrand || T.noModelBrand)}</p></div></div><div class="detail-meta-list">${metaItems.map(([label, value]) => `<div class="detail-meta-item"><strong>${esc(label)}</strong><span>${esc(value)}</span></div>`).join('')}</div>${vehicle.note ? `<div class="detail-note">${T.note}：${esc(vehicle.note)}</div>` : ''}<div class="detail-actions"><button class="primary-button" type="button" id="detailEditButton">${T.edit}</button><button class="danger-button" type="button" id="detailDeleteButton">${T.del}</button></div></div></div>`;
    el.detailContent.querySelectorAll('[data-detail-thumb]').forEach((button) => button.addEventListener('click', () => { state.detailImageIndex = Number(button.dataset.detailThumb); renderDetail(); }));
    const editButton = el.detailContent.querySelector('#detailEditButton');
    const deleteButton = el.detailContent.querySelector('#detailDeleteButton');
    if (editButton) editButton.addEventListener('click', () => { closeDetail(); openEdit(vehicle.id); });
    if (deleteButton) deleteButton.addEventListener('click', () => {
      if (!window.confirm(`${T.confirmDelete} ${titleOf(vehicle)} ${T.confirmDeleteSuffix}`)) return;
      state.vehicles = state.vehicles.filter((item) => String(item.id) !== String(vehicle.id));
      saveVehicles();
      closeDetail();
      renderAll();
    });
  }
  function openEdit(vehicleId) {
    const vehicle = state.vehicles.find((item) => String(item.id) === String(vehicleId));
    if (!vehicle) return;
    state.editSession = { id: vehicle.id, images: [...vehicle.images], showColors: false, showTags: false };
    el.editVehicleForm.innerHTML = el.editorFormTemplate.innerHTML;
    const form = el.editVehicleForm;
    form.elements.modelBrand.value = vehicle.modelBrand;
    form.elements.serialNumber.value = vehicle.serialNumber;
    form.elements.vehicleBrand.value = vehicle.vehicleBrand;
    form.elements.specificModel.value = vehicle.specificModel;
    form.elements.colorText.value = vehicle.colorText;
    form.elements.tagText.value = vehicle.tagText;
    form.elements.purchaseDate.value = vehicle.purchaseDate;
    form.elements.purchasePrice.value = vehicle.purchasePrice;
    form.elements.note.value = vehicle.note;
    const refs = { imageInput: form.querySelector('[data-image-input]'), imagePreviewList: form.querySelector('[data-image-preview-list]'), colorInput: form.querySelector('[data-color-input]'), tagInput: form.querySelector('[data-tag-input]'), toggleColors: form.querySelector('[data-toggle-colors]'), colorSuggestions: form.querySelector('[data-color-suggestions]'), toggleTags: form.querySelector('[data-toggle-tags]'), tagSuggestions: form.querySelector('[data-tag-suggestions]') };
    function renderEditImages() {
      refs.imagePreviewList.innerHTML = state.editSession.images.map((src, index) => `<div class="thumb-item"><img src="${esc(src)}" alt="edit image ${index + 1}" />${index === 0 ? `<span class="thumb-badge">${T.cover}</span>` : ''}<button class="thumb-remove" type="button" data-remove-edit-image="${index}">×</button></div>`).join('');
      refs.imagePreviewList.querySelectorAll('[data-remove-edit-image]').forEach((button) => button.addEventListener('click', () => { state.editSession.images.splice(Number(button.dataset.removeEditImage), 1); renderEditImages(); }));
    }
    function renderEditSuggestions() {
      refs.toggleColors.textContent = state.editSession.showColors ? T.collapseColors : T.expandColors;
      refs.toggleTags.textContent = state.editSession.showTags ? T.collapseTags : T.expandTags;
      refs.colorSuggestions.classList.toggle('hidden', !state.editSession.showColors);
      refs.tagSuggestions.classList.toggle('hidden', !state.editSession.showTags);
      if (state.editSession.showColors) {
        renderSuggestionList(refs.colorSuggestions, allColors(), refs.colorInput.value);
        refs.colorSuggestions.querySelectorAll('[data-pick-value]').forEach((button) => button.addEventListener('click', () => { appendToken(refs.colorInput, button.dataset.pickValue); renderEditSuggestions(); }));
      }
      if (state.editSession.showTags) {
        renderSuggestionList(refs.tagSuggestions, allTags(), refs.tagInput.value);
        refs.tagSuggestions.querySelectorAll('[data-pick-value]').forEach((button) => button.addEventListener('click', () => { appendToken(refs.tagInput, button.dataset.pickValue); renderEditSuggestions(); }));
      }
    }
    refs.imageInput.addEventListener('change', async (event) => { const images = await filesToDataUrls(event.target.files); state.editSession.images.push(...images); renderEditImages(); refs.imageInput.value = ''; });
    refs.toggleColors.addEventListener('click', () => { state.editSession.showColors = !state.editSession.showColors; renderEditSuggestions(); });
    refs.toggleTags.addEventListener('click', () => { state.editSession.showTags = !state.editSession.showTags; renderEditSuggestions(); });
    refs.colorInput.addEventListener('input', renderEditSuggestions);
    refs.tagInput.addEventListener('input', renderEditSuggestions);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const updated = formVehicle(new FormData(form), state.editSession.images);
      updated.id = state.editSession.id;
      if (!hasContent(updated)) { window.alert(T.needOneField); return; }
      state.vehicles = state.vehicles.map((item) => String(item.id) === String(updated.id) ? updated : item);
      saveVehicles();
      closeEdit();
      renderAll();
    });
    renderEditImages();
    renderEditSuggestions();
    el.editModal.classList.remove('hidden');
  }
  const closeEdit = () => { el.editModal.classList.add('hidden'); el.editVehicleForm.innerHTML = ''; state.editSession = null; };
  const filesToDataUrls = (fileList) => Promise.all(Array.from(fileList || []).map((file) => new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result || '')); reader.onerror = () => reject(reader.error); reader.readAsDataURL(file); })));
  function resetAddForm() { el.vehicleForm.reset(); state.addImages = []; state.showAddColors = false; state.showAddTags = false; renderAddImages(); renderAddSuggestions(); }
  function renderProfile() {
    const profile = state.profile || loadProfile();
    el.profileNicknameInput.value = profile.nickname || '';
    if (profile.avatar) { el.profileAvatarImage.src = profile.avatar; el.profileAvatarImage.classList.remove('hidden'); el.profileAvatarPlaceholder.classList.add('hidden'); }
    else { el.profileAvatarImage.classList.add('hidden'); el.profileAvatarPlaceholder.classList.remove('hidden'); }
    const items = [`${T.profileCount}${state.vehicles.length} ${T.profileCars}`, `${T.profileStatus}${profile.loggedIn ? T.profileSaved : T.profileUnsaved}`];
    if (profile.updatedAt) items.push(`${T.profileUpdated}${profile.updatedAt}`);
    el.profileStats.innerHTML = items.map((item) => `<span class="stat-chip">${esc(item)}</span>`).join('');
  }
  function renderAll() { renderSortPanel(); renderCategoryPanel(); renderGarage(); renderAddImages(); renderAddSuggestions(); renderProfile(); }
  function bindEvents() {
    el.navItems.forEach((item) => item.addEventListener('click', () => switchTab(item.dataset.tab)));
    if (el.jumpAddButton) el.jumpAddButton.addEventListener('click', () => switchTab('add'));
    el.searchInput.addEventListener('input', (event) => { state.searchKeyword = event.target.value.trim(); renderGarage(); });
    el.sortToggle.addEventListener('click', () => { el.sortPanel.classList.toggle('hidden'); el.categoryPanel.classList.add('hidden'); });
    el.sortPanel.addEventListener('click', (event) => {
      const target = event.target.closest('[data-sort-key]');
      if (!target) return;
      state.sortKey = target.dataset.sortKey;
      el.sortPanel.classList.add('hidden');
      renderAll();
    });
    el.categoryToggle.addEventListener('click', () => { el.categoryPanel.classList.toggle('hidden'); el.sortPanel.classList.add('hidden'); });
    el.categoryFieldOptions.addEventListener('click', (event) => {
      const target = event.target.closest('[data-category-field]');
      if (!target) return;
      state.categoryField = target.dataset.categoryField;
      state.categoryValue = 'all';
      renderCategoryPanel();
      renderGarage();
    });
    el.categoryValueOptions.addEventListener('click', (event) => {
      const target = event.target.closest('[data-category-value]');
      if (!target) return;
      state.categoryValue = target.dataset.categoryValue;
      renderCategoryPanel();
      renderGarage();
      el.categoryPanel.classList.add('hidden');
    });
    document.addEventListener('click', closePanels);
    el.imageInput.addEventListener('change', async (event) => { const images = await filesToDataUrls(event.target.files); state.addImages.push(...images); renderAddImages(); el.imageInput.value = ''; });
    el.imagePreviewList.addEventListener('click', (event) => {
      const target = event.target.closest('[data-remove-add-image]');
      if (!target) return;
      state.addImages.splice(Number(target.dataset.removeAddImage), 1);
      renderAddImages();
    });
    el.toggleColorSuggestions.addEventListener('click', () => { state.showAddColors = !state.showAddColors; renderAddSuggestions(); });
    el.toggleTagSuggestions.addEventListener('click', () => { state.showAddTags = !state.showAddTags; renderAddSuggestions(); });
    el.colorTextInput.addEventListener('input', renderAddSuggestions);
    el.tagTextInput.addEventListener('input', renderAddSuggestions);
    el.colorSuggestionList.addEventListener('click', (event) => {
      const target = event.target.closest('[data-pick-value]');
      if (!target) return;
      appendToken(el.colorTextInput, target.dataset.pickValue);
      renderAddSuggestions();
    });
    el.tagSuggestionList.addEventListener('click', (event) => {
      const target = event.target.closest('[data-pick-value]');
      if (!target) return;
      appendToken(el.tagTextInput, target.dataset.pickValue);
      renderAddSuggestions();
    });
    el.vehicleForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const vehicle = formVehicle(new FormData(el.vehicleForm), state.addImages);
      if (!hasContent(vehicle)) { window.alert(T.needOneField); return; }
      state.vehicles.unshift(vehicle);
      saveVehicles();
      resetAddForm();
      switchTab('garage');
      renderAll();
    });
    el.resetVehicleButton.addEventListener('click', resetAddForm);
    el.garageGrid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-vehicle-card]');
      if (!card) return;
      openDetail(card.dataset.vehicleCard, 0);
    });
    document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeDetail));
    document.querySelectorAll('[data-close-edit]').forEach((button) => button.addEventListener('click', closeEdit));
    el.profileAvatarInput.addEventListener('change', async (event) => {
      const images = await filesToDataUrls(event.target.files);
      if (images[0]) {
        state.profile.avatar = images[0];
        state.profile.loggedIn = true;
        state.profile.updatedAt = new Date().toLocaleString('zh-CN');
        saveProfile();
        renderProfile();
      }
      el.profileAvatarInput.value = '';
    });
    el.saveProfileButton.addEventListener('click', () => {
      state.profile.nickname = el.profileNicknameInput.value.trim();
      state.profile.loggedIn = Boolean(state.profile.nickname || state.profile.avatar);
      state.profile.updatedAt = new Date().toLocaleString('zh-CN');
      saveProfile();
      renderProfile();
    });
    el.logoutProfileButton.addEventListener('click', () => {
      state.profile = { nickname: '', avatar: '', loggedIn: false, updatedAt: '' };
      saveProfile();
      renderProfile();
    });
  }
  function init() {
    state.vehicles = loadVehicles();
    state.profile = loadProfile();
    bindEvents();
    renderAll();
  }
  init();
})();
