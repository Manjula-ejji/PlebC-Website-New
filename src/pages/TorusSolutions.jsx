import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  MousePointerClick,
  Move3d,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';
import StakeholderIllustration from '../components/MarketOpportunityIllustrations';
import TorusVideoGallery from '../components/TorusVideoGallery';

const TECHNOLOGY_FEATURES = [
  {
    id: 'patient-centred-care',
    title: 'Patient-Centred Care',
    description:
      'Patients can receive ultrasound examinations at a local diagnostic centre with assistance from a local healthcare worker.',
    Icon: HeartHandshake,
    cardBg: '#DCD2F5',
    iconColor: '#001E78',
    titleColor: '#001E78',
    textColor: '#1E2A5E',
  },
  {
    id: 'remote-doctor-control',
    title: 'Remote Doctor Control',
    description:
      'Radiologists remotely control probe movements and ultrasound machine settings in real time.',
    Icon: MousePointerClick,
    cardBg: '#D5EBDD',
    iconColor: '#001E78',
    titleColor: '#001E78',
    textColor: '#13314A',
  },
  {
    id: 'robotic-precision',
    title: 'Robotic Precision',
    description:
      'A 6-degree-of-freedom robotic arm positions the ultrasound probe with controlled movement and pressure.',
    Icon: Move3d,
    cardBg: '#D6E5F5',
    iconColor: '#001E78',
    titleColor: '#001E78',
    textColor: '#1B2D5C',
  },
  {
    id: 'live-imaging-safety',
    title: 'Live Imaging & Safety',
    description:
      'Doctors monitor live ultrasound images, probe position, and camera feeds with safety controls.',
    Icon: ShieldCheck,
    cardBg: '#F5DFD2',
    iconColor: '#001E78',
    titleColor: '#001E78',
    textColor: '#23284D',
  },
];

const STATIONS = [
  {
    id: 'doctor-station',
    title: 'Doctor Station',
    image: '/assets/doctor-station.png',
    imageAlt: 'TORUS Doctor Station with dual live displays and remote probe controls',
    intro:
      'The Doctor Station allows radiologists to remotely operate and control the robotic ultrasound system from a different location.',
    includesHeading: 'What it includes:',
    includes: [
      {
        name: 'Phantom Probe',
        detail: "Captures the doctor's hand movements and pressure input.",
      },
      {
        name: 'Joystick',
        detail: "Controls the movement of the ultrasound probe on the patient's body.",
      },
      {
        name: 'Ultrasound Controls',
        detail: 'Provides remote access to ultrasound machine settings.',
      },
      {
        name: 'Live Displays',
        detail: 'Show real-time ultrasound images, probe position, and camera feed.',
      },
    ],
    actionsHeading: 'What the doctor does:',
    actions: [
      'Remotely controls the robotic ultrasound probe.',
      'Adjusts ultrasound machine settings.',
      'Monitors live ultrasound images.',
      'Controls probe movement and pressure through the remote interface.',
    ],
  },
  {
    id: 'patient-station',
    title: 'Patient Station',
    image: '/assets/patient-station.png',
    imageAlt: 'TORUS Patient Station with robotic arm performing an ultrasound scan',
    intro:
      'The Patient Station is installed at the local diagnostic centre, where the patient receives an ultrasound examination using the robotic system.',
    includesHeading: 'What it includes:',
    includes: [
      {
        name: '6-DOF Robotic Arm',
        detail: 'Provides precise probe positioning and movement.',
      },
      {
        name: 'Ultrasound Probe',
        detail: 'Performs the ultrasound examination.',
      },
      {
        name: 'Pressure Actuator and Sensor',
        detail: 'Applies and measures probe pressure safely.',
      },
      {
        name: 'Camera and Sensors',
        detail: 'Support real-time monitoring and scanning accuracy.',
      },
      {
        name: 'Emergency Control and Power System',
        detail: 'Supports patient safety.',
      },
    ],
    actionsHeading: 'What happens at this station:',
    actions: [
      'The patient visits the local diagnostic centre.',
      'A local healthcare worker assists with patient positioning and preparation.',
      'The robotic arm positions and moves the ultrasound probe.',
      'Live ultrasound images and monitoring information are transmitted to the remote doctor.',
    ],
  },
];

const EXTENDED_CAPABILITIES = [
  {
    id: 'interventional-radiology',
    title: 'Interventional Radiology',
    image: '/assets/capabilities/interventional-radiology.jpg',
  },
  {
    id: 'remote-patient-monitoring',
    title: 'Remote Patient Monitoring & Assessment',
    image: '/assets/capabilities/remote-patient-monitoring.jpg',
  },
  {
    id: 'tele-rehabilitation',
    title: 'Tele Rehabilitation',
    image: '/assets/capabilities/tele-rehabilitation.jpg',
  },
  {
    id: 'training-simulations',
    title: 'Training and Simulations',
    image: '/assets/capabilities/training-simulations.jpg',
  },
  {
    id: 'biopsy-procedures',
    title: 'Biopsy Procedures',
    image: '/assets/capabilities/biopsy-procedures.jpg',
  },
  {
    id: 'tele-examination',
    title: 'Tele-Examination',
    image: '/assets/capabilities/tele-examination.jpg',
  },
];

const CARE_CENTRES = [
  {
    id: 'rural-clinic',
    buttonLabel: 'Rural clinic',
    nodeLabel: 'Rural clinic',
    statusLabel: 'rural clinic',
    image: '/assets/blog/why-should-you-do-pregnancy-ultrasound_cover.jpg',
    imageAlt: 'Modern rural healthcare clinic examination room with ultrasound system',
    connectorY: 43,
  },
  {
    id: 'district-hospital',
    buttonLabel: 'District hospital',
    nodeLabel: 'District hospital',
    statusLabel: 'district hospital',
    image: '/assets/blog/how-important-is-ultrasound-for-a-radiologist-in-his-practice_cover.jpg',
    imageAlt: 'Well-equipped district hospital ultrasound examination suite',
    connectorY: 145,
  },
  {
    id: 'diagnostic-centre',
    buttonLabel: 'Diagnostic chain centre',
    nodeLabel: 'Diagnostic centre',
    statusLabel: 'diagnostic centre',
    image: '/assets/blog/teleoperated-robotic-arm-for-echographic-diagnosis-in-obstetrics-and-gynecology_cover.jpg',
    imageAlt: 'Modern diagnostic centre with ultrasound imaging equipment',
    connectorY: 247,
  },
];

