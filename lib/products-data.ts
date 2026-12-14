export type ProductCategory = 'enterprise' | 'smartCity' | 'eduHealth' | 'profile';

export interface ProductModule {
  title: string;
  description: string;
  items: string[];
}

export interface ProductItem {
  id: number;
  slug: string;
  category: ProductCategory;
  iconName: string;
  accentColor: string;
  name: { vi: string; en: string };
  shortTitle: { vi: string; en: string };
  tagline: { vi: string; en: string };
  summary: { vi: string; en: string };
  audience: { vi: string; en: string };
  challenges: { vi: string[]; en: string[] };
  solutions: { vi: string[]; en: string[] };
  modules: { vi: ProductModule[]; en: ProductModule[] };
  benefits: { vi: string[]; en: string[] };
  tags: string[];
  slideViUrl?: string;
  slideEnUrl?: string;
  googleSlideEmbedVi?: string;
  googleSlideEmbedEn?: string;
  liveUrl?: string;
  internalDetailHref?: string;
}

export interface AiAgentProduct {
  id: string;
  badge: { vi: string; en: string };
  isGbn?: boolean;
  name: { vi: string; en: string };
  tagline: { vi: string; en: string };
  description: { vi: string; en: string };
  capabilities: { vi: string[]; en: string[] };
  workflows: { vi: string[]; en: string[] };
  metrics: { label: { vi: string; en: string }; value: string }[];
  iconName: string;
}

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: 1,
    slug: 'company-profile',
    category: 'profile',
    iconName: 'Building2',
    accentColor: '#0052CC',
    name: {
      vi: 'Profile Công Ty Infinilab',
      en: 'Infinilab Company Profile',
    },
    shortTitle: { vi: 'Profile Công Ty', en: 'Company Profile' },
    tagline: {
      vi: 'Năng lực kỹ thuật toàn cầu & hệ sinh thái giải pháp chuyển đổi số',
      en: 'Global Engineering Capabilities & Digital Transformation Ecosystem',
    },
    summary: {
      vi: 'Hồ sơ năng lực toàn diện của Infinilab: đội ngũ chuyên gia tại Việt Nam, Nhật Bản, Mỹ và Anh; các dịch vụ gia công phần mềm, AI/ML, Blockchain, ERP và hàng loạt dự án chuyển đổi số trọng điểm.',
      en: 'Comprehensive capability deck covering Infinilab global engineering delivery across Vietnam, Japan, the US, and the UK — spanning AI/ML, Blockchain, Web/Mobile Apps, ERP, and national digital transformation initiatives.',
    },
    audience: {
      vi: 'Đối tác doanh nghiệp, Tập đoàn & Cơ quan quản lý',
      en: 'Enterprise Partners, Corporations & Public Sector',
    },
    challenges: {
      vi: [
        'Doanh nghiệp cần đối tác công nghệ đủ năng lực tư vấn từ kiến trúc đến vận hành dài hạn.',
        'Thiếu đội ngũ kỹ sư chuyên sâu về AI, Blockchain, Dữ liệu lớn và bảo mật chuẩn tài chính.',
        'Cần lộ trình chuyển đổi số đồng bộ thay vì triển khai rời rạc từng phần mềm đơn lẻ.',
      ],
      en: [
        'Enterprises require a reliable engineering partner from strategy and UX design to full-scale deployment.',
        'Scarcity of senior talent specialized in AI/ML, Blockchain, Cloud architecture, and financial-grade security.',
        'Need for unified digital transformation roadmaps rather than fragmented standalone applications.',
      ],
    },
    solutions: {
      vi: [
        'Dịch vụ công nghệ toàn trình từ Tư vấn kỹ thuật số, Gia công phần mềm đến Vận hành & Bảo mật dữ liệu.',
        'Ứng dụng công nghệ lõi: AI & Machine Learning, Blockchain, AR/VR, IoT, Cloud (AWS, Azure, GCP) và RPA.',
        'Đội ngũ cố vấn & kỹ sư thực chiến đã triển khai các dự án tài chính, chứng khoán, tuyển dụng và chính quyền số.',
      ],
      en: [
        'End-to-end technology delivery covering Digital Consulting, Custom Software Engineering, and Data Security.',
        'Deep expertise in AI & Machine Learning, Blockchain, AR/VR, IoT, Cloud (AWS, Azure, GCP), and RPA.',
        'Battle-tested advisory and engineering teams behind fintech, recruitment, telecom, and e-government platforms.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Dịch vụ Gia công & Phát triển Phần mềm',
          description: 'Xây dựng ứng dụng web/mobile, hệ thống lõi doanh nghiệp và hiện đại hóa hạ tầng.',
          items: ['Web & Mobile Applications', 'Enterprise Core Systems & ERP', 'UI/UX Design & QA Testing', 'Infrastructure Upgrade & Security'],
        },
        {
          title: 'Công nghệ Mới nổi & Tư vấn Số',
          description: 'Thiết kế kiến trúc AI, Blockchain và chuyển đổi mô hình vận hành.',
          items: ['AI, Machine Learning & RPA', 'Blockchain & Web3 Platforms', 'Big Data & Cloud Migration', 'AR/VR, IoT & Embedded Systems'],
        },
        {
          title: 'Dự án Tiêu biểu Đã Triển khai',
          description: 'Các hệ thống thực tế mang lại giá trị đo lường rõ rệt.',
          items: ['F-Check (Phân tích chứng khoán DCF-RIM)', 'Hệ thống giao dịch chứng khoán lõi', '9Job (Kết nối & AI phân tích CV)', 'Chuyển đổi số Chính quyền tỉnh Lào Cai'],
        },
      ],
      en: [
        {
          title: 'Software Engineering & Delivery',
          description: 'Building scalable web/mobile apps, core enterprise systems, and legacy modernization.',
          items: ['Web & Mobile Applications', 'Enterprise Core Systems & ERP', 'UI/UX Design & QA Testing', 'Infrastructure Upgrade & Security'],
        },
        {
          title: 'Emerging Tech & Digital Consulting',
          description: 'Architecting AI, Blockchain, Cloud, and operational optimization.',
          items: ['AI, Machine Learning & RPA', 'Blockchain & Web3 Platforms', 'Big Data & Cloud Migration', 'AR/VR, IoT & Embedded Systems'],
        },
        {
          title: 'Flagship Delivered Case Studies',
          description: 'Production deployments across fintech, telecom, talent, and public governance.',
          items: ['F-Check Financial & DCF-RIM Analytics', 'Core Securities Trading Infrastructure', '9Job AI Talent & Career Platform', 'Provincial Digital Government Transformation'],
        },
      ],
    },
    benefits: {
      vi: [
        'Cam kết xuyên suốt: "You have the idea – We have the solution for you".',
        'Đội ngũ cố vấn chuyên môn từ các tổ chức tài chính & công nghệ quốc tế.',
        'Mạng lưới đào tạo & phát triển nhân lực CampusLink cung ứng kỹ sư chất lượng cao.',
      ],
      en: [
        'Guided by our core promise: "You have the idea – We have the solution for you".',
        'Led by senior advisors from global fintech, banking, and AI research institutions.',
        'Backed by our CampusLink engineering talent pipeline ensuring sustainable delivery scale.',
      ],
    },
    tags: ['Company Profile', 'AI & Blockchain', 'Outsourcing', 'Digital Transformation'],
    slideViUrl: 'https://docs.google.com/presentation/d/1r1LTZZEYNwgSib7FpRfhBgFwE43EUp99/edit?usp=sharing',
    slideEnUrl: 'https://docs.google.com/presentation/d/15DG3S8Dri_RT-72OhBUKBv5fh0UR6IFT/edit?slide=id.p1',
    googleSlideEmbedVi: 'https://docs.google.com/presentation/d/1r1LTZZEYNwgSib7FpRfhBgFwE43EUp99/embed?start=false&loop=false&delayms=5000',
    googleSlideEmbedEn: 'https://docs.google.com/presentation/d/15DG3S8Dri_RT-72OhBUKBv5fh0UR6IFT/embed?start=false&loop=false&delayms=5000',
  },
  {
    id: 2,
    slug: 'navijob-hub-infinilab',
    category: 'enterprise',
    iconName: 'Compass',
    accentColor: '#2563EB',
    name: {
      vi: 'NaviJob / Hub INFINILAB',
      en: 'NaviJob / Hub INFINILAB',
    },
    shortTitle: { vi: 'NaviJob / Hub INFINILAB', en: 'NaviJob / Hub INFINILAB' },
    tagline: {
      vi: 'Cổng kết nối việc làm thông minh, AI phân tích CV & trung tâm hệ sinh thái số',
      en: 'AI-Powered Talent Hub, Career Navigation & Ecosystem Portal',
    },
    summary: {
      vi: 'Nền tảng kết nối ứng viên, sinh viên, mentor và doanh nghiệp tuyển dụng; ứng dụng AI phân tích CV, gợi ý lộ trình nghề nghiệp chuẩn xác và hội tụ tại Hub INFINILAB.',
      en: 'Connects candidates, mentors, and hiring enterprises with AI CV analysis, personalized career pathing, and centralized ecosystem access on Hub INFINILAB.',
    },
    audience: {
      vi: 'Ứng viên, Sinh viên, Nhà tuyển dụng & Doanh nghiệp',
      en: 'Candidates, University Talent, Recruiters & Enterprises',
    },
    challenges: {
      vi: [
        'Ứng viên và sinh viên thiếu định hướng nghề nghiệp thực tế và phản hồi cụ thể về hồ sơ.',
        'Nhà tuyển dụng mất nhiều thời gian sàng lọc thủ công hàng loạt CV không đúng chuẩn năng lực.',
        'Thiếu cầu nối tương tác trực tiếp giữa ứng viên với đội ngũ mentor chuyên ngành.',
      ],
      en: [
        'Candidates lack structured career guidance and actionable feedback on their profiles.',
        'Recruiters spend excessive manual hours screening mismatched resumes.',
        'Limited direct connection between emerging talent and industry mentors.',
      ],
    },
    solutions: {
      vi: [
        'AI phân tích nội dung CV tự động, trích xuất kỹ năng và đối chiếu với tiêu chuẩn vị trí tuyển dụng.',
        'Hệ thống gợi ý lộ trình học tập & phát triển sự nghiệp kết hợp yếu tố gamification.',
        'Hub tập trung kết nối đồng bộ dữ liệu tuyển dụng giữa cổng ứng viên và hệ thống HRM doanh nghiệp.',
      ],
      en: [
        'Automated AI resume parsing, skill extraction, and role-fit scoring.',
        'Interactive learning & career path recommendations enhanced with gamification.',
        'Centralized Hub syncing candidate pipelines seamlessly with enterprise HRM systems.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'AI Matching & Phân Tích CV',
          description: 'Chấm điểm mức độ phù hợp và đề xuất cơ hội việc làm chính xác.',
          items: ['Bóc tách CV PDF thông minh', 'Gợi ý việc làm theo năng lực', 'Cảnh báo kỹ năng cần bổ sung'],
        },
        {
          title: 'Cố Vấn & Lộ Trình Nghề Nghiệp',
          description: 'Đồng hành cùng chuyên gia ngành và cẩm nang thực chiến.',
          items: ['Kết nối Mentor 1-1', 'Cẩm nang học & làm việc', 'Lộ trình thăng tiến gamification'],
        },
        {
          title: 'Hub INFINILAB Portal',
          description: 'Điểm truy cập hợp nhất tới các dịch vụ & tiện ích hệ sinh thái.',
          items: ['Quản lý hồ sơ ứng viên đa CV', 'Theo dõi trạng thái ứng tuyển real-time', 'Đồng bộ dữ liệu sang InfiniLab HRM'],
        },
      ],
      en: [
        {
          title: 'AI CV Analysis & Matching',
          description: 'Automated skill matching and accurate job recommendations.',
          items: ['Smart PDF Resume Parsing', 'Skill-Based Role Recommendations', 'Skill Gap Insights'],
        },
        {
          title: 'Mentorship & Career Pathing',
          description: 'Guided career progression backed by industry practitioners.',
          items: ['1-on-1 Industry Mentorship', 'Practical Career Playbooks', 'Gamified Skill Progression'],
        },
        {
          title: 'Hub INFINILAB Portal',
          description: 'Unified portal connecting ecosystem services and hiring workflows.',
          items: ['Multi-Resume Candidate Vault', 'Real-Time Application Tracking', 'Direct HRM Pipeline Sync'],
        },
      ],
    },
    benefits: {
      vi: [
        'Rút ngắn đáng kể thời gian tìm kiếm ứng viên phù hợp cho doanh nghiệp.',
        'Nâng cao chất lượng hồ sơ và tỷ lệ tuyển dụng thành công của ứng viên.',
        'Tạo hệ sinh thái gắn kết bền vững giữa nhân lực trẻ và doanh nghiệp công nghệ.',
      ],
      en: [
        'Dramatically shortens time-to-shortlist for recruiting teams.',
        'Improves candidate readiness and placement success rates.',
        'Builds a continuous bridge between talent networks and tech employers.',
      ],
    },
    tags: ['NaviJob', 'AI Matching', 'Talent Hub', 'Career Path'],
    slideViUrl: 'https://www.canva.com/design/DAG-jvv5a3s/0akG8DsY37qefsxRFJg4NA/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N5KQdbE/ivJmgthqJ4xRyCNmo_gnmA/view',
    liveUrl: 'http://hub.infinilab.asia/',
  },
  {
    id: 3,
    slug: 'smart-healthcare',
    category: 'eduHealth',
    iconName: 'HeartPulse',
    accentColor: '#0EA5E9',
    name: {
      vi: 'Giải Pháp Y Tế Thông Minh (Generative AI in Medicine)',
      en: 'Smart Healthcare Platform (AI Doctor Model)',
    },
    shortTitle: { vi: 'Y tế Thông minh', en: 'Smart Healthcare' },
    tagline: {
      vi: 'Mô hình AI Doctor kết hợp Knowledge Graph, Risk Scoring & LLM phân luồng khám bệnh thông minh',
      en: 'AI Doctor Model Combining Weighted Knowledge Graph, Risk Scoring & LLM Clinical Triage',
    },
    summary: {
      vi: 'Giải pháp Generative AI in Medicine hỗ trợ sàng lọc triệu chứng và phân luồng lâm sàng ban đầu: xây dựng trên cơ sở dữ liệu 20 nhóm bệnh phổ biến, 150 triệu chứng và 30 chỉ số xét nghiệm thực tế, áp dụng chấm điểm nguy cơ (Risk Scoring) kết hợp Knowledge Graph có trọng số và LLM chuẩn hóa bệnh án.',
      en: 'Generative AI in Medicine solution for automated patient intake and clinical triage — built on 20 common diseases, 150 symptoms, and 30 real laboratory indicators using Risk Scoring, Weighted Knowledge Graph retrieval, and LLM medical record synthesis.',
    },
    audience: {
      vi: 'Bệnh viện, Phòng khám đa khoa & Hệ thống Y tế số',
      en: 'Hospitals, Multi-Specialty Clinics & Digital Health Networks',
    },
    challenges: {
      vi: [
        'Bác sĩ phải tổng hợp lượng lớn triệu chứng, bệnh sử rời rạc cho hàng trăm bệnh nhân mỗi ngày dẫn tới quá tải và điểm mù phân luồng.',
        'Dữ liệu lâm sàng, chỉ số sinh tồn và 30 nhóm xét nghiệm phân mảnh, khó đối chiếu nhanh khi tiếp đón ban đầu.',
        'Chẩn đoán phụ thuộc kinh nghiệm cá nhân thiếu công cụ hỗ trợ gợi ý chuyên khoa và mức độ ưu tiên nguy cơ.',
      ],
      en: [
        'Physicians face triage overload synthesizing fragmented symptoms and histories across hundreds of daily consultations.',
        'Vital signs, symptoms, and laboratory test indicators remain fragmented and hard to correlate rapidly.',
        'Experience-only triage lacks systematic risk scoring and specialty routing support.',
      ],
    },
    solutions: {
      vi: [
        'Mô hình Risk Scoring chấm điểm nguy cơ theo 4 mức: An toàn (<2 điểm), Nguy cơ thấp (2–3 điểm), Nguy cơ cao (4–5 điểm) và Chẩn đoán mắc bệnh (>5 điểm).',
        'Weighted Knowledge Graph chuyển hóa logic chẩn đoán y khoa và hồ sơ mẫu thành đồ thị tri thức tự động gán trọng số.',
        'Tích hợp LLM phân tích kết quả truy xuất Knowledge Graph để chuẩn hóa bệnh án, làm nổi bật dấu hiệu nguy hiểm và gợi ý chuyên khoa.',
      ],
      en: [
        '4-tier Risk Scoring Engine (<2 safe, 2–3 low risk, 4–5 high risk, >5 diagnosed) evaluating symptoms and lab indicators.',
        'Weighted Knowledge Graph combining exact patient profile matching with risk-weighted clinical graph traversal.',
        'Hybrid LLM synthesis standardizing structured medical records, flagging critical warning signs, and recommending specialties.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Thu Nhận Triệu Chứng & Chỉ Số Sinh Tồn',
          description: 'Chuẩn hóa dữ liệu đầu vào trước khi bác sĩ thăm khám chuyên sâu.',
          items: ['150 triệu chứng lâm sàng & tiền sử dùng thuốc', '30 chỉ số xét nghiệm thực tế & sinh hiệu', 'Phân luồng Clinical Pathway giảm thời gian chờ'],
        },
        {
          title: 'Knowledge Graph & Risk Scoring',
          description: 'Mô hình hóa tri thức 20 nhóm bệnh phổ biến bằng đồ thị có trọng số.',
          items: ['Chấm điểm 4 cấp độ nguy cơ lâm sàng', 'Tự động học trọng số từ ca bệnh thực tế', 'Đối sánh hồ sơ bệnh nhân tương đồng'],
        },
        {
          title: 'LLM Chuẩn Hóa Bệnh Án & Giải Thích',
          description: 'Biến dữ liệu y khoa phức tạp thành khuyến nghị rõ ràng cho bác sĩ và bệnh nhân.',
          items: ['Tự động tổng hợp hồ sơ bệnh án cấu trúc', 'Cảnh báo dấu hiệu bất thường & mức độ tin cậy', 'Gợi ý chuyên khoa khám phù hợp cho người bệnh'],
        },
      ],
      en: [
        {
          title: 'Clinical Intake & Vitals Profiling',
          description: 'Standardize patient inputs prior to physician consultation.',
          items: ['150 Clinical Symptoms & Medication History', '30 Lab Test Indicators & Vital Signs', 'Clinical Pathway Specialty Triage'],
        },
        {
          title: 'Knowledge Graph & Risk Scoring',
          description: 'Model 20 common disease groups into weighted clinical diagnostic graphs.',
          items: ['4-Tier Risk Scoring (<2 / 2–3 / 4–5 / >5 pts)', 'Automated Relationship Weight Learning', 'Similar Case & Weighted Risk Retrieval'],
        },
        {
          title: 'LLM Record Synthesis & Guidance',
          description: 'Translate graph outputs into structured medical records and plain explanations.',
          items: ['Automated Structured Medical Records', 'Critical Sign & Risk Highlighting', 'Personalized Department Recommendations'],
        },
      ],
    },
    benefits: {
      vi: [
        'Giảm thời gian chờ đợi và nâng cao trải nghiệm hài lòng của người bệnh.',
        'Chuẩn hóa dữ liệu y khoa chính xác, hỗ trợ bác sĩ chẩn đoán nhanh chóng.',
        'Minh bạch hóa quy trình tài chính, vật tư và hiệu suất từng khoa phòng.',
      ],
      en: [
        'Reduces patient wait times and elevates overall care satisfaction.',
        'Standardizes clinical records for faster, safer physician decision-making.',
        'Brings full transparency to billing, medical supplies, and department utilization.',
      ],
    },
    tags: ['Healthcare', 'EMR', 'Smart Hospital', 'Telehealth'],
    slideViUrl: 'https://www.canva.com/design/DAG-jr_ik7U/LbZQ-Cr6WM_ZQ97AUF8jZA/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N7R3y3g/cl3qii284QTc--u64apuOw/view',
  },
  {
    id: 4,
    slug: 'hrm',
    category: 'enterprise',
    iconName: 'Users',
    accentColor: '#0052CC',
    name: {
      vi: 'InfiniLab HRM — Quản Trị Nhân Sự & Tuyển Dụng AI',
      en: 'InfiniLab HRM — Enterprise HR & AI Recruitment',
    },
    shortTitle: { vi: 'InfiniLab HRM', en: 'InfiniLab HRM' },
    tagline: {
      vi: 'Hệ điều hành hợp nhất cho nhân sự: Tuyển dụng AI, Chấm công GPS/Wifi, Tính lương & Đánh giá',
      en: 'Unified Workforce OS: AI Recruitment, Anti-Fraud Attendance, Payroll & Employee Mobile App',
    },
    summary: {
      vi: 'Hệ sinh thái HRM thế hệ mới gồm 4 trụ cột: Backend NestJS Microservices, Slash Admin Executive Console, Phễu Tuyển dụng & Lọc CV AI, và App Di Động Expo React Native cho nhân viên.',
      en: 'Next-gen HRM ecosystem built on 4 pillars: NestJS Microservices core, Slash Admin console, AI CV Screening & Recruitment funnel, and Expo React Native employee mobile app.',
    },
    audience: {
      vi: 'Doanh nghiệp vừa & lớn, Tập đoàn đa chi nhánh',
      en: 'Mid-to-Large Enterprises & Multi-Branch Organizations',
    },
    challenges: {
      vi: [
        'Quy trình tuyển dụng và nhập liệu hồ sơ ứng viên tốn nhiều nhân lực thủ công.',
        'Khó kiểm soát chấm công chính xác tại các văn phòng phân tán hoặc làm việc kết hợp.',
        'Dữ liệu nhân sự, đơn từ nghỉ phép, đánh giá KPI và bảng lương nằm rời rạc.',
      ],
      en: [
        'Manual candidate screening and data entry slows down hiring teams.',
        'Attendance tracking across distributed teams is prone to errors or spoofing.',
        'Employee records, leave requests, KPI tracking, and payroll operate in silos.',
      ],
    },
    solutions: {
      vi: [
        'Tự động chuẩn hóa JD, bóc tách CV PDF/Word và chấm điểm độ phù hợp ứng viên bằng AI.',
        'Chấm công đa hình thức qua App di động tích hợp xác thực GPS geofencing & Wifi BSSID.',
        'Một chạm chuyển ứng viên trúng tuyển thành nhân viên chính thức và quản lý xuyên suốt vòng đời nhân sự.',
      ],
      en: [
        'AI-assisted JD creation, bulk CV vector parsing, and candidate match scoring.',
        'Mobile check-in with anti-spoofing GPS geofencing & corporate Wi-Fi BSSID verification.',
        'One-click onboarding converting hired applicants directly into active employee profiles.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Phễu Tuyển Dụng & Sàng Lọc CV AI 6 Tầng',
          description: 'Đồng bộ 2 chiều với trang tuyển dụng, bóc tách kỹ năng và chấm điểm độ khớp JD.',
          items: ['AI chuẩn hóa JD & đồng bộ vị trí tuyển dụng', 'Sàng lọc & chấm điểm CV hàng loạt tiết kiệm 80% thời gian', 'Ngân hàng câu hỏi thi năng lực & quy trình tuyển dụng đa vòng'],
        },
        {
          title: 'Executive Dashboard & Quản Trị Tổ Chức',
          description: 'Cổng quản trị dành cho Ban giám đốc và HR kiểm soát nhân sự theo thời gian thực.',
          items: ['Sơ đồ tổ chức phân cấp, phòng ban, chức danh & ngày lễ', 'Quản lý hợp đồng, lịch sử bổ nhiệm & phân quyền RBAC', 'Phê duyệt nghỉ phép 1 chạm tức thì không giấy tờ'],
        },
        {
          title: 'App Mobile Nhân Viên (Self-Service)',
          description: 'Đồng bộ thời gian thực trên Expo React Native cho iOS & Android.',
          items: ['Chấm công GPS Geofence & Wifi BSSID chống gian lận', 'Xin nghỉ phép, xem phiếu lương & bảng công tự động', 'Đăng ký suất ăn trưa (Lunch), đặt phòng họp & thiết bị'],
        },
      ],
      en: [
        {
          title: 'AI Recruitment & CV Screening',
          description: 'Two-way careers sync with automated candidate evaluation.',
          items: ['AI JD Standardization & Publishing', 'Bulk CV Parsing & Match Scoring', 'Online Assessment Bank & 360 Candidate View'],
        },
        {
          title: 'Slash Admin Command Center',
          description: 'Real-time executive console for leadership and HR teams.',
          items: ['Interactive Org Chart', 'Contract & Lifecycle Tracking', 'Multi-Level Approval Workflows'],
        },
        {
          title: 'Employee Mobile App (iOS/Android)',
          description: 'Seamless daily experience built on Expo React Native.',
          items: ['GPS Geofence & Wi-Fi BSSID Attendance', 'Leave Requests & Instant Payslips', 'Meeting Room & Meal Booking'],
        },
      ],
    },
    benefits: {
      vi: [
        'Tăng tốc độ sàng lọc CV lên gấp 5 lần và tiết kiệm tới 80% thời gian tuyển dụng.',
        'Đạt độ chính xác chấm công cao với cơ chế chống gian lận GPS/Wifi.',
        'Kiến trúc NestJS + Redis + PostgreSQL chịu tải cao và bảo mật RBAC/2FA chặt chẽ.',
      ],
      en: [
        'Accelerates CV screening up to 5x and cuts manual recruiting workload.',
        'Ensures accurate attendance through GPS geofencing & BSSID anti-fraud checks.',
        'Powered by NestJS, Redis, PostgreSQL, 2FA, and strict RBAC audit trails.',
      ],
    },
    tags: ['HRM', 'AI Recruitment', 'Mobile App', 'Attendance & Payroll'],
    slideViUrl: 'https://www.canva.com/design/DAG-js0nzL4/hKtrtMlODDCZ55UnmW835w/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N4ekF0k/Deur57NzfkdG2kxT5RYx8Q/view',
    internalDetailHref: '/hrm',
  },
  {
    id: 5,
    slug: 'crm',
    category: 'enterprise',
    iconName: 'Handshake',
    accentColor: '#4F46E5',
    name: {
      vi: 'InfiniLab CRM — Quản Lý Khách Hàng 360°',
      en: 'InfiniLab CRM — 360° Customer Relationship Platform',
    },
    shortTitle: { vi: 'InfiniLab CRM', en: 'InfiniLab CRM' },
    tagline: {
      vi: 'Hợp nhất dữ liệu khách hàng, tối ưu phễu bán hàng & chăm sóc tự động đa kênh',
      en: 'Unify Customer Data, Accelerate Sales Pipelines & Automate Multi-Channel Engagement',
    },
    summary: {
      vi: 'Giải pháp CRM chuyên sâu giúp doanh nghiệp nắm trọn chân dung khách hàng 360°, quản lý quy trình khép kín từ Lead → Báo giá → Hợp đồng → Doanh thu và theo dõi KPI kinh doanh tức thì.',
      en: 'Enterprise CRM providing a 360° customer view across the complete commercial lifecycle from Lead capture and Quotations to Contracts and Real-Time Revenue Analytics.',
    },
    audience: {
      vi: 'Đội ngũ Kinh doanh, Marketing & Chăm sóc khách hàng B2B/B2C',
      en: 'B2B/B2C Sales, Marketing & Customer Success Teams',
    },
    challenges: {
      vi: [
        'Dữ liệu khách hàng bị phân mảnh trên file Excel cá nhân và các ứng dụng chat rời rạc.',
        'Khó theo dõi tiến độ từng cơ hội bán hàng (Pipeline) và tỷ lệ chuyển đổi theo nhân viên.',
        'Thất thoát khách hàng tiềm năng do thiếu cơ chế nhắc lịch chăm sóc và hậu mãi tự động.',
      ],
      en: [
        'Customer records scattered across personal spreadsheets and disconnected chat apps.',
        'Lack of real-time visibility into deal stages, conversion rates, and sales forecasts.',
        'Lead drop-off caused by delayed follow-ups and manual post-sale tracking.',
      ],
    },
    solutions: {
      vi: [
        'Hồ sơ khách hàng 360° tập trung toàn bộ lịch sử giao dịch, đầu mối liên hệ và công nợ.',
        'Phễu bán hàng Kanban trực quan hỗ trợ lập báo giá, hợp đồng và xuất hóa đơn nhanh chóng.',
        'Tự động phân bổ Lead, nhắc lịch chăm sóc và đo lường hiệu suất Sales theo thời gian thực.',
      ],
      en: [
        'Unified 360° customer profiles centralizing touchpoints, deals, contracts, and balances.',
        'Visual sales pipelines automating quotations, contract approvals, and order handoffs.',
        'Automated lead routing, follow-up reminders, and live rep/team revenue insights.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Hồ Sơ Khách Hàng 360° & Lead',
          description: 'Lưu trữ toàn diện thông tin doanh nghiệp và cá nhân.',
          items: ['Thu thập Lead đa kênh về 1 đầu mối', 'Tra cứu lịch sử trao đổi & ghi chú', 'Phân loại phân khúc khách hàng thông minh'],
        },
        {
          title: 'Quản Lý Cơ Hội & Hợp Đồng',
          description: 'Chuẩn hóa quy trình chốt đơn từ báo giá đến ghi nhận doanh thu.',
          items: ['Phễu Pipeline kéo-thả theo giai đoạn', 'Tạo báo giá & hợp đồng chuẩn mẫu', 'Theo dõi tiến độ thanh toán & công nợ'],
        },
        {
          title: 'Báo Cáo Doanh Số & Chăm Sóc Tự Động',
          description: 'Cung cấp insight thời gian thực cho ban điều hành kinh doanh.',
          items: ['Dashboard doanh thu theo tuần/tháng/quý', 'Đo lường hiệu suất & hoa hồng Sales', 'Cảnh báo gia hạn hợp đồng & CSKH'],
        },
      ],
      en: [
        {
          title: '360° Customer & Lead Hub',
          description: 'Centralized repository of every account, contact, and interaction.',
          items: ['Omnichannel Lead Capture', 'Complete Interaction Timeline', 'Dynamic Customer Segmentation'],
        },
        {
          title: 'Pipeline, Quotes & Contracts',
          description: 'Standardized sales motion from qualification to revenue recognition.',
          items: ['Visual Stage-by-Stage Pipeline', 'One-Click Quotes & Contract Templates', 'Payment & Receivable Tracking'],
        },
        {
          title: 'Real-Time Revenue Insights',
          description: 'Actionable analytics for sales leaders and executives.',
          items: ['Live Sales Forecasting Dashboards', 'Rep Performance & Quota Tracking', 'Automated Renewal Alerts'],
        },
      ],
    },
    benefits: {
      vi: [
        'Bảo toàn 100% tài sản dữ liệu khách hàng của doanh nghiệp.',
        'Tăng tỷ lệ chốt đơn nhờ quy trình theo sát Lead kịp thời và nhất quán.',
        'Kết nối mượt mà với hệ thống Kế toán & ERP để đồng bộ số liệu doanh thu.',
      ],
      en: [
        'Retains 100% institutional ownership of customer and deal history.',
        'Boosts win rates with structured, timely follow-up workflows.',
        'Integrates smoothly with Accounting & ERP modules for unified revenue reporting.',
      ],
    },
    tags: ['CRM 360', 'Sales Pipeline', 'Lead Management', 'Revenue Analytics'],
    slideViUrl: 'https://www.canva.com/design/DAG-jlV12Vg/JJeL08HYY9vNboM-2KMvdQ/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N-7iUnc/RrR3yaMXAslI_8yakqD28Q/view',
  },
  {
    id: 6,
    slug: 'digital-twin',
    category: 'smartCity',
    iconName: 'Boxes',
    accentColor: '#0284C7',
    name: {
      vi: 'Digital Twin — Nền Tảng Bản Sao Số',
      en: 'Digital Twin — Real-Time 3D Twin Platform',
    },
    shortTitle: { vi: 'Digital Twin', en: 'Digital Twin' },
    tagline: {
      vi: 'Bản sao số 3D cho Tòa nhà, Nhà máy & Đô thị thông minh tích hợp IoT, SCADA, BMS & AI CCTV',
      en: '3D Digital Twin for Smart Buildings, Factories & Cities with IoT, SCADA, BMS & AI CCTV',
    },
    summary: {
      vi: 'Nền tảng tái tạo thực thể vật lý trên không gian số 3D từ bản vẽ AutoCAD, mô hình BIM (.ifc) hoặc dữ liệu Drone; tích hợp Gateway IoT, SCADA, BMS, camera CCTV RTSP AI, bản đồ nhiệt Heatmap và điều hướng thoát hiểm PCCC thời gian thực.',
      en: 'Digital Twin platform built from AutoCAD drawings, BIM (.ifc) models, or Drone scans — unifying IoT gateways, SCADA, BMS heatmaps/lighting, AI CCTV RTSP streams, environmental telemetry, and fire evacuation scenarios.',
    },
    audience: {
      vi: 'Tòa nhà thông minh, Nhà máy sản xuất, Khu công nghiệp & Đô thị thông minh',
      en: 'Smart Buildings, Smart Factories, Industrial Parks & Smart Cities',
    },
    challenges: {
      vi: [
        'Hệ thống cảm biến IoT, SCADA, BMS và camera an ninh vận hành rời rạc, thiếu góc nhìn không gian tổng thể.',
        'Khó phát hiện nhanh xâm nhập trái phép, lỗi máy móc hay điểm nóng nhiệt độ trên nhiều tầng thiết bị.',
        'Thiếu công cụ dự báo tiêu thụ năng lượng, lịch bảo trì và giả lập kịch bản điều hành "what-if".',
      ],
      en: [
        'IoT sensors, SCADA, BMS, and CCTV streams sit siloed without unified 3D spatial visibility.',
        'Slow localization of intrusions, machine faults, or HVAC anomalies across multi-floor sites.',
        'Lack of predictive energy/maintenance forecasting and automated what-if control scenarios.',
      ],
    },
    solutions: {
      vi: [
        'Tích hợp trực tiếp cảm biến IoT, Gateway, SCADA và BMS (heatmap nhiệt độ, chiếu sáng dimming theo tầng/phòng/circuit).',
        'Nhúng luồng CCTV RTSP trực tiếp trên mô hình 3D kèm AI nhận diện xâm nhập, khuôn mặt, phương tiện và biển số xe.',
        'Tự động cảm nhận (Sensing) – Dự báo ML/Big Data (Prediction) – Điều chỉnh tự động & Điều khiển từ xa.',
      ],
      en: [
        'Direct integration with IoT Gateways, SCADA, and BMS (3D floor heatmaps & circuit dimming).',
        'Live RTSP CCTV feeds embedded in 3D with AI intrusion, facial, vehicle, and LPR detection.',
        'Closed-loop Automatic Sensing, ML Prediction (OEE/maintenance/emissions), Adjustment & Remote Control.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Tích Hợp IoT, SCADA, BMS & Môi Trường',
          description: 'Đồng bộ tức thời cảm biến, heatmap HVAC, chiếu sáng và quan trắc không khí.',
          items: ['Bản đồ nhiệt 3D & điều khiển nhiệt độ theo tầng/phòng', 'Bật tắt & dimming chiếu sáng theo kịch bản tự động', 'Mô phỏng luồng dữ liệu quan trắc môi trường & cảnh báo'],
        },
        {
          title: 'CCTV AI & An Toàn PCCC Thông Minh',
          description: 'Giám sát an ninh và điều hướng sự cố trực tiếp trên mô hình số.',
          items: ['Xem CCTV RTSP live trên 3D & nhận diện khuôn mặt/biển số', 'Tích hợp lộ trình thoát hiểm trong/ngoài nhà khi cháy nổ', 'Phát hiện xâm nhập & bất thường "what-if" tự động'],
        },
        {
          title: 'Dự Báo AI & Triển Khai BIM / Drone',
          description: 'Khởi tạo nhanh mô hình 3D và tối ưu hiệu suất OEE, năng lượng.',
          items: ['Dựng bản sao số từ AutoCAD, BIM (.ifc) hoặc bay Drone', 'Machine Learning dự báo sản lượng tiêu thụ & lịch bảo trì', 'Dashboard báo cáo định kỳ & điều khiển vận hành từ xa'],
        },
      ],
      en: [
        {
          title: 'IoT, SCADA, BMS & Environment',
          description: 'Live binding of sensors, HVAC thermal heatmaps, lighting, and environmental metrics.',
          items: ['3D Floor/Zone Thermal Heatmaps & Control', 'Automated Circuit Lighting & Dimming Scenarios', 'Environmental Sensor Flow Simulation & Alerts'],
        },
        {
          title: 'AI CCTV & Automated Fire Safety',
          description: 'Unified 3D security monitoring and automated emergency evacuation guidance.',
          items: ['RTSP CCTV in 3D with Face, Vehicle & LPR AI', 'Indoor/Outdoor Fire Evacuation Routing', 'What-If Intrusion & Machinery Fault Detection'],
        },
        {
          title: 'ML Prediction & BIM / Drone Ingestion',
          description: 'Rapid 3D reconstruction paired with predictive maintenance analytics.',
          items: ['Build from AutoCAD, BIM (.ifc) or Drone Scans', 'ML Forecasting for Output, Maintenance & Emissions', 'Remote Operations Control & Periodic Reporting'],
        },
      ],
    },
    benefits: {
      vi: [
        'Giám sát toàn bộ hiện trường tại trung tâm điều hành mà không cần đi kiểm tra thủ công.',
        'Phát hiện sớm sự cố kỹ thuật, giảm thiểu thời gian dừng máy ngoài kế hoạch.',
        'Tối ưu hóa chi phí vận hành, điện năng và công tác bảo trì tài sản.',
      ],
      en: [
        'Provides remote command-center visibility without manual site walkthroughs.',
        'Detects anomalies early to minimize unplanned operational downtime.',
        'Lowers energy waste and extends critical infrastructure lifecycle.',
      ],
    },
    tags: ['Digital Twin', '3D Visualization', 'IoT Telemetry', 'Smart Factory'],
    slideViUrl: 'https://www.canva.com/design/DAG-jvgoTUI/R-s4IN8S2F568T_QteOTRw/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N_D_4R0/V-PfR1SZyfeqsqBmqQkXRA/view',
  },
  {
    id: 7,
    slug: 'agri-env-management',
    category: 'smartCity',
    iconName: 'Sprout',
    accentColor: '#16A34A',
    name: {
      vi: 'Ứng Dụng UAV – GIS – AI Quản Lý Nông Nghiệp & Môi Trường',
      en: 'UAV – GIS – AI Agriculture & Environmental Management',
    },
    shortTitle: { vi: 'Nông nghiệp & Môi trường', en: 'Agri & Environment' },
    tagline: {
      vi: 'Kết hợp Drone/UAV đa phổ, Bản đồ GIS 2D/3D & AI giám sát vùng trồng, cháy rừng, sạt lở 24/7',
      en: 'Precision Farming & 24/7 Environmental Monitoring Powered by Drone/UAV, 2D/3D GIS & Deep Learning',
    },
    summary: {
      vi: 'Giải pháp tích hợp tự động ảnh UAV (RGB, NDVI đa phổ, Thermal nhiệt, LiDAR) lên nền GIS đa lớp và phân tích bằng AI: giúp giám sát sức khỏe cây trồng, tiết kiệm 20–40% phân bón/nước tưới, phát hiện sớm cháy rừng, ô nhiễm nước, nguy cơ sạt lở và cấp QR truy xuất nguồn gốc nông sản.',
      en: 'Automated integration of UAV imagery (RGB, multispectral NDVI, thermal, LiDAR) onto 2D/3D GIS layers with AI analytics — monitoring crop health, cutting fertilizer/water costs by 20–40%, detecting wildfires/water pollution, forecasting landslides, and enabling QR traceability.',
    },
    audience: {
      vi: 'Sở/Ban ngành Nông nghiệp & Môi trường, Hợp tác xã, Trang trại & Doanh nghiệp Nông lâm',
      en: 'Agri-Env Authorities, Cooperatives & Precision Agribusinesses',
    },
    challenges: {
      vi: [
        'Khảo sát thủ công trên diện rộng mất nhiều thời gian, chi phí cao và dữ liệu thiếu tính liên tục.',
        'Khó phát hiện sớm sâu bệnh diện rộng, thiếu dinh dưỡng hoặc điểm cháy rừng/sạt lở từ xa.',
        'Nhật ký canh tác rời rạc làm giảm giá trị nông sản và khả năng minh bạch nguồn gốc xuất khẩu.',
      ],
      en: [
        'Manual field surveys over vast agricultural and forest regions are costly and slow to update.',
        'Early crop diseases, wildfire hotspots, water pollution, and landslide risks go unnoticed.',
        'Fragmented farming logs limit export traceability and regional data sharing.',
      ],
    },
    solutions: {
      vi: [
        'Tự động chồng lớp ảnh UAV lên bản đồ GIS (cập nhật 5–10 phút, độ chính xác 95%) và so sánh biến động theo chuỗi thời gian.',
        'AI phân tích chỉ số thực vật NDVI, đếm mật độ cây, dự báo sản lượng mùa vụ và cảnh báo sâu bệnh/cháy rừng/xả thải tức thì.',
        'Dashboard điều hành trung tâm 24/7 (100+ chỉ số đồng thời, phản hồi <5 phút) kèm mã QR minh bạch toàn bộ hồ sơ vùng trồng.',
      ],
      en: [
        'Automated UAV-to-GIS overlay (5–10 min refresh, 95% accuracy) with time-series change detection.',
        'AI Deep Learning for NDVI crop health, tree counting, yield prediction, and thermal wildfire detection.',
        '24/7 Command Dashboard tracking 100+ metrics with <5 min alert latency and QR supply chain traceability.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'AI Cho Nông Nghiệp Chính Xác',
          description: 'Phân tích ảnh RGB & đa phổ giúp tối ưu năng suất và chi phí đầu vào.',
          items: ['Phân tích NDVI, thổ nhưỡng (pH, độ ẩm) & bản đồ dinh dưỡng', 'Tự động đếm cây, phát hiện sâu bệnh & dự báo sản lượng', 'Giảm 20–40% chi phí phân bón, nước tưới & gắn QR truy xuất'],
        },
        {
          title: 'AI Giám Sát Môi Trường & Thiên Tai 24/7',
          description: 'Camera nhiệt, vệ tinh và LiDAR cảnh báo sớm điểm nóng rủi ro.',
          items: ['Bay tuần tra UAV phát hiện điểm cháy rừng & khói thời gian thực', 'Phân tích DEM/LiDAR độ dốc & lượng mưa dự đoán điểm sạt lở', 'Giám sát biến động rừng, chất lượng nước mặt & xả thải công nghiệp'],
        },
        {
          title: 'GIS Đa Lớp & Dashboard Điều Hành Trung Tâm',
          description: 'Trực quan hóa 2D/3D thời gian thực, giảm 40–60% chi phí khảo sát.',
          items: ['Bản đồ vùng trồng, lô thửa & mạng lưới kênh mương tưới tiêu', 'Hệ thống cảnh báo đa cấp Xanh/Vàng/Đỏ trên Web & Mobile', 'Báo cáo tự động liên cấp & nền tảng xây dựng Digital Twin địa phương'],
        },
      ],
      en: [
        {
          title: 'AI for Precision Agriculture',
          description: 'RGB & multispectral NDVI analytics optimizing yield and reducing inputs.',
          items: ['NDVI Health, Soil Telemetry & Nutrition Prescription Maps', 'Automated Tree Counting, Pest Alerts & Yield Forecasting', '20–40% Input Cost Savings & QR Farm Traceability'],
        },
        {
          title: '24/7 Environmental & Hazard AI',
          description: 'Thermal UAV patrols, satellite diffing, and DEM/LiDAR risk analysis.',
          items: ['Real-Time Thermal Wildfire Hotspot Detection', 'DEM/LiDAR Terrain Slope & Landslide Risk Forecasting', 'Forest Cover Change, Water Quality & Industrial Discharge Tracking'],
        },
        {
          title: 'Multi-Layer GIS & Central Dashboard',
          description: '2D/3D spatial command center cutting survey costs by 40–60% with 90% higher accuracy.',
          items: ['Parcel, Crop Zone & Irrigation Canal Layers', 'Red/Yellow/Green Multi-Level Alerts (<5 min)', 'Automated Cross-Agency Reporting & Digital Twin Ready'],
        },
      ],
    },
    benefits: {
      vi: [
        'Chủ động ứng phó biến đổi thời tiết, sâu bệnh và rủi ro môi trường.',
        'Nâng cao giá trị nông sản nhờ minh bạch nguồn gốc phục vụ xuất khẩu.',
        'Hỗ trợ cơ quan quản lý nắm bắt tức thời bức tranh tài nguyên toàn địa bàn.',
      ],
      en: [
        'Enables rapid response to weather shifts, pests, and environmental anomalies.',
        'Increases export readiness through verifiable digital traceability.',
        'Equips agencies with live visibility over regional agricultural assets.',
      ],
    },
    tags: ['Smart Agriculture', 'Environmental IoT', 'GIS Mapping', 'Traceability'],
    slideViUrl: 'https://www.canva.com/design/DAG_N-SScyI/Qkg--ceUxjA8o1i8qZVJ1w/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N8yqaDA/n_8sPDbkGMGhEHS_GNVtiQ/view',
  },
  {
    id: 8,
    slug: 'smart-port-gis',
    category: 'smartCity',
    iconName: 'Anchor',
    accentColor: '#0369A1',
    name: {
      vi: 'Bản Đồ Số Giám Sát Cảng Biển (Maps BIM & IoT)',
      en: 'Smart Port Digital Map, BIM & IoT Monitoring',
    },
    shortTitle: { vi: 'Bản đồ số Cảng biển', en: 'Smart Port GIS' },
    tagline: {
      vi: 'Giám sát 16 cảng sâu, 6 cảng cạn, 5 kho bãi kết hợp Hải đồ Việt Nam, BIM 3D, DEM, VR360 & IoT',
      en: 'GIS & 3D BIM Command Platform Covering 16 Deep-Sea Ports, 6 Dry Ports, 5 Depots, AIS & Offshore IoT',
    },
    summary: {
      vi: 'Hệ thống Bản đồ số điều hành cảng biển quy mô lớn (triển khai mô hình Tân Cảng Sài Gòn): tích hợp Hải đồ Việt Nam, bản đồ vệ tinh, dữ liệu 3D BIM/DEM/UAV, ảnh 360°, camera CCTV, AIS tàu biển, IoT ngoài khơi, giám sát an ninh mạng và điều hành văn bản thời gian thực.',
      en: 'Enterprise maritime GIS & Digital Twin system tracking 16 deep-sea ports, 6 ICD dry ports, and 5 depots — uniting Vietnam nautical charts, 3D BIM/DEM/UAV models, VR360, live AIS vessels, offshore IoT telemetry, cybersecurity monitoring, and logistics dispatch.',
    },
    audience: {
      vi: 'Tổng công ty Cảng biển, Cảng vụ Hàng hải, Cảng cạn ICD & Kho bãi Logistics',
      en: 'Port Corporations, Maritime Authorities, ICD Dry Ports & Logistics Depots',
    },
    challenges: {
      vi: [
        'Quản lý đồng thời 16 cảng nước sâu, 6 cảng cạn và 5 kho bãi phân tán gây khó khăn trong điều hành tập trung.',
        'Thiếu bản đồ tích hợp xuyên suốt từ Hải đồ luồng lạch biển đến mô hình 3D tài sản nội bộ và vận tải logistics.',
        'Cần giám sát cảnh báo tức thì về thiên tai, an ninh khu vực, PCCC, an toàn hàng hải và an ninh mạng.',
      ],
      en: [
        'Coordinating 16 deep-sea terminals, 6 inland dry ports, and 5 depots in silos limits executive visibility.',
        'Lack of a unified spatial view connecting nautical charts, satellite maps, 3D BIM assets, and logistics.',
        'Need for real-time offshore IoT hazard alerts, fire/security monitoring, and cyber threat tracking.',
      ],
    },
    solutions: {
      vi: [
        'Bản đồ số GIS đa tầng quản lý toàn bộ cảng biển, cảng cạn ICD, kho bãi, tàu biển AIS và luồng vận tải.',
        'Hệ thống dữ liệu 3D kết hợp BIM, Mô hình số độ cao (DEM), UAV/Flycam và tham quan hiện trường 360°.',
        'Tích hợp quan trắc IoT ngoài khơi, dự báo khí hậu, biểu đồ dữ liệu quan trắc, CCTV và bản đồ an ninh mạng.',
      ],
      en: [
        'Multi-layer GIS tracking deep-sea berths, ICD dry ports, depots, live vessel AIS, and logistics fleets.',
        '3D Spatial Data engine combining BIM asset objects, DEM terrain models, UAV scans, and 360° views.',
        'Offshore IoT hazard warnings, climate forecasts, real-time telemetry charts, CCTV, and cyber monitoring.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Bản Đồ Giám Sát Cảng Sâu, Cảng Cạn & Tàu AIS',
          description: 'Trực quan hóa toàn cảnh từ Hải đồ Việt Nam đến chi tiết từng Depot/Cầu bến.',
          items: ['Giám sát 16 cảng sâu, 6 cảng cạn & 5 kho bãi', 'Gắn ảnh vệ tinh, định vị tàu AIS & tuyến vận tải logistics', 'Thống kê sản lượng TEU, công suất & doanh thu theo vùng'],
        },
        {
          title: 'Hệ Thống Dữ Liệu 3D BIM, DEM & VR360',
          description: 'Quản lý đối tượng tài sản hạ tầng trên nền tảng không gian 3 chiều.',
          items: ['Mô hình số độ cao (DEM) & dữ liệu UAV/Flycam', 'Quản lý đối tượng vật liệu chi tiết trên 3D BIM', 'Hình ảnh toàn cảnh 360 độ hiện trường cảng'],
        },
        {
          title: 'Cảnh Báo IoT, An Ninh Mạng & Điều Hành',
          description: 'Giám sát an toàn đa lớp, quan trắc trực tuyến và điều hành tác nghiệp.',
          items: ['IoT quan trắc ngoài khơi, dự báo khí hậu & hệ thống CCTV', 'Bản đồ giám sát an ninh mạng & điều hành văn bản đến/đi', 'Bảng & biểu đồ dữ liệu quan trắc trực tuyến (CSV/Excel export)'],
        },
      ],
      en: [
        {
          title: 'Deep-Sea, Dry Port & AIS GIS Map',
          description: 'Full spatial visibility from Vietnam Nautical Charts down to individual depot details.',
          items: ['16 Deep-Sea Ports, 6 Dry Ports & 5 Warehouses', 'Satellite Imagery, Vessel AIS & Logistics Tracking', 'Regional TEU Output & Revenue KPIs'],
        },
        {
          title: '3D BIM, DEM & VR360 Asset Engine',
          description: 'Inspect and manage physical port structures in interactive 3D space.',
          items: ['Digital Elevation Model (DEM) & UAV Reconstruction', 'BIM Object & Material Hierarchy Inspector', '360° Panoramic Facility Walkthroughs'],
        },
        {
          title: 'IoT Telemetry, Cyber & Dispatch Hub',
          description: '24/7 operational safety, sensor analytics, and executive document oversight.',
          items: ['Offshore IoT Warnings, Climate Forecasts & CCTV', 'Cybersecurity Threat Map & Document Dispatch Overlay', 'Live Telemetry Charts & Filterable Sensor Tables'],
        },
      ],
    },
    benefits: {
      vi: [
        'Tăng công suất khai thác cầu bến và giảm thời gian chờ của tàu & xe tải.',
        'Nâng cao an toàn hàng hải nhờ giám sát tập trung 24/7 trên bản đồ số.',
        'Hỗ trợ ban lãnh đạo ra quyết định điều độ dựa trên dữ liệu trực quan.',
      ],
      en: [
        'Increases berth throughput while reducing vessel and drayage turnaround times.',
        'Strengthens maritime safety with 24/7 centralized spatial oversight.',
        'Empowers dispatchers and executives with real-time visual operational data.',
      ],
    },
    tags: ['Smart Port', 'GIS Map', 'Maritime AIS', 'Container Logistics'],
    slideViUrl: 'https://www.canva.com/design/DAG_N7cJN5s/sDz7S-mEqyTwrXTvoFILoQ/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N8YxzF4/Y4Uo7SfIdACVZI_uidYo3w/view',
  },
  {
    id: 9,
    slug: 'supply-chain-platform',
    category: 'enterprise',
    iconName: 'Truck',
    accentColor: '#2563EB',
    name: {
      vi: 'Nền Tảng Quản Lý Chuỗi Cung Ứng',
      en: 'Supply Chain & Logistics Management Platform',
    },
    shortTitle: { vi: 'Quản lý Chuỗi cung ứng', en: 'Supply Chain' },
    tagline: {
      vi: 'Số hóa chuỗi cung ứng đầu cuối: Kho vận WMS, Điều phối vận tải TMS & Dự báo nhu cầu',
      en: 'End-to-End Supply Chain Visibility: Smart WMS, Fleet Dispatch TMS & Demand Forecasting',
    },
    summary: {
      vi: 'Giải pháp quản trị chuỗi cung ứng toàn diện kết nối nhà cung cấp, kho trung tâm, đội xe vận tải và điểm phân phối — giúp giảm tồn kho dư thừa và tối ưu chi phí giao nhận.',
      en: 'Comprehensive supply chain platform connecting suppliers, warehouses, transport fleets, and distribution hubs — cutting stockouts and optimizing delivery unit costs.',
    },
    audience: {
      vi: 'Doanh nghiệp Sản xuất, Phân phối FMCG, Bán lẻ & Logistics 3PL',
      en: 'Manufacturers, Distributors, Retail Chains & 3PL Logistics',
    },
    challenges: {
      vi: [
        'Thiếu liên thông giữa tồn kho thực tế, đơn đặt hàng nhà cung cấp và tiến độ giao vận.',
        'Lộ trình giao hàng phân bổ thủ công gây lãng phí nhiên liệu và trễ hẹn khách hàng.',
        'Khó dự báo nhu cầu nhập hàng dẫn đến tình trạng đứt gãy hoặc tồn kho quá cao.',
      ],
      en: [
        'Disconnected inventory levels, supplier purchase orders, and delivery execution.',
        'Manual route planning increases fuel expenses and missed delivery windows.',
        'Poor demand visibility causes either stockouts or costly overstocking.',
      ],
    },
    solutions: {
      vi: [
        'Quản lý kho thông minh (WMS) theo lô, mã vạch/QR và quy tắc FIFO/FEFO chính xác.',
        'Hệ thống điều phối vận tải (TMS) gợi ý ghép đơn, tối ưu tuyến đường và theo dõi GPS.',
        'Cảnh báo tồn kho tối thiểu và phân tích nhu cầu phục vụ kế hoạch cung ứng.',
      ],
      en: [
        'Smart Warehouse Management (WMS) supporting lot/QR tracking and FIFO/FEFO rules.',
        'Transport Management System (TMS) with AI route optimization and live GPS tracking.',
        'Automated reorder thresholds and predictive demand analytics.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Quản Lý Kho Vận (WMS)',
          description: 'Kiểm soát chặt chẽ nhập – xuất – tồn và vị trí kệ kho.',
          items: ['Quét mã vạch / QR kiểm kê nhanh', 'Quản lý theo lô & hạn sử dụng', 'Tồn kho đa chi nhánh real-time'],
        },
        {
          title: 'Điều Phối Vận Tải & Đội Xe (TMS)',
          description: 'Tối ưu hành trình giao nhận và giám sát trạng thái đơn hàng.',
          items: ['Tối ưu hóa lộ trình giao hàng', 'Định vị GPS đội xe thời gian thực', 'Xác nhận giao hàng điện tử (ePOD)'],
        },
        {
          title: 'Quản Trị Nhà Cung Cấp & Dự Báo',
          description: 'Đồng bộ đặt hàng (PO) và đánh giá hiệu suất cung ứng.',
          items: ['Cổng tương tác nhà cung cấp', 'Dự báo nhu cầu bổ sung hàng', 'Báo cáo SLA & chi phí logistics'],
        },
      ],
      en: [
        {
          title: 'Warehouse Management (WMS)',
          description: 'Accurate inbound, outbound, bin location, and stock control.',
          items: ['Barcode / QR Rapid Stocktaking', 'Batch & Expiry (FEFO) Control', 'Real-Time Multi-Warehouse Inventory'],
        },
        {
          title: 'Transport & Fleet Dispatch (TMS)',
          description: 'Optimize multi-stop routing and live shipment visibility.',
          items: ['AI Route & Load Optimization', 'Real-Time Fleet GPS Tracking', 'Electronic Proof of Delivery (ePOD)'],
        },
        {
          title: 'Supplier Portal & Forecasting',
          description: 'Coordinate procurement orders and vendor SLAs seamlessly.',
          items: ['Automated Purchase Order Flows', 'Demand & Replenishment Analytics', 'Logistics Cost & SLA Dashboards'],
        },
      ],
    },
    benefits: {
      vi: [
        'Giảm thiểu chi phí vận hành kho bãi và tối ưu quãng đường vận chuyển.',
        'Nâng cao tỷ lệ giao hàng đúng hẹn và độ chính xác tồn kho.',
        'Theo dõi xuyên suốt hành trình hàng hóa từ nhà cung cấp tới điểm bán.',
      ],
      en: [
        'Lowers warehouse carrying costs and reduces transport mileage.',
        'Improves on-time-in-full (OTIF) delivery rates and stock accuracy.',
        'Delivers full end-to-end traceability from supplier to retail shelf.',
      ],
    },
    tags: ['Supply Chain', 'WMS', 'TMS', 'Logistics Optimization'],
    slideViUrl: 'https://www.canva.com/design/DAG_NyP-5fE/7MLi0VUKBurnHlANpfnKeg/view',
    slideEnUrl: 'https://www.canva.com/design/DAG_N_oB5js/u4hpCUzp4FtV-yGITd1hMQ/view',
  },
  {
    id: 10,
    slug: 'inb-smartedu',
    category: 'eduHealth',
    iconName: 'School',
    accentColor: '#4338CA',
    name: {
      vi: 'INB-SmartEdu — Hệ Sinh Thái Giáo Dục Thông Minh',
      en: 'INB-SmartEdu — AI Adaptive Education Ecosystem',
    },
    shortTitle: { vi: 'INB-SmartEdu', en: 'INB-SmartEdu' },
    tagline: {
      vi: 'Học tập thích ứng BKT & IRT trên Sơ đồ Tri thức, Gia sư đa phương thức & Trợ lý Giáo viên Hybrid LLM',
      en: 'BKT & IRT Adaptive Learning on Knowledge Graphs, Multimodal AI Tutor & Edge-Ready Teacher Copilot',
    },
    summary: {
      vi: 'Hệ sinh thái giáo dục AI toàn diện: áp dụng Bayesian Knowledge Tracing (BKT), Item Response Theory (IRT) và Sơ đồ Tri thức (Knowledge Graph) để cá nhân hóa lộ trình học sinh; tích hợp Gia sư ảo nhận diện chữ viết tay OCR + Voice + phương pháp Socratic, Trợ lý Giáo viên (PhoGPT-7B-Instruct) và Cổng Phụ huynh chống ảo giác RAG.',
      en: 'Comprehensive AI education ecosystem combining BKT, IRT, and Vietnam Education Knowledge Graphs for adaptive learning — paired with a multimodal AI Tutor (handwriting OCR, voice & Socratic guidance), Teacher Copilot (PhoGPT-7B), and human-in-the-loop Parent Hub.',
    },
    audience: {
      vi: 'Hệ thống trường phổ thông (Phố, Quê, Bản), Sở/Phòng GD&ĐT & Tổ chức giáo dục',
      en: 'K-12 Schools, Multi-Region Campuses & Education Authorities',
    },
    challenges: {
      vi: [
        'Điểm nghẽn trong số hóa tài liệu và mô hình học trực tuyến một chiều thiếu tương tác cá nhân hóa.',
        'Giáo viên tốn nhiều giờ soạn giáo án, làm báo cáo nhận xét định kỳ thay vì tập trung vào chuyên môn.',
        'Phụ huynh khó theo dõi sát sao và cần xử lý kịp thời các tin nhắn nhạy cảm liên quan tới an toàn học đường.',
      ],
      en: [
        'One-way digital learning lacks individualized pacing aligned with each student mastery state.',
        'Teachers spend excessive hours drafting lesson plans and student feedback reports.',
        'Parents need reliable updates while schools require priority routing for sensitive safety alerts.',
      ],
    },
    solutions: {
      vi: [
        'Thuật toán BKT & IRT kết hợp Thang Bloom và Knowledge Graph cập nhật xác suất hiểu bài theo thời gian thực.',
        'Gia sư ảo đa phương thức hỗ trợ OCR bài giải viết tay, tương tác giọng nói tự nhiên và gợi mở theo phương pháp Socratic.',
        'Hạ tầng Hybrid Language Model & Edge Computing tại điểm trường (lượng tử hóa trên Edge Server & màn hình tương tác).',
      ],
      en: [
        'BKT + IRT models paired with Bloom Taxonomy and Knowledge Graphs updating mastery probabilities continuously.',
        'Multimodal AI Tutor supporting handwritten OCR checking, voice dialogue, and Socratic step-by-step hints.',
        'Hybrid Vietnamese LLM architecture deployable on Tier-3 Cloud or school Edge Servers & Interactive Flat Panels.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Học Tập Thích Ứng & Gia Sư Đa Phương Thức',
          description: 'Cá nhân hóa từng bài học theo năng lực thực tế với BKT, IRT & Socratic.',
          items: ['Sơ đồ Tri thức (Knowledge Graph) & Thang Bloom', 'Nhận diện chữ viết tay (OCR) & kiểm tra bài làm', 'Tương tác giọng nói & gợi mở tư duy thay vì đưa đáp án'],
        },
        {
          title: 'Phân Hệ Trợ Lý Giáo Viên (Module TAA)',
          description: 'Giảm 50% thời gian hành chính bằng LLM fine-tune chuyên sâu tiếng Việt.',
          items: ['Soạn thảo giáo án thông minh (PhoGPT-7B-Instruct)', 'Tổng hợp điểm số, chuyên cần viết nhận xét tự động', 'Heatmap phân tích dữ liệu học tập theo lớp & cá nhân'],
        },
        {
          title: 'Phân Hệ Kết Nối Phụ Huynh & Edge Hạ Tầng',
          description: 'Chatbot RAG không ảo giác kèm kiểm soát an toàn con người (Human-in-the-loop).',
          items: ['Nhận diện & ưu tiên tin nhắn nhạy cảm chuyển GVCN/Ban giám hiệu', 'Gợi ý hoạt động đồng hành tại nhà theo tiến độ tuần', 'Triển khai an toàn Cloud cấp độ 3 hoặc Edge Server tại trường'],
        },
      ],
      en: [
        {
          title: 'Adaptive Learning & Multimodal Tutor',
          description: 'Personalized pathways powered by BKT, IRT, Knowledge Graphs & Socratic AI.',
          items: ['Vietnam Knowledge Graph & Bloom Progression', 'Handwritten Math/Work OCR Verification', 'Natural Voice Interaction & Socratic Hints'],
        },
        {
          title: 'Teacher AI Assistant (Module TAA)',
          description: 'Cut 50% administrative effort with Vietnamese fine-tuned LLMs.',
          items: ['Instruction-Tuned Lesson Planning (PhoGPT-7B)', 'Automated Student Progress & Feedback Drafting', 'Class Heatmap & Weekly Growth Reports'],
        },
        {
          title: 'Parent Hub & Edge Deployment',
          description: 'Zero-hallucination RAG support with human-in-the-loop safety escalation.',
          items: ['Sensitive Message Keyword Detection & Priority Escalation', 'Tier-3 Cloud Private Deployment or School Edge Server', 'Interactive Flat Panel Classroom Integration'],
        },
      ],
    },
    benefits: {
      vi: [
        'Giảm tải công việc hành chính giấy tờ cho ban giám hiệu và giáo viên.',
        'Gắn kết chặt chẽ giữa gia đình và nhà trường trong quá trình đồng hành cùng học sinh.',
        'Hình thành kho dữ liệu giáo dục tập trung, sẵn sàng mở rộng quy mô trường/hệ thống.',
      ],
      en: [
        'Cuts administrative paperwork for principals and teaching staff.',
        'Strengthens family-school collaboration around student outcomes.',
        'Builds a scalable, unified campus data foundation.',
      ],
    },
    tags: ['SmartEdu', 'EdTech', 'School Management', 'Parent Portal'],
    slideViUrl: 'https://www.canva.com/design/DAG_N-KcQXk/vyQeaREAuci-3ZIrii63Ng/view',
  },
  {
    id: 11,
    slug: 'erp',
    category: 'enterprise',
    iconName: 'Layers',
    accentColor: '#0052CC',
    name: {
      vi: 'InfiniLab ERP — Nền Tảng Quản Trị Doanh Nghiệp All-in-One',
      en: 'InfiniLab ERP — All-in-One Enterprise Resource Planning',
    },
    shortTitle: { vi: 'ERP Doanh nghiệp', en: 'Enterprise ERP' },
    tagline: {
      vi: 'Hợp nhất 4 trụ cột cốt lõi: Tài chính – Bán hàng – Nhân sự – Điều hành tích hợp AI',
      en: 'Unifying Finance, Sales, HR & Operations with Embedded AI Assistant',
    },
    summary: {
      vi: 'Nền tảng ERP "Single Source of Truth" loại bỏ tình trạng dùng nhiều phần mềm rời rạc giữa Kế toán, Sales và HR; cập nhật báo cáo tài chính tức thì, tuân thủ chuẩn Thuế/BHXH Việt Nam và tích hợp AI Assistant.',
      en: 'A single source of truth replacing disconnected Accounting, Sales, and HR software — delivering real-time financial visibility, local Tax/Payroll compliance, and an embedded AI Assistant.',
    },
    audience: {
      vi: 'Doanh nghiệp đang tăng trưởng, Tập đoàn đa công ty thành viên',
      en: 'Growing Enterprises & Multi-Entity Corporations',
    },
    challenges: {
      vi: [
        'Quản lý thủ công tốn nhiều chi phí giấy tờ và nhân lực nhập liệu lặp lại.',
        'Các phòng ban Sales, Kế toán, HR sử dụng phần mềm tách biệt không liên thông số liệu.',
        'Ban điều hành khó kiểm soát dòng tiền thực tế, công nợ và hiệu suất nhân viên tức thời.',
      ],
      en: [
        'Manual paperwork and duplicate data entry drive up operational overhead.',
        'Sales, Accounting, and HR departments run on disconnected tools.',
        'Leadership lacks real-time visibility into cash flow, receivables, and workforce ROI.',
      ],
    },
    solutions: {
      vi: [
        'Tập trung hóa toàn bộ dữ liệu trên 1 nền tảng duy nhất với 4 trụ cột đồng bộ tự động.',
        'Quy trình phê duyệt số minh bạch từ Báo giá → Hợp đồng → Đơn hàng → Xuất kho → Doanh thu.',
        'Tích hợp AI hỗ trợ tóm tắt trao đổi, tra cứu tri thức nội bộ và hỗ trợ ra quyết định.',
      ],
      en: [
        'Single unified data platform connecting Finance, Sales, HR, and Operations automatically.',
        'Transparent approval workflows from Quote → Contract → Order → Inventory → Revenue.',
        'Built-in AI Assistant summarizing communications and surfacing enterprise insights.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Tài Chính & Kế Toán Thông Minh',
          description: 'Nắm bắt sức khỏe tài chính tức thì và tự động hạch toán.',
          items: ['Hạch toán & đối chiếu sổ phụ ngân hàng', 'Đồng bộ hóa đơn điện tử & kiểm tra rủi ro NCC', 'Kết nối Ngân hàng số & Thuế điện tử'],
        },
        {
          title: 'Bán Hàng & CRM 360° Khép Kín',
          description: 'Liên thông xuyên suốt quy trình thương mại và doanh số real-time.',
          items: ['Hồ sơ khách hàng 360° theo mã số thuế', 'Báo giá → Hợp đồng → Xuất kho → Doanh thu', 'Theo dõi doanh số thực từng nhân viên'],
        },
        {
          title: 'Nguồn Lực HR & Lương Thưởng (C&B)',
          description: 'Từ tuyển dụng AI đến chấm công, KPI/OKR và tính lương tự động.',
          items: ['Trích xuất CV AI & thi tuyển online', 'Chấm công đa hình thức đồng bộ bảng công', 'Tự động tính lương, BHXH & Thuế TNCN'],
        },
        {
          title: 'Điều Hành Số & Trợ Lý AI',
          description: 'Quản lý công việc, workflow phê duyệt và giao tiếp hợp nhất.',
          items: ['Thiết kế quy trình phê duyệt & ký số', 'Quản lý tài sản, công văn & phòng họp', 'Tích hợp GPT/Gemini tra cứu tri thức'],
        },
      ],
      en: [
        {
          title: 'Smart Finance & Accounting',
          description: 'Real-time financial health with automated bank reconciliation.',
          items: ['Automated Bank Statement Matching', 'E-Invoice Sync & Vendor Risk Checks', 'Digital Banking & Tax Compliance'],
        },
        {
          title: 'Sales & Closed-Loop CRM 360°',
          description: 'Seamless commercial execution from quote to revenue.',
          items: ['360° Tax-ID Enriched Customer Profiles', 'Quote → Contract → Fulfillment → Revenue', 'Live Rep & Account Sales Insights'],
        },
        {
          title: 'HR Lifecycle & Automated Payroll',
          description: 'From AI recruiting to attendance, KPI/OKR, and statutory payroll.',
          items: ['AI Resume Extraction & Online Testing', 'Multi-Mode Attendance Sync', 'Automated Payroll, Tax & Social Insurance'],
        },
        {
          title: 'Digital Operations & AI Assistant',
          description: 'Project execution, dynamic approvals, and unified collaboration.',
          items: ['Custom Approval Workflows & E-Sign', 'Asset, Document & Room Management', 'Embedded GPT/Gemini Enterprise Copilot'],
        },
      ],
    },
    benefits: {
      vi: [
        'Tăng tốc độ xử lý đơn hàng và quy trình nội bộ lên gấp 2 lần.',
        'Không cần đầu tư 4–5 phần mềm rời rạc, dữ liệu thông suốt giữa các phòng ban.',
        'Truy cập linh hoạt trên Web App & Mobile cùng phân quyền RBAC chặt chẽ.',
      ],
      en: [
        'Doubles order processing and internal approval velocity.',
        'Eliminates purchasing 4–5 separate siloed software licenses.',
        'Accessible across Web & Mobile with strict RBAC security and local compliance.',
      ],
    },
    tags: ['ERP', 'Finance & Tax', 'CRM', 'HR & Operations', 'AI Assistant'],
    slideViUrl: 'https://docs.google.com/presentation/d/1R8IVqruUUYPHlm3nXsYRNAsRdKE8eplK/edit?slide=id.p1',
    googleSlideEmbedVi: 'https://docs.google.com/presentation/d/1R8IVqruUUYPHlm3nXsYRNAsRdKE8eplK/embed?start=false&loop=false&delayms=5000',
  },
  {
    id: 12,
    slug: 'infilms',
    category: 'eduHealth',
    iconName: 'GraduationCap',
    accentColor: '#6366F1',
    name: {
      vi: 'InfiLMS — Nền Tảng Trường Học Thông Minh AI-First',
      en: 'InfiLMS — AI-First Smart School & Multi-Branch LMS',
    },
    shortTitle: { vi: 'InfiLMS', en: 'InfiLMS' },
    tagline: {
      vi: 'Đồng bộ Dạy – Học – Thi – Quản trị đa cơ sở sau sáp nhập, giảm 51% tác vụ hành chính cho giáo viên',
      en: 'All-in-One Multi-Branch LMS Unifying Teaching, H5P, OBE Assessment & 24/7 AI Tutor',
    },
    summary: {
      vi: 'InfiLMS được xây dựng với kiến trúc Đa chi nhánh & Đa cơ sở (Multi-Branch & Tenant): hợp nhất giáo trình chuẩn qua Kho tổ chức Master Library, tự động hóa điểm danh 1 chạm 4 trạng thái, xếp lịch liên cơ sở, soạn học liệu H5P, chấm thi Speaking/Writing bằng Core AI Scoring và đồng hành cùng Cú Trợ giảng Infi AI 24/7.',
      en: 'Built on Multi-Branch & Tenant architecture, InfiLMS unifies merged campuses via a Master Curriculum Library, 1-click 4-status attendance, cross-branch room scheduling, interactive H5P lessons, AI Speaking/Writing rubric scoring, and a 24/7 AI Tutor.',
    },
    audience: {
      vi: 'Sở/Phòng Giáo dục, Trường học quy mô lớn, Đại học & Trung tâm Đào tạo',
      en: 'Education Authorities, Multi-Campus Schools, Universities & Training Centers',
    },
    challenges: {
      vi: [
        'Quy mô trường học và địa bàn mở rộng đòi hỏi hệ thống quản lý tập trung giảm tải vận hành.',
        'Nhà trường phải sử dụng nhiều ứng dụng rời rạc gây phân tán dữ liệu và khó thao tác cho giáo viên.',
        'Các phần mềm truyền thống thiếu công nghệ AI hỗ trợ soạn giảng, chấm bài và phân tích học lực.',
      ],
      en: [
        'Expanding campus networks require unified governance to reduce operational overload.',
        'Educators struggle juggling disconnected apps with fragmented student data.',
        'Legacy LMS tools lack AI capabilities for lesson prep, grading, and learning analytics.',
      ],
    },
    solutions: {
      vi: [
        'Một nền tảng InfiLMS duy nhất bao quát trọn vẹn vòng đời đào tạo và điều hành nhà trường.',
        'Phân hệ chuyên biệt theo từng vai trò: Ban giám hiệu – Giáo viên – Tuyển sinh – Tài chính – Học viên.',
        'Tích hợp AI hỗ trợ xây dựng giáo án, ngân hàng câu hỏi, đánh giá tiến độ và cảnh báo học tập.',
      ],
      en: [
        'A single unified InfiLMS platform covering full academic governance and instruction.',
        'Tailored workflows per stakeholder: Leadership, Teachers, Admissions, Finance, and Learners.',
        'AI assistance for curriculum authoring, question generation, grading, and retention alerts.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Quản Trị Đa Cơ Sở & Kho Master Library',
          description: 'Kiến trúc Multi-Branch & Tenant hợp nhất dữ liệu cho trường sau sáp nhập.',
          items: ['Kho tổ chức & thư viện chuẩn kế thừa 1-click', 'Xếp lịch dạy & phòng học liên cơ sở (Lưới tháng / Chi tiết)', 'Khung chuẩn Mục tiêu học tập (OBE Objectives & Scores)'],
        },
        {
          title: 'Giảng Dạy H5P, Điểm Danh & AI Scoring',
          description: 'Giảm 70% công soạn giáo án và 80% thời gian điểm danh cho giáo viên.',
          items: ['Điểm danh 1 chạm 4 trạng thái & xử lý khiếu nại trực tuyến', 'Soạn bài 3 cấp (Course/Chapter/Lesson) nhúng H5P & Video', 'Core AI Scoring (scoring_gen) chấm tự luận & Speaking/Writing theo rubric'],
        },
        {
          title: 'Gia Sư Infi AI 24/7, Khảo Thí & Phụ Huynh',
          description: 'Rèn luyện 4 kỹ năng, đấu trường Arena Gamification và kết nối gia đình.',
          items: ['Gia sư AI 24/7 giải từng bước & phòng thi ảo luyện phát âm', 'Ngân hàng câu hỏi trộn đề chống gian lận, tiết kiệm 90% in ấn', 'Cổng phụ huynh cập nhật chuyên cần, điểm số & nhận xét tức thì'],
        },
      ],
      en: [
        {
          title: 'Multi-Branch Governance & Master Library',
          description: 'Unified Multi-Branch & Tenant architecture for merged schools and campuses.',
          items: ['1-Click Master Library & Curriculum Inheritance', 'Cross-Branch Scheduling & Room Management', 'Outcome-Based Education (OBE) Objectives & Scores'],
        },
        {
          title: 'H5P Authoring, 1-Click Attendance & AI Scoring',
          description: 'Cuts teacher admin work by 51%, lesson prep by 70%, and attendance time by 80%.',
          items: ['4-Status 1-Click Attendance & Leave Appeals', 'Interactive H5P, Video & Quiz Authoring', 'AI Scoring Engine for Essay & Speaking Rubrics'],
        },
        {
          title: '24/7 AI Tutor, Virtual Exams & Parent Portal',
          description: 'Arena gamification, automated proctoring, and instant family transparency.',
          items: ['24/7 Infi AI Tutor & 4-Skill Pronunciation Virtual Exam Room', 'Question Bank Shuffling Cutting Printing Costs by 90%', 'Instant Parent Portal Updates & Personalized Reviews'],
        },
      ],
    },
    benefits: {
      vi: [
        'Xóa bỏ tình trạng thao tác rời rạc trên nhiều phần mềm cùng lúc.',
        'Giảm tải đáng kể áp lực hành chính cho giáo viên và bộ phận đào tạo.',
        'Đáp ứng đồng bộ định hướng chuyển đổi số ngành giáo dục ở quy mô lớn.',
      ],
      en: [
        'Eliminates switching between fragmented school and teaching apps.',
        'Reduces administrative workload for teachers and admissions teams.',
        'Aligns fully with large-scale national education digital transformation.',
      ],
    },
    tags: ['InfiLMS', 'AI Learning', 'EdTech', 'School Governance'],
    slideViUrl: 'https://docs.google.com/presentation/d/1pejLS97I8ihRY8P-IxdSjzsvZkWgkObz/edit?usp=sharing',
    googleSlideEmbedVi: 'https://docs.google.com/presentation/d/1pejLS97I8ihRY8P-IxdSjzsvZkWgkObz/embed?start=false&loop=false&delayms=5000',
  },
  {
    id: 13,
    slug: 'smart-ward-tourism',
    category: 'smartCity',
    iconName: 'MapPinned',
    accentColor: '#0D9488',
    name: {
      vi: 'Phường Xã — Du Lịch Thông Minh (Smart Tourism)',
      en: 'Smart Tourism Platform (Web, Mobile & GIS Command)',
    },
    shortTitle: { vi: 'Phường xã - Du lịch số', en: 'Digital Tourism' },
    tagline: {
      vi: 'Đồng bộ Web Portal, App Mobile & Trung tâm Điều hành: Bản đồ GIS, Tour VR 360°, Camera Vision AI, OCOP & Cứu hộ SOS 24/7',
      en: 'Full-Stack Tourism Ecosystem: Interactive GIS & Weather Map, VR 360° Heritage, AI Camera Vision, OCOP & 24/7 SOS Rescue',
    },
    summary: {
      vi: 'Hệ sinh thái du lịch số hoàn chỉnh triển khai thực tế với 4 thành phần: Web Portal du khách, Mobile App (iOS/Android), Backend NestJS (`tourism-api`) và Trung tâm điều hành Admin (`web-app`). Tích hợp bản đồ GIS đa lớp kèm thời tiết/radar mưa trực tiếp, Tour VR 360°, Camera Vision AI nhận diện di tích, AI Planner, Homestay/Glamping, Sàn OCOP và Nút SOS cứu hộ 24/7.',
      en: 'Production-ready smart tourism suite uniting Visitor Web Portal, React Native Mobile App, NestJS Tourism API, and Admin Command Center — featuring multi-layer GIS & live weather radar, VR 360° heritage tours, AI Camera Vision, AI Itinerary Planner, Homestay/OCOP directories, and 24/7 SOS emergency rescue.',
    },
    audience: {
      vi: 'UBND Phường/Xã, Ban quản lý Di tích & Trung tâm Xúc tiến Du lịch',
      en: 'Local Ward/Commune Governments, Heritage Boards & Tourism Bureaus',
    },
    challenges: {
      vi: [
        'Di tích lịch sử, làng nghề và điểm đến địa phương thiếu kênh giới thiệu số sinh động.',
        'Du khách quốc tế và nội địa khó tiếp cận thông tin thuyết minh đa ngôn ngữ tại điểm tham quan.',
        'Thiếu công cụ thống kê lượt khách và kết nối quảng bá sản phẩm OCOP địa phương.',
      ],
      en: [
        'Local heritage sites and cultural destinations lack engaging digital storytelling.',
        'Domestic and international visitors lack easy multilingual guides on-site.',
        'Limited analytics on visitor traffic and promotion for local OCOP artisans.',
      ],
    },
    solutions: {
      vi: [
        'Cổng thông tin & bản đồ du lịch số tương tác tích hợp chỉ đường và lịch sử kiện lễ hội.',
        'Số hóa điểm di tích với mã QR thuyết minh tự động đa ngôn ngữ và trải nghiệm 360°/AR.',
        'Gian hàng giới thiệu sản phẩm OCOP, ẩm thực, cơ sở lưu trú và đánh giá trải nghiệm du khách.',
      ],
      en: [
        'Interactive destination map featuring routing, cultural calendars, and local stories.',
        'QR-triggered multilingual audio guides and 360° virtual heritage tours.',
        'Integrated local OCOP showcase, dining/stay listings, and visitor feedback.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Bản Đồ GIS Đa Lớp & Tham Quan VR 360°',
          description: 'Kết hợp OpenStreetMap, ảnh vệ tinh Esri, thời tiết Open-Meteo & radar mưa trực tiếp.',
          items: ['Bản đồ du lịch GIS định vị tọa độ & dẫn đường thông minh', 'Tour thực tế ảo 360° VR Di sản & Street View toàn cảnh', 'Audio Guide thuyết minh đa ngôn ngữ tại điểm di tích'],
        },
        {
          title: 'AI Assistant, Camera Vision & Lịch Trình',
          description: 'Trải nghiệm cá nhân hóa trên Mobile App iOS/Android & Web Portal.',
          items: ['Camera Vision AI nhận diện di tích & điểm đến qua ống kính', 'AI Planner tự động lập lịch trình tham quan – ẩm thực – lưu trú', 'Đặt vé sự kiện, lễ hội & phản hồi đánh giá du khách'],
        },
        {
          title: 'Homestay/Glamping, Sàn OCOP & SOS 24/7',
          description: 'Thúc đẩy kinh tế bản địa đi kèm bảo đảm an toàn du khách tuyệt đối.',
          items: ['Danh bạ Homestay, Glamping, nhà hàng & sản phẩm đặc sản OCOP', 'Nút SOS Cứu hộ 24/7 kết nối khẩn cấp lực lượng y tế/chức năng', 'Bảng điều hành Huyện/Phường giám sát lượng khách & lưu trú'],
        },
      ],
      en: [
        {
          title: 'Multi-Layer GIS Map & VR 360° Tours',
          description: 'Built with OpenStreetMap, Esri Satellite, Open-Meteo climate data & live rain radar.',
          items: ['GIS Spatial Navigation & Nearby Amenities', 'VR 360° Heritage Walkthroughs & Street View', 'Multilingual Audio Guides on Mobile & Web'],
        },
        {
          title: 'AI Vision, Planner & Ticketing',
          description: 'Personalized digital concierge inside the Mobile App & Web Portal.',
          items: ['AI Camera Vision Landmark Recognition', 'AI Itinerary Planner for Dining & Attractions', 'Event Calendars, Tickets & Visitor Reviews'],
        },
        {
          title: 'Homestay, OCOP Market & 24/7 SOS',
          description: 'Boost local hospitality while guaranteeing visitor safety across trails.',
          items: ['Homestay, Glamping & Verified OCOP Marketplace', 'One-Tap 24/7 SOS Emergency & Medical Dispatch', 'Municipal Command Center for Visitor & Crowd Analytics'],
        },
      ],
    },
    benefits: {
      vi: [
        'Nâng tầm hình ảnh du lịch văn minh, hiện đại cho địa phương cấp phường/xã.',
        'Tăng mức độ tương tác của du khách và quảng bá hiệu quả kinh tế bản địa.',
        'Vận hành gọn nhẹ trên nền tảng Web & QR không cần cài đặt ứng dụng phức tạp.',
      ],
      en: [
        'Modernizes the digital identity of local communities and heritage sites.',
        'Boosts visitor engagement and local OCOP economic visibility.',
        'Zero-install Web & QR access accessible on any visitor smartphone.',
      ],
    },
    tags: ['Digital Tourism', 'Smart Ward', 'QR Heritage', 'OCOP Map'],
  },
  {
    id: 14,
    slug: 'smart-ward-governance',
    category: 'smartCity',
    iconName: 'Landmark',
    accentColor: '#0052CC',
    name: {
      vi: 'Phường Xã Thông Minh — Chính Quyền Số Cơ Sở',
      en: 'Smart Ward — Grassroots Digital Governance',
    },
    shortTitle: { vi: 'Phường xã thông minh', en: 'Smart Ward' },
    tagline: {
      vi: 'Nền tảng điều hành đô thị cơ sở, tiếp nhận phản ánh hiện trường & tương tác người dân số',
      en: 'Grassroots Digital Governance, Citizen Issue Reporting & Community Operations Hub',
    },
    summary: {
      vi: 'Giải pháp chuyển đổi số toàn diện cho UBND phường/xã: số hóa dữ liệu dân cư – địa bàn, tiếp nhận và theo dõi xử lý phản ánh hiện trường của người dân, điều hành công việc cán bộ và phát thanh/thông báo số.',
      en: 'Comprehensive digital platform for ward/commune administrations — unifying local civic records, citizen field-issue reporting, officer task dispatch, and real-time public announcements.',
    },
    audience: {
      vi: 'UBND Phường/Xã, Tổ dân phố & Cộng đồng dân cư',
      en: 'Ward/Commune Administrations, Neighborhood Units & Citizens',
    },
    challenges: {
      vi: [
        'Phản ánh hiện trường của người dân (hạ tầng, vệ sinh, trật tự) xử lý chậm và khó theo dõi tiến độ.',
        'Thông báo chính sách, thủ tục hành chính đến từng tổ dân phố thiếu đồng bộ.',
        'Cán bộ cơ sở thiếu bảng tổng hợp số liệu địa bàn phục vụ chỉ đạo điều hành hàng ngày.',
      ],
      en: [
        'Citizen field reports (infrastructure, sanitation, safety) lack transparent tracking.',
        'Disseminating policy updates and public service notices across neighborhoods is fragmented.',
        'Local officials need live operational dashboards over civic tasks and ward metrics.',
      ],
    },
    solutions: {
      vi: [
        'Cổng tiếp nhận phản ánh hiện trường gắn tọa độ GPS, hình ảnh và tự động phân công cán bộ xử lý.',
        'Bản đồ số quản lý hạ tầng, hộ kinh doanh, an sinh xã hội và chỉ số hành chính công.',
        'Kênh thông báo số đa phương tiện trực tiếp tới người dân và theo dõi mức độ hài lòng.',
      ],
      en: [
        'GPS-tagged citizen issue reporting with automated routing and SLA progress tracking.',
        'Spatial ward map for civic infrastructure, social welfare, and local business records.',
        'Direct public service announcements and transparent citizen satisfaction metrics.',
      ],
    },
    modules: {
      vi: [
        {
          title: 'Tiếp Nhận & Xử Lý Phản Ánh Hiện Trường',
          description: 'Kết nối trực tiếp người dân với bộ phận chuyên trách phường/xã.',
          items: ['Gửi phản ánh kèm ảnh & vị trí GPS', 'Phân tuyến xử lý theo phòng ban/tổ', 'Công khai kết quả xử lý minh bạch'],
        },
        {
          title: 'Điều Hành Công Việc & Dữ Liệu Địa Bàn',
          description: 'Hỗ trợ lãnh đạo phường/xã giám sát tiến độ phục vụ nhân dân.',
          items: ['Dashboard chỉ số hoạt động địa bàn', 'Giao việc & theo dõi tiến độ cán bộ', 'Lưu trữ dữ liệu dùng chung cơ sở'],
        },
        {
          title: 'Truyền Thông Số & Dịch Vụ Công',
          description: 'Đưa thông tin chính thống và hướng dẫn thủ tục đến từng hộ dân.',
          items: ['Bản tin thông báo khẩn & chính sách mới', 'Tra cứu hướng dẫn thủ tục hành chính', 'Khảo sát ý kiến & đánh giá mức độ hài lòng'],
        },
      ],
      en: [
        {
          title: 'Citizen Issue Reporting & Dispatch',
          description: 'Bridge residents directly with responsible municipal officers.',
          items: ['Photo & GPS Issue Submission', 'Automated Department Routing', 'Transparent Resolution Tracking'],
        },
        {
          title: 'Ward Operations & Civic Data Hub',
          description: 'Give ward leadership real-time visibility over daily operations.',
          items: ['Live Ward Operations Dashboard', 'Officer Task & SLA Tracking', 'Shared Grassroots Data Registry'],
        },
        {
          title: 'Digital Bulletins & Public Services',
          description: 'Deliver trusted announcements and administrative guidance.',
          items: ['Verified News & Urgent Alerts', 'Administrative Procedure Guides', 'Citizen Satisfaction Surveys'],
        },
      ],
    },
    benefits: {
      vi: [
        'Rút ngắn thời gian tiếp nhận – phản hồi kiến nghị của người dân địa phương.',
        'Tăng tính công khai, minh bạch và mức độ hài lòng với chính quyền cơ sở.',
        'Xây dựng nền móng chính quyền số phường/xã đồng bộ với đô thị thông minh.',
      ],
      en: [
        'Dramatically shortens response times to local civic reports.',
        'Increases transparency and citizen trust in grassroots governance.',
        'Establishes a unified digital ward foundation aligned with smart-city standards.',
      ],
    },
    tags: ['Smart Ward', 'E-Government', 'Civic Engagement', 'Urban Ops'],
  },
];

