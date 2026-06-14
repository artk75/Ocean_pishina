window.shopApp = function shopApp() {
  const fallbackImages = [
    'assets/images/project-1.png',
    'assets/images/project-2.png',
    'assets/images/project-3.png',
    'assets/images/project-4.png',
    'assets/images/service-pishina.png',
    'assets/images/service-spa.png',
    'assets/images/service-wellness.png',
    'assets/images/cta-pool.png'
  ];

  return {
    masterProducts: [],
    activeCategory: 'all',
    tempMaxPrice: 2500,
    maxPrice: 2500,
    sortOrder: 'default',
    showToast: false,
    currentPage: 1,
    itemsPerPage: 6,

    init() {
      this.loadData();
      this.$watch('activeCategory', () => (this.currentPage = 1));
      this.$watch('maxPrice', () => (this.currentPage = 1));
      this.$watch('sortOrder', () => (this.currentPage = 1));
    },

    loadData() {
      this.masterProducts = Alpine.store('products').getAll().map((product, index) => this.normalizeProduct(product, index));
      this.currentPage = 1;
    },

    fallbackImage(index = 0) {
      return fallbackImages[index % fallbackImages.length];
    },

    normalizeProduct(product, index = 0) {
      const fallbackImage = this.fallbackImage(index);
      const image = typeof product.image === 'string' ? product.image.trim() : '';
      const shouldUseFallback = !image || image.includes('images.unsplash.com');

      return {
        ...product,
        fallbackImage,
        displayImage: shouldUseFallback ? fallbackImage : image
      };
    },

    handleImageError(event, product) {
      const fallbackImage = product?.fallbackImage || this.fallbackImage();
      if (event.target.src.endsWith(fallbackImage)) return;
      event.target.src = fallbackImage;
    },

    get filteredProducts() {
      let filtered = [...this.masterProducts];
      if (this.activeCategory !== 'all') {
        filtered = filtered.filter((product) => product.category === this.activeCategory);
      }
      filtered = filtered.filter((product) => product.price <= this.maxPrice);

      if (this.sortOrder === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (this.sortOrder === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      }
      return filtered;
    },

    get paginatedProducts() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredProducts.slice(start, end);
    },

    get totalPages() {
      return Math.max(1, Math.ceil(this.filteredProducts.length / this.itemsPerPage));
    },

    nextPage() {
      if (this.currentPage < this.totalPages) this.currentPage++;
    },

    prevPage() {
      if (this.currentPage > 1) this.currentPage--;
    },

    goToPage(page) {
      this.currentPage = page;
    }
  };
};