const MARKET_OPPORTUNITY_STAKEHOLDERS = [
  {
    id: 'radiologists',
    title: 'Radiologists',
    subtitle: 'Enhanced Clinical Reach and Workflow Efficiency',
    points: [
      'Perform remote ultrasound examinations through a centralized clinical workstation.',
      'Provide specialist diagnostic services across multiple healthcare facilities.',
      'Optimize clinical workflows and patient examination scheduling.',
      'Control robotic probe positioning and visualize ultrasound images in real time.',
      'Collaborate with on-site healthcare professionals during ultrasound procedures.',
      'Reduce the need for physical travel between healthcare facilities.',
    ],
  },
  {
    id: 'patients',
    title: 'Patients',
    subtitle: 'Accessible and Patient Centric Diagnostic Care',
    points: [
      'Access specialist-led ultrasound examinations at nearby healthcare facilities.',
      'Reduce travel-related expenses and associated healthcare burdens.',
      'Facilitate timely diagnostic evaluation and clinical decision-making.',
      'Improve access to ultrasound services in rural and underserved communities.',
      'Minimize the need for referrals to distant tertiary healthcare facilities.',
      'Facilitate continuity of care through accessible follow-up examinations.',
    ],
  },
  {
    id: 'diagnostic-centers',
    title: 'Diagnostic Centers',
    subtitle: 'Operational Efficiency and Expanded Clinical Capabilities',
    points: [
      'Reduce dependence on the physical availability of on-site radiologists.',
      'Expand diagnostic service capabilities across underserved geographical regions.',
      'Enable flexible access to qualified radiologists based on clinical demand.',
      'Optimize utilization of ultrasound equipment and diagnostic infrastructure.',
      'Support sustainable revenue growth through expanded diagnostic services.',
      'Facilitate integration of remote ultrasound services across multi-center healthcare networks.',
    ],
  },
];

const INTRO_FLIP_CARDS = [
  {
    id: 'remote-medical-expertise',
    title: 'Remote Medical Expertise',
    frontDescription: 'Connecting patients with doctors across different locations.',
    backSummary:
      'Specialists support diagnostic centres remotely without travelling on-site.',
    details: [
      'Remote doctor access.',
      'Live patient consultation.',
      'Specialist support for remote diagnostic centres.',
      'Reduced geographical barriers to ultrasound expertise.',
    ],
    Icon: Stethoscope,
    frontBg: '#311868',
  },
  {
    id: 'robotic-ultrasound-technology',
    title: 'Robotic Ultrasound Technology',
    frontDescription: 'Bringing robotic ultrasound examinations to remote locations.',
    backSummary:
      'Controlled robotic scanning brings ultrasound exams to remote centres.',
    details: [
      'Remote robotic arm operation.',
      'Supported ultrasound control parameters.',
      'Robotic positioning and movement.',
      'Integrated patient-side scanning system.',
    ],
    Icon: Move3d,
    frontBg: '#44238C',
  },
  {
    id: 'real-time-connected-imaging',
    title: 'Real-Time Connected Imaging',
    frontDescription: 'Connecting doctors, patients, and live ultrasound imaging.',
    backSummary:
      'Doctors monitor live scan feeds throughout the remote examination.',
    details: [
      'Live ultrasound feed.',
      'Remote image monitoring.',
      'Real-time examination visibility.',
      'Connected doctor and patient stations.',
    ],
    Icon: Activity,
    frontBg: '#2A2B7A',
  },
  {
    id: 'live-video-consultation',
    title: 'Live Video Consultation',
    frontDescription: 'Bringing doctors and patients together through live communication.',
    backSummary:
      'Two-way video connects doctors and patients during every scan.',
    details: [
      'Doctor and patient video communication.',
      'Remote consultation.',
      'Two-way communication during examinations.',
      'Integrated video consultation experience.',
    ],
    Icon: Video,
    frontBg: '#3B1E7A',
  },
  {
    id: 'intelligent-system-controls',
    title: 'Intelligent System Controls',
    frontDescription: 'Managing ultrasound operations through an integrated interface.',
    backSummary:
      'Operate acquisition and supported ultrasound controls from one interface.',
    details: [
      'Start and stop acquisition.',
      'Voltage and analog gain adjustment.',
      'Supported ultrasound parameter controls.',
      'Remote control and system status monitoring.',
    ],
    Icon: SlidersHorizontal,
    frontBg: '#4D279B',
  },
  {
    id: 'digital-reporting-documentation',
    title: 'Digital Reporting and Documentation',
    frontDescription: 'Supporting structured ultrasound examination reporting.',
    backSummary:
      'Generate, preview, and digitally sign structured ultrasound reports.',
    details: [
      'Digital report generation.',
      'Report preview.',
      'Digital signature functionality.',
      'Patient report management.',
    ],
    Icon: FileText,
    frontBg: '#2E2372',
  },
  {
    id: 'two-station-integration',
    title: 'Two-Station Integration',
    frontDescription:
      'Connecting the Doctor Station and Patient Station for coordinated remote ultrasound examinations.',
    backSummary:
      'Seamless connectivity links Doctor and Patient Stations for coordinated scanning.',
    details: [
      'Doctor Station connectivity.',
      'Patient Station integration.',
      'Coordinated remote operation.',
      'Connected examination workflow.',
    ],
    Icon: ArrowLeftRight,
    frontBg: '#351B72',
  },
  {
    id: 'clinical-testing-validation',
    title: 'Clinical Testing and Validation',
    frontDescription:
      'Demonstrating TORUS through real-world clinical testing and system validation.',
    backSummary:
      'Clinical demonstrations validate remote probe control and live ultrasound imaging.',
    details: [
      'Clinical testing at AIIMS Bhopal and IIT Indore.',
      'Remote robotic probe control demonstrations.',
      'Live ultrasound imaging.',
      'System performance validation.',
    ],
    Icon: ClipboardCheck,
    frontBg: '#432189',
  },
];

const PAGE_CONTAINER_CLASS =
  'w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-12';

