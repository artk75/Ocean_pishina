window.spaApp = function spaApp() {
  return {
    activeTab: 'spa',
    spaData: [],
    saunaData: [],

    init() {
      this.spaData = window.OceanDB ? OceanDB.getCollection('spa') : [];
      this.saunaData = window.OceanDB ? OceanDB.getCollection('sauna') : [];
    },

    get currentItems() {
      return this.activeTab === 'spa' ? this.spaData : this.saunaData;
    }
  };
};
