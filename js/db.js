(() => {
  const MASTER_KEY = 'ocean_db';
  const LEGACY_KEYS = {
    pishina: 'ocean_pishina',
    spa: 'ocean_spa',
    sauna: 'ocean_sauna',
    products: 'ocean_products',
    categories: 'ocean_categories'
  };

  const defaultState = {
    pishina: [
      {
        id: 'dp1',
        title_sq: 'Pishine Polliesteri - Model 1',
        title_en: 'Polyester Pool - Model 1',
        desc_sq: 'Instalim i shpejte, dizajn elegant.',
        desc_en: 'Fast installation, elegant design.',
        category: 'polliester',
        image: 'assets/images/project-1.png'
      },
      {
        id: 'dp2',
        title_sq: 'Pishine Polliesteri - Model 2',
        title_en: 'Polyester Pool - Model 2',
        desc_sq: 'Pershtatet lehtesisht ne hapesira te vogla.',
        desc_en: 'Fits easily in smaller spaces.',
        category: 'polliester',
        image: 'assets/images/project-2.png'
      },
      {
        id: 'dp3',
        title_sq: 'Pishine Betoni Private',
        title_en: 'Private Concrete Pool',
        desc_sq: 'Pishine betoni me permasa te medha.',
        desc_en: 'Large-format concrete pool.',
        category: 'beton',
        image: 'assets/images/project-3.png'
      },
      {
        id: 'dp4',
        title_sq: 'Infinity Pool Hotel',
        title_en: 'Infinity Pool Hotel',
        desc_sq: 'Pishine overflow/infinity per hotel luksoz.',
        desc_en: 'Overflow and infinity pool for a luxury hotel.',
        category: 'overflow',
        image: 'assets/images/project-4.png'
      }
    ],
    spa: [
      {
        id: 'ds1',
        title_sq: 'Hydromasazh Premium',
        title_en: 'Premium Hydromassage',
        desc_sq: 'Sistem hydromasazhi i kompletuar per hotel.',
        desc_en: 'Complete hydromassage system for hotels.',
        image: 'assets/images/project-3.png'
      }
    ],
    sauna: [
      {
        id: 'ds2',
        title_sq: 'Sauna Finlandeze',
        title_en: 'Finnish Sauna',
        desc_sq: 'Sauna prej druri me temperature 80-100C.',
        desc_en: 'Wood sauna with 80-100C temperature.',
        image: 'assets/images/service-wellness.png'
      }
    ],
    shop: [],
    products: [
      {
        id: 'prod-1',
        title_sq: 'Aromaterapi per spa 312gr.',
        title_en: 'Aromatherapy for spa 312g.',
        desc_sq: 'Aromaterapi premium per spa dhe jacuzzi. Perberje natyrale qe relaksojne trupin dhe mendjen.',
        desc_en: 'Premium aromatherapy for spa and jacuzzi. Natural ingredients that relax body and mind.',
        price: 25.0,
        image: 'assets/images/service-spa.png',
        category: 'spa'
      },
      {
        id: 'prod-2',
        title_sq: 'Arome per SPA - 265ml',
        title_en: 'Spa Fragrance - 265ml',
        desc_sq: 'Arome e koncentruar per SPA me era natyrale. Përdoret per hidromasazhe dhe jacuzzi.',
        desc_en: 'Concentrated SPA fragrance with natural scents. Used for hydromassage and jacuzzi.',
        price: 25.0,
        image: 'assets/images/service-wellness.png',
        category: 'spa'
      },
      {
        id: 'prod-3',
        title_sq: 'Aspirator per pastrim te pishines',
        title_en: 'Pool Cleaning Vacuum',
        desc_sq: 'Aspirator manual per pastrim efikas te pishines. I lehte dhe i thjeshte per perdorim.',
        desc_en: 'Manual vacuum for efficient pool cleaning. Lightweight and easy to use.',
        price: 60.0,
        image: 'assets/images/project-1.png',
        category: 'pajisje'
      },
      {
        id: 'prod-4',
        title_sq: 'Dush Solar per Pishina',
        title_en: 'Solar Shower for Pool',
        desc_sq: 'Dush Solar per Pishina (Pluvium, AstralPool). Kombinimi perfekt i elegances dhe qendrueshmerise. Celik inox AISI 316.',
        desc_en: 'Solar Shower for Pool (Pluvium, AstralPool). Perfect combination of elegance and durability. AISI 316 stainless steel.',
        price: 1750.0,
        image: 'assets/images/project-2.png',
        category: 'pajisje'
      },
      {
        id: 'prod-5',
        title_sq: 'Dush Solar per Pishina (Ekonomik)',
        title_en: 'Solar Pool Shower (Economy)',
        desc_sq: 'Dush solar ekonomik me rezervuar 30L. Ideal per kopshte dhe pishina private.',
        desc_en: 'Economy solar shower with 30L tank. Ideal for gardens and private pools.',
        price: 650.0,
        oldPrice: 750.0,
        image: 'assets/images/project-3.png',
        category: 'pajisje'
      },
      {
        id: 'prod-6',
        title_sq: 'Gell per pastrim filtrash',
        title_en: 'Filter Cleaning Gel',
        desc_sq: 'Gell special per pastrim dhe mirembajtje te filtrave te pishines. Zgjat jeten e filtrit.',
        desc_en: 'Special gel for cleaning and maintaining pool filters. Extends filter life.',
        price: 15.0,
        image: 'assets/images/cta-pool.png',
        category: 'kimike'
      },
      {
        id: 'prod-7',
        title_sq: 'Klor Granular 5kg',
        title_en: 'Granular Chlorine 5kg',
        desc_sq: 'Klor granular per dezinfektim te ujit te pishines. 5kg mjafton per 50m3 uje.',
        desc_en: 'Granular chlorine for pool water disinfection. 5kg sufficient for 50m3 of water.',
        price: 45.0,
        image: 'assets/images/tech-bg.png',
        category: 'kimike'
      },
      {
        id: 'prod-8',
        title_sq: 'Pompe Pishina 1.5HP',
        title_en: 'Pool Pump 1.5HP',
        desc_sq: 'Pompe me fuqi 1.5HP per qarkullim te ujit. E pershtatshme per pishina deri 80m3.',
        desc_en: '1.5HP pump for water circulation. Suitable for pools up to 80m3.',
        price: 320.0,
        image: 'assets/images/service-pishina.png',
        category: 'pajisje'
      },
      {
        id: 'prod-9',
        title_sq: 'Set Testues pH & Klor',
        title_en: 'pH & Chlorine Test Kit',
        desc_sq: 'Set komplet per testim te pH dhe nivelit te klorit ne pishine. I thjeshte per perdorim.',
        desc_en: 'Complete kit for testing pH and chlorine levels in pool. Easy to use.',
        price: 18.0,
        image: 'assets/images/project-4.png',
        category: 'kimike'
      }
    ],
    categories: ['Polliester', 'Beton', 'Overflow', 'Pajisje', 'Kimike', 'Spa']
  };

  const clone = (value) => {
    if (typeof structuredClone === 'function') {
      try {
        return structuredClone(value);
      } catch (error) {
        console.error('[OceanDB] structuredClone failed, falling back to JSON clone.', error);
      }
    }
    return JSON.parse(JSON.stringify(value));
  };

  const safeParse = (raw, fallback, label) => {
    if (raw == null || raw === '') {
      return clone(fallback);
    }

    try {
      const parsed = JSON.parse(raw);
      return parsed == null ? clone(fallback) : parsed;
    } catch (error) {
      console.error(`[OceanDB] Failed to parse ${label}.`, error);
      return clone(fallback);
    }
  };

  const safeStringify = (value, label) => {
    try {
      return JSON.stringify(value);
    } catch (error) {
      console.error(`[OceanDB] Failed to stringify ${label}.`, error);
      return JSON.stringify(clone(defaultState));
    }
  };

  const canonicalSection = (section) => {
    if (section === 'shop') return 'products';
    return section;
  };

  const ensureArray = (value, fallback) => (Array.isArray(value) ? clone(value) : clone(fallback));

  const normalizeState = (input) => {
    const state = clone(defaultState);
    const source = input && typeof input === 'object' ? input : {};

    state.pishina = ensureArray(source.pishina, defaultState.pishina);
    state.spa = ensureArray(source.spa, defaultState.spa);
    state.sauna = ensureArray(source.sauna, defaultState.sauna);
    state.products = ensureArray(source.products || source.shop, defaultState.products);
    state.shop = ensureArray(source.shop || source.products, state.products);
    state.categories = ensureArray(source.categories, defaultState.categories);

    return state;
  };

  const readLegacyState = () => ({
    pishina: safeParse(localStorage.getItem(LEGACY_KEYS.pishina), defaultState.pishina, LEGACY_KEYS.pishina),
    spa: safeParse(localStorage.getItem(LEGACY_KEYS.spa), defaultState.spa, LEGACY_KEYS.spa),
    sauna: safeParse(localStorage.getItem(LEGACY_KEYS.sauna), defaultState.sauna, LEGACY_KEYS.sauna),
    products: safeParse(localStorage.getItem(LEGACY_KEYS.products), defaultState.products, LEGACY_KEYS.products),
    categories: safeParse(localStorage.getItem(LEGACY_KEYS.categories), defaultState.categories, LEGACY_KEYS.categories)
  });

  const syncLegacyKeys = (state) => {
    localStorage.setItem(MASTER_KEY, safeStringify(state, MASTER_KEY));
    localStorage.setItem(LEGACY_KEYS.pishina, safeStringify(state.pishina, LEGACY_KEYS.pishina));
    localStorage.setItem(LEGACY_KEYS.spa, safeStringify(state.spa, LEGACY_KEYS.spa));
    localStorage.setItem(LEGACY_KEYS.sauna, safeStringify(state.sauna, LEGACY_KEYS.sauna));
    localStorage.setItem(LEGACY_KEYS.products, safeStringify(state.products, LEGACY_KEYS.products));
    localStorage.setItem(LEGACY_KEYS.categories, safeStringify(state.categories, LEGACY_KEYS.categories));
  };

  const dispatchUpdate = (detail = {}) => {
    const eventDetail = {
      source: 'OceanDB',
      timestamp: Date.now(),
      ...detail
    };

    window.dispatchEvent(new CustomEvent('db-updated', { detail: eventDetail }));
    window.dispatchEvent(new CustomEvent('ocean-storage-update', { detail: eventDetail }));
  };

  const loadState = () => {
    const raw = localStorage.getItem(MASTER_KEY);

    if (raw) {
      const parsed = safeParse(raw, defaultState, MASTER_KEY);
      return normalizeState(parsed);
    }

    const legacy = normalizeState(readLegacyState());
    syncLegacyKeys(legacy);
    return legacy;
  };

  const saveState = (nextState, detail = {}) => {
    const state = normalizeState(nextState);
    syncLegacyKeys(state);
    dispatchUpdate(detail);
    return clone(state);
  };

  const getCollection = (section) => {
    const state = loadState();
    const key = canonicalSection(section);
    return ensureArray(state[key], []);
  };

  const setCollection = (section, items, detail = {}) => {
    const state = loadState();
    const key = canonicalSection(section);
    state[key] = ensureArray(items, []);
    if (key === 'products') {
      state.shop = clone(state.products);
    }
    return saveState(state, { section: key, action: 'set', ...detail });
  };

  const generateId = (section) => {
    const prefix = canonicalSection(section).replace(/[^a-z0-9]/gi, '').toLowerCase() || 'item';
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return `${prefix}-${crypto.randomUUID()}`;
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  };

  const mutateCollection = (section, mutate, detail = {}) => {
    const state = loadState();
    const key = canonicalSection(section);
    const nextItems = ensureArray(state[key], []);
    const result = mutate(nextItems);
    state[key] = nextItems;
    if (key === 'products') {
      state.shop = clone(state.products);
    }
    saveState(state, { section: key, ...detail });
    return result;
  };

  const addItem = (section, item) => {
    const createdId = item && item.id ? item.id : generateId(section);
    let created = null;

    mutateCollection(section, (items) => {
      created = clone(item || {});
      created.id = createdId;
      items.push(created);
      return items;
    }, { action: 'add', id: createdId });

    return getCollection(section);
  };

  const updateItem = (section, id, updatedItem) => {
    let updated = null;

    mutateCollection(section, (items) => {
      const index = items.findIndex((entry) => entry && entry.id === id);
      if (index > -1) {
        updated = {
          ...clone(items[index]),
          ...clone(updatedItem || {}),
          id
        };
        items[index] = updated;
      }
      return items;
    }, { action: 'update', id });

    return getCollection(section);
  };

  const deleteItem = (section, id) => {
    mutateCollection(section, (items) => {
      const index = items.findIndex((entry) => entry && entry.id === id);
      if (index > -1) {
        items.splice(index, 1);
      }
      return items;
    }, { action: 'delete', id });

    return getCollection(section);
  };

  const getCategories = () => ensureArray(loadState().categories, []);

  const setCategories = (categories) => setCollection('categories', categories, { action: 'set-categories' });

  const addCategory = (category) => {
    const value = String(category || '').trim();
    if (!value) {
      return getCategories();
    }

    const categories = getCategories();
    if (!categories.includes(value)) {
      categories.push(value);
      setCategories(categories);
    }
    return getCategories();
  };

  const removeCategory = (category) => {
    const value = String(category || '').trim();
    const categories = getCategories().filter((entry) => entry !== value);
    setCategories(categories);
    return getCategories();
  };

  const getState = () => clone(loadState());

  const ensureInitialized = () => {
    const state = loadState();
    syncLegacyKeys(state);
  };

  window.OceanDB = {
    masterKey: MASTER_KEY,
    defaultState: clone(defaultState),
    safeParse,
    safeStringify,
    getState,
    getCollection,
    setCollection,
    addItem,
    updateItem,
    deleteItem,
    getCategories,
    setCategories,
    addCategory,
    removeCategory,
    ensureInitialized
  };

  window.addEventListener('storage', (event) => {
    if (!event.key) {
      return;
    }

    if (event.key === MASTER_KEY || Object.values(LEGACY_KEYS).includes(event.key)) {
      const state = loadState();
      syncLegacyKeys(state);
      dispatchUpdate({ action: 'sync', key: event.key, via: 'storage' });
    }
  });

  ensureInitialized();
})();