function getCardsPerView() {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

const POPUP_VIEWPORT_MARGIN = 12;

export default function TorusSolutions() {
  const [selectedCentreId, setSelectedCentreId] = useState('rural-clinic');
  const [flippedCards, setFlippedCards] = useState({});
  const [detailCardId, setDetailCardId] = useState(null);
  const [popupPosition, setPopupPosition] = useState({ x: 16, y: 120 });
  const [isDraggingPopup, setIsDraggingPopup] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);
  const [carouselPage, setCarouselPage] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const marketCardsRef = useRef(null);
  const touchStartXRef = useRef(null);
  const detailPopupRef = useRef(null);
  const dragOriginRef = useRef(null);
  const lastDetailCardRef = useRef(INTRO_FLIP_CARDS[0]);

  const selectedCentre =
    CARE_CENTRES.find((centre) => centre.id === selectedCentreId) ?? CARE_CENTRES[0];

  const foundDetailCard = INTRO_FLIP_CARDS.find((card) => card.id === detailCardId);
  if (foundDetailCard) {
    lastDetailCardRef.current = foundDetailCard;
  }
  const isDetailPopupOpen = Boolean(foundDetailCard);
  const popupCard = foundDetailCard ?? lastDetailCardRef.current;

  const totalCarouselPages = Math.max(1, Math.ceil(INTRO_FLIP_CARDS.length / cardsPerView));
  const safeCarouselPage = Math.min(carouselPage, totalCarouselPages - 1);
  const canGoPrevPage = safeCarouselPage > 0;
  const canGoNextPage = safeCarouselPage < totalCarouselPages - 1;
  const carouselProgressPercent = ((safeCarouselPage + 1) / totalCarouselPages) * 100;

  const clampPopupPosition = useCallback((x, y) => {
    if (typeof window === 'undefined') return { x, y };
    const popupEl = detailPopupRef.current;
    const popupWidth =
      popupEl?.offsetWidth || Math.min(352, window.innerWidth - POPUP_VIEWPORT_MARGIN * 2);
    const popupHeight = popupEl?.offsetHeight || 280;
    const maxX = Math.max(
      POPUP_VIEWPORT_MARGIN,
      window.innerWidth - popupWidth - POPUP_VIEWPORT_MARGIN
    );
    const maxY = Math.max(
      POPUP_VIEWPORT_MARGIN,
      window.innerHeight - popupHeight - POPUP_VIEWPORT_MARGIN
    );
    return {
      x: Math.min(Math.max(POPUP_VIEWPORT_MARGIN, x), maxX),
      y: Math.min(Math.max(POPUP_VIEWPORT_MARGIN, y), maxY),
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const nextPerView = getCardsPerView();
      setCardsPerView(nextPerView);
      const maxPage = Math.max(0, Math.ceil(INTRO_FLIP_CARDS.length / nextPerView) - 1);
      setCarouselPage((prev) => Math.min(prev, maxPage));
      setPopupPosition((prev) => clampPopupPosition(prev.x, prev.y));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [clampPopupPosition]);

  useEffect(() => {
    if (!detailCardId) {
      setIsDraggingPopup(false);
      dragOriginRef.current = null;
      return undefined;
    }

    const rafId = window.requestAnimationFrame(() => {
      setPopupPosition((prev) => clampPopupPosition(prev.x, prev.y));
    });

    const handlePointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest('[data-torus-feature-popup="true"]') ||
        target.closest('[data-torus-popup-trigger="true"]')
      ) {
        return;
      }
      setDetailCardId(null);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDetailCardId(null);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [detailCardId, clampPopupPosition]);

  useEffect(() => {
    if (!isDraggingPopup) return undefined;

    const previousUserSelect = document.body.style.userSelect;
    document.body.style.userSelect = 'none';

    const handlePointerMove = (event) => {
      const origin = dragOriginRef.current;
      if (!origin) return;
      const nextX = origin.popupX + (event.clientX - origin.pointerX);
      const nextY = origin.popupY + (event.clientY - origin.pointerY);
      setPopupPosition(clampPopupPosition(nextX, nextY));
    };

    const handlePointerEnd = () => {
      dragOriginRef.current = null;
      setIsDraggingPopup(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerEnd);
    window.addEventListener('pointercancel', handlePointerEnd);

    return () => {
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, [isDraggingPopup, clampPopupPosition]);

  const handlePrevCarouselPage = () => {
    setDetailCardId(null);
    setCarouselPage((prev) => Math.max(0, prev - 1));
  };

  const handleNextCarouselPage = () => {
    setDetailCardId(null);
    setCarouselPage((prev) => Math.min(totalCarouselPages - 1, prev + 1));
  };

  const handleCarouselTouchStart = (event) => {
    touchStartXRef.current = event.touches?.[0]?.clientX ?? null;
  };

  const handleCarouselTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') {
      touchStartXRef.current = null;
      return;
    }
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0 && canGoNextPage) {
      handleNextCarouselPage();
    } else if (deltaX > 0 && canGoPrevPage) {
      handlePrevCarouselPage();
    }
  };

  const toggleFlipCard = (cardId) => {
    const willReturnToFront = Boolean(flippedCards[cardId]);
    setFlippedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
    if (willReturnToFront && detailCardId === cardId) {
      setDetailCardId(null);
    }
  };

  const toggleDetailPopup = (cardId, triggerElement) => {
    if (detailCardId === cardId) {
      setDetailCardId(null);
      return;
    }

    if (typeof window !== 'undefined' && triggerElement instanceof Element) {
      const cardElement =
        triggerElement.closest('[data-torus-card-root="true"]') ?? triggerElement;
      const cardRect = cardElement.getBoundingClientRect();
      const popupEl = detailPopupRef.current;
      const popupWidth =
        popupEl?.offsetWidth || Math.min(352, window.innerWidth - POPUP_VIEWPORT_MARGIN * 2);
      const rawX =
        cardRect.left + popupWidth + POPUP_VIEWPORT_MARGIN > window.innerWidth
          ? cardRect.right - popupWidth
          : cardRect.left;
      const rawY = cardRect.top;
      setPopupPosition(clampPopupPosition(rawX, rawY));
    }

    setDetailCardId(cardId);
  };

  const handlePopupPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest('button')) return;
    event.preventDefault();
    dragOriginRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      popupX: popupPosition.x,
      popupY: popupPosition.y,
    };
    setIsDraggingPopup(true);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (cardsVisible) return undefined;
    const node = marketCardsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setCardsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCardsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [cardsVisible]);

  return (
    <>
      <section
        className="relative w-full min-h-[460px] lg:min-h-[540px] flex items-center overflow-hidden py-10 sm:py-12 lg:py-14"
        style={{
          background:
            'linear-gradient(118deg, #10042B 0%, #1E0852 38%, #36107E 72%, #4D18A8 100%)',
        }}
      >
        {/* Smooth, seamless radial lavender-purple glow without lines or visual noise */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              'radial-gradient(ellipse 62% 72% at 54% 10%, rgba(139, 92, 246, 0.24) 0%, rgba(109, 40, 217, 0.08) 50%, rgba(16, 4, 43, 0) 78%)',
              'radial-gradient(ellipse 56% 70% at 74% 50%, rgba(139, 92, 246, 0.28) 0%, rgba(109, 40, 217, 0.1) 52%, rgba(16, 4, 43, 0) 78%)',
            ].join(', '),
          }}
          aria-hidden="true"
        />

        {/* Smooth flowing layered wave shapes inspired by the reference background */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="torus-wave-layer-1" x1="0%" y1="20%" x2="100%" y2="95%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#6D28D9" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#5B21B6" stopOpacity="0.06" />
            </linearGradient>

            <linearGradient id="torus-wave-layer-2" x1="0%" y1="35%" x2="95%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.04" />
            </linearGradient>

            <linearGradient id="torus-wave-layer-3" x1="0%" y1="55%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.12" />
              <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#3B0764" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Outer smooth flowing wave */}
          <path
            d="M 0 145 C 165 435, 360 580, 625 530 C 865 485, 1065 460, 1205 605 C 1275 675, 1365 705, 1440 715 L 1440 720 L 0 720 Z"
            fill="url(#torus-wave-layer-1)"
          />

          {/* Middle smooth flowing wave */}
          <path
            d="M 0 285 C 185 535, 390 645, 650 570 C 885 505, 1055 510, 1210 645 C 1270 695, 1345 712, 1440 720 L 0 720 Z"
            fill="url(#torus-wave-layer-2)"
          />

          {/* Inner bottom-left smooth flowing wave */}
          <path
            d="M 0 430 C 195 625, 425 695, 695 615 C 915 550, 1070 585, 1235 720 L 0 720 Z"
            fill="url(#torus-wave-layer-3)"
          />
        </svg>

        {/* Main Content Container */}
        <div className={`${PAGE_CONTAINER_CLASS} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 xl:gap-10 items-center">
            {/* Left Column: Bold White TORUS Heading, Subtitle, and Description */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <h1 className="font-montserrat text-[58px] sm:text-[78px] lg:text-[90px] xl:text-[106px] font-extrabold tracking-[0.04em] leading-[0.95] text-white mb-4 sm:mb-5">
                TORUS
              </h1>

              <h2 className="font-montserrat text-[24px] sm:text-[30px] lg:text-[33px] xl:text-[36px] font-bold leading-[1.22] tracking-[0.01em] text-white mb-4 sm:mb-5 max-w-[540px]">
                Tele-Operated Robotic Ultrasound System
              </h2>

              <p className="font-montserrat text-[17px] sm:text-[20px] lg:text-[21px] xl:text-[23px] font-normal leading-[1.55] text-[#EAE2FF] max-w-[540px]">
                Making ultrasound accessible to the last citizen of the country.
              </p>
            </div>

            {/* Right Column: Prominent TORUS Orbit Video Visual */}
            <div className="lg:col-span-7 w-full flex justify-center lg:justify-end items-center">
              <div className="relative w-full max-w-[600px] lg:max-w-none lg:w-[94%] xl:w-[95%]">
                {/* Soft transparent violet halo behind the video for natural integration */}
                <div
                  className="absolute -inset-6 rounded-3xl pointer-events-none blur-3xl opacity-60"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.44) 0%, rgba(109, 40, 217, 0.16) 52%, rgba(16, 4, 43, 0) 78%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 w-full aspect-video rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(8,2,26,0.55)]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    aria-label="TORUS Tele-Operated Robotic Ultrasound System demonstration"
                    className="w-full h-full block object-contain pointer-events-none select-none"
                  >
                    <source src="/assets/torus-orbit.mp4" type="video/mp4" />
                  </video>

                  {/* Subtle edge blend so the video integrates smoothly into the purple stage */}
                  <div
                    className="absolute inset-0 pointer-events-none rounded-2xl"
                    style={{
                      background:
                        'radial-gradient(ellipse 92% 90% at 50% 50%, rgba(30, 8, 82, 0) 76%, rgba(28, 8, 76, 0.28) 100%)',
                      boxShadow: 'inset 0 0 0 1px rgba(196, 181, 253, 0.16)',
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TORUS Introduction Section – Two-Column Layout on Plain Light Lavender */}
      <section
        className="w-full pt-8 sm:pt-10 lg:pt-12 pb-5 sm:pb-6 lg:pb-7"
        style={{ backgroundColor: '#F6F3FF' }}
      >
        <div className={PAGE_CONTAINER_CLASS}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
            {/* Left Side: Main Heading, Headline, Short Description, and Highlight */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <h2 className="font-montserrat text-[34px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-[0.06em] leading-none text-[#381B75] mb-3.5 sm:mb-4">
                TORUS
              </h2>

              <h3 className="font-montserrat text-[24px] sm:text-[28px] lg:text-[32px] font-bold leading-[1.26] text-[#1F1147] mb-3.5 max-w-[460px]">
                Bringing Expert Ultrasound Care Anywhere.
              </h3>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#3D3656] mb-5 sm:mb-6 max-w-[460px]">
                A smarter way to connect patients, doctors, and diagnostic centres through remote robotic ultrasound technology.
              </p>

              <p className="inline-block max-w-full rounded-2xl sm:rounded-full border border-[#503098]/20 bg-[#EDE6FF]/85 px-4 py-2 font-montserrat text-[13px] sm:text-[13.5px] font-semibold tracking-[0.015em] text-[#503098]">
                Remote Expertise · Real-Time Imaging · Connected Healthcare
              </p>
            </div>

            {/* Right Side: Product Explanation */}
            <div
              id="torus-overview"
              className="lg:col-span-7 flex flex-col items-start text-left w-full max-w-[700px] lg:justify-self-end"
            >
              <h3 className="font-montserrat text-[20px] sm:text-[22px] lg:text-[24px] font-bold leading-[1.35] text-[#381B75] mb-4">
                Remote Ultrasound, Connected Healthcare
              </h3>

              <div className="space-y-3.5 text-[15.5px] sm:text-[16.5px] lg:text-[17px] leading-[1.68] text-[#352F4B]">
                <p>
                  TORUS connects patients at local diagnostic centres with doctors in different locations, enabling remote ultrasound examinations through robotic technology.
                </p>
                <p>
                  Doctors can remotely control the robotic ultrasound system, monitor live scan images, and communicate with patients during the examination.
                </p>
                <p>
                  Our goal is to make expert ultrasound services more accessible, especially in rural and underserved areas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TORUS Interactive Feature Flip Cards Carousel Section */}
      <section
        className="w-full pt-0 pb-6 sm:pb-7 lg:pb-8"
        style={{ backgroundColor: '#F6F3FF' }}
      >
        <div className={PAGE_CONTAINER_CLASS}>
          {/* Top Carousel Arrow Controls */}
          <div className="flex items-center justify-end gap-2 mb-2.5">
            <button
              type="button"
              onClick={handlePrevCarouselPage}
              disabled={!canGoPrevPage}
              aria-label="Previous TORUS feature cards"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
                canGoPrevPage
                  ? 'border-[#381B75] text-[#381B75] bg-white/80 hover:bg-[#EDE6FF] hover:border-[#503098] hover:text-[#503098] cursor-pointer'
                  : 'border-[#DCD4EE] text-[#BEB4D6] bg-white/30 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNextCarouselPage}
              disabled={!canGoNextPage}
              aria-label="Next TORUS feature cards"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
                canGoNextPage
                  ? 'border-[#381B75] text-[#381B75] bg-white/80 hover:bg-[#EDE6FF] hover:border-[#503098] hover:text-[#503098] cursor-pointer'
                  : 'border-[#DCD4EE] text-[#BEB4D6] bg-white/30 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          {/* 8-Card Horizontal Carousel Track (4 Desktop / 2 Tablet / 1 Mobile) */}
          <div className="relative">
            <div
              className="overflow-hidden pt-1.5 pb-2.5"
              onTouchStart={handleCarouselTouchStart}
              onTouchEnd={handleCarouselTouchEnd}
            >
              <div
                className="flex items-stretch gap-4 transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: `translateX(calc(-${safeCarouselPage} * (100% + 16px)))`,
                }}
              >
                {INTRO_FLIP_CARDS.map((card, index) => {
                  const isFlipped = Boolean(flippedCards[card.id]);
                  const isPopupActive = detailCardId === card.id;
                  const isSlideVisible =
                    index >= safeCarouselPage * cardsPerView &&
                    index < (safeCarouselPage + 1) * cardsPerView;
                  const { Icon } = card;

                  return (
                    <div
                      key={card.id}
                      className="w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)] flex-shrink-0 flex"
                      aria-hidden={!isSlideVisible}
                    >
                      <div
                        data-torus-card-root="true"
                        role="button"
                        tabIndex={isSlideVisible ? 0 : -1}
                        onClick={() => toggleFlipCard(card.id)}
                        onKeyDown={(e) => {
                          if (!isSlideVisible || e.target.closest('button')) return;
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleFlipCard(card.id);
                          }
                        }}
                        aria-pressed={isFlipped}
                        aria-label={`${card.title} — click to ${isFlipped ? 'flip back to summary' : 'flip for capabilities'}`}
                        className="group w-full h-full min-w-0 text-left cursor-pointer rounded-[14px] transition-transform duration-300 ease-out lg:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#503098] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F3FF]"
                      >
                        <div className="torus-flip-scene w-full h-full">
                          <div
                            className={`torus-flip-card h-full min-h-[176px] sm:min-h-[184px] lg:min-h-[194px] ${
                              isFlipped ? 'is-flipped' : ''
                            }`}
                          >
                              {/* Purple Front Face */}
                              <div
                                className={`torus-flip-face torus-flip-face-front rounded-[14px] p-4 flex flex-col justify-start text-white shadow-[0_8px_20px_rgba(49,24,104,0.15)] lg:group-hover:shadow-[0_12px_26px_rgba(49,24,104,0.22)] transition-shadow duration-300 ${
                                  isFlipped ? 'pointer-events-none' : ''
                                }`}
                                style={{ backgroundColor: card.frontBg }}
                                aria-hidden={isFlipped}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className="w-8 h-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center text-white flex-shrink-0"
                                    aria-hidden="true"
                                  >
                                    <Icon className="w-4 h-4 stroke-[2]" />
                                  </span>

                                  <span
                                    className="w-8 h-8 rounded-full border border-white/75 flex items-center justify-center text-white flex-shrink-0 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white"
                                    aria-hidden="true"
                                  >
                                    <ChevronRight className="w-4 h-4 stroke-[2]" />
                                  </span>
                                </div>

                                <div className="mt-3.5">
                                  <h3 className="font-montserrat text-[16px] sm:text-[16.5px] font-bold leading-[1.28] text-white mb-1.5">
                                    {card.title}
                                  </h3>
                                  <p className="font-lato text-[13px] sm:text-[13.5px] leading-[1.46] text-white/90">
                                    {card.frontDescription}
                                  </p>
                                </div>
                              </div>

                              {/* White Back Face with Compact + Details Trigger */}
                              <div
                                className={`torus-flip-face torus-flip-face-back rounded-[14px] p-4 flex flex-col justify-between bg-white border border-[#503098]/20 shadow-[0_8px_20px_rgba(49,24,104,0.10)] lg:group-hover:shadow-[0_12px_26px_rgba(49,24,104,0.15)] transition-shadow duration-300 ${
                                  isFlipped ? '' : 'pointer-events-none'
                                }`}
                                aria-hidden={!isFlipped}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className="w-7 h-7 rounded-lg bg-[#EDE6FF] text-[#44238C] flex items-center justify-center flex-shrink-0"
                                      aria-hidden="true"
                                    >
                                      <Icon className="w-3.5 h-3.5 stroke-[2]" />
                                    </span>

                                    <span
                                      className="w-7 h-7 rounded-full border border-[#503098]/25 text-[#44238C] flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:bg-[#F3EEFF] group-hover:border-[#503098]/50"
                                      aria-hidden="true"
                                    >
                                      <ChevronLeft className="w-3.5 h-3.5 stroke-[2]" />
                                    </span>
                                  </div>

                                  <div className="mt-2.5">
                                    <h3 className="font-montserrat text-[15px] sm:text-[15.5px] font-bold leading-[1.28] text-[#241054] mb-1">
                                      {card.title}
                                    </h3>
                                    <p className="font-lato text-[12.5px] sm:text-[13px] leading-[1.42] text-[#433863]">
                                      {card.backSummary}
                                    </p>
                                  </div>
                                </div>

                                <div className="mt-2.5 pt-2 border-t border-[#503098]/15">
                                  <button
                                    type="button"
                                    data-torus-popup-trigger="true"
                                    tabIndex={isSlideVisible && isFlipped ? 0 : -1}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleDetailPopup(card.id, e.currentTarget);
                                    }}
                                    aria-expanded={isPopupActive}
                                    aria-label={`View capabilities popup for ${card.title}`}
                                    className="w-full flex items-center justify-between gap-2 text-left py-0.5 text-[#381B75] hover:text-[#503098] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#503098] rounded-md"
                                  >
                                    <span className="font-montserrat text-[12px] font-semibold tracking-[0.01em]">
                                      More details
                                    </span>
                                    <span
                                      className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                                        isPopupActive
                                          ? 'border-[#503098] bg-[#503098] text-white'
                                          : 'border-[#503098]/30 bg-[#F4EFFD] text-[#381B75]'
                                      }`}
                                      aria-hidden="true"
                                    >
                                      <Plus className="w-3 h-3 stroke-[2.25]" />
                                    </span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            {/* Compact Draggable Feature Details Floating Overlay */}
            {(() => {
              const PopupIcon = popupCard.Icon;

              return (
                <div
                  ref={detailPopupRef}
                  data-torus-feature-popup="true"
                  role="dialog"
                  aria-modal="false"
                  aria-hidden={!isDetailPopupOpen}
                  aria-labelledby="torus-feature-popup-title"
                  style={{
                    left: `${popupPosition.x}px`,
                    top: `${popupPosition.y}px`,
                  }}
                  className={`fixed z-50 w-[calc(100vw-24px)] max-w-[356px] sm:w-[336px] lg:w-[352px] rounded-[16px] bg-white border border-[#503098]/20 p-5 shadow-[0_20px_48px_rgba(24,10,56,0.22)] transition-[opacity,transform] duration-200 ease-out ${
                    isDetailPopupOpen
                      ? 'opacity-100 scale-100 pointer-events-auto'
                      : 'opacity-0 scale-[0.97] pointer-events-none'
                  }`}
                >
                  <div
                    onPointerDown={handlePopupPointerDown}
                    className={`flex items-start justify-between gap-3 touch-none select-none ${
                      isDraggingPopup ? 'cursor-grabbing' : 'cursor-move'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg bg-[#EDE6FF] text-[#44238C] flex items-center justify-center flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <PopupIcon className="w-4 h-4 stroke-[2]" />
                      </span>
                      <h4
                        id="torus-feature-popup-title"
                        className="font-montserrat text-[15.5px] sm:text-[16px] font-bold leading-[1.28] text-[#241054]"
                      >
                        {popupCard.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      tabIndex={isDetailPopupOpen ? 0 : -1}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => setDetailCardId(null)}
                      aria-label={`Close details for ${popupCard.title}`}
                      className="w-7 h-7 rounded-full border border-[#503098]/20 text-[#44238C] hover:bg-[#EDE6FF] hover:text-[#241054] flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#503098]"
                    >
                      <X className="w-3.5 h-3.5 stroke-[2.25]" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-2.5 font-lato text-[13px] sm:text-[13.5px] leading-[1.5] text-[#433863]">
                    {popupCard.backSummary}
                  </p>

                  <div className="my-3 border-t border-[#503098]/15" />

                  <ul className="space-y-2 text-[13px] leading-[1.45] text-[#2D2448]">
                    {popupCard.details.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#503098] flex-shrink-0 mt-0.5"
                          strokeWidth={2.1}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })()}
          </div>

          {/* Subtle Carousel Progress Bar */}
          <div className="mt-2.5 w-full h-[3px] rounded-full bg-[#E3DAF5] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#503098] transition-all duration-500 ease-out"
              style={{ width: `${carouselProgressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* TORUS Video Gallery Section */}
      <section className="w-full bg-white pt-6 pb-10 sm:pt-7 sm:pb-12 lg:pt-8 lg:pb-14">
        <div className={PAGE_CONTAINER_CLASS}>
          <TorusVideoGallery />
        </div>
      </section>

      {/* TORUS Technology and Key Features Section */}
      <section
        className="w-full py-10 sm:py-12 lg:py-14"
        style={{ backgroundColor: '#E6E9F0' }}
      >
        <div className={PAGE_CONTAINER_CLASS}>
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 lg:gap-10 xl:gap-12 items-start">
            {/* Left Side (~40%): Heading and Short Explanatory Description */}
            <div className="flex flex-col items-start text-left lg:pt-1">
              <h2 className="font-montserrat text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.2] text-[#001E78] mb-4 sm:mb-5">
                Technology That Brings Expert Ultrasound Care Within Reach
              </h2>

              <div className="space-y-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#1E3269]">
                <p>
                  TORUS connects doctors, patients, and diagnostic centres through remote robotic ultrasound technology. It allows radiologists to control an ultrasound probe from a different location while patients receive examinations at a local healthcare centre.
                </p>
                <p>
                  By combining robotic movement, real-time ultrasound imaging, and remote doctor control, TORUS helps make specialist ultrasound services more accessible to underserved communities.
                </p>
              </div>
            </div>

            {/* Right Side (~60%): Four Feature Cards in a Clean 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4 sm:gap-5">
              {TECHNOLOGY_FEATURES.map(
                ({ id, title, description, Icon, cardBg, iconColor, titleColor, textColor }) => (
                  <div
                    key={id}
                    className="rounded-[18px] p-6 sm:p-7 flex flex-col items-start text-left h-full"
                    style={{ backgroundColor: cardBg }}
                  >
                    <Icon
                      className="w-9 h-9 mb-4 flex-shrink-0"
                      strokeWidth={1.75}
                      style={{ color: iconColor }}
                      aria-hidden="true"
                    />

                    <h3
                      className="font-montserrat text-[18px] sm:text-[19px] font-bold leading-[1.3] mb-2"
                      style={{ color: titleColor }}
                    >
                      {title}
                    </h3>

                    <p
                      className="text-[14.5px] sm:text-[15px] leading-[1.62]"
                      style={{ color: textColor }}
                    >
                      {description}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Station & Patient Station Section */}
      <section className="w-full bg-white py-12 sm:py-14 lg:py-16">
        <div className={PAGE_CONTAINER_CLASS}>
          <div className="text-center max-w-[780px] mx-auto mb-8 sm:mb-10 lg:mb-12">
            <h2 className="font-montserrat text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.18] tracking-[-0.015em] text-[#001E78] mb-3.5 text-balance">
              The Innovation Behind Connected Healthcare
            </h2>
            <p className="max-w-[620px] mx-auto text-[15.5px] sm:text-[17px] lg:text-[18px] leading-[1.6] text-[#28396B]">
              Connecting remote medical expertise with robotic ultrasound technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[auto_auto_auto_1fr_auto] gap-y-6 md:gap-y-0 md:gap-x-5 lg:gap-x-7 xl:gap-x-8 items-stretch">
            {STATIONS.map((station) => (
              <article
                key={station.id}
                className="rounded-[20px] p-5 sm:p-6 lg:p-7 xl:p-8 flex flex-col md:row-span-5 md:grid md:grid-rows-subgrid h-full text-left"
                style={{ backgroundColor: '#DCD2F5' }}
              >
                <h3 className="font-montserrat text-[22px] sm:text-[24px] lg:text-[26px] xl:text-[28px] font-bold leading-[1.25] text-[#001E78] mb-4">
                  {station.title}
                </h3>

                <div className="w-full aspect-[510/344] rounded-[14px] overflow-hidden mb-5 bg-white/40">
                  <img
                    src={station.image}
                    alt={station.imageAlt}
                    className="w-full h-full object-cover block"
                  />
                </div>

                <p className="text-[15px] sm:text-[15.5px] lg:text-[16px] leading-[1.64] text-[#1A2858] mb-5">
                  {station.intro}
                </p>

                <div className="mb-5 pb-1">
                  <h4 className="font-montserrat text-[13.5px] sm:text-[14.5px] font-bold uppercase tracking-[0.06em] text-[#001E78] mb-3">
                    {station.includesHeading}
                  </h4>

                  <ol className="space-y-2.5 text-[14.5px] sm:text-[15px] leading-[1.58] text-[#1E2A5E]">
                    {station.includes.map((item, idx) => (
                      <li key={item.name} className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-6 h-6 rounded-full bg-[#001E78]/10 text-[#001E78] font-montserrat font-bold text-[12px] flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span>
                          <strong className="font-semibold text-[#001E78]">{item.name}</strong>
                          {' \u2013 '}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="border-t border-[#001E78]/15 pt-5">
                  <h4 className="font-montserrat text-[13.5px] sm:text-[14.5px] font-bold uppercase tracking-[0.06em] text-[#001E78] mb-3">
                    {station.actionsHeading}
                  </h4>

                  <ul className="space-y-2.5 text-[14.5px] sm:text-[15px] leading-[1.58] text-[#1E2A5E]">
                    {station.actions.map((action) => (
                      <li key={action} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#001E78] flex-shrink-0 mt-1"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Extended Capabilities Section */}
      <section
        className="w-full py-10 sm:py-12 lg:py-14"
        style={{ backgroundColor: '#E6E9F0' }}
      >
        <div className={PAGE_CONTAINER_CLASS}>
          <h2 className="font-montserrat text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.2] text-[#001E78] text-center mb-7 sm:mb-9">
            Extended Capabilities
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5 lg:gap-6">
            {EXTENDED_CAPABILITIES.map(({ id, title, image }) => (
              <article
                key={id}
                className="bg-white rounded-[20px] p-3.5 sm:p-4 shadow-[0_10px_30px_rgba(0,30,120,0.08)] flex flex-col h-full text-left"
              >
                <div className="w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#F3F5FA]">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover block"
                  />
                </div>

                <div className="px-1.5 pt-3.5 pb-1.5 flex-1 flex items-start">
                  <h3 className="font-montserrat text-[17px] sm:text-[18px] font-bold leading-[1.35] text-[#001E78]">
                    {title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* One Doctor, Many Centres Interactive Section */}
      <section className="w-full bg-white py-10 sm:py-12 lg:py-14">
        <div className={PAGE_CONTAINER_CLASS}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side: Heading, Description, Interactive Buttons, and Status */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <h2 className="font-montserrat text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.15] text-[#110A2E] mb-3.5">
                One doctor, many centres.
              </h2>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#4C4566] mb-5 max-w-[460px]">
                One radiologist can scan for several centres from a single place. Pick a centre to connect.
              </p>

              <div className="w-full max-w-[460px] flex flex-col gap-2.5 mb-4">
                {CARE_CENTRES.map((centre) => {
                  const isSelected = centre.id === selectedCentre.id;
                  return (
                    <button
                      key={centre.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCentreId(centre.id)}
                      className={`w-full text-left px-5 py-3 rounded-xl border transition-all duration-200 font-montserrat text-[15px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]/50 ${isSelected
                        ? 'bg-[#F2ECFF] border-[#6D28D9] text-[#1A0D40] font-semibold shadow-[0_2px_10px_rgba(109,40,217,0.12)]'
                        : 'bg-white border-[#E4DDF5] text-[#2D2545] font-medium hover:bg-[#FAF8FF] hover:border-[#C4B5FD]'
                        }`}
                    >
                      {centre.buttonLabel}
                    </button>
                  );
                })}
              </div>

              <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#4C4566] max-w-[460px]">
                Connected to the {selectedCentre.statusLabel}. The patient is scanned locally while the radiologist works from elsewhere.
              </p>
            </div>

            {/* Right Side: Pictorial Connection Diagram */}
            <div className="lg:col-span-7 w-full">
              <div className="rounded-[20px] border border-[#EAE4F8] bg-[#FCFBFF] p-4 sm:p-6 shadow-[0_12px_36px_rgba(30,10,80,0.06)]">
                <div className="grid grid-cols-1 sm:grid-cols-[38%_22%_40%] gap-5 sm:gap-0 items-center">
                  {/* Left Node: Radiologist */}
                  <div className="w-full max-w-[240px] mx-auto sm:max-w-none">
                    <div className="rounded-2xl overflow-hidden bg-white border border-[#6D28D9]/30 shadow-[0_10px_26px_rgba(91,33,182,0.12)]">
                      <div className="w-full aspect-[4/3] overflow-hidden bg-[#F4F1FA]">
                        <img
                          src="/assets/doctor-station.png"
                          alt="Professional radiologist operating ultrasound workstation"
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <div className="px-3 py-2.5 flex items-center justify-center gap-2 bg-white">
                        <span
                          className="w-2 h-2 rounded-full bg-[#6D28D9] flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-montserrat text-[13.5px] sm:text-[14px] font-bold text-[#1A0D40]">
                          Radiologist
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Center Connector Curves (Desktop & Tablet) */}
                  <div className="hidden sm:block w-full h-[290px]" aria-hidden="true">
                    <svg
                      viewBox="0 0 120 290"
                      preserveAspectRatio="none"
                      className="w-full h-full overflow-visible block"
                    >
                      {/* Render subtle inactive connectors first */}
                      {CARE_CENTRES.filter((c) => c.id !== selectedCentre.id).map((centre) => (
                        <g key={centre.id}>
                          <path
                            d={`M 0 145 C 58 145, 62 ${centre.connectorY}, 120 ${centre.connectorY}`}
                            fill="none"
                            stroke="#DDD6FE"
                            strokeWidth="2"
                          />
                          <circle cx="120" cy={centre.connectorY} r="3.5" fill="#DDD6FE" />
                        </g>
                      ))}

                      {/* Render active TORUS purple connector on top */}
                      <path
                        d={`M 0 145 C 58 145, 62 ${selectedCentre.connectorY}, 120 ${selectedCentre.connectorY}`}
                        fill="none"
                        stroke="#6D28D9"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle cx="0" cy="145" r="4.5" fill="#6D28D9" />
                      <circle
                        cx="120"
                        cy={selectedCentre.connectorY}
                        r="4.5"
                        fill="#6D28D9"
                      />
                    </svg>
                  </div>

                  {/* Right Nodes: Three Healthcare Centres */}
                  <div className="flex flex-col gap-3 sm:gap-4 w-full">
                    {CARE_CENTRES.map((centre) => {
                      const isSelected = centre.id === selectedCentre.id;
                      return (
                        <button
                          key={centre.id}
                          type="button"
                          onClick={() => setSelectedCentreId(centre.id)}
                          aria-pressed={isSelected}
                          className={`w-full sm:h-[86px] rounded-xl p-2.5 border flex items-center gap-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]/50 ${isSelected
                            ? 'bg-[#F5EFFF] border-[#6D28D9] shadow-[0_8px_22px_rgba(109,40,217,0.16)]'
                            : 'bg-white border-[#E6E0F5] hover:border-[#C4B5FD] hover:bg-[#FAF8FF]'
                            }`}
                        >
                          <div className="w-[88px] sm:w-[94px] h-[62px] sm:h-[64px] rounded-lg overflow-hidden flex-shrink-0 bg-[#F4F1FA]">
                            <img
                              src={centre.image}
                              alt={centre.imageAlt}
                              className="w-full h-full object-cover block"
                            />
                          </div>

                          <div className="flex-1 min-w-0 pr-1">
                            <span
                              className={`block font-montserrat text-[13.5px] sm:text-[14px] leading-[1.3] ${isSelected
                                ? 'font-bold text-[#1A0D40]'
                                : 'font-semibold text-[#3B3355]'
                                }`}
                            >
                              {centre.nodeLabel}
                            </span>
                            <span
                              className={`mt-1 inline-flex items-center gap-1.5 text-[11.5px] font-medium ${isSelected ? 'text-[#6D28D9]' : 'text-[#8B82A6]'
                                }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#6D28D9]' : 'bg-[#D6CFF0]'
                                  }`}
                                aria-hidden="true"
                              />
                              {isSelected ? 'Connected' : 'Standby'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Opportunity Section */}
      <section
        className="w-full py-10 sm:py-12 lg:py-14"
        style={{ backgroundColor: '#E6E9F0' }}
      >
        <div className={PAGE_CONTAINER_CLASS}>
          <div className="text-center max-w-[680px] mx-auto mb-8 sm:mb-10">
            <h2 className="font-montserrat text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.2] text-[#001E78] mb-2">
              Market Opportunity
            </h2>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.58] text-[#2B3A67]">
              Delivering measurable value across radiologists, patients, and diagnostic facilities.
            </p>
          </div>

          <div
            ref={marketCardsRef}
            className={`grid grid-cols-1 lg:grid-cols-3 auto-rows-fr gap-5 lg:gap-6 ${cardsVisible ? 'torus-cards-visible' : ''
              }`}
          >
            {MARKET_OPPORTUNITY_STAKEHOLDERS.map(
              ({ id, title, subtitle, points }, index) => (
                <article
                  key={id}
                  className="group bg-white rounded-[20px] border border-[#E5E0F2] shadow-[0_12px_32px_rgba(24,16,64,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(30,15,90,0.11)] hover:border-[#6D28D9]/30 p-6 sm:p-7 flex flex-col h-full"
                >
                  {/* Top Animated 3D Illustration */}
                  <div
                    className="torus-illust-stage w-full max-w-[250px] h-[126px] sm:h-[134px] mx-auto mb-3 flex items-center justify-center"
                    style={{ '--illust-enter-delay': `${index * 0.15}s` }}
                  >
                    <div className="w-full h-full transition-all duration-300 ease-out group-hover:scale-[1.045] group-hover:drop-shadow-[0_10px_20px_rgba(109,40,217,0.2)]">
                      <StakeholderIllustration id={id} />
                    </div>
                  </div>

                  {/* Card Heading and Subtitle */}
                  <div className="text-center pb-4 border-b border-[#EAECEF]">
                    <h3 className="font-montserrat text-[21px] sm:text-[23px] font-bold leading-[1.25] text-[#110A2E] mb-1.5">
                      {title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] font-medium leading-[1.45] text-[#4C4566] min-h-[40px] flex items-center justify-center">
                      {subtitle}
                    </p>
                  </div>

                  {/* Separated Benefit Rows with Subtle Light Grey Horizontal Dividers */}
                  <ul className="w-full divide-y divide-[#ECEFF4] text-left text-[14px] sm:text-[14.5px] leading-[1.55] text-[#35304A] flex-1">
                    {points.map((point) => (
                      <li key={point} className="py-3 first:pt-3.5 last:pb-1 flex items-start gap-2.5">
                        <span
                          className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#F2ECFF] text-[#6D28D9] flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:bg-[#6D28D9] group-hover:text-white"
                          aria-hidden="true"
                        >
                          <Check className="w-2.5 h-2.5" strokeWidth={2.75} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
