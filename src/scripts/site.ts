/* ==========================================================================
   Studio Monarca Barbershop — Interactive Behavior & Bilingual Support (TS)
   5132 Williamson Rd, Roanoke, VA 24012 · (540) 819-4889
   ========================================================================== */

type Lang = "en" | "es";

interface I18nDict {
  [key: string]: string | ((timeStr: string) => string);
  statusOpen: (closeStr: string) => string;
  statusClosedToday: (openStr: string) => string;
  statusClosedNext: (openStr: string) => string;
  errName: string;
}

const SHOP_PHONE_E164 = "+15408194889";

const HOURS: Record<number, [number, number]> = {
  0: [9 * 60, 17 * 60], // Sun: 9 AM – 5 PM
  1: [8 * 60, 19 * 60], // Mon: 8 AM – 7 PM
  2: [8 * 60, 19 * 60], // Tue: 8 AM – 7 PM
  3: [8 * 60, 19 * 60], // Wed: 8 AM – 7 PM
  4: [8 * 60, 19 * 60], // Thu: 8 AM – 7 PM
  5: [8 * 60, 20 * 60], // Fri: 8 AM – 8 PM
  6: [8 * 60, 19 * 60], // Sat: 8 AM – 7 PM
};

const I18N: Record<Lang, I18nDict> = {
  en: {
    skip: "Skip to main content",
    brandSub: "Barbershop · Williamson Rd",
    navCraft: "Craft",
    navServices: "Services",
    navStudio: "The Studio",
    navGallery: "Portfolio",
    navReviews: "Reviews",
    navVisit: "Visit",
    bookChair: "Book a Chair",
    langLabel: "Language / Idioma",
    callNow: "Call (540) 819-4889",
    heroWelcome: "Bienvenidos · Premium Cut & Shave",
    heroTitle: "Surgically Precise.<br /><em>Built for the Crown.</em>",
    heroLead:
      "Five chairs, bright hexagonal studio lighting, and barbers who never rush a blend. Whether you want a razor-sharp skin fade, a sculpted beard, or custom line work, every cut leaves the chair spotless.",
    reserveChair: "Reserve a Chair",
    viewMenu: "View Services",
    proofReviews: "16 Perfect 5-Star Google Reviews",
    proofHoursKey: "Hours",
    proofHoursVal: "Mon–Thu & Sat 8–7 · Fri 8–8 · Sun 9–5",
    proofTeamKey: "Floor",
    proofTeamVal: "5 Master Chairs · Walk-Ins Welcome",
    proofLangKey: "Service",
    proofLangVal: "English & Español · Good for Kids",
    getDirections: "Directions to 5132 Williamson Rd",
    craftEyebrow: "The Monarca Standard",
    craftTitle: "Unhurried Precision in Every Pass",
    craftIntro:
      "Our clients come back because we take our time—45 to 60 minutes when a cut calls for it—working under shadow-free studio lighting until every fade transition, neckline, and beard edge sits crisp.",
    craft1Title: "Skin, Taper & Drop Fades",
    craft1Text:
      "Seamless zero-blends, low blowout tapers, burst fades, and classic side parts tailored to your hair texture and head shape.",
    craft2Title: "Straight-Razor Beard Work",
    craft2Text:
      "Symmetrical cheek lines, clean neck sculpting, faded sideburns, and crisp straight-razor edge-ups built to hold their shape.",
    craft3Title: "Custom Razor Designs",
    craft3Text:
      "Freehand geometric lines, waves, cross detailing, and custom temple artwork etched cleanly into fresh fades for adults and kids.",
    craft4Title: "Scissor Cuts & Youth Styles",
    craft4Text:
      "Patient, detail-driven scissor cuts, curly texture shaping, military cuts, and family-friendly kids’ fades in a welcoming atmosphere.",
    servicesEyebrow: "Menu of Services",
    servicesTitle: "Cuts, Fades & Razor Craft",
    servicesIntro:
      "Walk in any day of the week or reserve your preferred chair. Typical client ranges reflect real visits; your barber confirms exact pricing at consultation.",
    tabAll: "All Services",
    tabCuts: "Fades & Cuts",
    tabBeard: "Beard & Razor",
    tabSpecialty: "Kids & Designs",
    tagSignature: "Signature",
    tagMostPopular: "Most Requested",
    tagClassic: "Classic",
    tagRazor: "Straight Razor",
    tagShave: "Traditional",
    tagFamily: "Family Favorite",
    srv1Name: "Skin Fade / Taper / Drop Fade",
    srv1Desc:
      "Precision skin, taper, mid-drop, or burst fade blended cleanly into styled scissor or textured top work, finished with a crisp razor line-up.",
    srv2Name: "The Monarca Cut & Beard",
    srv2Desc:
      "Our flagship full session: custom fade or scissor cut paired with full beard sculpting, cheek and neck razor detailing, and finished styling.",
    srv3Name: "Custom Scissor & Executive Cut",
    srv3Desc:
      "All-scissor shaping, classic side part, curly texture control, or military cut tailored to grow out evenly between visits.",
    srv4Name: "Beard Sculpt & Razor Line-Up",
    srv4Desc:
      "Detailed beard maintenance, sideburn fade-in, symmetrical mustache and cheek lines, and straight-razor finish.",
    srv5Name: "Straight-Razor Shave / Head Shave",
    srv5Desc:
      "Close, soothing straight-razor face or full head shave executed with steady control and skin-calming finish.",
    srv6Name: "Kids’ Cuts & Custom Razor Art",
    srv6Desc:
      "Sharp kids’ skin fades, textured crops, mohawks, and optional custom shaved lines, waves, or cross designs in a patient, kid-friendly chair.",
    requestChair: "Request Chair →",
    walkinBannerTitle: "Walk-ins welcome 7 days a week — starting at 8:00 AM Mon–Sat.",
    walkinBannerSub:
      "Need a cut before work, late on Friday (open until 8 PM), or on Sunday? Call ahead or drop by 5132 Williamson Rd.",
    callShop: "Call (540) 819-4889",
    capInterior: "5132 Williamson Rd — Hexagonal LED lighting & custom barber stations",
    studioEyebrow: "Inside Studio Monarca",
    studioTitle: "Modern Shop Energy. Old-School Respect.",
    studioLead:
      "Step through the gold-lettered doors on Williamson Road and you’ll immediately feel the difference: spotless floors, overhead honeycomb LED lighting designed for zero-shadow fades, backlit mirrors, and five dedicated barbers who treat every head like their signature piece.",
    barbersHeading: "Barbers Mentioned by Roanoke Clients",
    rickyRole: "Owner & Master Barber · Known for patient 45–60 min detail cuts & shaves",
    carlosRole: "Senior Barber · Praised for fades, beards & precision line-ups",
    teamTitle: "Full 5-Barber Crew",
    teamRole: "Consistent quality across every chair — English & Español spoken",
    am1: "Good for Kids",
    am2: "Wheelchair Accessible Entrance",
    am3: "Accessible On-Site Parking",
    am4: "Restroom & Waiting Lounge",
    bookWithTeam: "Request Ricky, Carlos, or Next Chair",
    galleryEyebrow: "Real Work · Real Clients",
    galleryTitle: "Fresh From the Chair",
    galAll: "All",
    galFades: "Fades",
    galBeards: "Beards",
    galDesigns: "Designs & Kids",
    galShop: "Studio",
    reviewsEyebrow: "Verified Google Reviews",
    reviewsTitle: "16 Reviews. Every Single One 5 Stars.",
    scoreMeta: "16 of 16 five-star Google reviews",
    readAllReviews: "Read All Reviews on Google Maps →",
    visitEyebrow: "Location & Hours",
    visitTitle: "Visit Us on Williamson Road",
    addressHeading: "Address",
    parkingNote:
      "Free on-site parking lot · Wheelchair accessible entrance & parking · Plus Code 82CV+6X",
    phoneHeading: "Phone & Social",
    hoursHeading: "Hours of Operation",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    daySun: "Sunday",
    openDirections: "Get Directions",
    mapCardTitle: "Look for the Gold Monarca Sign",
    mapCardSub:
      "Directly on Williamson Rd NW in Roanoke with easy pull-in parking right in front of the door.",
    stickyCall: "Call",
    stickyMap: "Map",
    modalEyebrow: "Studio Monarca · Williamson Rd",
    modalTitle: "Request Your Chair",
    modalSub:
      "Choose your service and preferred time. We’ll prepare an instant text or call directly to the shop at (540) 819-4889.",
    lblService: "Service",
    lblBarber: "Barber Preference",
    lblDay: "Preferred Day",
    lblTime: "Time Window",
    lblName: "Your Name",
    prepareRequest: "Prepare Chair Request",
    confirmTitle: "Request Ready to Send",
    confirmSub:
      "Send your pre-filled text message directly to Studio Monarca, or call to lock in your chair right now.",
    sendSms: "Text Request to (540) 819-4889",
    callDirect: "Call (540) 819-4889 Directly",
    editRequest: "Edit Details",
    errName: "Please enter your name so your barber knows who to expect.",
    statusOpen: (closeStr) => `Open Now · Closes ${closeStr}`,
    statusClosedToday: (openStr) => `Closed · Opens Today at ${openStr}`,
    statusClosedNext: (openStr) => `Closed · Opens Tomorrow at ${openStr}`,
  },
  es: {
    skip: "Saltar al contenido principal",
    brandSub: "Barbería · Williamson Rd",
    navCraft: "Estilo",
    navServices: "Servicios",
    navStudio: "El Estudio",
    navGallery: "Galería",
    navReviews: "Reseñas",
    navVisit: "Visítanos",
    bookChair: "Reservar Silla",
    langLabel: "Idioma / Language",
    callNow: "Llamar (540) 819-4889",
    heroWelcome: "Bienvenidos · Corte y Afeitado Premium",
    heroTitle: "Precisión Quirúrgica.<br /><em>Hecho Para La Corona.</em>",
    heroLead:
      "Cinco sillas, iluminación LED hexagonal de estudio y barberos que nunca apresuran un degradado. Ya sea un skin fade limpio, barba perfilada o diseño a navaja, sales impecable.",
    reserveChair: "Reservar Silla",
    viewMenu: "Ver Servicios",
    proofReviews: "16 Reseñas Perfectas de 5 Estrellas en Google",
    proofHoursKey: "Horario",
    proofHoursVal: "Lun–Jue y Sáb 8–7 · Vie 8–8 · Dom 9–5",
    proofTeamKey: "Sillas",
    proofTeamVal: "5 Barberos · Bienvenidos Sin Cita",
    proofLangKey: "Atención",
    proofLangVal: "Español e Inglés · Ideal para Niños",
    getDirections: "Cómo llegar a 5132 Williamson Rd",
    craftEyebrow: "El Estándar Monarca",
    craftTitle: "Precisión Sin Prisas en Cada Detalle",
    craftIntro:
      "Nuestros clientes regresan porque nos tomamos el tiempo necesario — de 45 a 60 minutos cuando el corte lo pide — trabajando bajo luz profesional sin sombras hasta lograr el acabado perfecto.",
    craft1Title: "Skin Fade, Taper y Drop Fade",
    craft1Text:
      "Degradados limpios a cero, taper fade, burst fade y cortes clásicos adaptados a la textura y forma de tu cabello.",
    craft2Title: "Barba y Perfilado a Navaja",
    craft2Text:
      "Líneas simétricas en mejillas y cuello, patillas desvanecidas y perfilado preciso con navaja para un acabado duradero.",
    craft3Title: "Diseños Personalizados a Navaja",
    craft3Text:
      "Líneas geométricas, ondas, cruces y diseños a mano alzada marcados con nitidez para adultos y niños.",
    craft4Title: "Corte a Tijera y Cortes Infantiles",
    craft4Text:
      "Cortes a tijera con paciencia y detalle, manejo de cabello rizado, corte militar y fades infantiles en un ambiente familiar.",
    servicesEyebrow: "Menú de Servicios",
    servicesTitle: "Cortes, Fades y Navaja",
    servicesIntro:
      "Pasa sin cita cualquier día de la semana o reserva tu silla preferida. Los rangos reflejan visitas reales; tu barbero confirma el precio exacto en la silla.",
    tabAll: "Todos",
    tabCuts: "Fades y Cortes",
    tabBeard: "Barba y Navaja",
    tabSpecialty: "Niños y Diseños",
    tagSignature: "Especialidad",
    tagMostPopular: "Más Solicitado",
    tagClassic: "Clásico",
    tagRazor: "Navaja",
    tagShave: "Tradicional",
    tagFamily: "Familiar",
    srv1Name: "Skin Fade / Taper / Drop Fade",
    srv1Desc:
      "Degradado a piel, taper, mid-drop o burst fade combinado con tijera o textura superior y cerquillo limpio a navaja.",
    srv2Name: "Corte y Barba Monarca",
    srv2Desc:
      "Nuestra sesión completa: fade o corte personalizado con perfilado total de barba, detalles a navaja en mejillas y cuello, y peinado final.",
    srv3Name: "Corte a Tijera y Ejecutivo",
    srv3Desc:
      "Corte completo a tijera, raya lateral clásica, control de rizos o corte militar diseñado para crecer parejo.",
    srv4Name: "Perfilado de Barba a Navaja",
    srv4Desc:
      "Mantenimiento detallado de barba, desvanecido de patillas, líneas simétricas y acabado con navaja.",
    srv5Name: "Afeitado a Navaja / Cabeza",
    srv5Desc:
      "Afeitado clásico a navaja de rostro o cabeza completa ejecutado con precisión y acabado refrescante.",
    srv6Name: "Cortes de Niños y Diseños",
    srv6Desc:
      "Fades limpios para niños, crops texturizados, mohawks y diseños opcionales a navaja con paciencia y trato amable.",
    requestChair: "Solicitar Silla →",
    walkinBannerTitle: "Aceptamos clientes sin cita los 7 días — desde las 8:00 AM de Lunes a Sábado.",
    walkinBannerSub:
      "¿Necesitas un corte antes del trabajo, el viernes hasta las 8 PM o el domingo? Llámanos o visítanos en 5132 Williamson Rd.",
    callShop: "Llamar (540) 819-4889",
    capInterior: "5132 Williamson Rd — Iluminación LED hexagonal y estaciones profesionales",
    studioEyebrow: "Dentro de Studio Monarca",
    studioTitle: "Energía Moderna. Respeto de Barbería Clásica.",
    studioLead:
      "Cruza las puertas doradas en Williamson Road y siente la diferencia: estudio impecable, techo LED hexagonal diseñado para degradados sin sombras, espejos retroiluminados y cinco barberos dedicados a cada cliente.",
    barbersHeading: "Barberos Destacados por Clientes de Roanoke",
    rickyRole: "Dueño y Barbero Maestro · Reconocido por cortes detallados de 45–60 min",
    carlosRole: "Barbero Senior · Recomendado por fades, barbas y cerquillos impecables",
    teamTitle: "Equipo Completo de 5 Barberos",
    teamRole: "Calidad constante en cada silla — Hablamos Español e Inglés",
    am1: "Ideal para Niños",
    am2: "Entrada Accesible",
    am3: "Estacionamiento Accesible Gratis",
    am4: "Baño y Sala de Espera",
    bookWithTeam: "Solicitar a Ricky, Carlos o Próxima Silla",
    galleryEyebrow: "Trabajo Real · Clientes Reales",
    galleryTitle: "Recién Salidos de la Silla",
    galAll: "Todo",
    galFades: "Fades",
    galBeards: "Barbas",
    galDesigns: "Diseños y Niños",
    galShop: "Estudio",
    reviewsEyebrow: "Reseñas Verificadas en Google",
    reviewsTitle: "16 Reseñas. Todas de 5 Estrellas.",
    scoreMeta: "16 de 16 reseñas de 5 estrellas en Google",
    readAllReviews: "Ver Todas las Reseñas en Google Maps →",
    visitEyebrow: "Ubicación y Horario",
    visitTitle: "Visítanos en Williamson Road",
    addressHeading: "Dirección",
    parkingNote:
      "Estacionamiento gratuito · Entrada y parqueo accesibles · Plus Code 82CV+6X",
    phoneHeading: "Teléfono y Redes",
    hoursHeading: "Horario de Atención",
    dayMon: "Lunes",
    dayTue: "Martes",
    dayWed: "Miércoles",
    dayThu: "Jueves",
    dayFri: "Viernes",
    daySat: "Sábado",
    daySun: "Domingo",
    openDirections: "Cómo Llegar",
    mapCardTitle: "Busca el Letrero Dorado de Monarca",
    mapCardSub:
      "Directamente en Williamson Rd NW en Roanoke con estacionamiento cómodo frente a la entrada.",
    stickyCall: "Llamar",
    stickyMap: "Mapa",
    modalEyebrow: "Studio Monarca · Williamson Rd",
    modalTitle: "Solicita Tu Silla",
    modalSub:
      "Elige tu servicio y horario preferido. Prepararemos un mensaje de texto o llamada directa al (540) 819-4889.",
    lblService: "Servicio",
    lblBarber: "Preferencia de Barbero",
    lblDay: "Día Preferido",
    lblTime: "Horario",
    lblName: "Tu Nombre",
    prepareRequest: "Preparar Solicitud",
    confirmTitle: "Solicitud Lista para Enviar",
    confirmSub:
      "Envía el mensaje de texto directo a Studio Monarca o llama ahora para confirmar tu silla.",
    sendSms: "Enviar Texto al (540) 819-4889",
    callDirect: "Llamar al (540) 819-4889",
    editRequest: "Editar Datos",
    errName: "Por favor ingresa tu nombre para que tu barbero sepa quién llega.",
    statusOpen: (closeStr) => `Abierto Ahora · Cierra ${closeStr}`,
    statusClosedToday: (openStr) => `Cerrado · Abre Hoy a las ${openStr}`,
    statusClosedNext: (openStr) => `Cerrado · Abre Mañana a las ${openStr}`,
  },
};

