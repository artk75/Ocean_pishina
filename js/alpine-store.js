/**
 * Ocean Pishina & Spa — Alpine.js Global Store
 * ==============================================
 * Manages: Language (i18n), Cart (localStorage), Navigation state
 * Loaded by ALL pages before Alpine.js initializes.
 */

/* ================================================
   TRANSLATION DICTIONARY
   ================================================ */
const translations = {
  sq: {
    // Navigation
    nav_home: 'Ballina',
    nav_about: 'Për Ne',
    nav_pools: 'Pishina',
    nav_spa: 'Spa',
    nav_shop: 'Shop',
    nav_contact: 'Kontakt',
    nav_cart: 'Shporta',
    nav_checkout: 'Arka',
    nav_admin: 'Admin',
    lang_label: 'EN',

    // Hero
    hero_badge: 'Ne meritojmë besimin tuaj...',
    hero_title_1: 'Partneri Juaj i Besuar për',
    hero_title_2: 'Pishina & Spa Elite',
    hero_sub: 'Pishina premium, spa dhe wellness — projektuar dhe ndërtuar me cilësinë më të lartë në Kosovë dhe rajon.',
    hero_cta_projects: 'Shiko Projektet',
    hero_cta_contact: 'Na Kontaktoni',
    hero_scroll: 'Zbuloni',

    // Stats
    stat_years: 'Vite Përvojë',
    stat_projects: 'Projekte Përfunduara',
    stat_clients: 'Klientë Besnikë',
    stat_satisfaction: 'Kënaqësi Garantuar',

    // Services
    services_label: 'Ekspertiza Jonë',
    services_title: 'Shërbimet Tona',
    services_sub: 'Zgjidhje premium për çdo nevojë — nga pishina moderne deri te qendrat e plota wellness',
    services_discover: 'Zbuloni',

    // Projects
    projects_label: 'Portofoli',
    projects_title: 'Disa nga Projektet Tona',
    projects_sub: 'Disa nga projektet e përfunduara me sukses nga Ocean Pishina & Spa. Pishina të Polliesterit, Pishina te Betonit, Spa (Hydromasazhe), Sauna ne lokacione të ndryshme.',
    projects_all: 'Të Gjitha',
    projects_view_all: 'Shikoni Të Gjitha Projektet',

    // Technology
    tech_label: 'Inovacion',
    tech_title: 'Teknologji & Inovacion',
    tech_quote: '"Çdo detaj ka rëndësi, nga konceptimi deri te konfigurimi përfundimtar. Preciziteti frymëzon çdo hap."',
    tech_filter_title: 'Filtrimi i Avancuar',
    tech_filter_desc: 'Sisteme filtrimi me teknologjinë më të fundit që garantojnë ujë kristal të pastër dhe siguri maksimale për familjen tuaj.',
    tech_eco_title: 'Materiale Eko-Miqësore',
    tech_eco_desc: 'Përdorim materiale të qëndrueshme dhe miqësore me mjedisin, pa kompromentuar cilësinë dhe estetikën premium.',
    tech_install_title: 'Instalim i Shpejtë',
    tech_install_desc: 'Metoda inovative instalimi që reduktojnë kohën e ndërtimit duke ruajtur standardet më të larta të cilësisë.',
    tech_cta: 'Zbuloni Metodën Tonë',

    // CTA Section
    cta_label: 'Na Kontaktoni',
    cta_title: 'Gati për Pishinën Tuaj të Ëndrrave?',
    cta_sub: 'Na kontaktoni për një ofertë të personalizuar. Ekipi ynë i ekspertëve do t\'ju ndihmojë të realizoni projektin tuaj ideal.',
    cta_quote: 'Kërko Ofertë',
    cta_cases: 'Shiko Rastet Studimore',
    cta_phone_label: 'Telefoni',
    cta_email_label: 'Email',
    cta_hours_label: 'Orari',
    cta_quality: '⭐ Cilësi Premium',

    // Footer
    footer_services: 'Shërbimet',
    footer_company: 'Kompania',
    footer_follow: 'Na Ndiqni',
    footer_newsletter: 'Abonohu për lajme',
    footer_email_placeholder: 'Email juaj...',
    footer_privacy: 'Politika e Privatësisë',
    footer_terms: 'Kushtet',
    footer_copyright: '© 2023 OCEAN PISHINA & SPA L.L.C.',

    // Shop
    shop_title: 'Blej Online',
    shop_sub: 'Së shpejti do të shtojmë dhe produkte tjera për blerje online në tërë territorin e Kosovës. Si pajisje, aksesor, si dhe produkte tjera për pishina, përbërës për mirëmbajtjen e ujit, dezinfektues, dhe shumë produkte tjera...',
    shop_filter_price: 'FILTRO SIPAS ÇMIMIT',
    shop_filter_btn: 'FILTROJI',
    shop_categories: 'KATEGORITË',
    shop_cat_pool: 'Pajisje për Pishina',
    shop_cat_chemical: 'Produkte Kimike',
    shop_cat_spa: 'Spa',
    shop_add_to_cart: 'SHTO NË SHPORTË',
    shop_view_details: 'PËRGJIDHONI MUNDËSIT',
    shop_showing: 'Po shfaqen',
    shop_of: 'nga',
    shop_results: 'rezultate',
    shop_sort: 'Renditje parazgjedhje',
    shop_price: 'Çmimi',

    // Cart
    cart_title: 'Shporta',
    cart_product: 'Produkt',
    cart_price: 'Çmimi',
    cart_qty: 'Sasia',
    cart_subtotal: 'Subtotal',
    cart_coupon: 'Kupon:',
    cart_coupon_placeholder: 'Kodi i kuponit',
    cart_coupon_btn: 'PËRDORE KUPONIN',
    cart_update: 'PËRDITËSO SHPORTËN',
    cart_summary_title: 'Shuma shporte',
    cart_net: 'Nënshumë',
    cart_shipping: 'Dërgim',
    cart_shipping_free: 'Dërgim falas',
    cart_shipping_note: 'Mundësitë për dërgim do të përditësohen gjatë përfundimit te blerjes.',
    cart_total: 'Gjithsej',
    cart_checkout: 'VAZHDO NË ARKË',
    cart_empty: 'Shporta juaj është bosh.',
    cart_empty_cta: 'Kthehu në Dyqan',
    cart_remove: 'Hiqe',

    // Checkout
    checkout_title: 'Arka',
    checkout_billing: 'Detajet e faturimit',
    checkout_fname: 'Emri *',
    checkout_lname: 'Mbiemri *',
    checkout_company: 'Emri i kompanisë (opsionale)',
    checkout_country: 'Shteti / Rajoni *',
    checkout_address: 'Adresa e rrugës *',
    checkout_city: 'Qyteti / Vendbanimi *',
    checkout_zip: 'Kodi postar / ZIP *',
    checkout_phone: 'Telefoni *',
    checkout_email: 'Adresa email *',
    checkout_notes: 'Shënimet e porosisë (opsionale)',
    checkout_order: 'Porosia juaj',
    checkout_payment: 'Transfer Bankare',
    checkout_payment_desc: 'Bëni pagesën tuaj direkt në llogarinë tonë bankare. Ju lutem përdorni numrin e porosisë tuaj si referencë pagese. Porosia juaj nuk do të dërgohet derisa fondet të pranohen në llogarinë tonë.',
    checkout_bank: 'Banka',
    checkout_beneficiary: 'Përfituesi',
    checkout_account: 'Numri i llogarisë',
    checkout_terms: 'Kam lexuar dhe pranoj kushtet dhe afatet *',
    checkout_place: 'DËRGO POROSINË',
    checkout_success: 'Faleminderit! Porosia juaj u dërgua me sukses.',

    // About
    about_title: 'Për Ne',
    about_sub: 'Njihuni me kompaninë që po ndryshon industrinë e pishinave në Kosovë dhe rajon.',
    about_story_title: 'Historia Jonë',
    about_story: 'Ocean Pishina & Spa është themeluar me vizionin për të sjellë standardet më të larta të industrisë së pishinave në Kosovë. Me mbi 15 vite përvojë, ne kemi ndërtuar mbi 200 projekte të suksesshme në Kosovë, Shqipëri, Maqedoni dhe rajon.',
    about_mission_title: 'Misioni Ynë',
    about_mission: 'Ne meritojmë besimin tuaj. Misioni ynë është të ofrojmë zgjidhje premium për pishina, spa dhe wellness, duke kombinuar teknologjinë më të re me dizajn elegant dhe materiale të qëndrueshme.',
    about_values_title: 'Vlerat Tona',
    about_val_quality: 'Cilësi',
    about_val_quality_desc: 'Përdorim vetëm materiale dhe teknologji të cilësisë më të lartë.',
    about_val_trust: 'Besim',
    about_val_trust_desc: 'Ndërtojmë marrëdhënie afatgjata me klientët tanë.',
    about_val_innovation: 'Inovacion',
    about_val_innovation_desc: 'Zbatojmë metoda dhe teknologji inovative në çdo projekt.',
    about_val_sustainability: 'Qëndrueshmëri',
    about_val_sustainability_desc: 'Zgjidhje miqësore me mjedisin për një të ardhme më të mirë.',

    // Contact
    contact_title: 'Na Kontaktoni',
    contact_sub: 'Jemi të gatshëm t\'ju ndihmojmë me çdo pyetje ose projekt.',
    contact_form_name: 'Emri juaj *',
    contact_form_email: 'Email juaj *',
    contact_form_phone: 'Telefoni (opsionale)',
    contact_form_subject: 'Subjekti',
    contact_form_message: 'Mesazhi juaj *',
    contact_form_send: 'DËRGO MESAZHIN',
    contact_form_success: 'Faleminderit! Mesazhi juaj u dërgua me sukses.',
    contact_info_title: 'Informacioni i Kontaktit',
    contact_hours_title: 'Orari i Punës',
    contact_hours_weekday: 'E Hënë – E Shtunë',
    contact_hours_sunday: 'E Dielë',
    contact_hours_closed: 'Mbyllur',
    contact_map_title: 'Na Gjeni në Hartë',

    // Pishina page
    pishina_title: 'Pishinat Tona',
    pishina_sub: 'Zgjidhje të personalizuara për çdo lloj pishina — nga polliester deri te beton.',
    pishina_tab_polliester: 'Polliester',
    pishina_tab_beton: 'Beton',
    pishina_tab_overflow: 'Overflow & Infinity',

    // Spa page
    spa_title: 'Spa & Sauna',
    spa_sub: 'Krijoni oazën tuaj të relaksimit me zgjidhjet tona premium spa dhe sauna.',
    spa_tab_spa: 'Spa & Hydromassazhe',
    spa_tab_sauna: 'Sauna',

    // Admin
    admin_title: 'Paneli i Administrimit',
    admin_login_title: 'Kyçu në Panel',
    admin_password: 'Fjalëkalimi',
    admin_login_btn: 'KYÇU',
    admin_login_error: 'Fjalëkalimi i gabuar!',
    admin_tab_pishina: 'Pishina',
    admin_tab_spa: 'Spa',
    admin_tab_sauna: 'Sauna',
    admin_tab_shop: 'Shop',
    admin_add_title: 'Shto Postim të Ri',
    admin_field_title: 'Titulli',
    admin_field_desc: 'Përshkrimi',
    admin_field_image: 'URL e Imazhit',
    admin_field_price: 'Çmimi (€)',
    admin_field_category: 'Kategoria',
    admin_btn_publish: 'PUBLIKO',
    admin_btn_edit: 'Ndrysho',
    admin_btn_delete: 'Fshi',
    admin_image_required: 'Imazhi është i detyrueshëm!',
    admin_logout: 'Dil',
  },

  en: {
    // Navigation
    nav_home: 'Home',
    nav_about: 'About Us',
    nav_pools: 'Pools',
    nav_spa: 'Spa',
    nav_shop: 'Shop',
    nav_contact: 'Contact',
    nav_cart: 'Cart',
    nav_checkout: 'Checkout',
    nav_admin: 'Admin',
    lang_label: 'AL',

    // Hero
    hero_badge: 'We deserve your trust...',
    hero_title_1: 'Your Trusted Partner for',
    hero_title_2: 'Elite Pools & Spas',
    hero_sub: 'Premium pools, spa and wellness — designed and built with the highest quality in Kosovo and the region.',
    hero_cta_projects: 'View Projects',
    hero_cta_contact: 'Contact Us',
    hero_scroll: 'Discover',

    // Stats
    stat_years: 'Years Experience',
    stat_projects: 'Completed Projects',
    stat_clients: 'Loyal Clients',
    stat_satisfaction: 'Satisfaction Guaranteed',

    // Services
    services_label: 'Our Expertise',
    services_title: 'Our Services',
    services_sub: 'Premium solutions for every need — from modern pools to complete wellness centers',
    services_discover: 'Discover',

    // Projects
    projects_label: 'Portfolio',
    projects_title: 'Some of Our Projects',
    projects_sub: 'Some of the successfully completed projects by Ocean Pishina & Spa. Polyester Pools, Concrete Pools, Spa (Hydromassage), Sauna in various locations.',
    projects_all: 'All',
    projects_view_all: 'View All Projects',

    // Technology
    tech_label: 'Innovation',
    tech_title: 'Technology & Innovation',
    tech_quote: '"Every detail matters, from conception to final configuration. Precision inspires every step."',
    tech_filter_title: 'Advanced Filtration',
    tech_filter_desc: 'State-of-the-art filtration systems that guarantee crystal clear water and maximum safety for your family.',
    tech_eco_title: 'Eco-Friendly Materials',
    tech_eco_desc: 'We use sustainable and environmentally friendly materials without compromising quality and premium aesthetics.',
    tech_install_title: 'Fast Installation',
    tech_install_desc: 'Innovative installation methods that reduce construction time while maintaining the highest quality standards.',
    tech_cta: 'Discover Our Method',

    // CTA Section
    cta_label: 'Contact Us',
    cta_title: 'Ready for Your Dream Pool?',
    cta_sub: 'Contact us for a personalized offer. Our team of experts will help you realize your ideal project.',
    cta_quote: 'Request Quote',
    cta_cases: 'View Case Studies',
    cta_phone_label: 'Phone',
    cta_email_label: 'Email',
    cta_hours_label: 'Hours',
    cta_quality: '⭐ Premium Quality',

    // Footer
    footer_services: 'Services',
    footer_company: 'Company',
    footer_follow: 'Follow Us',
    footer_newsletter: 'Subscribe to news',
    footer_email_placeholder: 'Your email...',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms',
    footer_copyright: '© 2023 OCEAN PISHINA & SPA L.L.C.',

    // Shop
    shop_title: 'Shop Online',
    shop_sub: 'Soon we will add more products for online purchase across Kosovo. Equipment, accessories, and other products for pools, water maintenance compounds, disinfectants, and many more...',
    shop_filter_price: 'FILTER BY PRICE',
    shop_filter_btn: 'FILTER',
    shop_categories: 'CATEGORIES',
    shop_cat_pool: 'Pool Equipment',
    shop_cat_chemical: 'Chemical Products',
    shop_cat_spa: 'Spa',
    shop_add_to_cart: 'ADD TO CART',
    shop_view_details: 'SELECT OPTIONS',
    shop_showing: 'Showing',
    shop_of: 'of',
    shop_results: 'results',
    shop_sort: 'Default sorting',
    shop_price: 'Price',

    // Cart
    cart_title: 'Cart',
    cart_product: 'Product',
    cart_price: 'Price',
    cart_qty: 'Quantity',
    cart_subtotal: 'Subtotal',
    cart_coupon: 'Coupon:',
    cart_coupon_placeholder: 'Coupon code',
    cart_coupon_btn: 'APPLY COUPON',
    cart_update: 'UPDATE CART',
    cart_summary_title: 'Cart totals',
    cart_net: 'Subtotal',
    cart_shipping: 'Shipping',
    cart_shipping_free: 'Free shipping',
    cart_shipping_note: 'Shipping options will be updated during checkout.',
    cart_total: 'Total',
    cart_checkout: 'PROCEED TO CHECKOUT',
    cart_empty: 'Your cart is empty.',
    cart_empty_cta: 'Return to Shop',
    cart_remove: 'Remove',

    // Checkout
    checkout_title: 'Checkout',
    checkout_billing: 'Billing details',
    checkout_fname: 'First name *',
    checkout_lname: 'Last name *',
    checkout_company: 'Company name (optional)',
    checkout_country: 'Country / Region *',
    checkout_address: 'Street address *',
    checkout_city: 'Town / City *',
    checkout_zip: 'Postcode / ZIP *',
    checkout_phone: 'Phone *',
    checkout_email: 'Email address *',
    checkout_notes: 'Order notes (optional)',
    checkout_order: 'Your order',
    checkout_payment: 'Bank Transfer',
    checkout_payment_desc: 'Make your payment directly into our bank account. Please use your order number as the payment reference. Your order will not be shipped until the funds have cleared in our account.',
    checkout_bank: 'Bank',
    checkout_beneficiary: 'Beneficiary',
    checkout_account: 'Account number',
    checkout_terms: 'I have read and agree to the terms and conditions *',
    checkout_place: 'PLACE ORDER',
    checkout_success: 'Thank you! Your order has been placed successfully.',

    // About
    about_title: 'About Us',
    about_sub: 'Get to know the company that is changing the pool industry in Kosovo and the region.',
    about_story_title: 'Our Story',
    about_story: 'Ocean Pishina & Spa was founded with the vision to bring the highest industry standards for pools in Kosovo. With over 15 years of experience, we have built over 200 successful projects in Kosovo, Albania, Macedonia and the region.',
    about_mission_title: 'Our Mission',
    about_mission: 'We deserve your trust. Our mission is to provide premium solutions for pools, spa and wellness, combining the latest technology with elegant design and sustainable materials.',
    about_values_title: 'Our Values',
    about_val_quality: 'Quality',
    about_val_quality_desc: 'We use only the highest quality materials and technology.',
    about_val_trust: 'Trust',
    about_val_trust_desc: 'We build long-term relationships with our clients.',
    about_val_innovation: 'Innovation',
    about_val_innovation_desc: 'We apply innovative methods and technologies in every project.',
    about_val_sustainability: 'Sustainability',
    about_val_sustainability_desc: 'Environmentally friendly solutions for a better future.',

    // Contact
    contact_title: 'Contact Us',
    contact_sub: 'We are ready to help you with any question or project.',
    contact_form_name: 'Your name *',
    contact_form_email: 'Your email *',
    contact_form_phone: 'Phone (optional)',
    contact_form_subject: 'Subject',
    contact_form_message: 'Your message *',
    contact_form_send: 'SEND MESSAGE',
    contact_form_success: 'Thank you! Your message has been sent successfully.',
    contact_info_title: 'Contact Information',
    contact_hours_title: 'Working Hours',
    contact_hours_weekday: 'Monday – Saturday',
    contact_hours_sunday: 'Sunday',
    contact_hours_closed: 'Closed',
    contact_map_title: 'Find Us on Map',

    // Pishina page
    pishina_title: 'Our Pools',
    pishina_sub: 'Personalized solutions for every type of pool — from polyester to concrete.',
    pishina_tab_polliester: 'Polyester',
    pishina_tab_beton: 'Concrete',
    pishina_tab_overflow: 'Overflow & Infinity',

    // Spa page
    spa_title: 'Spa & Sauna',
    spa_sub: 'Create your oasis of relaxation with our premium spa and sauna solutions.',
    spa_tab_spa: 'Spa & Hydromassage',
    spa_tab_sauna: 'Sauna',

    // Admin
    admin_title: 'Admin Panel',
    admin_login_title: 'Login to Panel',
    admin_password: 'Password',
    admin_login_btn: 'LOGIN',
    admin_login_error: 'Wrong password!',
    admin_tab_pishina: 'Pools',
    admin_tab_spa: 'Spa',
    admin_tab_sauna: 'Sauna',
    admin_tab_shop: 'Shop',
    admin_add_title: 'Add New Post',
    admin_field_title: 'Title',
    admin_field_desc: 'Description',
    admin_field_image: 'Image URL',
    admin_field_price: 'Price (€)',
    admin_field_category: 'Category',
    admin_btn_publish: 'PUBLISH',
    admin_btn_edit: 'Edit',
    admin_btn_delete: 'Delete',
    admin_image_required: 'Image is required!',
    admin_logout: 'Logout',
  }
};

