
import React, { useState } from 'react';
import { ArrowUpRight, Check, Eye, ChevronDown, ChevronRight } from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  onSelectServiceForConsultation: (serviceName: string) => void;
}

type Category = 'all' | 'bello' | 'Vaastukalaa';

const CONSULTING_CHILDREN = [
  {
    id: 'architecture',
    name: 'Architecture',
    keywords: ['architecture', 'architect', 'architectural'],
  },
  {
    id: 'interior',
    name: 'Interior',
    keywords: ['interior', 'interiors'],
  },
  {
    id: 'vastu',
    name: 'Vastu',
    keywords: ['vastu', 'vaastu'],
  },
  {
    id: 'zonal-energy',
    name: 'Zonal Energy',
    keywords: ['zonal energy', 'zonel energy', 'zone energy', 'energy regulator'],
  },
  {
    id: 'palm-reading',
    name: 'Palm Reading',
    keywords: ['palm reading', 'palmistry', 'palm'],
  },
  {
    id: 'numerology',
    name: 'Numerology',
    keywords: ['numerology', 'numerological'],
  },
];


const EXTRA_CONSULTING_SERVICES: ServiceItem[] = [
  {
    "id": "zonal-energy",
    "name": "Zonal Energy",
    "division": "bello",
    "divisionLabel": "Spatial Energy Consulting",
    "tagline": "Creating harmony through thoughtful spatial planning.",
    "image": "वास्तु पंचतत्व puzzle wheel.png",
    "accentNote": "Spatial Harmony",
    "description": "Feeling low or surrounded by negative energy? ✨ Our Zone Energy Remedy is designed to help transform negative vibrations into positive energy, restore inner balance, and welcome peace, confidence, and positivity into your space.",
    "deliverables": [
      "Directional Zone Assessment",
      "Spatial Layout Analysis",
      "Traditional Vastu Review",
      "Personalised Recommendations"
    ],
    "craftDetails": "Combining traditional spatial concepts with architectural planning and natural elements."
  },
  {
    "id": "palm-reading",
    "name": "Palm Reading",
    "division": "bello",
    "divisionLabel": "Palmistry Consulting",
    "tagline": "Discover the symbolic stories written in your hands.",
    "image": "Vibrant Palm Reading Chart.png",
    "accentNote": "Personal Insight",
    "description": "Your palm holds more than just lines; it carries stories of your past, whispers of your present, and possibilities waiting to unfold in your future. Let me read what your hands have to reveal. ✨🔮",
    "deliverables": [
      "Palm Line Analysis",
      "Personality Reflection",
      "Career & Life Reflection",
      "Personalised Consultation"
    ],
    "craftDetails": "A traditional symbolic practice intended for reflection rather than scientific prediction."
  },
  {
    "id": "numerology",
    "name": "Numerology",
    "division": "bello",
    "divisionLabel": "Numerology Consulting",
    "tagline": "Exploring the symbolic language of numbers.",
    "image": "Neon Numerology Zodiac Mandala Wallpaper.png",
    "accentNote": "Numerical Harmony",
    "description": "Your numbers reveal the path ahead! 🔢✨ Understand your present, explore your future, and transform negative influences into positive possibilities with personalized numerology remedies.",
    "deliverables": [
      "Birth Date Analysis",
      "Name Numerology",
      "Life Path Interpretation",
      "Business Name Consultation"
    ],
    "craftDetails": "Traditional numerical symbolism offers a framework for reflection, not verified predictions."
  }
];

const ALL_SERVICES: ServiceItem[] = [
  ...SERVICES_DATA.filter(service =>
    !EXTRA_CONSULTING_SERVICES.some(extra => extra.id === service.id)
  ),
  ...EXTRA_CONSULTING_SERVICES,
];

