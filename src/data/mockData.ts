import {
  Style,
  LewardNote,
  CompleteNote,
  ChatMessage,
  ProblemReport,
  QILog,
  SalarySlip,
  Worker,
  ProductionHour,
  VipNote,
  SupervisorHandover,
  SponsoredAd,
} from "../types";

export const initialStyles: Style[] = [
  {
    id: "s1",
    styleName: "Knit Crewneck Sweater",
    styleCode: "SW-8490",
    buyer: "H&M Global",
    quantity: 12500,
    orderDate: "2026-05-15",
    status: "In Progress",
  },
  {
    id: "s2",
    styleName: "Women Cardigan Ribbed",
    styleCode: "ST-3021",
    buyer: "Zara International",
    quantity: 8400,
    orderDate: "2026-05-20",
    status: "Pending",
  },
  {
    id: "s3",
    styleName: "Kids Pullover Hoodie",
    styleCode: "KP-1144",
    buyer: "Target Corp",
    quantity: 15000,
    orderDate: "2026-05-10",
    status: "Completed",
  },
];

export const initialLewardNotes: LewardNote[] = [
  {
    id: "l1",
    layNo: "LAY-094",
    rollNo: "R-4420",
    cuttingRatio: "1:2:2:1",
    fabricConsumption: 420.5,
    totalBundles: 24,
    date: "2026-05-29",
  },
  {
    id: "l2",
    layNo: "LAY-093",
    rollNo: "R-4412",
    cuttingRatio: "2:2:1:1",
    fabricConsumption: 380.2,
    totalBundles: 18,
    date: "2026-05-28",
  },
];

export const initialCompleteNotes: CompleteNote[] = [
  {
    id: "c1",
    lotNo: "Kalam Uddin (Operator)",
    packedQuantity: 13550,
    cartoonCount: 77,
    qualityPassedStatus: "Passed",
    date: "2026-05-28",
    overtimeHours: [2, 4, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    cardNumber: "1002",
    lineNumber: "04"
  },
  {
    id: "c2",
    lotNo: "Moni Akhter (Supervisor)",
    packedQuantity: 15200,
    cartoonCount: 85,
    qualityPassedStatus: "Partial",
    date: "2026-05-27",
    overtimeHours: [1, 2, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    cardNumber: "1055",
    lineNumber: "02"
  },
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: "m1",
    sender: "Admin Rashed",
    text: "Sumon, has Style SW-8490 yard allocation been verified?",
    timestamp: "10:30 AM",
    isMe: false,
    createdAt: 1717140600000,
  },
  {
    id: "m2",
    sender: "Sumon Islam",
    text: "Yes, verified layout ratio 1:2:2:1 is active now on Cutting line.",
    timestamp: "10:32 AM",
    isMe: true,
    createdAt: 1717140720000,
  },
  {
    id: "m3",
    sender: "Supervisor Faruk",
    text: "Line 4 machine lubrication done. Ready for afternoon layout shift.",
    timestamp: "10:35 AM",
    isMe: false,
    createdAt: 1717140900000,
  },
];

export const initialProblemReports: ProblemReport[] = [
  {
    id: "p1",
    category: "Machine Breakdown",
    categoryBn: "মেশিন বিকল",
    desc: "Line 3 flat knitting machine needle block jammed completely.",
    status: "Pending",
    reportedBy: "Aslam Hossain",
    timestamp: "15:45",
  },
  {
    id: "p2",
    category: "Yarn Shortage",
    categoryBn: "সুতার অভাব",
    desc: "Style ST-3021 gray cotton acrylic yarn spool insufficient on machine.",
    status: "Resolved",
    reportedBy: "Kabir Miya",
    timestamp: "12:15",
  },
];

export const initialQILogs: QILog[] = [
  {
    id: "q1",
    cardNumber: "1346",
    qty: "12",
    tcNo: "1221",
    mNo: "-",
    inspectorName: "Sumon Islam",
    timestamp: "APR 29, 10:53 PM",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "q2",
    cardNumber: "1346",
    qty: "12",
    tcNo: "12875",
    mNo: "258",
    inspectorName: "Sumon Islam",
    timestamp: "APR 28, 09:13 AM",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "q3",
    cardNumber: "1346",
    qty: "12",
    tcNo: "12875",
    mNo: "258",
    inspectorName: "Sumon Islam",
    timestamp: "APR 27, 11:00 PM",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
  }
];

export const initialWorkers: Worker[] = [
  {
    id: "w1",
    name: "Mohammad Rashed",
    cardNo: "OP-441",
    grade: "A",
    phone: "01712-445588",
    shift: "Day",
    isPresent: true,
  },
  {
    id: "w2",
    name: "Mst. Jasmine Akhter",
    cardNo: "OP-332",
    grade: "B",
    phone: "01855-223344",
    shift: "Day",
    isPresent: true,
  },
  {
    id: "w3",
    name: "Kamrul Islam",
    cardNo: "OP-519",
    grade: "A",
    phone: "01944-998877",
    shift: "Night",
    isPresent: false,
  },
  {
    id: "w4",
    name: "Salma Begum",
    cardNo: "OP-205",
    grade: "C",
    phone: "01511-776655",
    shift: "Day",
    isPresent: true,
  },
];

export const initialProductionHours: ProductionHour[] = [
  { id: "h1", hour: "08:00 - 09:00", target: 450, actual: 430, rejected: 12, lineNo: "Line 1" },
  { id: "h2", hour: "09:00 - 10:00", target: 450, actual: 460, rejected: 5, lineNo: "Line 1" },
  { id: "h3", hour: "10:00 - 11:00", target: 500, actual: 480, rejected: 18, lineNo: "Line 1" },
  { id: "h4", hour: "11:00 - 12:00", target: 500, actual: 512, rejected: 9, lineNo: "Line 1" },
  { id: "h5", hour: "12:00 - 13:00", target: 500, actual: 440, rejected: 25, lineNo: "Line 1" },
];

export const initialVipNotes: VipNote[] = [
  {
    id: "v1",
    title: "Zara auditor visit on June 3rd",
    content: "All QA records for sleeves rib and measurement logs must be fully signed off by respective supervisors and QI staff.",
    priority: "High",
    date: "2026-05-29",
  },
  {
    id: "v2",
    title: "Needle policy enforcement",
    content: "No broken needles allowed on flat bed floor. Keep broken needle parts strictly inside the red box and sign standard logs.",
    priority: "Medium",
    date: "2026-05-28",
  },
];

export const initialSupervisorHandovers: SupervisorHandover[] = [
  {
    id: "hnd1",
    supervisorName: "Faridul Alam (ফরিদুল)",
    targetLine: "Line 1-3 (Flat Knit)",
    remarks: "Yarn tension verified for H&M lot. Needle replacement done on Machine 4.",
    activeStatus: "On Shift",
    timestamp: "2026-05-29 14:00",
  },
  {
    id: "hnd2",
    supervisorName: "Rubel Ahmed (রুবেল)",
    targetLine: "Line 4-6 (Sewing/Rib)",
    remarks: "All targets exceeded. Cleaned and locked cabinets. No machine issue detected.",
    activeStatus: "Handed Over",
    timestamp: "2026-05-29 08:00",
  },
];

export const initialSponsoredAds: SponsoredAd[] = [
  {
    id: "ad-1",
    title: "Leward Professional Services",
    text: "Expert consultation for garment manufacturing efficiency. Reach your targets faster.",
    buttonText: "Learn More",
    buttonUrl: "https://leward.org",
    gradientFrom: "#4f46e5",
    gradientTo: "#2563eb",
    textColor: "#ffffff",
    isActive: true
  }
];

