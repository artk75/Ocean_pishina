window.productApp = function productApp() {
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
    product: null,
    loaded: false,
    showToast: false,

    init() {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');

      if (id) {
        const allProducts = Alpine.store('products').getAll();
        const productIndex = allProducts.findIndex((item) => item.id === id);
        if (productIndex >= 0) {
          this.product = this.normalizeProduct(allProducts[productIndex], productIndex);
        }
      }
      this.loaded = true;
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

    handleImageError(event) {
      const fallbackImage = this.product?.fallbackImage || this.fallbackImage();
      if (event.target.src.endsWith(fallbackImage)) return;
      event.target.src = fallbackImage;
    }
  };
};