/* ================================================
   DEFAULT PRODUCTS (9 items matching pishina.com)
   ================================================ */
const defaultProducts = [
  {
    id: 'prod-1',
    title_sq: 'Aromaterapi për spa 312gr.',
    title_en: 'Aromatherapy for spa 312g.',
    desc_sq: 'Aromaterapi premium për spa dhe jacuzzi. Përbërje natyrale që relaksojnë trupin dhe mendjen.',
    desc_en: 'Premium aromatherapy for spa and jacuzzi. Natural ingredients that relax body and mind.',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1600428877878-1a0ff561f00d?w=400&h=400&fit=crop',
    category: 'spa'
  },
  {
    id: 'prod-2',
    title_sq: 'Aromë për SPA – 265ml',
    title_en: 'Spa Fragrance – 265ml',
    desc_sq: 'Aromë e koncentruar për SPA me erëra natyrale. Përdoret për hidromasazhe dhe jacuzzi.',
    desc_en: 'Concentrated SPA fragrance with natural scents. Used for hydromassage and jacuzzi.',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop',
    category: 'spa'
  },
  {
    id: 'prod-3',
    title_sq: 'Aspirator për pastrim të pishinës',
    title_en: 'Pool Cleaning Vacuum',
    desc_sq: 'Aspirator manual për pastrim efikas të pishinës. I lehtë dhe i thjeshtë për përdorim.',
    desc_en: 'Manual vacuum for efficient pool cleaning. Lightweight and easy to use.',
    price: 60.00,
    image: 'https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=400&h=400&fit=crop',
    category: 'pajisje'
  },
  {
    id: 'prod-4',
    title_sq: 'Dush Solar për Pishina',
    title_en: 'Solar Shower for Pool',
    desc_sq: 'Dush Solar për Pishina (Pluvium, AstralPool). Kombinimi perfekt i elegancës dhe qëndrueshmërisë. Çelik inox AISI 316.',
    desc_en: 'Solar Shower for Pool (Pluvium, AstralPool). Perfect combination of elegance and durability. AISI 316 stainless steel.',
    price: 1750.00,
    image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=400&h=400&fit=crop',
    category: 'pajisje'
  },
  {
    id: 'prod-5',
    title_sq: 'Dush Solar për Pishina (Ekonomik)',
    title_en: 'Solar Pool Shower (Economy)',
    desc_sq: 'Dush solar ekonomik me rezervuar 30L. Ideal për kopshte dhe pishina private.',
    desc_en: 'Economy solar shower with 30L tank. Ideal for gardens and private pools.',
    price: 650.00,
    oldPrice: 750.00,
    image: 'https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?w=400&h=400&fit=crop',
    category: 'pajisje'
  },
  {
    id: 'prod-6',
    title_sq: 'Gell për pastrim filtrash',
    title_en: 'Filter Cleaning Gel',
    desc_sq: 'Gell special për pastrim dhe mirëmbajtje të filtrave të pishinës. Zgjat jetën e filtrit.',
    desc_en: 'Special gel for cleaning and maintaining pool filters. Extends filter life.',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop',
    category: 'kimike'
  },
  {
    id: 'prod-7',
    title_sq: 'Klor Granular 5kg',
    title_en: 'Granular Chlorine 5kg',
    desc_sq: 'Klor granular për dezinfektim të ujit të pishinës. 5kg mjafton për 50m³ ujë.',
    desc_en: 'Granular chlorine for pool water disinfection. 5kg sufficient for 50m³ of water.',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=400&fit=crop',
    category: 'kimike'
  },
  {
    id: 'prod-8',
    title_sq: 'Pompë Pishina 1.5HP',
    title_en: 'Pool Pump 1.5HP',
    desc_sq: 'Pompë me fuqi 1.5HP për qarkullim të ujit. E përshtatshme për pishina deri 80m³.',
    desc_en: '1.5HP pump for water circulation. Suitable for pools up to 80m³.',
    price: 320.00,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop',
    category: 'pajisje'
  },
  {
    id: 'prod-9',
    title_sq: 'Set Testues pH & Klor',
    title_en: 'pH & Chlorine Test Kit',
    desc_sq: 'Set komplet për testim të pH dhe nivelit të klorit në pishinë. I thjeshtë për përdorim.',
    desc_en: 'Complete kit for testing pH and chlorine levels in pool. Easy to use.',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=400&h=400&fit=crop',
    category: 'kimike'
  }
];