export function initSite(): void {
  let currentLang: Lang = "en";

  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const [openMins, closeMins] = HOURS[day];
    const tomorrowDay = (day + 1) % 7;
    const [tomorrowOpen] = HOURS[tomorrowDay];
    const dict = I18N[currentLang];

    let isOpen = false;
    let label = "";

    if (mins >= openMins && mins < closeMins) {
      isOpen = true;
      label = dict.statusOpen(formatMinutes(closeMins));
    } else if (mins < openMins) {
      isOpen = false;
      label = dict.statusClosedToday(formatMinutes(openMins));
    } else {
      isOpen = false;
      label = dict.statusClosedNext(formatMinutes(tomorrowOpen));
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  function applyLanguage(lang: Lang): void {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateOpenStatus();
  }

  document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lang === "es" ? "es" : "en";
      applyLanguage(target);
    });
  });

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Service Category Filtering
  const serviceTabs = document.querySelectorAll<HTMLButtonElement>("[data-service-filter]");
  const serviceCards = document.querySelectorAll<HTMLElement>("#services-grid .service-card");

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.serviceFilter ?? "all";
      serviceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => b.classList.toggle("is-active", b === btn));
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Booking Modal
  const modal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form") as HTMLFormElement | null;
  const formView = document.getElementById("booking-form-view");
  const confirmView = document.getElementById("booking-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("booking-reset-btn");
  const errEl = document.getElementById("booking-error");
  const serviceSelect = document.getElementById("bk-service") as HTMLSelectElement | null;

  function openBookingModal(preselectedService?: string): void {
    if (!modal) return;
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeBookingModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-booking").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal(btn.dataset.service));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeBookingModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const service = String(data.get("service") || "");
    const barber = String(data.get("barber") || "");
    const day = String(data.get("day") || "");
    const time = String(data.get("time") || "");
    const name = String(data.get("name") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = I18N[currentLang].errName;
      document.getElementById("bk-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const smsBody =
      currentLang === "es"
        ? `Hola Studio Monarca! Soy ${name}. Me gustaría solicitar una silla para: ${service} (Barbero: ${barber}) — ${day}, ${time}.`
        : `Hi Studio Monarca! This is ${name}. I'd like to request a chair for: ${service} (Barber: ${barber}) — ${day}, ${time}.`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${SHOP_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        [currentLang === "es" ? "Nombre" : "Client", name],
        [currentLang === "es" ? "Servicio" : "Service", service],
        [currentLang === "es" ? "Barbero" : "Barber", barber],
        [currentLang === "es" ? "Horario" : "Preferred Time", `${day} · ${time}`],
      ];
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeBookingModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
