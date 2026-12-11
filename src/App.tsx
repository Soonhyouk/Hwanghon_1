import { useState, useEffect, useMemo } from "react";
import {
  ChevronDown,
  Download,
  Users,
  Swords,
  Shield,
  Star,
  Map,
  Trophy,
  Zap,
  Heart,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  Search,
  Filter,
  CheckCircle2,
  Info,
  Calendar,
  Sparkles,
  Clock,
  Volume2,
  Send,
  Coins,
  Flame,
  Wand2,
  Compass,
  Crown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Images
// @ts-ignore
import twilightLogo from "./assets/images/twilight_logo_1782668675367.jpg";
// @ts-ignore
import charFemaleElf from "./assets/images/char_female_elf_1787297811031.jpg";
// @ts-ignore
import charFemaleMage from "./assets/images/char_female_mage_1787297824479.jpg";
// @ts-ignore
import charPrinceKnight from "./assets/images/char_prince_knight_1787300975262.jpg";
// @ts-ignore
import charFemaleKnight from "./assets/images/char_female_knight_1787300989342.jpg";

// Types
interface Notice {
  date: string;
  tag: "공지" | "이벤트" | "패치";
  title: string;
  content: string;
}

interface HuntingZone {
  name: string;
  level: string;
  difficulty: "하" | "중하" | "중" | "중상" | "상" | "최상";
  desc: string;
  color: string;
  border: string;
  bgGlow: string;
}

interface ClassInfo {
  id: "prince" | "knight" | "elf" | "mage";
  name: string;
  title: string;
  role: string;
  image: string;
  tagline: string;
  desc: string;
  color: string;
  accentBg: string;
  skills: string[];
  stats: { label: string; value: number }[];
}

const NAV_LINKS = [
  { label: "서버소개", href: "#intro" },
  { label: "클래스소개", href: "#classes" },
  { label: "공지사항", href: "#notices" },
  { label: "서버특징", href: "#features" },
  { label: "사냥터정보", href: "#zones" },
  { label: "다운로드", href: "#download" },
  { label: "커뮤니티", href: "#community" },
];

const CLASSES: ClassInfo[] = [
  {
    id: "prince",
    name: "군주 (Prince)",
    title: "혈맹을 통솔하는 전장의 절대 군주",
    role: "혈맹 지휘 / 파티 버퍼 & 전장 통솔",
    image: charPrinceKnight,
    tagline: "빛나는 왕관 아래 모든 혈맹원이 하나 된다",
    desc: "혈맹을 창설하고 거대한 성을 통치하는 리니지의 핵심 클래스입니다. 전용 오라 마법을 통해 혈맹원 전체의 능력치를 폭발적으로 상승시키며, 강력한 지휘력과 군주 전용 전투 스킬로 공성전의 승패를 결정짓습니다.",
    color: "from-amber-400 to-yellow-200",
    accentBg: "rgba(245, 158, 11, 0.12)",
    skills: ["군주 스턴", "글로잉 오라", "샤이닝 오라", "브레이브 멘탈"],
    stats: [
      { label: "혈맹 통솔력", value: 100 },
      { label: "파티 오라 지원", value: 96 },
      { label: "공성 전장 지휘", value: 98 },
      { label: "근접 전투력", value: 86 }
    ]
  },
  {
    id: "knight",
    name: "기사 (Knight)",
    title: "불굴의 의지로 전선을 수호하는 철벽의 방패",
    role: "근접 딜탱 / 선봉 전투 & 전선 파괴",
    image: charFemaleKnight,
    tagline: "흔들리지 않는 방패와 검으로 적진을 격파한다",
    desc: "강력한 체력과 무거운 중갑을 장착하고 최전선에서 적의 공격을 온몸으로 받아내는 든든한 수호자입니다. 확실한 제압기 '쇼크 스턴'과 피해를 되돌려주는 '카운터 베리어'로 전장의 1대1 PvP와 단체전에서 압도적인 존재감을 발휘합니다.",
    color: "from-blue-400 to-amber-300",
    accentBg: "rgba(59, 130, 246, 0.12)",
    skills: ["쇼크 스턴", "리덕션 아머", "솔리드 캐리지", "카운터 베리어"],
    stats: [
      { label: "근접 제압 & 스턴", value: 98 },
      { label: "생존 & 물리 방어", value: 99 },
      { label: "PvP 맞다이", value: 95 },
      { label: "기동 및 돌진", value: 88 }
    ]
  },
  {
    id: "elf",
    name: "요정 (Elf)",
    title: "달빛과 정령의 가호를 받는 명사수",
    role: "원거리 딜러",
    image: charFemaleElf,
    tagline: "정령의 인도에 따라 적의 심장을 꿰뚫는다",
    desc: "바람과 불, 물, 땅의 4대 정령 마법을 자유자재로 다루며, 원거리에서 뿜어내는 '트리플 애로우'의 압도적인 타격감과 기동성을 지녔습니다. 솔로잉과 파티 사냥 어디서든 빛나는 팔방미인 클래스입니다.",
    color: "from-emerald-400 to-amber-300",
    accentBg: "rgba(16, 185, 129, 0.12)",
    skills: ["트리플 애로우", "블러드 투 소울", "아이 오브 스톰", "스톰 샷"],
    stats: [
      { label: "원거리 공격력", value: 98 },
      { label: "기동성 / 회피", value: 94 },
      { label: "사냥 편의성", value: 95 },
      { label: "정령 마법 유지", value: 90 }
    ]
  },
  {
    id: "mage",
    name: "마법사 (Mage)",
    title: "빛과 비전의 마력을 다루는 마도사",
    role: "단일, 광역마법 / 서포터 & 전장 지배자",
    image: charFemaleMage,
    tagline: "신비로운 주문으로 전장의 판도를 뒤집는다",
    desc: "화려한 고위 원소 마법과 파티의 생존을 책임지는 '이뮨 투 함', 광역 파괴기 '미티어 스트라이크'를 구사합니다. 후반으로 갈수록 단일 폭딜과 전장 지배력으로 공성과 보스전에서 절대적인 위상을 자랑합니다.",
    color: "from-purple-300 to-amber-200",
    accentBg: "rgba(168, 85, 247, 0.12)",
    skills: ["콜 라이트닝", "선 버스트", "파이어 스톰", "이뮨 투 함", "미티어 스트라이크"],
    stats: [
      { label: "마법 폭딜 & 광역", value: 100 },
      { label: "파티 보호 & 뮨", value: 98 },
      { label: "전장 장악력", value: 96 },
      { label: "원소 마법력", value: 95 }
    ]
  }
];

const FEATURES = [
  {
    icon: <Coins size={24} />,
    title: "고급아데나상점",
    desc: "주요장비 및 기타템 순수 아데나로 판매",
    badge: "시그니처"
  },
  {
    icon: <Sparkles size={24} />,
    title: "자동사냥 & 편의 시스템",
    desc: "칼렉, 길렉 개선 및 편리한 자동사냥 지원\n(손사냥이 더욱 높은 효율을 내도록 설계)",
    badge: "편의"
  },
  {
    icon: <Zap size={24} />,
    title: "즉시 사냥 가능",
    desc: "접속 즉시 스타터 장비와 소비 아이템 지급. 정식 오픈 즉시 최고 속도로 전장 합류.",
    badge: "인기"
  },
  {
    icon: <Shield size={24} />,
    title: "완벽한 클래스 밸런스",
    desc: "서버 전용 밸런싱 패치를 통해 군주, 기사, 요정, 법사 전 직업의 매력적인 PvP/PvE 구도.",
    badge: "핵심"
  },
  {
    icon: <Trophy size={24} />,
    title: "명예의 전당 랭킹",
    desc: "종합 레벨 및 주간 PvP 처치 수에 따른 공정한 실시간 랭킹 시스템.",
    badge: "경쟁"
  },
  {
    icon: <Users size={24} />,
    title: "혈맹 시스템",
    desc: "혈맹원을 모으고, 혈맹원들과 함께 보스를 토벌하세요.",
    badge: "협동"
  },
];

const HUNTING_ZONES: HuntingZone[] = [
  {
    name: "본토",
    level: "1 ~ 40",
    difficulty: "하",
    desc: "놀, 라이칸스로프 등을 위주로 사냥, 장비가 된다면 오우거까지",
    color: "text-emerald-300",
    border: "border-emerald-500/30 hover:border-emerald-400/60",
    bgGlow: "rgba(16,185,129,0.06)"
  },
  {
    name: "용의 계곡",
    level: "30 ~ 50",
    difficulty: "중",
    desc: "가장 인기가 많았던 사냥터.",
    color: "text-amber-300",
    border: "border-amber-500/30 hover:border-amber-400/60",
    bgGlow: "rgba(245,158,11,0.06)"
  },
  {
    name: "버려진 땅",
    level: "45 ~ 52",
    difficulty: "중",
    desc: "경험치를 위한 필수 사냥터.",
    color: "text-amber-300",
    border: "border-amber-500/30 hover:border-amber-400/60",
    bgGlow: "rgba(245,158,11,0.06)"
  },
  {
    name: "기란던전 1층",
    level: "45 ~",
    difficulty: "중",
    desc: "",
    color: "text-amber-300",
    border: "border-amber-500/30 hover:border-amber-400/60",
    bgGlow: "rgba(245,158,11,0.06)"
  },
  {
    name: "기란던전 2층",
    level: "48 ~",
    difficulty: "중",
    desc: "",
    color: "text-amber-300",
    border: "border-amber-500/30 hover:border-amber-400/60",
    bgGlow: "rgba(245,158,11,0.06)"
  },
  {
    name: "기란던전 3층",
    level: "50 ~",
    difficulty: "중상",
    desc: "",
    color: "text-orange-300",
    border: "border-orange-500/30 hover:border-orange-400/60",
    bgGlow: "rgba(249,115,22,0.06)"
  },
  {
    name: "기란던전 4층",
    level: "52 ~",
    difficulty: "상",
    desc: "",
    color: "text-rose-300",
    border: "border-rose-500/30 hover:border-rose-400/60",
    bgGlow: "rgba(244,63,94,0.06)"
  },
  {
    name: "잊혀진섬",
    level: "45 ~",
    difficulty: "중상",
    desc: "",
    color: "text-orange-300",
    border: "border-orange-500/30 hover:border-orange-400/60",
    bgGlow: "rgba(249,115,22,0.06)"
  },
  {
    name: "오만의탑",
    level: "52 ~",
    difficulty: "상",
    desc: "각층별 빨간색이름 보스, 흰색이름 보스 등장",
    color: "text-red-300",
    border: "border-red-500/30 hover:border-red-400/60",
    bgGlow: "rgba(239,68,68,0.06)"
  },
  {
    name: "테베라스 던전",
    level: "52 ~",
    difficulty: "상",
    desc: "시간던전",
    color: "text-purple-300",
    border: "border-purple-500/30 hover:border-purple-400/60",
    bgGlow: "rgba(168,85,247,0.06)"
  },
];

interface DownloadItem {
  label: string;
  url?: string;
  size: string;
  primary: boolean;
  speed: string;
  availability: string;
}

const DOWNLOAD_LINKS: DownloadItem[] = [
  {
    label: "1. 클라이언트 다운로드",
    url: "https://sendanywhe.re/4135NVOW",
    size: "2.15 GB",
    primary: true,
    speed: "초고속 클라우드 다운로드 (SendAnywhere)",
    availability: "다운로드 가능"
  },
  {
    label: "2. 클라이언트 다운로드",
    url: "https://sendanywhe.re/89AGOFYK",
    size: "2.15 GB",
    primary: false,
    speed: "초고속 클라우드 다운로드 (SendAnywhere)",
    availability: "다운로드 가능"
  },
  {
    label: "3. 클라이언트 다운로드",
    url: "https://sendanywhe.re/57NBYTAM",
    size: "2.15 GB",
    primary: false,
    speed: "초고속 클라우드 다운로드 (SendAnywhere)",
    availability: "다운로드 가능"
  },
  {
    label: "4. 클라이언트 다운로드",
    url: "https://sendanywhe.re/3455TOGV",
    size: "2.15 GB",
    primary: false,
    speed: "초고속 클라우드 다운로드 (SendAnywhere)",
    availability: "다운로드 가능"
  },
];

const SERVER_STATS = [
  { label: "경험치 배율", value: "x10", sub: "EXP RATE", desc: "안정적인 성장 밸런스" },
  { label: "아이템 드랍", value: "x1", sub: "DROP RATE", desc: "득템의 손맛과 가치 보존" },
  { label: "아데나 배율", value: "x1", sub: "GOLD RATE", desc: "탄탄하고 공정한 경제" },
  { label: "서버 시즌", value: "Season 4", sub: "SEASON 4", desc: "" },
];

const NOTICES: Notice[] = [
  {
    date: "2026.12.11",
    tag: "공지",
    title: "황혼서버 12월 11일 18시 오픈대기 19시 시즌4 오픈 안내",
    content: "12월 11일 18시 오픈대기 19시 시즌4 오픈!!\n\n문의 사항은 운영자 개인 텔레그램(@Twilighthwanghon)으로 연락 부탁드립니다."
  },
];

const PROMO_SITES = [
  {
    id: 1,
    name: "린프리",
    url: "https://linfree.net/",
    desc: "리니지 프리서버 정보 및 홍보 커뮤니티"
  },
  {
    id: 2,
    name: "투데이프리",
    url: "https://today-free.com/",
    desc: "서버 홍보 및 자유게시판"
  },
  {
    id: 3,
    name: "오락실",
    url: "https://oraksil.cc/",
    desc: "온라인 게임 커뮤니티 및 홍보 게시판"
  },
  {
    id: 4,
    name: "투데이팝 자유게시판",
    url: "https://todaypop.net/freeboard",
    desc: "투데이팝 자유게시판 및 홍보"
  },
  {
    id: 5,
    name: "프리즘서버",
    url: "https://linprismserver.com/",
    desc: "리니지 프리서버 정보 및 홍보 게시판"
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("intro");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedUrlIndex, setCopiedUrlIndex] = useState<number | null>(null);
  
  // Character class tab state
  const [selectedClassTab, setSelectedClassTab] = useState<"prince" | "knight" | "elf" | "mage">("prince");

  // Notice & Search states
  const [noticeTab, setNoticeTab] = useState<"전체" | "공지" | "이벤트" | "패치">("전체");
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  
  // Hunting Zone states
  const [zoneSearch, setZoneSearch] = useState("");
  const [zoneDiffFilter, setZoneDiffFilter] = useState<string>("전체");

  // IntersectionObserver for active section highlight
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.slice(1));
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filtered Notices
  const filteredNotices = useMemo(() => {
    if (noticeTab === "전체") return NOTICES;
    return NOTICES.filter((n) => n.tag === noticeTab);
  }, [noticeTab]);

  // Filtered Hunting Zones
  const filteredZones = useMemo(() => {
    return HUNTING_ZONES.filter((z) => {
      const matchesSearch = z.name.toLowerCase().includes(zoneSearch.toLowerCase()) || 
                            (z.desc ? z.desc.toLowerCase().includes(zoneSearch.toLowerCase()) : false);
      const matchesDiff = zoneDiffFilter === "전체" || z.difficulty === zoneDiffFilter;
      return matchesSearch && matchesDiff;
    });
  }, [zoneSearch, zoneDiffFilter]);

  // Promo text
  const promoText = `2.0 하자.지향 황혼서버 12월 11일 18시 오픈대기 19시 시즌4 오픈!!

** 중요** 제발 빡센 농사꾼이 될 자신이 없다면 아예 다운받지마세요
단체 문의 사절. 단체로 와서 혈맹을 만들고 팀으로 같이 보스를 잡고 즐기시면 됩니다.

시간과 끈기만이 살길이다!!!

리니지 2.0의 감성은 그대로, 플레이어들이 아쉬워했던 부분은 개선하기 위해 노력했습니다.

원작의 분위기는 유지하면서 불편했던 요소는 편의 시스템으로 보완

시간과 노력만으로 10검 9셋 가능!!!! 노가다 만으로 가능!!

진득하게 옛날 리니지처럼 노가다를 할 자신 없으면 시작도 하지마세요.

칼렉, 길렉 등 기존 2.0 서버에서 자주 발생했던 불편 사항 개선
자동사냥 시스템 지원
(손사냥이 더욱 높은 효율을 가질 수 있도록 설계)
장기 운영을 목표로 하는 하자.지향 서버
단기간에 모든 것을 얻기보다,
하루하루 성장하며 장비를 맞춰가는 재미를 추구합니다.
린클의 지루함과 식상함을 덜어내기 위해 신기하고 다양한 개별 아이템 및 세트 아이템들 대기중!!
아이템 가치가 쉽게 무너지지 않는 안정적인 성장 구조
자유로운 유저 간 거래 지원
샤르나 변신 뿐만 아니라 린클 변신 시스템 지원
그 시절의 감성과 전투의 재미를 동시에 경험할 수 있습니다.

플레이어들의 의견을 듣고, 더 많은 분들이 만족할 수 있는 방향으로 꾸준히 개선해 나가겠습니다.

황혼서버만의 다양한 콘텐츠와 시스템을 지속적으로 업데이트합니다.

개인 텔레그램 : https://t.me/Twilighthwanghon (@Twilighthwanghon)
(문제, 버그, 개선사항이 있으신 경우 부담없이 텔레그램으로 말씀해주시면 최대한 소통하겠습니다.)

홈페이지 : https://twilighthwanghon.netlify.app`;

  const handleCopyPromo = () => {
    navigator.clipboard.writeText(promoText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyUrl = (url: string, index: number) => {
    navigator.clipboard.writeText(url);
    setCopiedUrlIndex(index);
    setTimeout(() => setCopiedUrlIndex(null), 2000);
  };

  const currentClass = CLASSES.find((c) => c.id === selectedClassTab) || CLASSES[0];

  return (
    <div
      className="min-h-screen bg-[#fcfaf5] text-[#1e1829] relative overflow-x-hidden selection:bg-[#fde08b] selection:text-[#633806]"
      style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif" }}
    >
      {/* ─── BRIGHT LUMINOUS AMBIENT GLOWS & GOLDEN SUNLIGHT ─── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Radiant Sunlight Glow from Top Center */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full opacity-40 blur-[140px] bg-gradient-to-b from-amber-200 via-yellow-200 to-amber-100" />
        {/* Soft Emerald Aura on Left */}
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full opacity-25 blur-[150px] bg-emerald-200" />
        {/* Ethereal Rose-Gold Magic Aura on Right */}
        <div className="absolute top-1/3 -right-32 w-[650px] h-[650px] rounded-full opacity-25 blur-[160px] bg-purple-200" />
        {/* Warm Golden Bottom Ambient */}
        <div className="absolute bottom-10 left-1/3 w-[700px] h-[500px] rounded-full opacity-25 blur-[160px] bg-amber-200" />

        {/* Subtle Starlight and Radiant Light Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120px,rgba(245,197,66,0.08),transparent_65%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(217,170,40,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(217,170,40,0.04)_1px,transparent_1px)] bg-[size:40px_40px] opacity-60" />
      </div>

      {/* ─── HEADER (BRIGHT LUMINOUS) ─── */}
      <header
        className="sticky top-0 z-50 border-b border-amber-200/80 transition-all shadow-sm shadow-amber-950/5"
        style={{
          background: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(20px)",
        }}
        id="header-app"
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="#intro" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden shadow-md shadow-amber-500/20 transition-transform group-hover:scale-105 border-2 border-[#dca326] relative bg-amber-50">
              <img
                src={twilightLogo}
                alt="황혼서버 Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-amber-400/40 rounded-full" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p
                  className="text-[#1e1829] font-black leading-none tracking-wider text-base group-hover:text-[#b47e12] transition-colors"
                  style={{ fontFamily: "'Noto Serif KR', serif" }}
                >
                  황혼서버
                </p>
                <Sparkles size={13} className="text-[#dca326] animate-pulse" />
              </div>
              <p className="text-amber-800/70 text-[10px] uppercase tracking-wider font-mono mt-0.5 font-bold">Classic Twilight Server</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-xs sm:text-sm uppercase tracking-wider transition-all rounded-lg ${
                    isActive
                      ? "text-amber-950 bg-amber-200/90 border border-amber-400 shadow-xs font-black"
                      : "text-[#20182c] font-black hover:text-amber-950 hover:bg-amber-100"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#download"
              className="flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-black rounded-lg uppercase tracking-wider text-[#1e1302] transition-all hover:brightness-105 active:scale-95 shadow-md shadow-amber-500/25 border-2 border-amber-400"
              style={{ background: "linear-gradient(135deg, #ffe082, #f5be38, #d49818)" }}
              id="header-dl-btn"
            >
              <Download size={15} />
              클라이언트 다운로드
            </a>

            <button
              className="md:hidden p-2 text-[#20182c] hover:text-[#110e17] hover:bg-amber-100 rounded-lg transition-colors"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              id="menu-toggle-btn"
            >
              <ChevronDown
                size={20}
                className={`transition-transform duration-300 ${mobileNavOpen ? "rotate-180 text-[#dca326]" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t-2 border-amber-300 bg-white shadow-xl overflow-hidden"
              id="mobile-nav-panel"
            >
              <div className="px-4 py-3 space-y-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`block py-3 px-4 text-sm sm:text-base font-black rounded-lg transition-colors ${
                      activeSection === link.href.slice(1)
                        ? "text-amber-950 bg-amber-100 border-l-4 border-amber-500"
                        : "text-[#20182c] hover:text-[#110e17] hover:bg-amber-50"
                    }`}
                    onClick={() => setMobileNavOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─── HERO SECTION (BRIGHT FANTASY) ─── */}
      <section id="intro" className="relative min-h-[90vh] flex items-center pt-10 pb-20 overflow-hidden" md-id="hero-section">
        <div className="relative z-10 max-w-4xl mx-auto px-4 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border-2 border-amber-400/90 bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 text-sm sm:text-base font-extrabold text-amber-950 mb-6 shadow-md shadow-amber-500/15 backdrop-blur-sm"
          >
            <Sparkles size={18} className="text-amber-600 animate-spin shrink-0" style={{ animationDuration: '8s' }} />
            <span className="font-mono tracking-wide">12월 11일 18시 오픈대기 19시 시즌4 오픈!!</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.25] mb-6 text-[#110e17]"
            style={{ fontFamily: "'Noto Serif KR', serif" }}
          >
            황혼서버 극하자.지향,<br />
            <span className="bg-gradient-to-r from-[#9b6805] via-[#d49611] to-[#a36f07] bg-clip-text text-transparent drop-shadow-xs font-black">
              노력과 시간이 미래를 바꾼다.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mb-8 max-w-2xl mx-auto space-y-4"
          >
            <p className="text-[#20182c] text-base sm:text-lg leading-relaxed font-bold">
              빛과 정령이 숨 쉬는 환상적인 세계로 초대합니다. 
              정교하게 다듬어진 2.0 클래식 편의 시스템과 함께 
              노력한 만큼 반드시 보상받는 정통 성장의 감동을 경험하세요.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-2 pt-1">
              <div className="w-full max-w-2xl px-5 py-3.5 rounded-xl bg-rose-100 border-2 border-rose-400 text-rose-950 text-sm sm:text-base font-black tracking-wide shadow-sm text-center space-y-2">
                <p className="text-rose-950 font-black text-sm sm:text-base">
                  🚨 <span className="text-rose-900 font-black">** 중요**</span> 제발 빡센 농사꾼이 될 자신이 없다면 아예 다운받지마세요
                </p>
                <div className="pt-1.5 border-t border-rose-300 text-xs sm:text-sm text-rose-900 font-extrabold leading-relaxed space-y-1">
                  <p>단체 문의 사절. 단체로 와서 혈맹을 만들고 팀으로 보스를 잡고 즐기시면 됩니다</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row justify-center gap-3.5 mb-10"
          >
            <a
              href="https://sendanywhe.re/4135NVOW"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-6 py-3.5 font-black text-sm sm:text-base rounded-xl bg-gradient-to-r from-[#ffe082] via-[#f5be38] to-[#d49818] text-[#1e1302] hover:brightness-105 transition-all shadow-lg shadow-amber-500/20 active:scale-95 border-2 border-amber-400"
              id="hero-download-action"
            >
              <Download size={18} className="text-amber-900" />
              클라이언트 다운로드 받기
            </a>
            <a
              href="#classes"
              className="flex items-center justify-center gap-2 px-6 py-3.5 font-black text-sm sm:text-base rounded-xl bg-white border-2 border-amber-400 text-amber-950 hover:bg-amber-50 transition-all active:scale-95 shadow-sm"
              id="hero-classes-action"
            >
              <Sparkles size={18} className="text-amber-700" />
              대표 클래스 (군주·기사·요정·법사)
            </a>
            <a
              href="#zones"
              className="flex items-center justify-center gap-2 px-5 py-3.5 font-extrabold text-xs sm:text-sm rounded-xl border-2 border-amber-300 text-[#20182c] hover:text-[#110e17] hover:bg-white transition-all shadow-xs"
              id="hero-zones-action"
            >
              <Map size={16} />
              사냥터 정보
            </a>
          </motion.div>

          {/* Server Stats Highlight Cards (Bright) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-2xl mx-auto">
            {SERVER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border-2 border-amber-200/90 rounded-2xl p-4 text-center shadow-md shadow-amber-900/5 relative overflow-hidden group hover:border-amber-400 hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#dca326] to-transparent" />
                <p className="text-[11px] font-mono tracking-widest text-amber-900 uppercase mb-0.5 font-black">{stat.sub}</p>
                <p
                  className="text-xl sm:text-2xl lg:text-3xl font-black text-[#110e17] my-1 tracking-tight whitespace-nowrap leading-tight flex items-center justify-center min-h-[36px]"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs font-black text-[#20182c]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CHARACTER & CLASS SHOWCASE SECTION ─── */}
      <section id="classes" className="py-24 border-y border-amber-200/70 bg-gradient-to-b from-[#f9f6ee] via-[#ffffff] to-[#f7f3ea] relative z-10" md-id="classes-section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-950 text-xs font-black font-mono uppercase mb-3 shadow-xs">
              <Sparkles size={14} className="text-amber-700" /> Class Spotlight
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              황혼을 밝히는 4대 대표 클래스
            </h2>
            <div className="mt-3 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-[#dca326] to-transparent" />
            <p className="text-[#20182c] text-sm sm:text-base mt-3 max-w-xl mx-auto font-bold">
              리니지 2.0 클래식 감성을 고스란히 담아낸 군주, 기사, 요정, 마법사. 전장의 승리를 이끌 당신의 주인공을 선택하세요.
            </p>

            {/* Class Toggle Buttons */}
            <div className="inline-flex flex-wrap justify-center mt-8 p-2 rounded-2xl bg-[#ede6d4] border-2 border-amber-300/80 shadow-inner gap-1.5">
              {CLASSES.map((cls) => {
                const isSelected = selectedClassTab === cls.id;
                const classIcon = () => {
                  switch (cls.id) {
                    case "prince":
                      return <Crown size={18} />;
                    case "knight":
                      return <Shield size={18} />;
                    case "elf":
                      return <Compass size={18} />;
                    case "mage":
                      return <Wand2 size={18} />;
                  }
                };

                return (
                  <button
                    key={cls.id}
                    onClick={() => setSelectedClassTab(cls.id)}
                    className={`flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl text-xs sm:text-base font-black transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-[#ffe082] to-[#f5be38] text-[#1e1302] shadow-md shadow-amber-500/20 border-2 border-amber-400"
                        : "text-[#20182c] hover:text-[#110e17] hover:bg-white/70"
                    }`}
                    id={`btn-class-${cls.id}`}
                  >
                    {classIcon()}
                    <span>{cls.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Class Showcase Card */}
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentClass.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid md:grid-cols-12 gap-8 items-center bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-xl shadow-amber-950/5 relative overflow-hidden backdrop-blur-md"
              >
                {/* Background Ambient Glow */}
                <div
                  className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-30"
                  style={{
                    background:
                      currentClass.id === "prince"
                        ? "rgba(245,158,11,0.3)"
                        : currentClass.id === "knight"
                        ? "rgba(59,130,246,0.3)"
                        : currentClass.id === "elf"
                        ? "rgba(16,185,129,0.3)"
                        : "rgba(168,85,247,0.3)",
                  }}
                />

                {/* Left: Character Portrait Card */}
                <div className="md:col-span-5 relative group">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400 shadow-md bg-amber-50">
                    <img
                      src={currentClass.image}
                      alt={currentClass.name}
                      className="w-full h-80 sm:h-96 object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    
                    {/* Role Chip Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <span className="inline-block text-xs sm:text-sm font-black text-white bg-black/75 border border-white/40 px-4 py-1.5 rounded-full backdrop-blur-md">
                        {currentClass.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Character Details, Lore, and Stats */}
                <div className="md:col-span-7 text-left space-y-5">
                  <div>
                    <span className="text-xs sm:text-sm font-mono font-black tracking-widest text-amber-800 uppercase block mb-1">
                      {currentClass.tagline}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                      {currentClass.name}
                    </h3>
                    <p className="text-sm font-black text-amber-900 mt-1">
                      {currentClass.title}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#20182c] leading-relaxed font-bold">
                    {currentClass.desc}
                  </p>

                  {/* Signature Skills */}
                  <div>
                    <p className="text-xs sm:text-sm font-black text-amber-950 mb-2.5 flex items-center gap-1.5">
                      <Sparkles size={15} className="text-amber-700" /> 대표 시그니처 스킬
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentClass.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-xs sm:text-sm font-black bg-amber-100 border border-amber-300 text-amber-950 px-3.5 py-1.5 rounded-lg shadow-xs"
                        >
                          ✨ {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stat Meters */}
                  <div className="space-y-3 pt-3 border-t border-amber-200">
                    {currentClass.stats.map((stat, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        <div className="flex justify-between text-xs sm:text-sm font-black">
                          <span className="text-[#20182c] font-black">{stat.label}</span>
                          <span className="font-mono font-black text-amber-950">{stat.value}%</span>
                        </div>
                        <div className="w-full bg-amber-100 rounded-full h-2.5 overflow-hidden border border-amber-200">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.value}%` }}
                            transition={{ duration: 0.8, delay: sIdx * 0.1 }}
                            className="bg-gradient-to-r from-amber-400 to-yellow-500 h-full rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─── NOTICES SECTION (BRIGHT) ─── */}
      <section id="notices" className="py-20 border-b border-amber-200/70 bg-[#fbf8f2] relative z-10" md-id="notices-section">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-widest text-amber-800 font-mono uppercase mb-1 font-black">Bulletin Board</p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                소식 및 패치노트
              </h2>
            </div>
            {/* Filter Tabs */}
            <div className="flex bg-[#ede5d3] p-1 rounded-xl border border-amber-300/80 self-start">
              {(["전체", "공지", "이벤트", "패치"] as const).map((tab) => (
                <button
                  key={tab}
                  className={`px-4 py-2 text-xs sm:text-sm font-black rounded-lg transition-all ${
                    noticeTab === tab
                      ? "bg-gradient-to-r from-[#ffe082] to-[#f5be38] text-[#1e1302] font-black shadow-xs border border-amber-300"
                      : "text-[#20182c] hover:text-[#110e17]"
                  }`}
                  onClick={() => {
                    setNoticeTab(tab);
                    setSelectedNotice(null);
                  }}
                  id={`tab-notice-${tab}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3.5">
            {filteredNotices.map((notice, i) => {
              const badgeColors = {
                공지: "bg-amber-100 text-amber-950 border-amber-300 font-black",
                이벤트: "bg-fuchsia-100 text-fuchsia-950 border-fuchsia-300 font-black",
                패치: "bg-sky-100 text-sky-950 border-sky-300 font-black",
              };
              const isSelected = selectedNotice?.title === notice.title;

              return (
                <div
                  key={i}
                  className={`rounded-2xl border-2 transition-all cursor-pointer overflow-hidden ${
                    isSelected
                      ? "border-amber-400 bg-amber-50 shadow-md"
                      : "border-amber-200 bg-white hover:bg-amber-50/70 hover:border-amber-300 shadow-sm"
                  }`}
                  onClick={() => setSelectedNotice(isSelected ? null : notice)}
                  id={`notice-item-${i}`}
                >
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`text-[11px] font-black px-3 py-1 rounded-md border shrink-0 ${badgeColors[notice.tag]}`}>
                        {notice.tag}
                      </span>
                      <h3 className="text-sm sm:text-base font-black text-[#110e17] group-hover:text-amber-950 transition-colors">
                        {notice.title}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <span className="text-xs font-mono text-amber-900 font-black">{notice.date}</span>
                      <ChevronDown
                        size={16}
                        className={`text-amber-900 transition-transform duration-200 ${isSelected ? "rotate-180 text-amber-700" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Expandable Notice Content */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-5 pb-5 pt-3 text-sm text-[#20182c] leading-relaxed border-t border-amber-200 bg-amber-50/50 whitespace-pre-line font-bold">
                          {notice.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVER FEATURES SECTION (BRIGHT) ─── */}
      <section id="features" className="py-24 relative z-10 bg-[#f7f4ec]" md-id="features-section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest text-amber-800 font-mono uppercase mb-2 font-black">Designed for Excitement</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              황혼서버 시그니처 특징
            </h2>
            <div className="mt-3 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-[#dca326] to-transparent" />
            <p className="text-[#20182c] text-sm sm:text-base mt-3 max-w-xl mx-auto font-bold">
              오직 플레이어의 쾌감과 안정성에 초점을 맞췄습니다. 클래식 본연의 느낌과 추가된 아이템들의 득템을 융합한 시스템입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="features-grid">
            {FEATURES.map((feat, i) => (
              <div
                key={i}
                className="bg-white border-2 border-amber-200/90 rounded-2xl p-6 transition-all hover:border-amber-400 group relative overflow-hidden hover:-translate-y-1 duration-300 shadow-md shadow-amber-900/5 hover:shadow-xl"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#dca326] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-yellow-50 border border-amber-300 flex items-center justify-center text-amber-900 transition-all group-hover:scale-110 shadow-xs">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-mono font-black tracking-wider uppercase text-amber-950 bg-amber-100 px-3 py-1 rounded-md border border-amber-300">
                    {feat.badge}
                  </span>
                </div>
                
                <h3 className="font-black text-lg text-[#110e17] mb-2" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#20182c] leading-relaxed group-hover:text-[#110e17] transition-colors whitespace-pre-line font-bold">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HUNTING ZONES SECTION (BRIGHT) ─── */}
      <section id="zones" className="py-24 border-t border-amber-200/70 bg-[#fcfaf5] relative z-10" md-id="hunting-zones-section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest text-amber-800 font-mono uppercase mb-2 font-black">Tactical Hunting ground</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              실시간 사냥터 가이드
            </h2>
            <div className="mt-3 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-[#dca326] to-transparent" />
            <p className="text-[#20182c] text-sm sm:text-base mt-3 max-w-xl mx-auto font-bold">
              자신의 레벨과 장비에 알맞은 구역을 선택해 진입하십시오. 위험도가 높을수록 더 높은 성장과 도전의 재미를 제공합니다.
            </p>
          </div>

          {/* Search and Filters Bar */}
          <div className="bg-white border-2 border-amber-200 rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center shadow-md shadow-amber-900/5">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-800">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="사냥터 이름 또는 설명 검색..."
                className="w-full bg-amber-50 text-xs sm:text-sm text-[#110e17] font-bold placeholder-[#5d516d] pl-10 pr-4 py-2.5 rounded-xl border border-amber-300 focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                value={zoneSearch}
                onChange={(e) => setZoneSearch(e.target.value)}
                id="zone-search-input"
              />
            </div>

            {/* Difficulty Filters */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              <span className="text-xs sm:text-sm text-[#20182c] flex items-center gap-1.5 mr-2 shrink-0 font-black">
                <Filter size={14} /> 난이도 정렬:
              </span>
              {(["전체", "하", "중하", "중", "중상", "상", "최상"] as const).map((diff) => (
                <button
                  key={diff}
                  className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all ${
                    zoneDiffFilter === diff
                      ? "bg-gradient-to-r from-[#ffe082] to-[#f5be38] text-[#1e1302] font-black shadow-xs border border-amber-300"
                      : "text-[#20182c] hover:text-[#110e17] hover:bg-amber-100 border border-transparent"
                  }`}
                  onClick={() => setZoneDiffFilter(diff)}
                  id={`filter-diff-${diff}`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Zones Grid (Bright Theme) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="zones-grid">
            <AnimatePresence mode="popLayout">
              {filteredZones.map((zone, i) => {
                const diffBadgeColors: Record<string, string> = {
                  하: "bg-emerald-100 text-emerald-950 border-emerald-300 font-black",
                  중하: "bg-lime-100 text-lime-950 border-lime-300 font-black",
                  중: "bg-amber-100 text-amber-950 border-amber-300 font-black",
                  중상: "bg-orange-100 text-orange-950 border-orange-300 font-black",
                  상: "bg-rose-100 text-rose-950 border-rose-300 font-black",
                  최상: "bg-purple-100 text-purple-950 border-purple-300 font-black",
                };

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={zone.name}
                    className="rounded-2xl border-2 border-amber-200/90 bg-white p-6 transition-all duration-300 flex flex-col justify-between shadow-md shadow-amber-900/5 hover:shadow-xl hover:border-amber-400"
                    id={`zone-card-${i}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <h3 className="font-black text-lg text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                            {zone.name}
                          </h3>
                          <div className="flex items-center gap-1.5 mt-1 font-mono text-xs text-[#20182c]">
                            <span>권장 레벨:</span>
                            <span className="text-amber-900 font-black">{zone.level}</span>
                          </div>
                        </div>
                        <span className={`text-[10px] sm:text-xs font-black px-3 py-1 rounded-full border ${diffBadgeColors[zone.difficulty]}`}>
                          난이도 {zone.difficulty}
                        </span>
                      </div>

                      {zone.desc ? (
                        <p className="text-xs sm:text-sm text-[#20182c] leading-relaxed font-bold">
                          {zone.desc}
                        </p>
                      ) : null}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filteredZones.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border-2 border-amber-200 mt-4 shadow-sm">
              <Info className="mx-auto text-amber-700/60 mb-3" size={28} />
              <p className="text-base text-[#20182c] font-black">일치하는 사냥터 정보가 없습니다. 다른 검색어를 이용해보세요.</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── DOWNLOAD SECTION (BRIGHT) ─── */}
      <section id="download" className="py-24 border-y border-amber-200/70 bg-[#f7f4eb] relative z-10" md-id="download-section">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest text-amber-800 font-mono uppercase mb-2 font-black">Client Download</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              클라이언트 다운로드
            </h2>
            <div className="mt-3 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-[#dca326] to-transparent" />
            <p className="text-[#20182c] text-sm sm:text-base mt-3 font-bold max-w-xl mx-auto">
              황혼서버 클라이언트를 다운로드하고 모험을 준비하세요.
              12월 11일 18시 오픈대기 19시 시즌4 오픈 전에 미리 설치를 권장합니다.
            </p>
            <div className="mt-4 flex flex-col items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 bg-amber-100 border-2 border-amber-400 rounded-xl px-6 py-3 text-sm sm:text-base text-amber-950 font-black shadow-sm">
                <Download size={20} className="shrink-0 text-amber-800" />
                <span>클라이언트 다운로드 시작 (12월 11일 18시 오픈대기 19시 시즌4 오픈!!)</span>
              </div>
              <p className="inline-block px-5 py-2 rounded-xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 text-sm sm:text-base font-black shadow-xs">
                ✅ 아무 링크나 들어가셔서 다운 받으시면 됩니다
              </p>
            </div>
          </div>

          <div className="mb-10 space-y-4" id="download-actions-list">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DOWNLOAD_LINKS.map((link, idx) => (
                <div
                  key={idx}
                  className="w-full flex flex-col justify-between p-5 sm:p-6 rounded-2xl border-2 border-amber-300 bg-white text-left relative overflow-hidden shadow-md shadow-amber-900/5 gap-4 hover:border-amber-400 transition-all"
                >
                  <div className="flex items-start gap-3.5 relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-200 to-amber-300 border-2 border-amber-400 flex items-center justify-center shrink-0 text-amber-950 font-black text-lg shadow-xs">
                      {idx + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-black text-base sm:text-lg text-[#110e17]">
                          {link.label}
                        </span>
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-amber-100 text-amber-950 border border-amber-300">
                          {link.availability}
                        </span>
                      </div>
                      <p className="text-xs text-[#20182c] font-bold mt-1">
                        {link.speed} • {link.size}
                      </p>
                      {link.url && (
                        <p className="text-xs font-mono font-bold text-amber-900 mt-1 break-all select-all">
                          {link.url}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 relative z-10 pt-2 border-t border-amber-100">
                    {link.url ? (
                      <>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-black text-sm text-amber-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-400 hover:to-amber-500 border-2 border-amber-500 shadow-sm hover:shadow-md active:scale-95 transition-all"
                        >
                          <Download size={16} className="text-amber-950" />
                          {idx + 1}번 링크 다운로드
                          <ExternalLink size={14} className="opacity-80" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyUrl(link.url!, 1000 + idx)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border-2 border-slate-300 text-slate-800 font-black text-xs transition-colors shrink-0 active:scale-95 cursor-pointer"
                        >
                          {copiedUrlIndex === 1000 + idx ? (
                            <>
                              <Check size={14} className="text-emerald-600" />
                              <span className="text-emerald-700">복사됨!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} className="text-slate-600" />
                              <span>복사</span>
                            </>
                          )}
                        </button>
                      </>
                    ) : (
                      <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-black text-sm text-amber-900 bg-amber-100/90 border-2 border-amber-400 shadow-xs cursor-default">
                        <Clock size={16} className="text-amber-800" />
                        업로드 예정
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Fallback Copy Notice */}
            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm text-center space-y-3">
              <p className="text-sm sm:text-base font-black text-rose-900">
                ⚠️ 주의! 다운로드 링크가 연결이 안되는 경우
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto">
                {DOWNLOAD_LINKS.map((link, idx) =>
                  link.url ? (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-rose-300"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-black text-xs text-rose-900 shrink-0">{idx + 1}.</span>
                        <code className="font-mono text-xs font-black text-rose-950 select-all truncate">
                          {link.url}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(link.url!, 2000 + idx)}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition-colors shadow-xs active:scale-95 cursor-pointer shrink-0"
                      >
                        {copiedUrlIndex === 2000 + idx ? (
                          <>
                            <Check size={12} />
                            <span>복사됨!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>복사</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : null
                )}
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-rose-950">
                위 주소 중 하나를 인터넷 주소창에 복사붙여넣기 후 다운로드 하시면 됩니다. (아무 링크나 들어가셔서 다운 받으시면 됩니다)
              </p>
            </div>

            {/* Download Guide Image & Instruction */}
            <div className="p-5 sm:p-6 bg-white border-2 border-amber-200/90 rounded-2xl shadow-sm text-center">
              <div className="max-w-md mx-auto rounded-xl overflow-hidden border border-slate-200 bg-white p-2 sm:p-3 shadow-xs">
                <img
                  src="/assets/aistudio/image_76344142.png"
                  alt="SendAnywhere 클라이언트 다운로드 안내"
                  className="w-full h-auto object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-3.5 text-sm sm:text-base font-black text-amber-950 flex items-center justify-center gap-2">
                <span className="text-rose-600 font-black">💡</span>
                <span>위 다운로드 링크(SendAnywhere)에서 빨간색 [받기] 버튼을 눌러 클라이언트(2.15 GB)를 다운로드하신 후 오픈 전에 미리 설치해 주세요.</span>
              </p>
            </div>
          </div>

          {/* Step Instructions */}
          <div className="bg-white border-2 border-amber-200 rounded-2xl p-6 relative overflow-hidden shadow-md shadow-amber-900/5">
            <h3 className="text-base font-black text-amber-950 mb-4 flex items-center gap-2" style={{ fontFamily: "'Noto Serif KR', serif" }}>
              <Info size={18} className="text-amber-800" /> 필수 게임 접속 절차 안내
            </h3>
            
            <div className="grid gap-4 text-xs sm:text-sm text-[#20182c]">
              <div className="flex gap-3.5 items-start">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-950 border border-amber-300 flex items-center justify-center font-mono font-black text-xs shrink-0 mt-0.5">1</span>
                <div>
                  <p className="font-black text-sm sm:text-base text-[#110e17]">클라이언트 압축 해제</p>
                  <p className="mt-0.5 font-bold text-[#342747]">초고속 드라이브를 통해 알집 혹은 반디집으로 바탕화면에 압축을 완벽히 풉니다.</p>
                </div>
              </div>
              <div className="flex gap-3.5 items-start">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-950 border border-amber-300 flex items-center justify-center font-mono font-black text-xs shrink-0 mt-0.5">2</span>
                <div>
                  <p className="font-black text-sm sm:text-base text-[#110e17]">백신 예외 등록 (중요)</p>
                  <p className="mt-0.5 font-bold text-[#342747]">윈도우 디펜더 등 백신이 오인하여 파일 차단하는 것을 막기 위해 사전에 설치 폴더 전체를 백신 예외 리스트에 등록하십시오.</p>
                </div>
              </div>
              <div className="flex gap-3.5 items-start">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-950 border border-amber-300 flex items-center justify-center font-mono font-black text-xs shrink-0 mt-0.5">3</span>
                <div>
                  <p className="font-black text-sm sm:text-base text-[#110e17]">최신 패치 수동 적용</p>
                  <p className="mt-0.5 font-bold text-[#342747]">수동 통합 패치 파일을 복사하여 기존 압축 해제한 설치 폴더에 그대로 덮어씌웁니다.</p>
                </div>
              </div>
              <div className="flex gap-3.5 items-start">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-950 border border-amber-300 flex items-center justify-center font-mono font-black text-xs shrink-0 mt-0.5">4</span>
                <div>
                  <p className="font-black text-sm sm:text-base text-[#110e17]">HwanghonLauncher.exe 실행</p>
                  <p className="mt-0.5 font-bold text-[#342747]">관리자 권한으로 런처를 가동하여 로그인 후 전장으로 이동하시면 모든 준비가 끝납니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMMUNITY SECTION (DIRECT TELEGRAM @Twilighthwanghon) ─── */}
      <section id="community" className="py-24 border-t border-amber-200/70 bg-[#fcfaf5] relative z-10" md-id="community-section">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs tracking-widest text-amber-800 font-mono uppercase mb-2 font-black">Share the Adventure</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
            운영자 1:1 개인 텔레그램
          </h2>
          <div className="mt-3 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-[#dca326] to-transparent" />
          <p className="text-[#20182c] text-sm sm:text-base mt-3 max-w-xl mx-auto font-bold">
            홍보인증 스크린샷 접수 및 기타 모든 서버 문의는 운영자 개인 텔레그램으로 언제든 연락주세요.
          </p>

          <div className="mt-4 max-w-xl mx-auto p-4 rounded-xl bg-sky-50 border-2 border-sky-300 text-sky-950 text-sm sm:text-base font-extrabold shadow-sm leading-relaxed">
            💬 문제, 버그, 개선사항이 있으신 경우 부담없이 텔레그램으로 말씀해주시면 최대한 소통하겠습니다.
          </div>

          <div className="max-w-md mx-auto mt-10" id="community-links-grid">
            {[
              {
                label: "운영자 개인 텔레그램 바로가기",
                sub: "@Twilighthwanghon (문의 / 홍보인증)",
                icon: <Send size={28} />,
                color: "hover:border-sky-400 hover:shadow-xl",
                bg: "bg-white",
                accent: "text-sky-700",
                url: "https://t.me/Twilighthwanghon"
              },
            ].map((comm, i) => (
              <a
                href={comm.url}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                className={`rounded-2xl border-2 border-sky-300 p-7 flex flex-col items-center text-center transition-all duration-300 relative overflow-hidden group hover:-translate-y-1 shadow-md ${comm.bg} ${comm.color}`}
                id={`community-btn-${i}`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-sky-100 ${comm.accent} border-2 border-sky-300 transition-transform group-hover:scale-110 shadow-xs`}>
                  {comm.icon}
                </div>
                <h4 className="font-black text-lg sm:text-xl text-[#110e17] mb-1">{comm.label}</h4>
                <p className="text-sm text-sky-900 font-black">{comm.sub}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-sky-700 group-hover:underline">
                  텔레그램 메시지 보내기 <ExternalLink size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROMOTIONAL COPY AREA (BRIGHT) ─── */}
      <section className="py-16 border-y border-amber-200/70 bg-gradient-to-b from-amber-100/50 via-[#ffffff] to-[#fcfaf5] relative z-10" md-id="promotional-section">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs text-amber-800 tracking-widest font-mono uppercase mb-2 font-black">Viral Promotion Project</p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#110e17] mb-4" style={{ fontFamily: "'Noto Serif KR', serif" }}>
            서버 홍보 이벤트 참여
          </h2>
          <div className="text-xs sm:text-sm text-[#20182c] leading-relaxed mb-8 max-w-xl mx-auto space-y-4 text-center">
            <p className="font-bold">
              아래의 홍보 문구를 복사하여 게임 커뮤니티 사이트에 각 홈페이지당 1개, 5군데에 기재하여 주십시오. 
              홍보내용을 캡쳐, 스크린샷하여 개인 텔레그램(@Twilighthwanghon)으로 보내주시면 확인 후 홍보보상상자를 하루 1개 지급합니다.
            </p>
            <p className="font-black text-amber-950 text-sm sm:text-base">
              커뮤니티사이트 5개 홍보 → 홍보보상상자
            </p>

            <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl p-5 text-center text-xs sm:text-sm space-y-3 shadow-xs">
              <p className="text-amber-950 font-black leading-relaxed">
                하루에 사이트 5곳에 홍보하시고 운영자에게 개인텔레(@Twilighthwanghon)로 스크린샷을 보내주시면 확인 후 <span className="text-amber-800 font-black underline decoration-amber-500 decoration-2">홍보보상상자</span>를 지급해드립니다.
              </p>
              <div className="pt-2.5 border-t border-amber-300/80">
                <div className="inline-block px-4 py-2.5 rounded-xl bg-rose-100 border-2 border-rose-400 text-rose-950 text-xs sm:text-sm font-black leading-relaxed shadow-xs space-y-1">
                  <p>🎉 12월 7일부터 12월 11 오픈까지 홍보하시는 분들에게 오픈 후 홍보상자 2배 지급 이벤트 중!!!</p>
                  <p className="text-rose-900 font-extrabold">홍보 후 스크린샷 혹은 주소를 위 텔레그램주소로 보내주세요</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-amber-300 p-5 text-left max-w-2xl mx-auto mb-6 relative group shadow-lg">
            <button
              onClick={handleCopyPromo}
              className="absolute top-4 right-4 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#ffe082] to-[#f5be38] text-[#1e1302] text-xs sm:text-sm font-black transition-all hover:brightness-105 active:scale-95 shadow-md shadow-amber-500/20 cursor-pointer border border-amber-400"
              id="copy-promo-btn"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-[#1e1302]" />
                  <span>복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy size={15} />
                  <span>텍스트 복사</span>
                </>
              )}
            </button>
            <pre className="text-xs sm:text-sm text-[#110e17] font-mono leading-relaxed max-h-72 overflow-y-auto whitespace-pre-wrap pr-20 select-all font-bold">
              {promoText}
            </pre>
          </div>
          
          <p className="text-xs text-[#55466b] font-bold">
            * 복사 버튼 클릭 시 클립보드에 자동으로 복사되어 즉시 붙여넣을 수 있습니다.
          </p>

          {/* ─── 홍보 사이트 예시 ─── */}
          <div className="mt-12 pt-10 border-t-2 border-amber-200/80 text-left" id="promo-sites-example">
            <div className="text-center mb-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-200/80 border border-amber-400 text-amber-950 text-xs font-black mb-2 shadow-xs">
                📢 홍보 등록 추천
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#110e17]" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                홍보 사이트 예시
              </h3>
              <p className="text-xs sm:text-sm text-[#342747] font-bold mt-1">
                아래 예시 커뮤니티 사이트 등의 자유게시판/홍보게시판에 글을 남겨주시면 됩니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {PROMO_SITES.map((site, idx) => (
                <div
                  key={site.id}
                  className={`p-4 sm:p-5 rounded-2xl border-2 border-amber-200/90 bg-white hover:border-amber-400 transition-all shadow-md shadow-amber-900/5 flex flex-col justify-between ${
                    PROMO_SITES.length % 2 === 1 && idx === PROMO_SITES.length - 1
                      ? "sm:col-span-2 sm:w-[calc(50%-0.5rem)] sm:mx-auto"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-amber-200 to-amber-300 border border-amber-400 text-amber-950 font-black text-sm flex items-center justify-center shrink-0 shadow-xs">
                        {site.id}
                      </span>
                      <h4 className="font-black text-base text-[#110e17]">{site.name}</h4>
                    </div>
                    <p className="text-xs font-bold text-[#55466b] mb-2">{site.desc}</p>
                    <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg px-3 py-1.5 font-mono text-xs text-amber-950 break-all select-all font-bold">
                      {site.url}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-amber-100 flex items-center gap-2">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 hover:from-amber-300 hover:to-amber-400 border border-amber-400 text-amber-950 font-black text-xs transition-all shadow-xs active:scale-95"
                    >
                      <span>사이트 바로가기</span>
                      <ExternalLink size={13} className="text-amber-900" />
                    </a>
                    <button
                      onClick={() => handleCopyUrl(site.url, site.id)}
                      className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-800 font-black text-xs transition-colors shrink-0 active:scale-95 cursor-pointer"
                    >
                      {copiedUrlIndex === site.id ? (
                        <>
                          <Check size={13} className="text-emerald-600" />
                          <span className="text-emerald-700">복사됨!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} className="text-slate-600" />
                          <span>링크 복사</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 등등등 (위의 사이트는 예시일 뿐입니다.) */}
            <div className="mt-6 text-center max-w-2xl mx-auto">
              <div className="p-4 rounded-2xl bg-amber-100/90 border-2 border-amber-300/90 text-amber-950 shadow-sm text-center">
                <p className="text-sm sm:text-base font-black tracking-wide">
                  등등등 <span className="font-bold text-amber-900">(위의 사이트는 예시일 뿐입니다.)</span>
                </p>
                <p className="text-xs font-bold text-amber-800/90 mt-1">
                  * 상기 사이트 외 다른 리니지 프리서버 커뮤니티, 게임 포럼 및 자유게시판 홍보도 모두 동일하게 인정됩니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER (BRIGHT) ─── */}
      <footer className="border-t border-amber-200/70 py-12 bg-[#f4efe4] relative z-10" md-id="footer-section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-amber-200/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400 bg-amber-50">
                <img
                  src={twilightLogo}
                  alt="황혼서버 Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <p className="text-[#110e17] font-black tracking-widest text-base" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                  황혼서버
                </p>
                <p className="text-amber-900 text-xs uppercase font-mono tracking-wider font-black">Classic Twilight Server</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm text-[#20182c] font-black">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-amber-900 transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center text-[#342747] text-xs leading-relaxed max-w-2xl mx-auto font-bold">
            <p className="mb-2">
              본 황혼서버는 비공식 클래식 판타지 팬 프리 커뮤니티로서 원작 상표권 소유 게임 기업의 지식재산권(IP)을 존중합니다.
            </p>
            <p className="mb-4">
              어떠한 영리적 이익 창출 및 불법적 상거래를 지지하지 않는 교육 연구용 테스트 환경입니다.
            </p>
            <p className="font-mono tracking-wider text-amber-950 font-black">
              © 2026 황혼서버 개발단. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