/* ================================================
   ALPINE.JS STORE INITIALIZATION
   ================================================ */
document.addEventListener('alpine:init', () => {

  // Global Sync Listener
  window.addEventListener('db-updated', () => {
    if (Alpine.store('products')) Alpine.store('products').init();
  });

  // ===== LANGUAGE STORE =====
  Alpine.store('lang', {
    current: localStorage.getItem('ocean_lang') || 'sq',

    toggle() {
      this.current = this.current === 'sq' ? 'en' : 'sq';
      localStorage.setItem('ocean_lang', this.current);
    },

    t(key) {
      const dict = translations[this.current];
      return dict && dict[key] ? dict[key] : (translations['sq'][key] || key);
    },

    get isSq() {
      return this.current === 'sq';
    },

    get isEn() {
      return this.current === 'en';
    }
  });


  // ===== CART STORE =====
  Alpine.store('cart', {
    items: JSON.parse(localStorage.getItem('ocean_cart') || '[]'),

    add(product) {
      const existing = this.items.find(i => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        this.items.push({
          id: product.id,
          title_sq: product.title_sq,
          title_en: product.title_en,
          price: product.price,
          image: product.image,
          qty: 1
        });
      }
      this.save();
    },

    remove(id) {
      this.items = this.items.filter(i => i.id !== id);
      this.save();
    },

    updateQty(id, qty) {
      const item = this.items.find(i => i.id === id);
      if (item) {
        item.qty = Math.max(1, parseInt(qty) || 1);
        this.save();
      }
    },

    increment(id) {
      const item = this.items.find(i => i.id === id);
      if (item) { item.qty++; this.save(); }
    },

    decrement(id) {
      const item = this.items.find(i => i.id === id);
      if (item && item.qty > 1) { item.qty--; this.save(); }
    },

    clear() {
      this.items = [];
      this.save();
    },

    save() {
      localStorage.setItem('ocean_cart', JSON.stringify(this.items));
    },

    get count() {
      return this.items.reduce((sum, i) => sum + i.qty, 0);
    },

    get total() {
      return this.items.reduce((sum, i) => sum + (i.price * i.qty), 0);
    },

    getTitle(item) {
      const lang = Alpine.store('lang').current;
      return lang === 'en' ? (item.title_en || item.title_sq) : item.title_sq;
    }
  });


  // ===== NAV STORE =====
  Alpine.store('nav', {
    mobileOpen: false,
    currentPage: (function() {
      const path = location.pathname.split('/').pop();
      return path === '' ? 'index.html' : path;
    })(),

    toggleMobile() {
      this.mobileOpen = !this.mobileOpen;
      document.body.style.overflow = this.mobileOpen ? 'hidden' : '';
    },

    closeMobile() {
      this.mobileOpen = false;
      document.body.style.overflow = '';
    },

    isActive(page) {
      return this.currentPage === page;
    }
  });


  // ===== PRODUCTS STORE =====
  Alpine.store('products', {
    items: [],

    init() {
      if (window.OceanDB) {
        this.items = OceanDB.getCollection('products');
        return;
      }

      const stored = JSON.parse(localStorage.getItem('ocean_products') || '[]');
      this.items = [...defaultProducts, ...stored];
    },

    getAll() {
      if (window.OceanDB) {
        return OceanDB.getCollection('products');
      }

      const stored = JSON.parse(localStorage.getItem('ocean_products') || '[]');
      return [...defaultProducts, ...stored];
    },

    getByCategory(cat) {
      return this.getAll().filter(p => p.category === cat);
    },

    getTitle(product) {
      const lang = Alpine.store('lang').current;
      return lang === 'en' ? (product.title_en || product.title_sq) : product.title_sq;
    },

    getDesc(product) {
      const lang = Alpine.store('lang').current;
      return lang === 'en' ? (product.desc_en || product.desc_sq) : product.desc_sq;
    }
  });


  // ===== CMS STORE (Admin) =====
  Alpine.store('cms', {
    getData(section) {
      if (window.OceanDB) {
        return OceanDB.getCollection(section);
      }

      return JSON.parse(localStorage.getItem('ocean_' + section) || '[]');
    },

    addItem(section, item) {
      if (window.OceanDB) {
        return OceanDB.addItem(section, item);
      }

      const data = this.getData(section);
      item.id = 'custom-' + Date.now();
      data.push(item);
      localStorage.setItem('ocean_' + section, JSON.stringify(data));
      return data;
    },

    removeItem(section, id) {
      if (window.OceanDB) {
        return OceanDB.deleteItem(section, id);
      }

      let data = this.getData(section);
      data = data.filter(i => i.id !== id);
      localStorage.setItem('ocean_' + section, JSON.stringify(data));
      return data;
    },

    updateItem(section, id, updates) {
      if (window.OceanDB) {
        return OceanDB.updateItem(section, id, updates);
      }

      const data = this.getData(section);
      const idx = data.findIndex(i => i.id === id);
      if (idx > -1) {
        data[idx] = { ...data[idx], ...updates };
        localStorage.setItem('ocean_' + section, JSON.stringify(data));
      }
      return data;
    },

    getCategories() {
      if (window.OceanDB) {
        return OceanDB.getCategories();
      }

      return JSON.parse(localStorage.getItem('ocean_categories') || '[]');
    },

    setCategories(categories) {
      if (window.OceanDB) {
        return OceanDB.setCategories(categories);
      }

      localStorage.setItem('ocean_categories', JSON.stringify(categories));
      return categories;
    },

    addCategory(category) {
      if (window.OceanDB) {
        return OceanDB.addCategory(category);
      }

      const categories = this.getCategories();
      const value = String(category || '').trim();
      if (value && !categories.includes(value)) {
        categories.push(value);
        this.setCategories(categories);
      }
      return categories;
    },

    removeCategory(category) {
      if (window.OceanDB) {
        return OceanDB.removeCategory(category);
      }

      const categories = this.getCategories().filter((item) => item !== category);
      this.setCategories(categories);
      return categories;
    }
  });
});

/* ================================================
   EXPOSE DEFAULTS FOR EXTERNAL USE
   ================================================ */
window.OceanDefaults = {
  products: defaultProducts,
  translations: translations
};
