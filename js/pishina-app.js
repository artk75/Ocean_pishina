window.pishinaApp = function pishinaApp() {
  return {
    activeTab: 'polliester',
    allData: [],

    init() {
      this.allData = window.OceanDB ? OceanDB.getCollection('pishina') : [];
    },

    get currentItems() {
      return this.allData.filter((item) => item.category === this.activeTab);
    }
  };
};