export const AI_AGENT_PRODUCTS: AiAgentProduct[] = [
  {
    id: 'gbn-customer-concierge',
    isGbn: true,
    badge: {
      vi: 'GBN AI AGENT • SẢN PHẨM 01',
      en: 'GBN AI AGENT • PRODUCT 01',
    },
    name: {
      vi: 'GBN AI Sales & Knowledge Concierge Agent',
      en: 'GBN AI Sales & Knowledge Concierge Agent',
    },
    tagline: {
      vi: 'Tác tử AI tư vấn bán hàng & tra cứu tri thức doanh nghiệp đa kênh 24/7',
      en: '24/7 Omnichannel Sales Concierge & Enterprise Knowledge RAG Agent',
    },
    description: {
      vi: 'Sản phẩm AI Agent chuyên biệt thuộc hệ sinh thái GBN: tự động tiếp nhận yêu cầu khách hàng qua Web, Zalo, Messenger; truy xuất chính xác tài liệu sản phẩm/báo giá qua kiến trúc RAG và đặt lịch tư vấn hoặc đẩy Lead trực tiếp về CRM.',
      en: 'Flagship GBN AI Agent engineered for omnichannel customer engagement — retrieving verified product specs and pricing via enterprise RAG, qualifying leads, and booking consultations directly into your CRM.',
    },
    capabilities: {
      vi: [
        'Truy xuất tri thức doanh nghiệp (RAG) có trích dẫn nguồn, kiểm soát ảo giác',
        'Tư vấn sản phẩm, giải đáp kỹ thuật & báo giá tự động theo ngữ cảnh hội thoại',
        'Phân loại nhu cầu khách hàng (Lead Scoring) và chuyển tiếp liền mạch sang nhân sự',
        'Đồng bộ hội thoại và thông tin liên hệ trực tiếp về hệ thống CRM / ERP',
      ],
      en: [
        'Citation-grounded Enterprise RAG retrieving verified specs & policies',
        'Context-aware product recommendations, technical Q&A & quote guidance',
        'Automated lead qualification & seamless human handoff when escalated',
        'Bi-directional sync of transcripts and leads into CRM / ERP systems',
      ],
    },
    workflows: {
      vi: [
        'Tiếp nhận câu hỏi đa kênh 24/7 (Web Widget, Zalo OA, Fanpage)',
        'Phân tích ý định & truy vấn Vector Knowledge Base tức thời',
        'Thu thập thông tin nhu cầu, đề xuất gói sản phẩm phù hợp',
        'Tạo hồ sơ Lead & đặt lịch Demo vào lịch đội ngũ kinh doanh',
      ],
      en: [
        'Capture inquiries 24/7 across Web, Messaging & Support channels',
        'Intent detection & instant Vector Knowledge Base retrieval',
        'Qualify customer scope and recommend tailored solution tiers',
        'Create CRM lead record & schedule demo with sales specialists',
      ],
    },
    metrics: [
      { label: { vi: 'Phản hồi tức thì', en: 'Response Time' }, value: '< 2s' },
      { label: { vi: 'Vận hành liên tục', en: 'Availability' }, value: '24/7' },
      { label: { vi: 'Kiến trúc lõi', en: 'Core Engine' }, value: 'RAG + CRM' },
    ],
    iconName: 'BotMessageSquare',
  },
  {
    id: 'gbn-ops-workflow',
    isGbn: true,
    badge: {
      vi: 'GBN AI AGENT • SẢN PHẨM 02',
      en: 'GBN AI AGENT • PRODUCT 02',
    },
    name: {
      vi: 'GBN AI Operations & Document Automation Agent',
      en: 'GBN AI Operations & Document Automation Agent',
    },
    tagline: {
      vi: 'Tác tử AI tự động xử lý chứng từ, điều phối quy trình nội bộ & báo cáo thông minh',
      en: 'Autonomous Back-Office Document Processing, Workflow Execution & Reporting Agent',
    },
    description: {
      vi: 'Sản phẩm AI Agent thứ hai từ GBN tập trung vào vận hành doanh nghiệp: tự động đọc hiểu PDF/hợp đồng/hóa đơn/CV, kiểm tra tính hợp lệ theo quy tắc nghiệp vụ, kích hoạt phê duyệt qua API và tổng hợp báo cáo điều hành.',
      en: 'Second flagship GBN AI Agent focused on internal operations — autonomously extracting structured data from PDFs, contracts, invoices, and reports, validating business rules, and executing API/ERP workflows.',
    },
    capabilities: {
      vi: [
        'Đọc hiểu & trích xuất dữ liệu có cấu trúc từ tài liệu đa định dạng (PDF, Scan, Docs)',
        'Đối chiếu chéo dữ liệu chứng từ, phát hiện sai lệch và cảnh báo rủi ro tự động',
        'Thực thi tác vụ qua Tool-Calling & API Webhook tới ERP, HRM, Kho vận',
        'Ghi vết kiểm toán đầy đủ mọi quyết định và bước xử lý của Agent',
      ],
      en: [
        'Multimodal extraction of structured entities from PDFs, contracts & invoices',
        'Automated cross-validation, anomaly detection & compliance flagging',
        'Secure Tool-Calling execution triggering ERP, HRM & Warehouse webhooks',
        'Full audit trail logging every agent action and approval step',
      ],
    },
    workflows: {
      vi: [
        'Nhận tài liệu / sự kiện nghiệp vụ từ email, cổng nội bộ hoặc hàng đợi',
        'OCR & LLM phân tích, chuẩn hóa dữ liệu thành JSON chuẩn nghiệp vụ',
        'Kiểm tra quy tắc phê duyệt, cảnh báo ngoại lệ cần con người xác nhận',
        'Đẩy dữ liệu sạch vào hệ thống lõi và gửi báo cáo tổng hợp định kỳ',
      ],
      en: [
        'Ingest documents or business events from portals, queues, or email',
        'Multimodal AI extraction normalizing unstructured content to strict schemas',
        'Policy validation & human-in-the-loop escalation for exceptions',
        'Commit verified records to core systems & publish executive summaries',
      ],
    },
    metrics: [
      { label: { vi: 'Độ chuẩn hóa', en: 'Schema Accuracy' }, value: 'JSON Strict' },
      { label: { vi: 'Tích hợp hệ thống', en: 'Tool Execution' }, value: 'REST / Queue' },
      { label: { vi: 'Kiểm soát an toàn', en: 'Safety Model' }, value: 'RBAC + Audit' },
    ],
    iconName: 'Cpu',
  },
  {
    id: 'infinilab-recruitment-agent',
    isGbn: false,
    badge: {
      vi: 'INFINILAB AI AGENT',
      en: 'INFINILAB AI AGENT',
    },
    name: {
      vi: 'InfiniLab Talent Screening & Assessment Agent',
      en: 'InfiniLab Talent Screening & Assessment Agent',
    },
    tagline: {
      vi: 'AI Agent tự động sàng lọc hàng loạt CV, chấm điểm khớp JD và tạo đề thi chuyên môn',
      en: 'Autonomous Agent for Bulk CV Screening, JD Fit Scoring & Technical Assessments',
    },
    description: {
      vi: 'Tác tử AI đang vận hành trực tiếp trong hệ sinh thái InfiniLab HRM & Landing Page: tự động phân tích CV ứng viên, chấm điểm kỹ năng theo từng trọng số JD và hỗ trợ sinh ngân hàng câu hỏi phỏng vấn.',
      en: 'Production AI Agent integrated across InfiniLab HRM & Careers: parses applicant CVs, evaluates technical depth against JD rubrics, and generates tailored interview question banks.',
    },
    capabilities: {
      vi: [
        'Multi-tier AI Failover đảm bảo xử lý liên tục không gián đoạn',
        'Chấm điểm mức độ phù hợp theo kỹ năng lõi, kinh nghiệm và domain',
        'Đồng bộ trực tiếp giữa Landing Page Tuyển dụng và HRM Pipeline',
      ],
      en: [
        'Multi-tier AI failover ensuring uninterrupted high-volume processing',
        'Weighted rubric scoring across core skills, tenure, and domain fit',
        'Seamless sync between Careers Portal and HRM Screening Console',
      ],
    },
    workflows: {
      vi: [
        'Nhận hồ sơ ứng viên từ cổng tuyển dụng & chuẩn hóa file PDF',
        'Bóc tách kỹ năng, kinh nghiệm thực chiến & dự án nổi bật',
        'Xếp hạng ứng viên Phù hợp cao / Tiềm năng cho HR phỏng vấn',
      ],
      en: [
        'Ingest validated PDF applications from Careers portal',
        'Extract verified technical skills, project depth & experience',
        'Rank candidates into High Match / Potential tiers for HR review',
      ],
    },
    metrics: [
      { label: { vi: 'Tốc độ sàng lọc', en: 'Screening Speed' }, value: '5x Faster' },
      { label: { vi: 'Kiến trúc AI', en: 'Failover Tiers' }, value: 'Multi-LLM' },
      { label: { vi: 'Đồng bộ', en: 'Integration' }, value: 'HRM + Web' },
    ],
    iconName: 'UserCheck',
  },
  {
    id: 'infinilab-content-research-agent',
    isGbn: false,
    badge: {
      vi: 'INFINILAB AI AGENT',
      en: 'INFINILAB AI AGENT',
    },
    name: {
      vi: 'InfiniLab Real-Time Intelligence & Content Agent',
      en: 'InfiniLab Real-Time Intelligence & Content Agent',
    },
    tagline: {
      vi: 'AI Agent tổng hợp tin tức công nghệ thời gian thực & biên tập báo cáo chuyên sâu',
      en: 'Autonomous Agent for Real-Time Tech Intelligence & Editorial Content Automation',
    },
    description: {
      vi: 'Tác tử AI nghiên cứu xu hướng công nghệ từ nguồn tin thời gian thực, tổng hợp báo cáo phân tích chuẩn SEO và kiểm duyệt trước khi xuất bản trên cổng tin tức doanh nghiệp.',
      en: 'Research & editorial AI Agent that gathers live technology intelligence, structures executive briefings, and supports draft-review publishing in the CMS.',
    },
    capabilities: {
      vi: [
        'Thu thập bối cảnh tin tức mới nhất theo lĩnh vực AI, Blockchain, Cloud',
        'Biên soạn nội dung có cấu trúc rõ ràng, lưu nháp kiểm duyệt an toàn',
        'Bảo vệ phân quyền chặt chẽ với xác thực JWT & RBAC Admin',
      ],
      en: [
        'Real-time news synthesis across AI, Blockchain & Cloud domains',
        'Structured article generation with draft review & scheduling gates',
        'Strictly protected behind Admin JWT & RBAC authorization',
      ],
    },
    workflows: {
      vi: [
        'Nhận chủ đề nghiên cứu từ hàng đợi biên tập nội bộ',
        'Tổng hợp dữ liệu thời sự và cấu trúc luận điểm phân tích',
        'Lưu bản nháp vào CMS để quản trị viên duyệt trước khi xuất bản',
      ],
      en: [
        'Pick queued research topics from editorial backlog',
        'Synthesize live news context into structured sections',
        'Save reviewed drafts to CMS prior to scheduled publication',
      ],
    },
    metrics: [
      { label: { vi: 'Quy trình duyệt', en: 'Publishing Gate' }, value: 'Draft / Live' },
      { label: { vi: 'Dữ liệu đầu vào', en: 'Live Context' }, value: 'Real-Time' },
      { label: { vi: 'Bảo mật API', en: 'Security' }, value: 'JWT + RBAC' },
    ],
    iconName: 'Newspaper',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS_CATALOG.find((p) => p.slug === slug);
}

export function getAdjacentProducts(slug: string): {
  prev: ProductItem | null;
  next: ProductItem | null;
} {
  const idx = PRODUCTS_CATALOG.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PRODUCTS_CATALOG[idx - 1] : null,
    next: idx < PRODUCTS_CATALOG.length - 1 ? PRODUCTS_CATALOG[idx + 1] : null,
  };
}