const normalizeText = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const findConsultingService = (
  childId: string
): ServiceItem | undefined => {
  const child = CONSULTING_CHILDREN.find(item => item.id === childId);

  if (!child) return undefined;

  const belloServices = ALL_SERVICES.filter(
    service => service.division === 'bello'
  );

  const exactMatch = belloServices.find(service => service.id === childId);
  if (exactMatch) return exactMatch;

  return belloServices.find(service => {
    const searchableText = normalizeText(
      [
        service.name,
        service.tagline,
        service.description,
        service.divisionLabel,
      ].join(' ')
    );

    return child.keywords.some(keyword => {
      const normalizedKeyword = normalizeText(keyword);

      return (
        ` ${searchableText} `.includes(` ${normalizedKeyword} `) ||
        searchableText.includes(normalizedKeyword)
      );
    });
  });
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForConsultation,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<Category>('all');

  const [selectedServiceId, setSelectedServiceId] =
    useState<string>(ALL_SERVICES[0]?.id ?? '');

  const [consultingExpanded, setConsultingExpanded] =
    useState(false);

  const [selectedConsultingChild, setSelectedConsultingChild] =
    useState<string | null>(null);

  const filteredServices = ALL_SERVICES.filter(service => {
    if (activeCategory === 'all') return true;
    return service.division === activeCategory;
  });

  const activeService: ServiceItem | undefined =
    ALL_SERVICES.find(service => service.id === selectedServiceId);

  const selectedChildService = selectedConsultingChild
    ? findConsultingService(selectedConsultingChild)
    : undefined;

  const displayService =
    activeCategory === 'bello'
      ? selectedChildService
      : activeService;

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setConsultingExpanded(false);
    setSelectedConsultingChild(null);

    if (category === 'bello') {
      const firstBelloService = ALL_SERVICES.find(
        service => service.division === 'bello'
      );

      if (firstBelloService) {
        setSelectedServiceId(firstBelloService.id);
      }
    } else {
      const firstService = ALL_SERVICES.find(service =>
        category === 'all'
          ? true
          : service.division === category
      );

      if (firstService) {
        setSelectedServiceId(firstService.id);
      }
    }
  };

  const handleConsultingChildClick = (childId: string) => {
    setSelectedConsultingChild(childId);

    const matchingService = findConsultingService(childId);

    if (matchingService) {
      setSelectedServiceId(matchingService.id);
    }

    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        document
          .getElementById('service-inspector')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
      }, 100);
    }
  };

  const handleServiceClick = (id: string) => {
    setSelectedServiceId(id);

    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      document
        .getElementById('service-inspector')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
    }
  };

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-[#F7FCFA] text-[#0A2E28] relative border-b border-[#D4F0E8]"
    >
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-light-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#02AE88]" />

              <span className="text-xs uppercase tracking-[0.28em] text-[#007E70] font-mono font-bold">
                OUR PRACTICES & ATELIER DISCIPLINES
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#007E70] tracking-tight">
              WHAT WE CREATE
            </h2>
          </div>

          {/* Main Category Tabs */}
          <div className="inline-flex p-1 bg-[#EDF9F6] border border-[#B8E6DB] self-start md:self-auto overflow-x-auto max-w-full shadow-sm">

            <button
              onClick={() => handleCategoryChange('all')}
              className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#007E70] text-white shadow-sm'
                  : 'text-[#1C4039] hover:text-[#007E70]'
              }`}
            >
              All Disciplines ({ALL_SERVICES.length})
            </button>

            <button
              onClick={() => handleCategoryChange('bello')}
              className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === 'bello'
                  ? 'bg-[#007E70] text-white shadow-sm'
                  : 'text-[#1C4039] hover:text-[#007E70]'
              }`}
            >
              Bello Habitat
            </button>

            <button
              onClick={() => handleCategoryChange('Vaastukalaa')}
              className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === 'Vaastukalaa'
                  ? 'bg-[#007E70] text-white shadow-sm'
                  : 'text-[#1C4039] hover:text-[#007E70]'
              }`}
            >
              Vaastukalaa (Manufacturing)
            </button>
          </div>
        </div>

        {/* Dynamic Service Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 space-y-3">

            {/* BELLO HABITAT PARENT-CHILD NAVIGATION */}
            {activeCategory === 'bello' ? (
              <div className="space-y-4">

                {/* Parent: Consulting */}
                <button
                  type="button"
                  onClick={() => {
                    setConsultingExpanded(!consultingExpanded);
                    setSelectedConsultingChild(null);
                  }}
                  aria-expanded={consultingExpanded}
                  className={`w-full p-5 sm:p-6 border-2 transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                    consultingExpanded
                      ? 'bg-[#EDF9F6] border-[#02AE88] shadow-md'
                      : 'bg-white border-[#D4F0E8] hover:border-[#02AE88] shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-[#02AE88] font-bold">
                      01
                    </span>

                    <div className="text-left">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#007E70]">
                        Consulting
                      </h3>

                      <p className="text-xs text-[#1C4039] mt-1">
                        Explore our consulting disciplines
                      </p>
                    </div>
                  </div>

                  {consultingExpanded ? (
                    <ChevronDown className="w-6 h-6 text-[#02AE88]" />
                  ) : (
                    <ChevronRight className="w-6 h-6 text-[#02AE88]" />
                  )}
                </button>

                {/* Child Categories */}
                {consultingExpanded && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-3 sm:pl-5 border-l-2 border-[#02AE88] animate-fade-in">

                    {CONSULTING_CHILDREN.map((child, index) => {
                      const isSelected =
                        selectedConsultingChild === child.id;

                      return (
                        <button
                          type="button"
                          key={child.id}
                          onClick={() =>
                            handleConsultingChildClick(child.id)
                          }
                          className={`p-4 border transition-all duration-300 text-left flex items-center justify-between gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-[#EDF9F6] border-2 border-[#02AE88] shadow-md'
                              : 'bg-white border-[#D4F0E8] hover:border-[#02AE88] shadow-sm'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[11px] text-[#02AE88] font-bold">
                              {String(index + 1).padStart(2, '0')}
                            </span>

                            <span className="text-sm sm:text-base font-bold text-[#007E70]">
                              {child.name}
                            </span>
                          </div>

                          <Eye
                            className={`w-4 h-4 shrink-0 ${
                              isSelected
                                ? 'text-[#02AE88]'
                                : 'text-[#B8E6DB]'
                            }`}
                          />
                        </button>
                      );
                    })}

                  </div>
                )}
              </div>
            ) : (

              /* EXISTING ALL DISCIPLINES / VAASTUKALAA LIST */
              <div className="space-y-3 max-h-125 sm:max-h-150 lg:max-h-187.5 overflow-y-auto pr-1">

                {filteredServices.map((service, idx) => {
                  const isSelected =
                    service.id === selectedServiceId;

                  return (
                    <div
                      key={service.id}
                      onMouseEnter={() =>
                        setSelectedServiceId(service.id)
                      }
                      onClick={() =>
                        handleServiceClick(service.id)
                      }
                      className={`p-4 sm:p-5 border transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'bg-[#EDF9F6] border-2 border-[#02AE88] shadow-md translate-x-1.5'
                          : 'bg-white border-[#D4F0E8] hover:border-[#02AE88] shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#02AE88] font-bold">
                            {String(idx + 1).padStart(2, '0')}
                          </span>

                          <h3 className="text-lg sm:text-xl font-bold text-[#007E70]">
                            {service.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[9.5px] uppercase font-mono px-2 py-0.5 font-bold ${
                              service.division === 'bello'
                                ? 'bg-[#E0F5F0] text-[#007E70]'
                                : 'bg-[#02AE88] text-white'
                            }`}
                          >
                            {service.division === 'bello'
                              ? service.divisionLabel
                              : 'Vaastukalaa Craft'}
                          </span>

                          <Eye
                            className={`w-4 h-4 transition-colors ${
                              isSelected
                                ? 'text-[#02AE88]'
                                : 'text-[#B8E6DB]'
                            }`}
                          />
                        </div>
                      </div>

                      <p className="mt-2 text-xs sm:text-sm text-[#1C4039] font-normal line-clamp-2">
                        {service.tagline}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: SERVICE INSPECTOR */}
          <div
            id="service-inspector"
            className="lg:col-span-6 lg:sticky lg:top-28"
          >

            {/* Bello Habitat: Show details only after child selection */}
            {activeCategory === 'bello' && !selectedConsultingChild ? (
              <div className="bg-white border-2 border-[#D4F0E8] p-8 sm:p-12 shadow-xl min-h-[300px] flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-[#EDF9F6] flex items-center justify-center mb-5">
                  <Eye className="w-8 h-8 text-[#02AE88]" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#007E70] mb-3">
                  Explore Our Consulting Services
                </h3>

                <p className="text-sm text-[#1C4039] leading-relaxed max-w-md">
                  Select Consulting and choose a discipline to explore
                  its details, scope of practice and deliverables.
                </p>
              </div>

            ) : activeCategory === 'bello' && !displayService ? (

              /* Placeholder when no matching service exists in ALL_SERVICES */
              <div className="bg-white border-2 border-[#D4F0E8] p-8 sm:p-12 shadow-xl min-h-[300px] flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-[#EDF9F6] flex items-center justify-center mb-5">
                  <Eye className="w-8 h-8 text-[#02AE88]" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#007E70] mb-3">
                  {CONSULTING_CHILDREN.find(
                    child => child.id === selectedConsultingChild
                  )?.name}
                </h3>

                <p className="text-sm text-[#1C4039] leading-relaxed max-w-md">
                  Details for this consulting discipline are being
                  prepared. Please add its service information to
                  ALL_SERVICES to display the complete overview.
                </p>
              </div>

            ) : displayService ? (

              /* EXISTING SERVICE DETAILS */
              <div className="bg-white text-[#0A2E28] border-2 border-[#D4F0E8] p-5 sm:p-8 shadow-xl relative">

                {/* Active Image Showcase */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#EDF9F6] border border-[#D4F0E8] mb-6">
                  <img
                    src={displayService.image}
                    alt={displayService.name}
                    key={displayService.id}
                    className="w-full h-full object-cover transition-all duration-700 animate-fade-in"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-xs">
                    <span className="bg-[#007E70] text-white font-mono text-[10px] uppercase px-2.5 py-1 font-bold shadow-sm">
                      {displayService.divisionLabel}
                    </span>

                    <span className="text-[#02AE88] font-mono text-[10.5px] font-bold bg-white/95 px-2 py-0.5">
                      {displayService.accentNote}
                    </span>
                  </div>
                </div>

                {/* Service Meta & Description */}
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.24em] text-[#02AE88] font-bold block mb-1">
                    DISCIPLINE OVERVIEW
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#007E70] mb-2">
                    {displayService.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#02AE88] italic font-semibold mb-4">
                    "{displayService.tagline}"
                  </p>

                  <p className="text-xs sm:text-sm text-[#1C4039] font-normal leading-relaxed mb-6">
                    {displayService.description}
                  </p>

                  {/* Scope & Deliverables */}
                  <div className="mb-6 pt-4 border-t border-[#D4F0E8]">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#4D756E] font-bold block mb-2.5">
                      DELIVERABLES & SCOPE OF PRACTICE:
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {displayService.deliverables.map(del => (
                        <div
                          key={del}
                          className="flex items-center gap-2 text-xs text-[#0A2E28] font-medium"
                        >
                          <Check className="w-3.5 h-3.5 text-[#02AE88] shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Craft Details */}
                  <div className="p-3.5 bg-[#EDF9F6] border-l-4 border-[#02AE88] mb-6">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#007E70] font-bold block mb-1">
                      CRAFT & MATERIAL INTEGRATION:
                    </span>

                    <p className="text-xs text-[#1C4039] italic font-medium">
                      {displayService.craftDetails}
                    </p>
                  </div>

                  {/* Consultation CTA */}
                  <button
                    onClick={() =>
                      onSelectServiceForConsultation(
                        displayService.name
                      )
                    }
                    className="w-full py-3.5 bg-[#02AE88] hover:bg-[#007E70] text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>
                      INQUIRE ABOUT {displayService.name.toUpperCase()}
                    </span>

                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

            ) : (

              <div className="bg-white border-2 border-[#D4F0E8] p-8 shadow-xl text-center">
                <h3 className="text-xl font-bold text-[#007E70]">
                  No services available
                </h3>
                <p className="text-sm text-[#1C4039] mt-2">
                  Please add services to your ALL_SERVICES.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};