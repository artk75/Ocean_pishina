window.adminApp = function adminApp() {
  return {
    isAuth: localStorage.getItem('ocean_admin_auth') === 'true',
    pass: '',
    error: false,
    activeTab: 'pishina',
    currentItems: [],
    categories: [],
    newCategory: '',
    isEditing: false,
    editId: null,
    imageError: false,
    dragOver: false,
    _watchersReady: false,

    form: {
      title: '', desc: '', category: '', price: 0, image: ''
    },

    init() {
      if (!this._watchersReady) {
        this._watchersReady = true;

        this.$watch('activeTab', (val) => {
          if (val !== 'categories') {
            this.loadItems();
            this.resetForm();
            if (val === 'products') this.form.category = this.categories.includes('Pajisje') ? 'Pajisje' : this.categories[0];
            else if (val === 'pishina') this.form.category = this.categories.includes('Polliester') ? 'Polliester' : this.categories[0];
            else this.form.category = '';
          }
        });
      }

      this.refresh();
    },

    refresh() {
      this.loadCategories();

      if (this.isAuth) {
        this.loadItems();
        this.form.category = this.categories[0] || '';
      }
    },

    login() {
      if (this.pass === 'ocean2024') {
        this.isAuth = true;
        this.error = false;
        localStorage.setItem('ocean_admin_auth', 'true');
        this.refresh();
      } else {
        this.error = true;
      }
    },

    logout() {
      this.isAuth = false;
      this.pass = '';
      localStorage.removeItem('ocean_admin_auth');
    },

    loadCategories() {
      const stored = this.$store.cms.getCategories();
      if (!stored || stored.length === 0) {
        const defaults = ['Polliester', 'Beton', 'Overflow', 'Pajisje', 'Kimike', 'Spa'];
        this.$store.cms.setCategories(defaults);
        this.categories = defaults;
        return;
      }

      this.categories = stored;
    },

    addCategory() {
      if (this.newCategory.trim() && !this.categories.includes(this.newCategory.trim())) {
        this.categories = this.$store.cms.addCategory(this.newCategory.trim());
      }
      this.newCategory = '';
    },

    removeCategory(cat) {
      if (confirm('A jeni te sigurt qe deshironi te fshini kete kategori?')) {
        this.categories = this.$store.cms.removeCategory(cat);
      }
    },

    loadItems() {
      this.currentItems = this.$store.cms.getData(this.activeTab);
    },

    handleDrop(event) {
      this.dragOver = false;
      if (event.dataTransfer.files && event.dataTransfer.files[0]) {
        this.processFile(event.dataTransfer.files[0]);
      }
    },

    handleFileSelect(event) {
      if (event.target.files && event.target.files[0]) {
        this.processFile(event.target.files[0]);
      }
    },

    processFile(file) {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.form.image = e.target.result;
        this.imageError = false;
      };
      reader.readAsDataURL(file);
    },

    saveItem() {
      if (!this.form.image) {
        this.imageError = true;
        return;
      }
      this.imageError = false;

      const itemData = {
        title_sq: this.form.title,
        title_en: this.form.title + ' [EN Auto]',
        desc_sq: this.form.desc,
        desc_en: this.form.desc + ' [EN Auto]',
        image: this.form.image
      };

      if (this.activeTab === 'products') itemData.price = this.form.price;
      if (this.activeTab !== 'spa' && this.activeTab !== 'sauna') itemData.category = this.form.category;

      if (this.isEditing) {
        itemData.id = this.editId;
        this.currentItems = this.$store.cms.updateItem(this.activeTab, this.editId, itemData);
        this.$dispatch('notify', { msg: 'Postimi u perditesua me sukses!', type: 'update' });
      } else {
        this.currentItems = this.$store.cms.addItem(this.activeTab, itemData);
        this.$dispatch('notify', { msg: 'Postimi u publikua me sukses!', type: 'success' });
      }

      this.resetForm();
      this.loadItems();
    },

    editItem(item) {
      this.isEditing = true;
      this.editId = item.id;
      this.form = {
        title: item.title_sq || item.title_en || '',
        desc: item.desc_sq || item.desc_en || '',
        category: item.category || this.categories[0],
        price: item.price || 0,
        image: item.image || ''
      };
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    deleteItem(id) {
      if (confirm('A jeni te sigurt qe deshironi ta fshini?')) {
        this.currentItems = this.$store.cms.removeItem(this.activeTab, id);
        if (this.isEditing && this.editId === id) this.resetForm();
        this.loadItems();
        this.$dispatch('notify', { msg: 'Postimi u fshi me sukses!', type: 'delete' });
      }
    },

    resetForm() {
      this.isEditing = false;
      this.editId = null;
      this.imageError = false;
      this.dragOver = false;
      if (this.$refs.fileInput) this.$refs.fileInput.value = '';
      this.form = {
        title: '', desc: '',
        category: this.categories.length > 0 ? this.categories[0] : '',
        price: 0, image: ''
      };
    }
  };
};
