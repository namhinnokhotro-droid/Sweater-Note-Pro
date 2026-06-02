import React, { useState, useEffect } from "react";
import {
  Style,
  LewardNote,
  CompleteNote,
  ChatMessage,
  ProblemReport,
  QILog,
  Worker,
  ProductionHour,
  VipNote,
  SupervisorHandover,
  SalarySlip,
  CalcRecord,
  UserProfile,
  LewardWorker,
  LewardWorkRecord,
  TimesheetConfig,
  TimesheetGridData,
  ManpowerReportData,
  SponsoredAd,
} from "../types";
import {
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Send,
  Calculator,
  AlertCircle,
  ShieldCheck,
  Scale,
  Users,
  TrendingUp,
  Bookmark,
  UserCheck,
  Briefcase,
  Layers,
  Sparkles,
  Search,
  Check,
  TrendingDown,
  Clock,
  Info,
  MessageSquare,
  X,
  ChevronRight,
  ChevronLeft,
  Lock,
  ArrowLeft,
  Clipboard,
  CalendarDays,
  Calendar,
  Printer,
  RotateCcw,
  FileText,
  History,
  Wrench,
  Settings,
  User,
  Phone,
  CreditCard,
  Building2,
  Edit2,
  Camera,
  Upload,
  Megaphone,
  ExternalLink,
  ShieldAlert
} from "lucide-react";

export interface SupervisorProfile {
  name: string;
  factoryName: string;
  cardNumber: string;
  lineNumber: string;
  mobileNumber: string;
  avatarUrl?: string;
}

export interface CustomWorkerRow {
  id: string;
  workerName: string;
  status: "p" | "a"; 
  target: number;
  achievement: number;
}

export interface ProductionReportCustom {
  id: string;
  date: string;
  shift: string;
  totalMachines: string;
  runningOperators: string;
  workingTime: string;
  targetQuantity: string;
  linking12G: string;
  linking7G: string;
  sample: string;
  secondLinking: string;
  trimming: string;
  mending: string;
  reTrimming: string;
  zipperAttached: string;
}

interface DetailScreensProps {
  isAdmin?: boolean;
  activeId: string;
  userProfile: UserProfile | null;
  setUserProfile?: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  styles: Style[];
  setStyles: React.Dispatch<React.SetStateAction<Style[]>>;
  lewardNotes: LewardNote[];
  setLewardNotes: React.Dispatch<React.SetStateAction<LewardNote[]>>;
  lewardWorkers: LewardWorker[];
  setLewardWorkers: React.Dispatch<React.SetStateAction<LewardWorker[]>>;
  lewardWorkRecords: LewardWorkRecord[];
  setLewardWorkRecords: React.Dispatch<React.SetStateAction<LewardWorkRecord[]>>;
  completeNotes: CompleteNote[];
  setCompleteNotes: React.Dispatch<React.SetStateAction<CompleteNote[]>>;
  chats: ChatMessage[];
  setChats: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  problems: ProblemReport[];
  setProblems: React.Dispatch<React.SetStateAction<ProblemReport[]>>;
  qiLogs: QILog[];
  setQiLogs: React.Dispatch<React.SetStateAction<QILog[]>>;
  workers: Worker[];
  setWorkers: React.Dispatch<React.SetStateAction<Worker[]>>;
  productionHours: ProductionHour[];
  setProductionHours: React.Dispatch<React.SetStateAction<ProductionHour[]>>;
  vipNotes: VipNote[];
  setVipNotes: React.Dispatch<React.SetStateAction<VipNote[]>>;
  handovers: SupervisorHandover[];
  setHandovers: React.Dispatch<React.SetStateAction<SupervisorHandover[]>>;
  salarySlips: SalarySlip[];
  setSalarySlips: React.Dispatch<React.SetStateAction<SalarySlip[]>>;
  timesheetConfigs: TimesheetConfig[];
  setTimesheetConfigs: React.Dispatch<React.SetStateAction<TimesheetConfig[]>>;
  timesheetGrids: TimesheetGridData[];
  setTimesheetGrids: React.Dispatch<React.SetStateAction<TimesheetGridData[]>>;
  manpowerReports: ManpowerReportData[];
  setManpowerReports: React.Dispatch<React.SetStateAction<ManpowerReportData[]>>;
  sponsoredAds: SponsoredAd[];
  setSponsoredAds: React.Dispatch<React.SetStateAction<SponsoredAd[]>>;
}

export default function DetailScreens({
  isAdmin = false,
  activeId,
  userProfile,
  setUserProfile,
  styles,
  setStyles,
  lewardNotes,
  setLewardNotes,
  lewardWorkers,
  setLewardWorkers,
  lewardWorkRecords,
  setLewardWorkRecords,
  completeNotes,
  setCompleteNotes,
  chats,
  setChats,
  problems,
  setProblems,
  qiLogs,
  setQiLogs,
  workers,
  setWorkers,
  productionHours,
  setProductionHours,
  vipNotes,
  setVipNotes,
  handovers,
  setHandovers,
  salarySlips,
  setSalarySlips,
  timesheetConfigs,
  setTimesheetConfigs,
  timesheetGrids,
  setTimesheetGrids,
  manpowerReports,
  setManpowerReports,
  sponsoredAds,
  setSponsoredAds,
}: DetailScreensProps) {
  // Common Search / Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [aiEnabled, setAiEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("sweater_ai_enabled");
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  React.useEffect(() => {
    localStorage.setItem("sweater_ai_enabled", JSON.stringify(aiEnabled));
  }, [aiEnabled]);

  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [showNewDesignForm, setShowNewDesignForm] = useState(false);

  // Ad management states
  const [showAdModal, setShowAdModal] = useState(false);
  const [selectedAdToEdit, setSelectedAdToEdit] = useState<SponsoredAd | null>(null);
  const [adTitle, setAdTitle] = useState("");
  const [adText, setAdText] = useState("");
  const [adButtonText, setAdButtonText] = useState("Learn More");
  const [adButtonUrl, setAdButtonUrl] = useState("https://");
  const [adImageUrl, setAdImageUrl] = useState("");
  const [adColorFrom, setAdColorFrom] = useState("#4f46e5");
  const [adColorTo, setAdColorTo] = useState("#2563eb");
  const [adTextColor, setAdTextColor] = useState("#ffffff");
  const [adIsActive, setAdIsActive] = useState(true);
  const [presetGradient, setPresetGradient] = useState("indigo"); // indigo, emerald, rose, custom
  const [closedAdIds, setClosedAdIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("sweater_closedAdIds");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    localStorage.setItem("sweater_closedAdIds", JSON.stringify(closedAdIds));
  }, [closedAdIds]);

  const handleCloseAd = (id: string) => {
    setClosedAdIds((prev) => [...prev, id]);
  };

  const handleResetClosedAds = () => {
    setClosedAdIds([]);
  };

  const handleAddOrEditAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adTitle.trim() || !adText.trim()) return;

    let fromColor = adColorFrom;
    let toColor = adColorTo;
    
    if (presetGradient === "indigo") {
      fromColor = "#4f46e5";
      toColor = "#1e1b4b";
    } else if (presetGradient === "emerald") {
      fromColor = "#10b981";
      toColor = "#064e3b";
    } else if (presetGradient === "rose") {
      fromColor = "#f43f5e";
      toColor = "#4c0519";
    }

    if (selectedAdToEdit) {
      const updated = sponsoredAds.map((ad) => 
        ad.id === selectedAdToEdit.id 
          ? {
              ...ad,
              title: adTitle.trim(),
              text: adText.trim(),
              buttonText: adButtonText.trim() || "Learn More",
              buttonUrl: adButtonUrl.trim() || "https://",
              imageUrl: adImageUrl || undefined,
              gradientFrom: fromColor,
              gradientTo: toColor,
              textColor: adTextColor,
              isActive: adIsActive,
            }
          : ad
      );
      setSponsoredAds(updated);
    } else {
      const newAd: SponsoredAd = {
        id: "ad-" + Date.now(),
        title: adTitle.trim(),
        text: adText.trim(),
        buttonText: adButtonText.trim() || "Learn More",
        buttonUrl: adButtonUrl.trim() || "https://",
        imageUrl: adImageUrl || undefined,
        gradientFrom: fromColor,
        gradientTo: toColor,
        textColor: adTextColor,
        isActive: adIsActive,
      };
      setSponsoredAds([...sponsoredAds, newAd]);
    }

    setShowAdModal(false);
    setSelectedAdToEdit(null);
    setAdTitle("");
    setAdText("");
    setAdButtonText("Learn More");
    setAdButtonUrl("https://");
    setAdImageUrl("");
    setAdColorFrom("#4f46e5");
    setAdColorTo("#2563eb");
    setAdTextColor("#ffffff");
    setAdIsActive(true);
  };

  const handleDeleteAd = (id: string) => {
    setSponsoredAds(sponsoredAds.filter((ad) => ad.id !== id));
    if (selectedAdToEdit?.id === id) {
      setSelectedAdToEdit(null);
    }
  };

  const [styleSearch, setStyleSearch] = useState("");

  // Style form state
  const [styleName, setStyleName] = useState("");
  const [styleCode, setStyleCode] = useState("");
  const [styleFactoryName, setStyleFactoryName] = useState(() => userProfile ? userProfile.factoryName : "");
  const [buyer, setBuyer] = useState("");
  const [qty, setQty] = useState("");

  // Detailed sweater costing states
  const [styleImgUrl, setStyleImgUrl] = useState("");
  const [completeCost, setCompleteCost] = useState("0");
  const [stitchCost, setStitchCost] = useState("0");
  const [shoulderCost, setShoulderCost] = useState("0");
  const [armholeCost, setArmholeCost] = useState("0");
  const [sidejointCost, setSidejointCost] = useState("0");
  const [neckCost, setNeckCost] = useState("0");
  const [hoodCost, setHoodCost] = useState("0");
  const [paipingCost, setPaipingCost] = useState("0");
  const [placketCost, setPlacketCost] = useState("0");
  const [ribCuffCost, setRibCuffCost] = useState("0");
  const [bottomCost, setBottomCost] = useState("0");
  const [vJointCost, setVJointCost] = useState("0");
  const [pottyJointCost, setPottyJointCost] = useState("0");
  const [sampleCost, setSampleCost] = useState("0");
  const [pocketCost, setPocketCost] = useState("0");
  const [bodyCost, setBodyCost] = useState("0");
  const [newOptionCost, setNewOptionCost] = useState("0");

  // Custom options and temporary input fields
  const [customCosts, setCustomCosts] = useState<Array<{ name: string; value: number }>>([]);
  const [newCustomName, setNewCustomName] = useState("");
  const [newCustomValue, setNewCustomValue] = useState("");

  // Leward Workers & Records State
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);
  const [lockedProfileWarning, setLockedProfileWarning] = useState<string | null>(null);
  const [recordSuccessNotice, setRecordSuccessNotice] = useState<string | null>(null);
  const [lewardWorkTab, setLewardWorkTab] = useState<"entry" | "history">("entry");
  const [showAddWorker, setShowAddWorker] = useState(false);

  // New Leward Worker Model fields
  const [lwName, setLwName] = useState("");
  const [lwCard, setLwCard] = useState("");
  const [lwLine, setLwLine] = useState("");
  const [lwDesig, setLwDesig] = useState("");

  // New Leward Work Record fields
  const [lwStyleInput, setLwStyleInput] = useState(""); // style number
  const [lwPocket, setLwPocket] = useState(0);
  const [lwStitch, setLwStitch] = useState(0);
  const [lwShoulder, setLwShoulder] = useState(0);
  const [lwArmhole, setLwArmhole] = useState(0);
  const [lwSidejoint, setLwSidejoint] = useState(0);
  const [lwNeck, setLwNeck] = useState(0);
  const [lwBody, setLwBody] = useState(0);
  const [lwHood, setLwHood] = useState(0);
  const [lwPaiping, setLwPaiping] = useState(0);
  const [lwPlacket, setLwPlacket] = useState(0);
  const [lwRibCuff, setLwRibCuff] = useState(0);
  const [lwBottom, setLwBottom] = useState(0);
  const [lwVJoint, setLwVJoint] = useState(0);
  const [lwPottyJoint, setLwPottyJoint] = useState(0);
  const [lwSample, setLwSample] = useState(0);
  const [lwComplete, setLwComplete] = useState(0);
  const [lwNewOption, setLwNewOption] = useState(0);

  const parsedCost = (val: string) => parseFloat(val) || 0;

  const sumOfAllComponents =
    parsedCost(completeCost) +
    parsedCost(stitchCost) +
    parsedCost(shoulderCost) +
    parsedCost(armholeCost) +
    parsedCost(sidejointCost) +
    parsedCost(neckCost) +
    parsedCost(hoodCost) +
    parsedCost(paipingCost) +
    parsedCost(placketCost) +
    parsedCost(ribCuffCost) +
    parsedCost(bottomCost) +
    parsedCost(vJointCost) +
    parsedCost(pottyJointCost) +
    parsedCost(sampleCost) +
    parsedCost(pocketCost) +
    parsedCost(bodyCost) +
    parsedCost(newOptionCost) +
    customCosts.reduce((acc, c) => acc + c.value, 0);

  // Leward Form state
  const [layNo, setLayNo] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [ratio, setRatio] = useState("1:2:2:1");
  const [cons, setCons] = useState("");
  const [bund, setBund] = useState("");

  // Complete Form state
  const [lotNoForm, setLotNoForm] = useState("");
  const [packedQty, setPackedQty] = useState("");
  const [cartons, setCartons] = useState("");
  const [qcStatusForm, setQcStatusForm] = useState<"Passed" | "Partial" | "Pending">("Passed");
  const [cardNoForm, setCardNoForm] = useState("");
  const [lineNoForm, setLineNoForm] = useState("");

  // Chat input
  const [msgText, setMsgText] = useState("");
  const chatContainerRef = React.useRef<HTMLDivElement>(null);
  const prevChatsLengthRef = React.useRef(chats.length);
  const prevActiveIdRef = React.useRef(activeId);

  const scrollToBottom = (behavior: "smooth" | "auto" = "smooth") => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior,
      });
    }
  };

  const isNearBottom = () => {
    if (!chatContainerRef.current) return true;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    return scrollHeight - scrollTop - clientHeight < 100;
  };

  React.useEffect(() => {
    if (activeId === "chat") {
      // Force smooth scroll to bottom for absolute visibility of recent messages
      const scrollTimer = setTimeout(() => {
        scrollToBottom("smooth");
      }, 100);

      const backupTimer = setTimeout(() => {
        scrollToBottom("auto");
      }, 350);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(backupTimer);
      };
    }
    prevActiveIdRef.current = activeId;
    prevChatsLengthRef.current = chats.length;
  }, [chats.length, activeId]);

  // Problem form state
  const [probCategory, setProbCategory] = useState<"Machine Breakdown" | "Yarn Shortage" | "Electric Issue" | "Operator Absent" | "Other">("Machine Breakdown");
  const [probDesc, setProbDesc] = useState("");
  const [probReportedBy, setProbReportedBy] = useState(() => userProfile ? `${userProfile.name} (Line ${userProfile.lineNumber})` : "");

  // QI Form state
  const [qiLot, setQiLot] = useState("");
  const [qiType, setQiType] = useState("Sleeve Rib Tension");
  const [qiMajor, setQiMajor] = useState("None");
  const [qiMinorCount, setQiMinorCount] = useState("");
  const [qiStatus, setQiStatus] = useState<"Qualified" | "Defected">("Qualified");
  const [qiInspector, setQiInspector] = useState(() => userProfile ? userProfile.name : "Sumon Islam");
  const [qiCardNo, setQiCardNo] = useState(() => userProfile ? userProfile.cardNumber || "1346" : "1346");
  const [qiQty, setQiQty] = useState("12");
  const [qiTcNo, setQiTcNo] = useState("1221");
  const [qiMNo, setQiMNo] = useState("-");
  const [qiLine, setQiLine] = useState(() => userProfile ? userProfile.lineNumber || "Line 5" : "Line 5");
  const [qiSearch, setQiSearch] = useState("");
  const [showQiModal, setShowQiModal] = useState(false);

  // Infinite-rows piece rate salary calculation tool
  interface SalaryCalcRow {
    id: string;
    pieces: string;
    rate: string;
  }

  const [salaryCalcRows, setSalaryCalcRows] = useState<SalaryCalcRow[]>(() => {
    const saved = localStorage.getItem("salary_calc_rows_v5");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [
      { id: "1", pieces: "", rate: "" },
      { id: "2", pieces: "", rate: "" },
      { id: "3", pieces: "", rate: "" },
      { id: "4", pieces: "", rate: "" },
      { id: "5", pieces: "", rate: "" },
      { id: "6", pieces: "", rate: "" },
      { id: "7", pieces: "", rate: "" },
      { id: "8", pieces: "", rate: "" },
      { id: "9", pieces: "", rate: "" },
      { id: "10", pieces: "", rate: "" }
    ];
  });

  useEffect(() => {
    localStorage.setItem("salary_calc_rows_v5", JSON.stringify(salaryCalcRows));
  }, [salaryCalcRows]);

  // Salary form state
  const [salWorkerName, setSalWorkerName] = useState("");
  const [salCardNo, setSalCardNo] = useState("");
  const [salPieces, setSalPieces] = useState("");
  const [salRate, setSalRate] = useState("15");

  // Manpower report active state
  const [selectedReportDate, setSelectedReportDate] = useState("2026-05-31");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  // Custom Production Reports state (exactly like picture layout)
  const [selectedProdDate, setSelectedProdDate] = useState("2026-06-01");
  const [selectedProdShift, setSelectedProdShift] = useState("2ND");
  const [prodSaveStatus, setProdSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  
  const [prodReportsCustom, setProdReportsCustom] = useState<ProductionReportCustom[]>(() => {
    const cached = localStorage.getItem("sweater_custom_production_reports_v2");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    return [
      {
        id: "prod-2026-06-01-2ND",
        date: "2026-06-01",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "456",
        workingTime: "700",
        targetQuantity: "16315",
        linking12G: "8003",
        linking7G: "8926",
        sample: "73",
        secondLinking: "0",
        trimming: "14076",
        mending: "15053",
        reTrimming: "8020",
        zipperAttached: "3010"
      },
      {
        id: "prod-2026-06-01-1ST",
        date: "2026-06-01",
        shift: "1ST",
        totalMachines: "480",
        runningOperators: "460",
        workingTime: "480",
        targetQuantity: "11000",
        linking12G: "5400",
        linking7G: "5100",
        sample: "50",
        secondLinking: "0",
        trimming: "9000",
        mending: "9500",
        reTrimming: "5000",
        zipperAttached: "2000"
      },
      {
        id: "prod-2026-05-31-2ND",
        date: "2026-05-31",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "450",
        workingTime: "700",
        targetQuantity: "16000",
        linking12G: "7900",
        linking7G: "8800",
        sample: "60",
        secondLinking: "0",
        trimming: "13500",
        mending: "14800",
        reTrimming: "7800",
        zipperAttached: "2900"
      },
      {
        id: "prod-2026-05-31-1ST",
        date: "2026-05-31",
        shift: "1ST",
        totalMachines: "480",
        runningOperators: "452",
        workingTime: "480",
        targetQuantity: "11000",
        linking12G: "5200",
        linking7G: "5300",
        sample: "45",
        secondLinking: "0",
        trimming: "9100",
        mending: "9400",
        reTrimming: "5100",
        zipperAttached: "2100"
      },
      {
        id: "prod-2026-05-30-2ND",
        date: "2026-05-30",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "455",
        workingTime: "700",
        targetQuantity: "16300",
        linking12G: "8100",
        linking7G: "8700",
        sample: "70",
        secondLinking: "0",
        trimming: "13800",
        mending: "14900",
        reTrimming: "7900",
        zipperAttached: "2950"
      },
      {
        id: "prod-2026-05-29-2ND",
        date: "2026-05-29",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "458",
        workingTime: "700",
        targetQuantity: "16500",
        linking12G: "8200",
        linking7G: "9000",
        sample: "80",
        secondLinking: "0",
        trimming: "14200",
        mending: "15200",
        reTrimming: "8100",
        zipperAttached: "3100"
      },
      {
        id: "prod-2026-05-28-1ST",
        date: "2026-05-28",
        shift: "1ST",
        totalMachines: "480",
        runningOperators: "448",
        workingTime: "480",
        targetQuantity: "11000",
        linking12G: "5100",
        linking7G: "5250",
        sample: "40",
        secondLinking: "0",
        trimming: "8900",
        mending: "9200",
        reTrimming: "4900",
        zipperAttached: "1950"
      },
      {
        id: "prod-2026-05-27-2ND",
        date: "2026-05-27",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "453",
        workingTime: "700",
        targetQuantity: "16200",
        linking12G: "7950",
        linking7G: "8600",
        sample: "65",
        secondLinking: "0",
        trimming: "13600",
        mending: "14600",
        reTrimming: "7700",
        zipperAttached: "2850"
      },
      {
        id: "prod-2026-05-25-1ST",
        date: "2026-05-25",
        shift: "1ST",
        totalMachines: "480",
        runningOperators: "451",
        workingTime: "480",
        targetQuantity: "11000",
        linking12G: "5300",
        linking7G: "5200",
        sample: "55",
        secondLinking: "0",
        trimming: "9200",
        mending: "9350",
        reTrimming: "5150",
        zipperAttached: "2050"
      },
      {
        id: "prod-2026-05-22-2ND",
        date: "2026-05-22",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "456",
        workingTime: "700",
        targetQuantity: "16400",
        linking12G: "8150",
        linking7G: "8850",
        sample: "75",
        secondLinking: "0",
        trimming: "14100",
        mending: "15100",
        reTrimming: "8050",
        zipperAttached: "3050"
      },
      {
        id: "prod-2026-05-20-2ND",
        date: "2026-05-20",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "457",
        workingTime: "700",
        targetQuantity: "16300",
        linking12G: "8000",
        linking7G: "8750",
        sample: "70",
        secondLinking: "0",
        trimming: "13900",
        mending: "15000",
        reTrimming: "7950",
        zipperAttached: "2980"
      },
      {
        id: "prod-2026-05-15-2ND",
        date: "2026-05-15",
        shift: "2ND",
        totalMachines: "480",
        runningOperators: "452",
        workingTime: "700",
        targetQuantity: "16100",
        linking12G: "7880",
        linking7G: "8550",
        sample: "62",
        secondLinking: "0",
        trimming: "13500",
        mending: "14500",
        reTrimming: "7650",
        zipperAttached: "2800"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("sweater_custom_production_reports_v2", JSON.stringify(prodReportsCustom));
  }, [prodReportsCustom]);

  // Load from database on startup to allow robust multi-device/multi-user syncing of history
  useEffect(() => {
    fetch("/api/db/customProdReports")
      .then(res => {
        if (res.ok) {
          return res.json();
        }
      })
      .then(data => {
        if (data && Array.isArray(data) && data.length > 0) {
          setProdReportsCustom(data);
          localStorage.setItem("sweater_custom_production_reports_v2", JSON.stringify(data));
        }
      })
      .catch(err => console.warn("Error loading custom production reports:", err));
  }, []);

  // --- DYNAMICALLY ISOLATED SUPERVISOR DATA ENGINE (Keyed by userProfile.mobileNumber) ---
  const [supProfile, setSupProfile] = useState<SupervisorProfile | null>(userProfile);
  const [selectedSupDate, setSelectedSupDate] = useState("2026-06-02");
  const [supWorkersByDateMap, setSupWorkersByDateMap] = useState<Record<string, CustomWorkerRow[]>>({});
  const [supWorkers, setSupWorkers] = useState<CustomWorkerRow[]>([]);
  const [supHandovers, setSupHandovers] = useState<SupervisorHandover[]>([]);
  const [supSyncLoading, setSupSyncLoading] = useState(false);

  const [supProfName, setSupProfName] = useState(() => userProfile ? userProfile.name : "Sumon Islam");
  const [supProfFactory, setSupProfFactory] = useState(() => userProfile ? userProfile.factoryName : "");
  const [supProfCard, setSupProfCard] = useState(() => userProfile ? userProfile.cardNumber : "");
  const [supProfLine, setSupProfLine] = useState(() => userProfile ? userProfile.lineNumber : "Line 5");
  const [supProfMobile, setSupProfMobile] = useState(() => userProfile ? userProfile.mobileNumber : "");
  const [supProfAvatar, setSupProfAvatar] = useState(() => userProfile ? (userProfile.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80") : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80");
  const [supProfIsEditing, setSupProfIsEditing] = useState(false);
  const [supProfSaveStatus, setSupProfSaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  const getSupWorkersForDate = (date: string) => {
    // 1. Check in our state map
    if (supWorkersByDateMap[date]) {
      return supWorkersByDateMap[date];
    }
    // 2. Check in localStorage
    if (userProfile && userProfile.mobileNumber) {
      const mobile = userProfile.mobileNumber;
      const cached = localStorage.getItem(`sweater_sup_workers_${mobile}_${date}`);
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {}
      }
    }
    
    // 3. Fallback to a previous day's sheet (if any exists!) so the operator names are maintained
    const datesWithSheets = Object.keys(supWorkersByDateMap).filter(d => d !== "legacy" && d < date).sort();
    if (datesWithSheets.length > 0) {
      const closestPastDate = datesWithSheets[datesWithSheets.length - 1];
      const clonedList = supWorkersByDateMap[closestPastDate].map(w => ({
        ...w,
        status: "p" as const, // reset presence to present
        achievement: 0 // reset achievement to 0 for a new day
      }));
      return clonedList;
    }

    // 4. Fallback to legacy general sheet if available in state map
    if (supWorkersByDateMap["legacy"]) {
      const clonedLegacy = supWorkersByDateMap["legacy"].map(w => ({
        ...w,
        status: "p" as const,
        achievement: 0
      }));
      return clonedLegacy;
    }

    // 5. Check legacy localStorage key "sweater_sup_workers_" + mobile
    if (userProfile && userProfile.mobileNumber) {
      const mobile = userProfile.mobileNumber;
      const cachedLegacy = localStorage.getItem("sweater_sup_workers_" + mobile);
      if (cachedLegacy) {
        try {
          const parsed = JSON.parse(cachedLegacy);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const clonedLegacy = parsed.map((w: any) => ({
              ...w,
              status: "p" as const,
              achievement: 0
            }));
            return clonedLegacy;
          }
        } catch (e) {}
      }
    }

    // 6. Hardcoded default 10 workers
    return [
      { id: "w-1", workerName: "Sakib", status: "p" as const, target: 60, achievement: 62 },
      { id: "w-2", workerName: "Nahid", status: "p" as const, target: 50, achievement: 55 },
      { id: "w-3", workerName: "Selim", status: "p" as const, target: 70, achievement: 72 },
      { id: "w-4", workerName: "Ismail", status: "a" as const, target: 60, achievement: 65 },
      { id: "w-5", workerName: "Rahul", status: "p" as const, target: 60, achievement: 63 },
      { id: "w-6", workerName: "Shahin", status: "p" as const, target: 50, achievement: 60 },
      { id: "w-7", workerName: "kamrul", status: "p" as const, target: 55, achievement: 62 },
      { id: "w-8", workerName: "shakil", status: "a" as const, target: 60, achievement: 65 },
      { id: "w-9", workerName: "Habib", status: "p" as const, target: 60, achievement: 50 },
      { id: "w-10", workerName: "Nobi", status: "p" as const, target: 70, achievement: 62 }
    ];
  };

  // Load and sync isolated supervisor data whenever userProfile's mobile number changes
  useEffect(() => {
    if (!userProfile || !userProfile.mobileNumber) return;

    setSupSyncLoading(true);
    const mobile = userProfile.mobileNumber;

    // A. PROFILE LOGIC: Load local cache or default to userProfile
    const localProfileCached = localStorage.getItem("sweater_sup_profile_" + mobile);
    let initialProfile: SupervisorProfile | null = null;
    if (localProfileCached) {
      try {
        initialProfile = JSON.parse(localProfileCached);
      } catch (e) {}
    }
    if (!initialProfile) {
      initialProfile = {
        name: userProfile.name,
        factoryName: userProfile.factoryName,
        cardNumber: userProfile.cardNumber,
        lineNumber: userProfile.lineNumber,
        mobileNumber: userProfile.mobileNumber,
        avatarUrl: userProfile.avatarUrl
      };
    }
    setSupProfile(initialProfile);
    setSupProfName(initialProfile.name || "");
    setSupProfFactory(initialProfile.factoryName || "");
    setSupProfCard(initialProfile.cardNumber || "");
    setSupProfLine(initialProfile.lineNumber || "Line 5");
    setSupProfMobile(initialProfile.mobileNumber || "");
    setSupProfAvatar(initialProfile.avatarUrl || userProfile.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80");

    // B. WORKERS LOGIC: Load local cache of dates or legacy workers
    const localMap: Record<string, CustomWorkerRow[]> = {};
    const baseDate = new Date();
    for (let i = 0; i < 31; i++) {
      const d = new Date();
      d.setDate(baseDate.getDate() - i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;
      
      const cached = localStorage.getItem(`sweater_sup_workers_${mobile}_${dateStr}`);
      if (cached) {
        try {
          localMap[dateStr] = JSON.parse(cached);
        } catch (e) {}
      }
    }
    
    const localWorkersCached = localStorage.getItem("sweater_sup_workers_" + mobile);
    if (localWorkersCached) {
      try {
        localMap["legacy"] = JSON.parse(localWorkersCached);
      } catch (e) {}
    }
    setSupWorkersByDateMap(localMap);

    // C. HANDOVERS LOGIC: Load local cache or default to empty
    const localHandoversCached = localStorage.getItem("sweater_sup_handovers_" + mobile);
    let initialHandovers: SupervisorHandover[] = [];
    if (localHandoversCached) {
      try {
        initialHandovers = JSON.parse(localHandoversCached);
      } catch (e) {}
    }
    setSupHandovers(initialHandovers);

    // D. BACKGROUND SYNC FROM CLOUD
    const fetchCloudData = async () => {
      try {
        // Retrieve master profiles to see if any info changed online
        const resProf = await fetch("/api/db/userProfiles");
        if (resProf.ok) {
          const profiles = await resProf.json();
          const matched = profiles.find((p: any) => p.mobileNumber === mobile);
          if (matched) {
            const upProf = {
              name: matched.name,
              factoryName: matched.factoryName,
              cardNumber: matched.cardNumber,
              lineNumber: matched.lineNumber,
              mobileNumber: matched.mobileNumber,
              avatarUrl: matched.avatarUrl
            };
            setSupProfile(upProf);
            localStorage.setItem("sweater_sup_profile_" + mobile, JSON.stringify(upProf));
          }
        }

        // Retrieve workers sheet documents
        const resWorkers = await fetch("/api/db/workers");
        if (resWorkers.ok) {
          const workersDocs = await resWorkers.json();
          const relevantDocs = workersDocs.filter((doc: any) => doc.id === "workers_sheet_" + mobile || doc.id.startsWith("workers_sheet_" + mobile + "_"));
          
          const sheetsMap: Record<string, CustomWorkerRow[]> = { ...localMap };
          relevantDocs.forEach((doc: any) => {
            if (doc.id === "workers_sheet_" + mobile) {
              sheetsMap["legacy"] = doc.list;
            } else {
              const parts = doc.id.split("_");
              const datePart = parts[parts.length - 1]; // e.g. "2026-06-02"
              sheetsMap[datePart] = doc.list;
              localStorage.setItem(`sweater_sup_workers_${mobile}_${datePart}`, JSON.stringify(doc.list));
            }
          });
          
          setSupWorkersByDateMap(sheetsMap);
        }

        // Retrieve handovers sheet document
        const resHandovers = await fetch("/api/db/handovers");
        if (resHandovers.ok) {
          const handoversDocs = await resHandovers.json();
          const sheetDoc = handoversDocs.find((doc: any) => doc.id === "handovers_sheet_" + mobile);
          if (sheetDoc && Array.isArray(sheetDoc.list)) {
            setSupHandovers(sheetDoc.list);
            localStorage.setItem("sweater_sup_handovers_" + mobile, JSON.stringify(sheetDoc.list));
          }
        }
      } catch (err) {
        console.warn("Error background syncing supervisor data from cloud:", err);
      } finally {
        setSupSyncLoading(false);
      }
    };

    fetchCloudData();
  }, [userProfile?.mobileNumber]);

  // Synchronize active supWorkers when selectedSupDate, mobile number, or map changes
  useEffect(() => {
    if (!userProfile || !userProfile.mobileNumber) return;
    const list = getSupWorkersForDate(selectedSupDate);
    setSupWorkers(list);
  }, [selectedSupDate, userProfile?.mobileNumber, Object.keys(supWorkersByDateMap).length]);

  // Persist workers log
  const saveSupervisorWorkers = (updatedList: CustomWorkerRow[]) => {
    if (!userProfile || !userProfile.mobileNumber) return;
    const mobile = userProfile.mobileNumber;
    
    // 1. Update active state
    setSupWorkers(updatedList);
    
    // 2. Update map state
    setSupWorkersByDateMap(prev => ({
      ...prev,
      [selectedSupDate]: updatedList
    }));

    // 3. Save to localStorage
    localStorage.setItem(`sweater_sup_workers_${mobile}_${selectedSupDate}`, JSON.stringify(updatedList));
    localStorage.setItem(`sweater_sup_workers_${mobile}`, JSON.stringify(updatedList));

    // 4. Save to database (individual date sheet document)
    fetch("/api/db/workers/save-one", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: `workers_sheet_${mobile}_${selectedSupDate}`,
        list: updatedList,
        date: selectedSupDate
      })
    }).catch(err => console.warn("Error background saving supervisor workers for date:", err));

    // 5. Save to the legacy document to maintain total backward compatibility
    fetch("/api/db/workers/save-one", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: `workers_sheet_${mobile}`,
        list: updatedList
      })
    }).catch(err => console.warn("Error background saving legacy supervisor workers:", err));
  };

  // Persist handovers list
  const saveSupervisorHandovers = (updatedList: SupervisorHandover[]) => {
    if (!userProfile || !userProfile.mobileNumber) return;
    const mobile = userProfile.mobileNumber;
    setSupHandovers(updatedList);
    localStorage.setItem("sweater_sup_handovers_" + mobile, JSON.stringify(updatedList));

    fetch("/api/db/handovers/save-one", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: "handovers_sheet_" + mobile,
        list: updatedList
      })
    }).catch(err => console.warn("Error background saving supervisor handovers:", err));
  };

  // Timesheet grid salary system
  const [tsOperatorName, setTsOperatorName] = useState(() => {
    return timesheetConfigs[0]?.tsOperatorName || (userProfile ? userProfile.name : "Sumon Islam");
  });
  const [tsCardNo, setTsCardNo] = useState(() => {
    return timesheetConfigs[0]?.tsCardNo || (userProfile ? userProfile.cardNumber || "1346" : "1346");
  });
  const [tsMonth, setTsMonth] = useState(() => {
    return timesheetConfigs[0]?.tsMonth || "May";
  });
  const [tsSection, setTsSection] = useState(() => {
    return timesheetConfigs[0]?.tsSection || "Knitting";
  });
  const [tsSupervisor, setTsSupervisor] = useState(() => {
    return timesheetConfigs[0]?.tsSupervisor || "Selim";
  });
  const [tsLineNo, setTsLineNo] = useState(() => {
    return timesheetConfigs[0]?.tsLineNo || (userProfile ? userProfile.lineNumber || "05" : "05");
  });
  const [tsYear, setTsYear] = useState(() => {
    return timesheetConfigs[0]?.tsYear || "2026";
  });

  const [tsStyles, setTsStyles] = useState<{id: string; name: string}[]>(() => {
    return timesheetConfigs[0]?.tsStyles || [
      { id: "style_1", name: "xm09" },
      { id: "style_2", name: "xm07" },
      { id: "style_3", name: "xm08" }
    ];
  });

  const [tsGrid, setTsGrid] = useState<Record<string, string>>(() => {
    return timesheetGrids[0]?.tsGrid || {};
  });

  // Sync inward when parent state is hydrated or fetched asynchronously from the cloud database
  useEffect(() => {
    if (timesheetConfigs[0]) {
      const p = timesheetConfigs[0];
      setTsOperatorName(p.tsOperatorName);
      setTsCardNo(p.tsCardNo);
      setTsMonth(p.tsMonth);
      setTsSection(p.tsSection);
      setTsSupervisor(p.tsSupervisor);
      setTsLineNo(p.tsLineNo);
      setTsYear(p.tsYear);
      setTsStyles(p.tsStyles);
    }
  }, [timesheetConfigs]);

  useEffect(() => {
    if (timesheetGrids[0]) {
      setTsGrid(timesheetGrids[0].tsGrid || {});
    }
  }, [timesheetGrids]);

  // Synchronize local states with top-level parent props for Firestore persistence
  useEffect(() => {
    const p = timesheetConfigs[0];
    if (!p ||
        p.tsOperatorName !== tsOperatorName ||
        p.tsCardNo !== tsCardNo ||
        p.tsMonth !== tsMonth ||
        p.tsSection !== tsSection ||
        p.tsSupervisor !== tsSupervisor ||
        p.tsLineNo !== tsLineNo ||
        p.tsYear !== tsYear ||
        JSON.stringify(p.tsStyles) !== JSON.stringify(tsStyles)) {
      setTimesheetConfigs([{
        id: "timesheet-meta",
        tsOperatorName,
        tsCardNo,
        tsMonth,
        tsSection,
        tsSupervisor,
        tsLineNo,
        tsYear,
        tsStyles
      }]);
    }
  }, [tsOperatorName, tsCardNo, tsMonth, tsSection, tsSupervisor, tsLineNo, tsYear, tsStyles, setTimesheetConfigs]);

  useEffect(() => {
    const g = timesheetGrids[0];
    if (!g || JSON.stringify(g.tsGrid) !== JSON.stringify(tsGrid)) {
      setTimesheetGrids([{
        id: "timesheet-grid-data",
        tsGrid
      }]);
    }
  }, [tsGrid, setTimesheetGrids]);

  const activeReportIndex = manpowerReports.findIndex(r => r.date === selectedReportDate);
  const activeReport = activeReportIndex !== -1 ? manpowerReports[activeReportIndex] : null;

  useEffect(() => {
    if (!activeReport) {
      const defaultNewReport: ManpowerReportData = {
        id: "rep-" + selectedReportDate,
        date: selectedReportDate,
        pm: "00",
        inCharge: "00",
        linkingSupervisor: "00",
        technician: "00",
        disIncharge: "00",
        distributor: "00",
        assistantDistributorOperator: "00",
        totalLinkingOperator: "00",
        totalPresentOperator: "00",
        absentLinking: "00",
        linkingQi: "00",
        alterationMan: "00",
        autoBertakSup: "00",
        bartakOperator: "00",
        overlockOperator: "00",
        autoLinkingOperator: "00",
        autoBarAssistant: "00",
        
        totalTrimmingOperator: "00",
        totalPresentTrimmingOperator: "00",
        absentTrimming: "00",
        trimmingQi: "00",
        trimmingSupervisor: "00",
        
        totalMendingOperator: "00",
        totalPresentMendingOperator: "00",
        absentMending: "00",
        mendingQi: "00",
        mendingSupervisor: "00",
        lightCheckOperator: "00"
      };

      setManpowerReports(prev => [...prev, defaultNewReport]);
    }
  }, [selectedReportDate, activeReport, setManpowerReports]);

  const updateReportField = (field: keyof ManpowerReportData, value: string) => {
    if (activeReportIndex !== -1) {
      setManpowerReports(prev => {
        const copy = [...prev];
        copy[activeReportIndex] = {
          ...copy[activeReportIndex],
          [field]: value
        };
        return copy;
      });
    }
  };

  const handleManualSave = () => {
    setSaveStatus("saving");
    // Ensure persistence is immediate
    localStorage.setItem("sweater_manpowerReports", JSON.stringify(manpowerReports));
    setTimeout(() => {
      setSaveStatus("saved");
      setTimeout(() => {
        setSaveStatus("idle");
      }, 3500);
    }, 600);
  };

  useEffect(() => {
    localStorage.setItem("ts_operator_name", tsOperatorName);
    localStorage.setItem("ts_card_no", tsCardNo);
    localStorage.setItem("ts_month", tsMonth);
    localStorage.setItem("ts_section", tsSection);
    localStorage.setItem("ts_supervisor", tsSupervisor);
    localStorage.setItem("ts_line_no", tsLineNo);
    localStorage.setItem("ts_year", tsYear);
    localStorage.setItem("ts_styles_v2", JSON.stringify(tsStyles));
    localStorage.setItem("ts_grid_v2", JSON.stringify(tsGrid));
  }, [tsOperatorName, tsCardNo, tsMonth, tsSection, tsSupervisor, tsLineNo, tsYear, tsStyles, tsGrid]);

  // Worker form state
  const [manpowerTab, setManpowerTab] = useState<"report" | "roster">("report");
  const [workName, setWorkName] = useState("");
  const [workCard, setWorkCard] = useState("");
  const [workGrade, setWorkGrade] = useState<"A" | "B" | "C">("A");
  const [workPhone, setWorkPhone] = useState("");
  const [workShift, setWorkShift] = useState<"Day" | "Night">("Day");

  // Production Form State
  const [prodHour, setProdHour] = useState("13:00 - 14:00");
  const [prodTarget, setProdTarget] = useState("500");
  const [prodActual, setProdActual] = useState("");
  const [prodRejected, setProdRejected] = useState("5");

  // Job Age Calculator state
  const [jobJoiningDate, setJobJoiningDate] = useState(() => {
    return localStorage.getItem("job_joining_date") || "13/06/2020";
  });

  // VIP Form state
  const [vipTitle, setVipTitle] = useState("");
  const [vipContent, setVipContent] = useState("");
  const [vipPriority, setVipPriority] = useState<"High" | "Medium" | "Low">("High");

  // Supervisor Form State
  const [supName, setSupName] = useState(() => userProfile ? userProfile.name : "");
  const [supLine, setSupLine] = useState(() => userProfile ? userProfile.lineNumber : "Line 1");
  const [supRemarks, setSupRemarks] = useState("");

  // Sync state values with user profile when loaded or altered
  React.useEffect(() => {
    if (userProfile) {
      setProbReportedBy(`${userProfile.name} (Line ${userProfile.lineNumber})`);
      setQiInspector(userProfile.name);
      setQiCardNo(userProfile.cardNumber || "1346");
      setQiLine(userProfile.lineNumber || "Line 5");
      setSupName(userProfile.name);
      setSupLine(userProfile.lineNumber);
      setStyleFactoryName(userProfile.factoryName);
    }
  }, [userProfile]);

  // 1. Style Dispatcher (Saves dynamic customized costing collection)
  const handleAddStyle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!styleCode) return;
    const newStyle: Style = {
      id: "s-" + Date.now(),
      styleName: "Style " + styleCode,
      styleCode: styleCode,
      factoryName: styleFactoryName,
      buyer: "H&M",
      quantity: 1,
      orderDate: new Date().toISOString().split("T")[0],
      status: "In Progress",
      imageUrl: styleImgUrl,
      completeCost: parsedCost(completeCost),
      stitchCost: parsedCost(stitchCost),
      shoulderCost: parsedCost(shoulderCost),
      armholeCost: parsedCost(armholeCost),
      sidejointCost: parsedCost(sidejointCost),
      neckCost: parsedCost(neckCost),
      hoodCost: parsedCost(hoodCost),
      paipingCost: parsedCost(paipingCost),
      placketCost: parsedCost(placketCost),
      ribCuffCost: parsedCost(ribCuffCost),
      bottomCost: parsedCost(bottomCost),
      vJointCost: parsedCost(vJointCost),
      pottyJointCost: parsedCost(pottyJointCost),
      sampleCost: parsedCost(sampleCost),
      pocketCost: parsedCost(pocketCost),
      bodyCost: parsedCost(bodyCost),
      newOptionCost: parsedCost(newOptionCost),
      customCosts: [...customCosts],
      totalPrice: sumOfAllComponents,
    };
    setStyles([newStyle, ...styles]);
    
    // Reset states
    setStyleCode("");
    setStyleFactoryName("");
    setStyleImgUrl("");
    setCompleteCost("0");
    setStitchCost("0");
    setShoulderCost("0");
    setArmholeCost("0");
    setSidejointCost("0");
    setNeckCost("0");
    setHoodCost("0");
    setPaipingCost("0");
    setPlacketCost("0");
    setRibCuffCost("0");
    setBottomCost("0");
    setVJointCost("0");
    setPottyJointCost("0");
    setSampleCost("0");
    setPocketCost("0");
    setBodyCost("0");
    setNewOptionCost("0");
    setCustomCosts([]);
    setShowNewDesignForm(false);
  };

  // 2. Leward Note Dispatcher
  const handleAddLeward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!layNo || !rollNo || !cons || !bund) return;
    const newNote: LewardNote = {
      id: "l-" + Date.now(),
      layNo,
      rollNo,
      cuttingRatio: ratio,
      fabricConsumption: parseFloat(cons) || 0,
      totalBundles: parseInt(bund) || 0,
      date: new Date().toISOString().split("T")[0],
    };
    setLewardNotes([newNote, ...lewardNotes]);
    setLayNo("");
    setRollNo("");
    setCons("");
    setBund("");
  };

  // 2b. Leward Operator Profile and Work Records Logic
  const handleAddLewardWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lwName.trim()) return;
    const newWorker: LewardWorker = {
      id: "lworker-" + Date.now(),
      creatorUserId: userProfile?.id || "unknown",
      name: lwName.trim(),
      cardNo: lwCard.trim() || "N/A",
      lineNo: lwLine.trim() || userProfile?.lineNumber || "Line 1",
      designation: lwDesig.trim() || "Operator",
    };
    setLewardWorkers([newWorker, ...lewardWorkers]);
    setLwName("");
    setLwCard("");
    setLwLine("");
    setLwDesig("");
    setShowAddWorker(false);
    setSelectedWorkerId(newWorker.id);
  };

  const handleAddLewardWorkRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorkerId) {
      alert("দয়া করে একজন ওয়ার্কার প্রোফাইল সিলেক্ট করুন!");
      return;
    }
    if (!lwStyleInput.trim()) {
      alert("দয়া করে স্টাইল নাম্বার লিখুন বা সিলেক্ট করুন!");
      return;
    }
    const newRecord: LewardWorkRecord = {
      id: "lwrec-" + Date.now(),
      workerId: selectedWorkerId,
      creatorUserId: userProfile?.id || "unknown",
      styleNumber: lwStyleInput.trim(),
      pocket: lwPocket,
      stitch: lwStitch,
      shoulder: lwShoulder,
      armhole: lwArmhole,
      sidejoint: lwSidejoint,
      neck: lwNeck,
      body: lwBody,
      hood: lwHood,
      paiping: lwPaiping,
      placket: lwPlacket,
      ribCuff: lwRibCuff,
      bottom: lwBottom,
      vJoint: lwVJoint,
      pottyJoint: lwPottyJoint,
      sample: lwSample,
      complete: lwComplete,
      newOption: lwNewOption,
      date: new Date().toLocaleDateString('bn-BD') + " " + new Date().toLocaleTimeString('en-US', {hour: '2-digit', minute:'2-digit'}),
    };
    setLewardWorkRecords([newRecord, ...lewardWorkRecords]);
    
    // Reset quantity inputs back to 0
    setLwPocket(0);
    setLwStitch(0);
    setLwShoulder(0);
    setLwArmhole(0);
    setLwSidejoint(0);
    setLwNeck(0);
    setLwBody(0);
    setLwHood(0);
    setLwPaiping(0);
    setLwPlacket(0);
    setLwRibCuff(0);
    setLwBottom(0);
    setLwVJoint(0);
    setLwPottyJoint(0);
    setLwSample(0);
    setLwComplete(0);
    setLwNewOption(0);
    setRecordSuccessNotice("কাজের হিসাব রেকর্ডটি চমৎকারভাবে সফলভাবে সেভ করা হয়েছে!");
    setTimeout(() => {
      setRecordSuccessNotice(null);
    }, 4000);
  };

  const handleDeleteLewardWorker = (workerId: string) => {
    if (!isAdmin) {
      alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
      return;
    }
    if (confirm("আপনি কি নিশ্চিতভাবে এই ওয়ার্কার প্রোফাইল ও তার সকল কাজের হিসাব ডিলিট করতে চান? এই কাজ আর ফেরত আনা যাবে না।")) {
      setLewardWorkers(lewardWorkers.filter(w => w.id !== workerId));
      setLewardWorkRecords(lewardWorkRecords.filter(r => r.workerId !== workerId));
      if (selectedWorkerId === workerId) {
        setSelectedWorkerId(null);
      }
    }
  };

  const handleDeleteLewardRecord = (recordId: string) => {
    if (!isAdmin) {
      alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
      return;
    }
    if (confirm("এই কাজের হিসাব রেকর্ডটি ডিলিট করতে চান?")) {
      setLewardWorkRecords(lewardWorkRecords.filter(r => r.id !== recordId));
    }
  };

  // 3. Complete Note Dispatcher
  const handleAddCompleteNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lotNoForm || !packedQty || !cartons) return;
    const newComplete: CompleteNote = {
      id: "c-" + Date.now(),
      lotNo: lotNoForm,
      packedQuantity: parseInt(packedQty) || 0,
      cartoonCount: parseInt(cartons) || 0,
      qualityPassedStatus: qcStatusForm,
      date: new Date().toISOString().split("T")[0],
      overtimeHours: new Array(31).fill(0),
      cardNumber: cardNoForm || undefined,
      lineNumber: lineNoForm || undefined,
    };
    setCompleteNotes([newComplete, ...completeNotes]);
    setActiveNoteId(newComplete.id);
    setLotNoForm("");
    setPackedQty("");
    setCartons("");
    setCardNoForm("");
    setLineNoForm("");
  };

  // 4. Chat Dispatcher
  const handleSendChatLocally = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      sender: userProfile ? userProfile.name : "Sumon Islam",
      senderId: userProfile ? userProfile.id : "u-guest",
      text: msgText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isMe: true,
      mobileNumber: userProfile ? userProfile.mobileNumber : undefined,
      cardNumber: userProfile ? userProfile.cardNumber : undefined,
      lineNumber: userProfile ? userProfile.lineNumber : undefined,
      avatarUrl: userProfile ? userProfile.avatarUrl : undefined,
      createdAt: Date.now(),
    };

    const memoText = msgText.toLowerCase();
    setMsgText("");

    // Add user message to state immediately for instantaneous local preview
    setChats((prev) => [...prev, userMsg]);

    // Post user's message to backend Express server
    fetch("/api/chats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userMsg)
    }).then(async (res) => {
      if (res.ok) {
        const fetchRes = await fetch("/api/chats");
        if (fetchRes.ok) {
          const freshData = await fetchRes.json();
          setChats(freshData.map((m: any) => ({
            ...m,
            isMe: m.senderId === userProfile?.id || m.mobileNumber === userProfile?.mobileNumber
          })));
        }
      }
    }).catch(err => console.warn("Error posting chat msg", err));

    // Simulate smart bot reply matching user context and post it to shared server
    if (aiEnabled) {
      setTimeout(() => {
        fetch("/api/chats/bot-reply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userProfile,
            msgText: userMsg.text,
            chats
          })
        })
        .then(async (res) => {
          if (res && res.ok) {
            const botMsgData = await res.json();
            const botMsg = {
              ...botMsgData,
              id: "msg-bot-" + Date.now(),
              createdAt: botMsgData.createdAt || Date.now()
            };
            // Now persist this bot message on the shared server
            return fetch("/api/chats", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(botMsg)
            });
          }
        })
        .then(async (res) => {
          if (res && res.ok) {
            const refreshRes = await fetch("/api/chats");
            if (refreshRes.ok) {
              const data = await refreshRes.json();
              setChats(data.map((m: any) => ({
                ...m,
                isMe: m.senderId === userProfile?.id || m.mobileNumber === userProfile?.mobileNumber
              })));
            }
          }
        })
        .catch(err => console.warn("Error generating or posting AI bot reply", err));
      }, 2000);
    }
  };

  const handleDeleteChatMessage = async (id: string) => {
    if (!isAdmin) {
      alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
      return;
    }
    try {
      const res = await fetch(`/api/chats/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setChats((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (e) {
      console.warn("Failed to delete chat message", e);
    }
  };

  // 5. Problem Dispatcher
  const handleAddProblemReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!probDesc || !probReportedBy) return;
    const catMapBn = {
      "Machine Breakdown": "মেশিন বিকল",
      "Yarn Shortage": "সুতার অভাব",
      "Electric Issue": "বৈদ্যুতিক সমস্যা",
      "Operator Absent": "অপারেটর অনুপস্থিত",
      "Other": "অন্যান্য"
    };
    const newProb: ProblemReport = {
      id: "p-" + Date.now(),
      category: probCategory,
      categoryBn: catMapBn[probCategory] || "অন্যান্য",
      desc: probDesc,
      status: "Pending",
      reportedBy: probReportedBy,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setProblems([newProb, ...problems]);
    setProbDesc("");
    setProbReportedBy("");
  };

  const handleResolveProblem = (id: string) => {
    setProblems(
      problems.map((p) => (p.id === id ? { ...p, status: p.status === "Pending" ? "Resolved" : "Pending" } : p))
    );
  };

  // 6. QI Dispatcher
  const handleAddQILog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qiCardNo || !qiQty || !qiTcNo || !qiMNo || !qiInspector) return;
    
    // Format timestamp like: "APR 29, 10:53 PM"
    const formattedTimestamp = new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).replace(",", "").toUpperCase();

    const newLog: QILog = {
      id: "q-" + Date.now(),
      cardNumber: qiCardNo,
      qty: qiQty,
      tcNo: qiTcNo,
      mNo: qiMNo,
      inspectorName: qiInspector,
      lineNo: qiLine,
      timestamp: formattedTimestamp,
      avatarUrl: userProfile?.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
    };

    setQiLogs([newLog, ...qiLogs]);
    setShowQiModal(false);
    
    // Clear dynamic inputs, retain profile identifiers based on user login
    setQiQty("");
    setQiTcNo("");
    setQiMNo("-");
  };

  // 7. Dynamic Salary Calculator Helper Functions
  const handleAddCalcRow = () => {
    setSalaryCalcRows([
      ...salaryCalcRows,
      { id: Date.now().toString(), pieces: "", rate: "" }
    ]);
  };

  const handleRemoveCalcRow = (id: string) => {
    if (salaryCalcRows.length === 1) {
      setSalaryCalcRows([{ id: salaryCalcRows[0].id, pieces: "", rate: "" }]);
    } else {
      setSalaryCalcRows(salaryCalcRows.filter(row => row.id !== id));
    }
  };

  const handleUpdateCalcRow = (id: string, field: "pieces" | "rate", value: string) => {
    setSalaryCalcRows(
      salaryCalcRows.map(row => {
        if (row.id === id) {
          return { ...row, [field]: value };
        }
        return row;
      })
    );
  };

  const handleResetSalaryCalc = () => {
    const freshRows = Array.from({ length: 10 }, (_, i) => ({
      id: (Date.now() + i).toString(),
      pieces: "",
      rate: ""
    }));
    setSalaryCalcRows(freshRows);
  };

  // 8. Work Piece-rate Salary Dispatcher
  const handleAddSalarySlip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!salWorkerName || !salPieces || !salRate) return;
    const count = parseInt(salPieces) || 0;
    const rate = parseFloat(salRate) || 0;
    const newSlip: SalarySlip = {
      id: "sal-" + Date.now(),
      workerName: salWorkerName,
      cardNo: salCardNo || "TEMP-" + Math.floor(Math.random() * 900 + 100),
      pieceCount: count,
      ratePerPiece: rate,
      totalSalary: count * rate,
      date: new Date().toISOString().split("T")[0],
    };
    setSalarySlips([newSlip, ...salarySlips]);
    setSalWorkerName("");
    setSalCardNo("");
    setSalPieces("");
  };

  // 9. Manpower / Worker roster Dispatcher
  const handleAddWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workName || !workCard || !workPhone) return;
    const newWorker: Worker = {
      id: "wnd-" + Date.now(),
      name: workName,
      cardNo: workCard,
      grade: workGrade,
      phone: workPhone,
      shift: workShift,
      isPresent: true,
    };
    setWorkers([...workers, newWorker]);
    setWorkName("");
    setWorkCard("");
    setWorkPhone("");
  };

  const handleToggleWorkerAttendance = (id: string) => {
    setWorkers(workers.map((w) => (w.id === id ? { ...w, isPresent: !w.isPresent } : w)));
  };

  // 10. Production hourly dispatch
  const handleAddProductionHour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodActual) return;
    const newHour: ProductionHour = {
      id: "hnd-" + Date.now(),
      hour: prodHour,
      target: parseInt(prodTarget) || 500,
      actual: parseInt(prodActual) || 0,
      rejected: parseInt(prodRejected) || 0,
      lineNo: "Line 1",
    };
    setProductionHours([...productionHours, newHour]);
    setProdActual("");
  };

  // 11. VIP Notes dispatcher
  const handleAddVipNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipTitle || !vipContent) return;
    const newVip: VipNote = {
      id: "vip-" + Date.now(),
      title: vipTitle,
      content: vipContent,
      priority: vipPriority,
      date: new Date().toISOString().split("T")[0],
    };
    setVipNotes([newVip, ...vipNotes]);
    setVipTitle("");
    setVipContent("");
  };

  // 12. Supervisor handoff dispatcher
  const handleAddSupervisorHandoff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName || !supRemarks) return;
    const newHand: SupervisorHandover = {
      id: "hnd-" + Date.now(),
      supervisorName: supName,
      targetLine: supLine,
      remarks: supRemarks,
      activeStatus: "On Shift",
      timestamp: new Date().toLocaleString("bn-BD"),
    };
    setHandovers([newHand, ...handovers]);
    setSupName("");
    setSupRemarks("");
  };

  const handleCompleteHandover = (id: string) => {
    setHandovers(
      handovers.map((h) => (h.id === id ? { ...h, activeStatus: h.activeStatus === "On Shift" ? "Handed Over" : "On Shift" } : h))
    );
  };

  // Delete item handler
  const handleDeleteItem = (idKey: string, sectionType: string) => {
    if (!isAdmin) {
      alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
      return;
    }
    if (sectionType === "styles") setStyles(styles.filter((s) => s.id !== idKey));
    if (sectionType === "leward") setLewardNotes(lewardNotes.filter((n) => n.id !== idKey));
    if (sectionType === "complete") setCompleteNotes(completeNotes.filter((c) => c.id !== idKey));
    if (sectionType === "problems") setProblems(problems.filter((p) => p.id !== idKey));
    if (sectionType === "qi") setQiLogs(qiLogs.filter((q) => q.id !== idKey));
    if (sectionType === "salary") setSalarySlips(salarySlips.filter((s) => s.id !== idKey));
    if (sectionType === "workers") setWorkers(workers.filter((w) => w.id !== idKey));
    if (sectionType === "production") setProductionHours(productionHours.filter((p) => p.id !== idKey));
    if (sectionType === "vip") setVipNotes(vipNotes.filter((v) => v.id !== idKey));
    if (sectionType === "handovers") setHandovers(handovers.filter((h) => h.id !== idKey));
  };

  // Switch according to selected active tab
  const mainContent = (() => {
    switch (activeId) {
    case "style": {
      const filteredStyles = styles.filter(st => {
        if (!styleSearch.trim()) return true;
        return st.styleCode.toLowerCase().includes(styleSearch.toLowerCase());
      });

      const costInputs = [
        { label: "Pocket (৳)", state: pocketCost, setter: setPocketCost },
        { label: "Stitch (৳)", state: stitchCost, setter: setStitchCost },
        { label: "Shoulder (৳)", state: shoulderCost, setter: setShoulderCost },
        { label: "Armhole (৳)", state: armholeCost, setter: setArmholeCost },
        { label: "Sidejoint (৳)", state: sidejointCost, setter: setSidejointCost },
        { label: "Neck (৳)", state: neckCost, setter: setNeckCost },
        { label: "Hood (৳)", state: hoodCost, setter: setHoodCost },
        { label: "Paiping (৳)", state: paipingCost, setter: setPaipingCost },
        { label: "Placket (৳)", state: placketCost, setter: setPlacketCost },
        { label: "Rib+Cuff (৳)", state: ribCuffCost, setter: setRibCuffCost },
        { label: "Bottom (৳)", state: bottomCost, setter: setBottomCost },
        { label: "V. Joint (৳)", state: vJointCost, setter: setVJointCost },
        { label: "Potty Joint (৳)", state: pottyJointCost, setter: setPottyJointCost },
        { label: "Sample (৳)", state: sampleCost, setter: setSampleCost },
        { label: "Complete (৳)", state: completeCost, setter: setCompleteCost },
        { label: "Body (৳)", state: bodyCost, setter: setBodyCost },
        { label: "New Option (৳)", state: newOptionCost, setter: setNewOptionCost },
      ];

      return (
        <div id="sub-style-panel" className="space-y-4 animate-fade-in max-w-[400px] mx-auto pb-12">
          
          {/* Top Search & Create Bar Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-150 shadow-xs space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-450" size={18} />
              <input
                type="text"
                placeholder="Search (খুঁজুন)..."
                value={styleSearch}
                onChange={(e) => setStyleSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 outline-none transition-all placeholder:text-slate-400 font-bold"
              />
            </div>
            
            <button
              onClick={() => setShowNewDesignForm(true)}
              type="button"
              className="w-full text-white font-extrabold py-3.5 px-6 rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs uppercase active:scale-[0.98] cursor-pointer"
              style={{ backgroundColor: "#4f46e5" }}
            >
              <Plus size={16} strokeWidth={3} /> New Design (নতুন ডিজাইন)
            </button>


          </div>

          {/* Create Form Modal Background overlay */}
          {showNewDesignForm && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
              <div className="my-8 bg-white rounded-3xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-slate-150 p-6 space-y-5 flex flex-col relative animate-scale-in">
                
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="text-yellow-500" size={16} /> New Design Registry (নতুন ডিজাইন সংযুক্তি)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowNewDesignForm(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <X size={18} strokeWidth={2.5} />
                  </button>
                </div>

                {/* Main Form content */}
                <form onSubmit={handleAddStyle} className="space-y-4">
                  
                  {/* Select image block */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Select Image</label>
                    <div className="flex items-center gap-4">
                      {styleImgUrl ? (
                        <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-50 shrink-0">
                          <img src={styleImgUrl} alt="Sweater Photo Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <button
                            type="button"
                            onClick={() => setStyleImgUrl("")}
                            className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 hover:bg-red-700 transition-colors shadow-xs"
                          >
                            <XCircle size={14} />
                          </button>
                        </div>
                      ) : (
                        <div className="relative flex-1">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => setStyleImgUrl(reader.result as string);
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="hidden"
                            id="sweater-image-uploader-modal-input"
                          />
                          <label
                            htmlFor="sweater-image-uploader-modal-input"
                            className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-250 hover:border-indigo-500 rounded-2xl bg-slate-50 hover:bg-indigo-50/10 cursor-pointer transition-all select-none text-center"
                          >
                            <span className="text-xs font-bold text-indigo-600">Click here to upload a photo</span>
                            <span className="text-[9px] text-slate-400 mt-0.5 font-semibold">JPG, PNG or WEBP format accepted</span>
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Style Code Number input style */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Style Number / কোড নং</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 222 or SN-5201"
                      value={styleCode}
                      onChange={(e) => setStyleCode(e.target.value)}
                      className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* Factory Name input block */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Factory Name / ফ্যাক্টরি নাম</label>
                    <input
                      type="text"
                      placeholder="e.g. Elegant Apparels Ltd."
                      value={styleFactoryName}
                      onChange={(e) => setStyleFactoryName(e.target.value)}
                      className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* Costing Breakdowns */}
                  <div className="border-t border-slate-100 pt-3">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">Cost Breakdown Component (৳)</h4>
                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                      {costInputs.map((ins, index) => (
                        <div key={index} className="p-2 bg-slate-50 rounded-xl border border-slate-150 flex flex-col justify-between">
                          <label className="text-[9px] font-bold text-slate-500 block leading-tight mb-1">{ins.label}</label>
                          <div className="relative flex items-center">
                            <span className="absolute left-2.5 text-xs font-bold text-slate-400 font-mono font-sans">৳</span>
                            <input
                              type="number"
                              min="0"
                              value={ins.state}
                              onChange={(e) => ins.setter(e.target.value)}
                              onClick={(e) => (e.target as HTMLInputElement).select()}
                              className="w-full pl-6 pr-2 py-1.5 bg-white text-xs font-mono font-bold text-slate-800 border border-slate-200 rounded-lg outline-none focus:border-indigo-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Custom Option blocks */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Custom Option (অন্যান্য খরচ)</h4>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          if (!newCustomName.trim() || !newCustomValue) return;
                          setCustomCosts([
                            ...customCosts,
                            { name: newCustomName.trim(), value: parseFloat(newCustomValue) || 0 }
                          ]);
                          setNewCustomName("");
                          setNewCustomValue("");
                        }}
                        className="text-[9px] bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/40 text-indigo-650 font-bold px-2 py-1 rounded-lg transition-all"
                      >
                        Add Option
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Option name (e.g. Zip Cost)"
                        value={newCustomName}
                        onChange={(e) => setNewCustomName(e.target.value)}
                        className="flex-1 text-xs p-2 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-500 placeholder:text-slate-400"
                      />
                      <div className="relative w-24">
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold font-sans">৳</span>
                        <input
                          type="number"
                          placeholder="0"
                          value={newCustomValue}
                          onChange={(e) => setNewCustomValue(e.target.value)}
                          className="w-full pl-5 pr-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-800 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Custom Option List items selection */}
                    {customCosts.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {customCosts.map((cc, sIdx) => (
                          <div key={sIdx} className="bg-indigo-50 border border-indigo-100 text-slate-700 text-[10px] font-semibold py-0.5 px-2 rounded-full flex items-center gap-1">
                            <span>{cc.name}: <span className="font-mono text-indigo-655 font-sans">৳ {cc.value}</span></span>
                            <button
                              type="button"
                              onClick={() => setCustomCosts(customCosts.filter((_, idx) => idx !== sIdx))}
                              className="text-red-500 hover:text-red-700 p-0.5"
                            >
                              <X size={10} strokeWidth={3} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Summary & price display */}
                  <div className="p-3 bg-indigo-50/50 border border-indigo-100/60 rounded-xl flex items-center justify-between">
                    <div>
                      <h5 className="font-extrabold text-slate-800 text-xs">Total Manufacturing Cost</h5>
                      <p className="text-[9px] text-slate-400 font-medium">Automatic cumulative total</p>
                    </div>
                    <span className="text-xl font-black text-indigo-700 font-sans font-mono">
                      ৳ {sumOfAllComponents}
                    </span>
                  </div>

                  {/* Save button */}
                  <button
                    type="submit"
                    className="w-full text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1 shadow-sm uppercase font-sans"
                    style={{ backgroundColor: "#4f46e5" }}
                  >
                    <Check size={14} strokeWidth={2.5} /> Save to Collection (সংরক্ষণ করুন)
                  </button>

                </form>
              </div>
            </div>
          )}

          {/* Styles Collection dynamic lists */}
          <div className="space-y-6">
            {filteredStyles.length === 0 ? (
              <div className="p-12 text-center text-slate-400 bg-white rounded-3xl border border-slate-150 italic text-xs shadow-xs font-sans">
                {styleSearch.trim() ? "No styles found matching search (কোনো মিল পাওয়া যায়নি)" : "No styles registered. Create one with the '+ New Design' button!"}
              </div>
            ) : (
              filteredStyles.map((st) => {
                const hasDetail = st.totalPrice !== undefined;
                // Get all positive components list for details rendering side-by-side
                const activeComponents = [
                  { name: "Shoulder:", value: st.shoulderCost },
                  { name: "Neck:", value: st.neckCost },
                  { name: "Sidejoint:", value: st.sidejointCost },
                  { name: "Stitch:", value: st.stitchCost },
                  { name: "Armhole:", value: st.armholeCost },
                  { name: "Complete:", value: st.completeCost },
                  { name: "Hood:", value: st.hoodCost },
                  { name: "Paiping:", value: st.paipingCost },
                  { name: "Placket:", value: st.placketCost },
                  { name: "Rib+Cuff:", value: st.ribCuffCost },
                  { name: "Bottom:", value: st.bottomCost },
                  { name: "V. Joint:", value: st.vJointCost },
                  { name: "Potty Joint:", value: st.pottyJointCost },
                  { name: "Sample:", value: st.sampleCost },
                  { name: "Pocket:", value: st.pocketCost },
                  { name: "Body:", value: st.bodyCost },
                  { name: "Option Cost:", value: st.newOptionCost },
                  ...(st.customCosts || []).map(cc => ({ name: cc.name + ":", value: cc.value }))
                ].filter(c => c.value !== undefined && c.value > 0);

                return (
                  <div key={st.id} className="bg-white border border-slate-150 rounded-3xl shadow-xs overflow-hidden hover:shadow-xs transition-shadow duration-300">
                    
                    {/* Sweater frame container with subtle bg */}
                    <div className="p-4 bg-slate-50 flex justify-center items-center">
                      {st.imageUrl ? (
                        <img 
                          src={st.imageUrl} 
                          alt={`Sweater Style ${st.styleCode}`} 
                          className="w-full h-[220px] object-cover rounded-2xl" 
                          referrerPolicy="no-referrer" 
                        />
                      ) : (
                        <div className="w-full h-44 bg-slate-105 text-slate-400 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center font-bold text-xs select-none">
                          No Pic Selected
                        </div>
                      )}
                    </div>

                    {/* Metadata, complete rate and components values matching picture exactly */}
                    <div className="p-5 space-y-4">
                      
                      {/* Style Title, Badge and Complete Rate */}
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-2xl font-black text-slate-800 tracking-tight leading-none">
                            {st.styleCode}
                          </h4>
                          {st.factoryName && (
                            <p className="text-xs font-bold text-slate-500 mt-1 pl-0.5">
                              {st.factoryName}
                            </p>
                          )}
                          <div className="mt-2.5">
                            <span className="bg-[#eff6ff] border border-blue-100 text-blue-600 px-3 py-1 rounded-lg text-xs font-black">
                              # {st.styleCode}
                            </span>
                          </div>
                        </div>

                        <div className="text-right flex flex-col items-end">
                          <span className="text-2xl font-black text-indigo-600 font-sans tracking-tight leading-none flex items-center justify-end font-sans">
                            <span className="text-[19px] mr-0.5">৳</span>{st.totalPrice ?? "0"}
                          </span>
                          <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase mt-2 block font-sans">
                            COMPLETE RATE
                          </span>
                        </div>
                      </div>

                      {/* 2-column component grid exactly styled like picture layout */}
                      {hasDetail && activeComponents.length > 0 && (
                        <div className="grid grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t border-slate-100 font-sans">
                          {activeComponents.map((comp, cIdx) => (
                            <div key={cIdx} className="flex justify-between items-center text-xs">
                              <span className="font-extrabold text-slate-500">{comp.name}</span>
                              <span className="font-black text-slate-800 font-mono flex items-center gap-0.5">
                                <span className="text-[11px] font-bold text-slate-700">৳</span>
                                {comp.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Bottom Footer block containing: Like, Comments, Date and delete trigger */}
                      <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-100 select-none">
                        
                        <div className="flex items-center gap-3">
                          {/* Classic Like button */}
                          <button 
                            type="button" 
                            className="flex items-center gap-1.5 px-4 py-2 bg-[#f8fafc] hover:bg-slate-100 text-slate-600 rounded-xl transition-all border border-slate-150/45 text-xs font-bold"
                          >
                            <svg className="w-4 h-4 text-slate-550" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 10h4.757c1.27 0 2.222 1.258 1.776 2.443l-1.8 4.8A2 2 0 0116.877 21H8.123a2 2 0 01-1.854-1.257l-1.8-4.8A2.001 2.001 0 016.243 12H11V5a2 2 0 012-2h0a2 2 0 012 2v5z" />
                            </svg>
                            <span>Like</span>
                          </button>

                          {/* Comment trigger status */}
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-extrabold font-sans">
                            <MessageSquare size={16} className="text-slate-450" />
                            <span>0</span>
                          </div>
                        </div>

                        {/* Right elements: Formatted Date and trash delete */}
                        <div className="flex items-center gap-3 font-sans">
                          <span className="text-[10px] font-black tracking-wider text-slate-400 uppercase font-mono">
                            {new Date(st.orderDate || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
                          </span>
                          
                          <button
                            type="button"
                            onClick={() => handleDeleteItem(st.id, "styles")}
                            className="p-2 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all border border-slate-150/30 hover:border-rose-100"
                            title="Delete from Collection"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                      </div>

                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>
      );
    }

    case "leward_note": {
      const userSelfWorkerId = userProfile ? `self-${userProfile.id}` : "unknown-self";
      const selfWorker: LewardWorker | null = userProfile ? {
        id: userSelfWorkerId,
        creatorUserId: userProfile.id,
        name: userProfile.name,
        cardNo: userProfile.cardNumber || "1346",
        lineNo: userProfile.lineNumber || "Line 05",
        designation: "My Profile (আমি নিজে)",
      } : null;

      const activeUserWorkers = [
        ...(selfWorker ? [selfWorker] : []),
        ...lewardWorkers.filter((w) => w.creatorUserId === (userProfile?.id || "unknown") && w.id !== userSelfWorkerId)
      ];

      // Simulated Company Employee Register (Locked profiles, exactly as seen in Image 1)
      const mockLockedWorkers: LewardWorker[] = [
        {
          id: "locked-shahin",
          creatorUserId: "other-user-shahin",
          name: "shahin",
          cardNo: "46653",
          lineNo: "Line 5",
          designation: "Operator",
        },
        {
          id: "locked-sumon-2",
          creatorUserId: "other-user-sumon-2",
          name: "Sumon Islam",
          cardNo: "1346",
          lineNo: "Line 05",
          designation: "Operator",
        },
        {
          id: "locked-sumon-3",
          creatorUserId: "other-user-sumon-3",
          name: "sumon Islam",
          cardNo: "1346",
          lineNo: "Line 05",
          designation: "Operator",
        },
      ];

      // Combine active list (unlocked) and mock list (locked) so we show a realistic collective profile dashboard!
      const allDisplayProfilesList = [
        ...activeUserWorkers,
        ...mockLockedWorkers
      ];

      const selectedWorker = allDisplayProfilesList.find((w) => w.id === selectedWorkerId);
      const selectedWorkerRecords = lewardWorkRecords.filter((r) => r.workerId === selectedWorkerId);

      const processes = [
        { key: "pocket", label: "Pocket", labelBn: "পকেট", val: lwPocket, set: setLwPocket },
        { key: "stitch", label: "Stitch", labelBn: "স্টিচ", val: lwStitch, set: setLwStitch },
        { key: "shoulder", label: "Shoulder", labelBn: "শোল্ডার", val: lwShoulder, set: setLwShoulder },
        { key: "armhole", label: "Armhole", labelBn: "আর্মহোল", val: lwArmhole, set: setLwArmhole },
        { key: "sidejoint", label: "Sidejoint", labelBn: "সাইড জয়েন্ট", val: lwSidejoint, set: setLwSidejoint },
        { key: "neck", label: "Neck", labelBn: "নেক", val: lwNeck, set: setLwNeck },
        { key: "body", label: "Body", labelBn: "বডি", val: lwBody, set: setLwBody },
        { key: "hood", label: "Hood", labelBn: "হুড", val: lwHood, set: setLwHood },
        { key: "paiping", label: "Paiping", labelBn: "পাইপিং", val: lwPaiping, set: setLwPaiping },
        { key: "placket", label: "Placket", labelBn: "প্লেকেট", val: lwPlacket, set: setLwPlacket },
        { key: "ribCuff", label: "Rib+Cuff", labelBn: "রিব+কাফ", val: lwRibCuff, set: setLwRibCuff },
        { key: "bottom", label: "Bottom", labelBn: "বটম", val: lwBottom, set: setLwBottom },
        { key: "vJoint", label: "V. Joint", labelBn: "ভি. জয়েন্ট", val: lwVJoint, set: setLwVJoint },
        { key: "pottyJoint", label: "Potty Joint", labelBn: "পট্টি জয়েন্ট", val: lwPottyJoint, set: setLwPottyJoint },
        { key: "sample", label: "Sample", labelBn: "স্যাম্পল", val: lwSample, set: setLwSample },
        { key: "complete", label: "Complete", labelBn: "কমপ্লিট", val: lwComplete, set: setLwComplete },
        { key: "newOption", label: "New Option", labelBn: "নতুন অপশন", val: lwNewOption, set: setLwNewOption },
      ];

       // Calculate totals for active worker
      const totalPocket = selectedWorkerRecords.reduce((acc, r) => acc + (r.pocket || 0), 0);
      const totalStitch = selectedWorkerRecords.reduce((acc, r) => acc + (r.stitch || 0), 0);
      const totalShoulder = selectedWorkerRecords.reduce((acc, r) => acc + (r.shoulder || 0), 0);
      const totalArmhole = selectedWorkerRecords.reduce((acc, r) => acc + (r.armhole || 0), 0);
      const totalSidejoint = selectedWorkerRecords.reduce((acc, r) => acc + (r.sidejoint || 0), 0);
      const totalNeck = selectedWorkerRecords.reduce((acc, r) => acc + (r.neck || 0), 0);
      const totalBody = selectedWorkerRecords.reduce((acc, r) => acc + (r.body || 0), 0);
      const totalHood = selectedWorkerRecords.reduce((acc, r) => acc + (r.hood || 0), 0);
      const totalPaiping = selectedWorkerRecords.reduce((acc, r) => acc + (r.paiping || 0), 0);
      const totalPlacket = selectedWorkerRecords.reduce((acc, r) => acc + (r.placket || 0), 0);
      const totalRibCuff = selectedWorkerRecords.reduce((acc, r) => acc + (r.ribCuff || 0), 0);
      const totalBottom = selectedWorkerRecords.reduce((acc, r) => acc + (r.bottom || 0), 0);
      const totalVJoint = selectedWorkerRecords.reduce((acc, r) => acc + (r.vJoint || 0), 0);
      const totalPottyJoint = selectedWorkerRecords.reduce((acc, r) => acc + (r.pottyJoint || 0), 0);
      const totalSample = selectedWorkerRecords.reduce((acc, r) => acc + (r.sample || 0), 0);
      const totalComplete = selectedWorkerRecords.reduce((acc, r) => acc + (r.complete || 0), 0);
      const totalNewOption = selectedWorkerRecords.reduce((acc, r) => acc + (r.newOption || 0), 0);
      return (
        <div id="sub-leward-panel" className="space-y-6">
          {/* PROFILE DIRECTORY VIEW (When selectedWorkerId is null) */}
          {!selectedWorkerId ? (
            <div className="space-y-6 animate-fade-in animate-duration-200">
              
              {/* Slogan Banner exactly matching Image 1 */}
              <div className="flex justify-between items-center pb-2">
                <div>
                  <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-none" id="leward-profiles-title">
                    Daily Work Note
                  </h1>
                  <p className="text-xs text-slate-400 mt-2 font-medium">
                    Manage work logs & register piece-rate productions
                  </p>
                </div>

                {/* PLUS BUTTON matching Image 1 circle icon top-right */}
                <button
                  type="button"
                  onClick={() => setShowAddWorker(!showAddWorker)}
                  className="w-11 h-11 rounded-[16px] bg-[#2563eb] hover:bg-blue-700 text-white flex items-center justify-center shadow-md transition-all duration-150 transform hover:scale-105 cursor-pointer shrink-0"
                  title="Add New Profile"
                >
                  <Plus size={22} strokeWidth={2.5} />
                </button>
              </div>

              {/* Toast/Warning for Locked Profile */}
              {lockedProfileWarning && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-750 text-xs font-bold rounded-2xl flex items-center gap-2 animate-bounce">
                  <Lock size={14} className="shrink-0 text-red-500" />
                  <span>{lockedProfileWarning}</span>
                </div>
              )}

              {/* Inline Add Worker Form inside the profiles directory */}
              {showAddWorker && (
                <form
                  onSubmit={handleAddLewardWorker}
                  className="bg-white border border-slate-200/95 rounded-[24px] p-5 shadow-sm space-y-4 animate-fade-in-up"
                >
                  <div className="flex justify-between items-center pb-1">
                    <h4 className="font-extrabold text-xs text-slate-705 uppercase tracking-widest">Create New Profile</h4>
                    <button type="button" onClick={() => setShowAddWorker(false)} className="text-slate-400 hover:text-slate-650">
                      <X size={16} />
                    </button>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Profile Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sumon Islam"
                      value={lwName}
                      onChange={(e) => setLwName(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase block">Card No</label>
                      <input
                        type="text"
                        placeholder="e.g. 1346"
                        value={lwCard}
                        onChange={(e) => setLwCard(e.target.value)}
                        className="w-full text-xs text-slate-800 px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase block">Line No</label>
                      <input
                        type="text"
                        placeholder="e.g. LINE: 05"
                        value={lwLine}
                        onChange={(e) => setLwLine(e.target.value)}
                        className="w-full text-xs text-slate-800 px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Designation</label>
                    <input
                      type="text"
                      placeholder="e.g. Operator / Helper"
                      value={lwDesig}
                      onChange={(e) => setLwDesig(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddWorker(false)}
                      className="w-full bg-slate-100 hover:bg-slate-200 py-2.5 rounded-xl text-slate-700 font-bold transition-all text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 py-2.5 rounded-xl text-white font-bold shadow-sm transition-all text-xs"
                    >
                      Create Profile
                    </button>
                  </div>
                </form>
              )}

              {/* Profiles List / Cards layout (Exactly as seen in Image 1) */}
              <div className="space-y-3">
                {allDisplayProfilesList.map((w) => {
                  const isLocked = w.id.startsWith("locked-"); // Mocked locked users
                  const isOwn = w.id === userSelfWorkerId || w.creatorUserId === (userProfile?.id || "unknown");
                  
                  // Setup avatar graphics of high fidelity representation
                  let profileAvatarUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150";
                  if (w.id === userSelfWorkerId) {
                    profileAvatarUrl = userProfile?.avatarUrl || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150";
                  } else if (w.id === "locked-shahin") {
                    profileAvatarUrl = ""; // Triggers placeholder user icon
                  } else if (w.id === "locked-sumon-2") {
                    profileAvatarUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150";
                  } else if (w.id === "locked-sumon-3") {
                    profileAvatarUrl = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150";
                  }

                  const handleProfileClick = () => {
                    if (isOwn) {
                      setSelectedWorkerId(w.id);
                      setLewardWorkTab("entry");
                    } else {
                      setLockedProfileWarning(`Security Warning: '${w.name}' profile is not your account! You can only access your own profile.`);
                      setTimeout(() => setLockedProfileWarning(null), 4000);
                    }
                  };

                  return (
                    <div
                      key={w.id}
                      onClick={handleProfileClick}
                      className={`p-4 bg-white rounded-[24px] border border-slate-100 flex items-center justify-between transition-all duration-150 select-none cursor-pointer ${
                        isOwn 
                          ? "hover:border-blue-200 hover:shadow-md hover:scale-[1.01]" 
                          : "opacity-85 hover:border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        
                        {/* Circle Avatar Frame containing images or user empty symbol */}
                        <div className="relative shrink-0">
                          {profileAvatarUrl ? (
                            <img
                              src={profileAvatarUrl}
                              alt={w.name}
                              className={`w-14 h-14 rounded-full object-cover border-2 border-slate-100 shadow-sm ${
                                isLocked ? "grayscale brightness-90 filter blur-[0.3px]" : "border-blue-100"
                              }`}
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 font-bold shadow-sm">
                              <Users size={20} className="text-slate-300" />
                            </div>
                          )}
                        </div>

                        {/* Middle detailed metadata columns */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className={`text-[15px] font-black tracking-tight leading-none ${
                              isLocked ? "text-slate-500 font-bold" : "text-slate-800 font-black"
                            }`}>
                              {w.name}
                            </span>
                            
                            {/* Blue Line pill tag */}
                            <span className="text-[9.5px] bg-[#eff6ff] text-[#1e40af] px-2.5 py-0.8 rounded-lg font-black shrink-0 tracking-wider">
                              {w.lineNo.toUpperCase()}
                            </span>
                          </div>

                          <div className="text-[11.5px] text-slate-400 font-bold leading-none">
                            Card: {w.cardNo || "N/A"}
                          </div>
                        </div>

                      </div>

                      {/* Right indicator symbols matching first screenshot */}
                      <div className="shrink-0 pr-1">
                        {isOwn ? (
                          <ChevronRight size={20} className="text-blue-600 font-extrabold" />
                        ) : (
                          <Lock size={16} className="text-slate-350" />
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          ) : (
            <div className="space-y-5 animate-fade-in">
              <button
                type="button"
                onClick={() => setSelectedWorkerId(null)}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-bold mb-3.5 bg-slate-100/60 hover:bg-slate-150/85 px-3.5 py-2 rounded-xl border border-slate-200/40 cursor-pointer w-fit select-none"
              >
                <ChevronLeft size={16} />
                <span>Back to Profiles</span>
              </button>

              {!selectedWorker ? (
                <div className="bg-white p-12 text-center rounded-[24px] border border-slate-200/80 text-slate-400 text-xs font-bold shadow-xs">
                  Select a worker profile from the left list to view work records and start entries.
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Worker Brief Details Banner */}
                  <div className="bg-white p-4.5 rounded-[24px] border border-slate-200/80 shadow-xs flex justify-between items-center">
                    <div>
                      <h4 className="font-black text-slate-800 text-sm">
                        {selectedWorker.name}
                      </h4>
                      <p className="text-[10.5px] font-bold text-slate-400 mt-0.5">
                        Card No: {selectedWorker.cardNo} • Line: {selectedWorker.lineNo} • Designation: {selectedWorker.designation}
                      </p>
                    </div>
                    {!selectedWorker.id.startsWith("self-") && (
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete ${selectedWorker.name}'s profile?`)) {
                            handleDeleteLewardWorker(selectedWorker.id);
                          }
                        }}
                        className="text-xs text-red-505 font-bold hover:bg-red-50 px-3 py-1.5 rounded-xl border border-red-100 transition-all cursor-pointer"
                      >
                        Delete Profile
                      </button>
                    )}
                  </div>

                  {/* Work Records Form & Entry Panel */}
                  <form
                    onSubmit={handleAddLewardWorkRecord}
                    className="bg-white p-5 rounded-[24px] border border-slate-200/80 shadow-xs space-y-4"
                  >
                    <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest pb-2 border-b border-slate-100">
                      Enter Work Record
                    </h4>

                    {/* Style Input Box / Type manually or select */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase block">
                        Style Number / Design
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. SW-2024"
                        value={lwStyleInput}
                        onChange={(e) => setLwStyleInput(e.target.value)}
                        className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none font-semibold font-sans"
                      />
                      <div className="flex flex-wrap gap-1 mt-1.5 max-h-[70px] overflow-y-auto">
                        <span className="text-[9.5px] text-slate-400 font-extrabold mr-1 mt-0.8">Select from list:</span>
                        {styles.length === 0 ? (
                          <span className="text-[9.5px] text-slate-400 font-medium mt-0.8">No styles declared</span>
                        ) : (
                          styles.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setLwStyleInput(s.styleCode || s.styleName)}
                              className={`text-[9.5px] px-2.5 py-0.5 rounded-full border transition-all font-mono font-bold ${
                                lwStyleInput === (s.styleCode || s.styleName)
                                  ? "bg-indigo-600 text-white border-transparent shadow-3xs"
                                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              {s.styleCode || s.styleName}
                            </button>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Interactive Process Counters Grid */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-600 uppercase block">
                        Process Work Logs (Production Processes & Quantity)
                      </label>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {processes.map((proc) => (
                          <div
                            key={proc.key}
                            className="p-2 px-2.5 bg-slate-50 border border-slate-200/70 rounded-xl flex flex-col justify-between"
                          >
                            <span className="text-[11.5px] font-extrabold text-slate-700 leading-tight block">
                              {proc.label}
                            </span>
                            
                            <div className="flex items-center gap-1.5 mt-2 justify-between">
                              <button
                                type="button"
                                onClick={() => proc.set(Math.max(0, proc.val - 1))}
                                className="w-6 h-6 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-black flex items-center justify-center cursor-pointer select-none"
                              >
                                -
                              </button>
                              
                              <input
                                type="number"
                                min="0"
                                value={proc.val === 0 ? "" : proc.val}
                                placeholder="0"
                                onChange={(e) => proc.set(Math.max(0, parseInt(e.target.value) || 0))}
                                className="w-12 text-center text-xs font-extrabold text-slate-800 bg-white border border-slate-200 rounded py-0.5 font-mono"
                              />

                              <button
                                type="button"
                                onClick={() => proc.set(proc.val + 1)}
                                className="w-6 h-6 rounded bg-white hover:bg-indigo-50 text-indigo-650 border border-slate-200 text-xs font-black flex items-center justify-center cursor-pointer select-none"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Submit Work button */}
                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 rounded-2xl text-xs shadow-md transition-all uppercase tracking-wider cursor-pointer"
                    >
                      Submit Work Records
                    </button>
                  </form>

                  {/* Worker Statistics Accounting Summary Banner */}
                  {selectedWorkerRecords.length > 0 && (
                    <div className="bg-[#1e1b4b] text-white p-5 rounded-[24px] border border-slate-750/50 shadow-md">
                      <h4 className="font-extrabold text-[11px] text-indigo-250 uppercase tracking-widest mb-3.5">
                        {selectedWorker.name}'s Production Totals (Sum Totals)
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                        {totalPocket > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Pocket</span>
                            <span className="font-mono text-base font-extrabold">{totalPocket}</span>
                          </div>
                        )}
                        {totalStitch > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Stitch</span>
                            <span className="font-mono text-base font-extrabold">{totalStitch}</span>
                          </div>
                        )}
                        {totalShoulder > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Shoulder</span>
                            <span className="font-mono text-base font-extrabold">{totalShoulder}</span>
                          </div>
                        )}
                        {totalArmhole > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Armhole</span>
                            <span className="font-mono text-base font-extrabold">{totalArmhole}</span>
                          </div>
                        )}
                        {totalSidejoint > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Sidejoint</span>
                            <span className="font-mono text-base font-extrabold">{totalSidejoint}</span>
                          </div>
                        )}
                        {totalNeck > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Neck</span>
                            <span className="font-mono text-base font-extrabold">{totalNeck}</span>
                          </div>
                        )}
                        {totalBody > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Body</span>
                            <span className="font-mono text-base font-extrabold">{totalBody}</span>
                          </div>
                        )}
                        {totalHood > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Hood</span>
                            <span className="font-mono text-base font-extrabold">{totalHood}</span>
                          </div>
                        )}
                        {totalPaiping > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Paiping</span>
                            <span className="font-mono text-base font-extrabold">{totalPaiping}</span>
                          </div>
                        )}
                        {totalPlacket > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Placket</span>
                            <span className="font-mono text-base font-extrabold">{totalPlacket}</span>
                          </div>
                        )}
                        {totalRibCuff > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Rib+Cuff</span>
                            <span className="font-mono text-base font-extrabold">{totalRibCuff}</span>
                          </div>
                        )}
                        {totalBottom > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Bottom</span>
                            <span className="font-mono text-base font-extrabold">{totalBottom}</span>
                          </div>
                        )}
                        {totalVJoint > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">V. Joint</span>
                            <span className="font-mono text-base font-extrabold">{totalVJoint}</span>
                          </div>
                        )}
                        {totalPottyJoint > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Potty Joint</span>
                            <span className="font-mono text-base font-extrabold">{totalPottyJoint}</span>
                          </div>
                        )}
                        {totalSample > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Sample</span>
                            <span className="font-mono text-base font-extrabold">{totalSample}</span>
                          </div>
                        )}
                        {totalComplete > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-400 block font-bold">Complete</span>
                            <span className="font-mono text-base font-extrabold">{totalComplete}</span>
                          </div>
                        )}
                        {totalNewOption > 0 && (
                          <div className="p-2 bg-white/5 rounded-xl col-span-2 sm:col-span-1">
                            <span className="text-[10px] text-slate-400 block font-bold">New Option</span>
                            <span className="font-mono text-base font-extrabold">{totalNewOption}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Dynamic Work records history list ledger */}
                  <div className="bg-white p-5 sm:p-6 rounded-[28px] border border-slate-200/85 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                        <History size={16} />
                      </div>
                      <h4 className="font-extrabold text-[11px] sm:text-xs text-slate-500 uppercase tracking-wider">
                        Work Records History (Logged Worker Work Book)
                      </h4>
                    </div>
                    
                    <div className="space-y-3 max-h-[385px] overflow-y-auto pr-1">
                      {selectedWorkerRecords.length === 0 ? (
                        <div className="py-12 text-center text-slate-400 text-xs font-semibold bg-slate-50/50 rounded-2xl border border-dashed border-slate-200/60">
                          <History size={24} className="mx-auto text-slate-300 mb-2" />
                          No work log entries registered yet for this worker.
                        </div>
                      ) : (
                        selectedWorkerRecords.map((rec) => {
                          // Display processes that are greater than 0
                          const activeRecordProcs = [];
                          if (rec.pocket) activeRecordProcs.push(`Pocket: ${rec.pocket}`);
                          if (rec.stitch) activeRecordProcs.push(`Stitch: ${rec.stitch}`);
                          if (rec.shoulder) activeRecordProcs.push(`Shoulder: ${rec.shoulder}`);
                          if (rec.armhole) activeRecordProcs.push(`Armhole: ${rec.armhole}`);
                          if (rec.sidejoint) activeRecordProcs.push(`Sidejoint: ${rec.sidejoint}`);
                          if (rec.neck) activeRecordProcs.push(`Neck: ${rec.neck}`);
                          if (rec.body) activeRecordProcs.push(`Body: ${rec.body}`);
                          if (rec.hood) activeRecordProcs.push(`Hood: ${rec.hood}`);
                          if (rec.paiping) activeRecordProcs.push(`Paiping: ${rec.paiping}`);
                          if (rec.placket) activeRecordProcs.push(`Placket: ${rec.placket}`);
                          if (rec.ribCuff) activeRecordProcs.push(`Rib+Cuff: ${rec.ribCuff}`);
                          if (rec.bottom) activeRecordProcs.push(`Bottom: ${rec.bottom}`);
                          if (rec.vJoint) activeRecordProcs.push(`V. Joint: ${rec.vJoint}`);
                          if (rec.pottyJoint) activeRecordProcs.push(`Potty Joint: ${rec.pottyJoint}`);
                          if (rec.sample) activeRecordProcs.push(`Sample: ${rec.sample}`);
                          if (rec.complete) activeRecordProcs.push(`Complete: ${rec.complete}`);
                          if (rec.newOption) activeRecordProcs.push(`New Option: ${rec.newOption}`);

                          // Helper to assign a dynamic tag color to each process to make it read premium
                          const getProcessBadgeStyle = (pc: string) => {
                            const nameLower = pc.split(":")[0].trim().toLowerCase();
                            if (nameLower.includes("stitch")) return "bg-blue-50/80 text-blue-700 border-blue-200/40";
                            if (nameLower.includes("armhole")) return "bg-pink-50/85 text-pink-700 border-pink-200/40";
                            if (nameLower.includes("neck")) return "bg-purple-50/85 text-purple-700 border-purple-200/40";
                            if (nameLower.includes("shoulder")) return "bg-amber-50 text-amber-850 border-amber-200/40";
                            if (nameLower.includes("pocket")) return "bg-emerald-50 text-emerald-700 border-emerald-200/40";
                            if (nameLower.includes("sidejoint")) return "bg-cyan-50 text-cyan-700 border-cyan-200/40";
                            if (nameLower.includes("body")) return "bg-indigo-50 text-indigo-700 border-indigo-200/50";
                            if (nameLower.includes("hood")) return "bg-violet-50 text-violet-700 border-violet-200/40";
                            if (nameLower.includes("paiping")) return "bg-rose-50 text-rose-700 border-rose-200/40";
                            if (nameLower.includes("placket")) return "bg-teal-50 text-teal-750 border-teal-200/40";
                            if (nameLower.includes("rib")) return "bg-sky-50 text-sky-700 border-sky-200/40";
                            if (nameLower.includes("bottom")) return "bg-orange-50 text-orange-700 border-orange-200/40";
                            if (nameLower.includes("sample")) return "bg-red-50 text-red-700 border-red-200/45";
                            if (nameLower.includes("complete")) return "bg-green-50 text-green-700 border-green-200/45";
                            return "bg-slate-50 text-slate-700 border-slate-200/60";
                          };

                          return (
                            <div
                              key={rec.id}
                              className="group p-4 bg-gradient-to-br from-slate-50/90 to-white hover:from-white hover:to-indigo-50/10 border border-slate-200/70 hover:border-indigo-300 rounded-2xl shadow-3xs hover:shadow-xs transition-all duration-300 flex justify-between items-center text-xs font-sans relative overflow-hidden"
                            >
                              {/* Left Premium Solid Accent Line */}
                              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-slate-200/80 group-hover:bg-indigo-500 transition-colors" />
                              
                              <div className="pl-2 space-y-2.5 flex-1 min-w-0 pr-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  {/* Style Badge */}
                                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 bg-slate-100 group-hover:bg-indigo-50 px-2.5 py-1 rounded-lg border border-slate-200/40 group-hover:border-indigo-100 transition-all shadow-3xs">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                    <span className="text-[9px] uppercase font-bold text-slate-400 font-sans tracking-wide">Style</span>
                                    <span className="font-mono text-indigo-900">{rec.styleNumber}</span>
                                  </span>
                                  
                                  {/* Date Badge */}
                                  <span className="inline-flex items-center gap-1 text-[10px] bg-slate-100/50 text-slate-500 font-bold px-2 py-1 rounded-lg border border-slate-200/20 shadow-3xs">
                                    <Clock size={11} className="text-slate-400 shrink-0" />
                                    <span className="font-mono">{rec.date}</span>
                                  </span>
                                </div>
                                
                                {/* Process Indicators */}
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                  {activeRecordProcs.length === 0 ? (
                                    <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 bg-amber-50/60 px-2.5 py-1 rounded-lg border border-amber-100/60 font-semibold italic">
                                      ⚠ No process count recorded
                                    </span>
                                  ) : (
                                    activeRecordProcs.map((pc, idx) => (
                                      <span 
                                        key={idx} 
                                        className={`inline-flex items-center gap-1 shadow-3xs text-[10.5px] font-black px-2.5 py-1 rounded-lg border hover:scale-[1.02] active:scale-95 transition-all duration-150 shrink-0 ${getProcessBadgeStyle(pc)}`}
                                      >
                                        <span className="w-1 h-1 rounded-full bg-black/10 shrink-0" />
                                        {pc}
                                      </span>
                                    ))
                                  )}
                                </div>
                              </div>

                              {/* Interactive Delete Trigger */}
                              <button
                                type="button"
                                onClick={() => handleDeleteLewardRecord(rec.id)}
                                className="w-8 h-8 rounded-full bg-transparent hover:bg-rose-50 border border-transparent hover:border-rose-100 flex items-center justify-center text-slate-400 hover:text-rose-600 transition-all duration-250 cursor-pointer shrink-0"
                                title="Delete Record Log"
                              >
                                <Trash2 size={13} className="transition-transform group-hover:scale-110" />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                </div>
              )}
            </div>
          )}
        </div>
      );
    }

    case "complete_note": {
      // Find currently selected or fallback to first
      const currentActiveNote = completeNotes.find(n => n.id === activeNoteId) || completeNotes[0];

      // Update basic fields for active note live
      const handleUpdateBaseSalary = (noteId: string, value: number) => {
        setCompleteNotes(completeNotes.map(n => n.id === noteId ? { ...n, packedQuantity: value } : n));
      };

      const handleUpdateOvertimeRate = (noteId: string, value: number) => {
        setCompleteNotes(completeNotes.map(n => n.id === noteId ? { ...n, cartoonCount: value } : n));
      };

      const handleUpdateOvertimeHours = (noteId: string, dayIdx: number, val: number) => {
        setCompleteNotes(completeNotes.map(note => {
          if (note.id === noteId) {
            const hours = [...(note.overtimeHours || new Array(31).fill(0))];
            hours[dayIdx] = val;
            return { ...note, overtimeHours: hours };
          }
          return note;
        }));
      };

      // Calculate the 31 rows
      let cumulativeHours = 0;
      const computedRows = Array.from({ length: 31 }, (_, i) => {
        const dayIdx = i;
        const currentHours = currentActiveNote?.overtimeHours?.[dayIdx] || 0;
        cumulativeHours += currentHours;
        const totalTk = currentActiveNote ? (currentActiveNote.packedQuantity + (cumulativeHours * currentActiveNote.cartoonCount)) : 0;
        return {
          dayIdx,
          dayNum: dayIdx + 1,
          currentHours,
          cumulativeHours,
          totalTk
        };
      });

      return (
        <div id="sub-complete-panel" className="space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Fixed Salary & Overtime Tracker (ফিক্সড স্যালারি রেজিস্টার)</h3>
              <p className="text-xs text-slate-500 mt-1">
                মাসিক ফিক্সড স্যালারি রেজিস্টার ও প্রতিদিনের ওভারটাইমের অটোমেটিক হিসাব (৩১ দিন)।
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left side: List and Adder */}
            <div className="lg:col-span-4 space-y-4">
              {/* Form to add a new employee */}
              <form onSubmit={handleAddCompleteNotice} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                <h4 className="font-bold text-xs text-slate-800 border-b border-slate-100 pb-2 uppercase tracking-wide">
                  নতুন কর্মচারী যুক্ত করুন
                </h4>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Employee ID or Name / নাম</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Asad (Operator)"
                    value={lotNoForm}
                    onChange={(e) => setLotNoForm(e.target.value)}
                    className="w-full text-xs text-slate-850 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Card Number / কার্ড নং</label>
                    <input
                      type="text"
                      placeholder="e.g. 1002"
                      value={cardNoForm}
                      onChange={(e) => setCardNoForm(e.target.value)}
                      className="w-full text-xs text-slate-850 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Line Number / লাইন নং</label>
                    <input
                      type="text"
                      placeholder="e.g. 04"
                      value={lineNoForm}
                      onChange={(e) => setLineNoForm(e.target.value)}
                      className="w-full text-xs text-slate-850 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Fixed Salary (৳)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 13550"
                      value={packedQty}
                      onChange={(e) => setPackedQty(e.target.value)}
                      className="w-full text-xs text-slate-850 p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">OT Rate/Hr (৳)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 77"
                      value={cartons}
                      onChange={(e) => setCartons(e.target.value)}
                      className="w-full text-xs text-slate-850 p-2.5 bg-[#f8fafc] border border-slate-200 rounded-xl font-mono focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <button type="submit" className="w-full bg-indigo-600 hover:bg-black text-white font-extrabold py-2.5 rounded-xl text-[11px] uppercase tracking-wide transition-all shadow-sm">
                  + যুক্ত করুন
                </button>
              </form>

              {/* Employees List */}
              <div className="bg-white p-4.5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider">
                  Employee Logs / কর্মচারী তালিকা
                </h4>
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                  {completeNotes.map((note) => {
                    const isActive = currentActiveNote?.id === note.id;
                    const totalOT = (note.overtimeHours || []).reduce((a, b) => a + b, 0);
                    const finalSalary = note.packedQuantity + (totalOT * note.cartoonCount);

                    return (
                      <div
                        key={note.id}
                        onClick={() => setActiveNoteId(note.id)}
                        className={`p-3 rounded-xl border transition-all text-xs cursor-pointer flex justify-between items-center ${
                          isActive
                            ? "bg-indigo-50/70 border-indigo-200 shadow-sm"
                            : "bg-white border-slate-100 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex-1 min-w-0 pr-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-black text-slate-800 truncate">{note.lotNo}</span>
                          </div>
                          {(note.cardNumber || note.lineNumber) && (
                            <div className="flex flex-wrap gap-2 text-[10px] font-semibold text-indigo-500/95 mt-0.5">
                              {note.cardNumber && <span>Card: #{note.cardNumber}</span>}
                              {note.lineNumber && <span>Line: {note.lineNumber}</span>}
                            </div>
                          )}
                          <p className="text-[10px] text-slate-500 mt-1">
                            Fixed Salary: <strong className="text-slate-800 font-mono">৳{note.packedQuantity}</strong> • OT Rate: <strong className="text-slate-800 font-mono">৳{note.cartoonCount}</strong>
                          </p>
                          <p className="text-[10px] font-bold text-indigo-600 mt-0.5">
                            Total: <strong className="font-mono">৳{finalSalary}</strong>
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteItem(note.id, "complete");
                              if (currentActiveNote?.id === note.id) {
                                setActiveNoteId(null);
                              }
                            }}
                            className="text-slate-400 hover:text-red-500 p-1 rounded transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right side: Spreadsheet Interface */}
            <div className="lg:col-span-8">
              {!currentActiveNote ? (
                <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-400 text-xs">
                  কোন কর্মচারী সিলেক্ট করা নেই। বাম পাশের তালিকা থেকে সিলেক্ট করুন অথবা নতুন কর্মচারী যুক্ত করুন।
                </div>
              ) : (
                <div className="bg-[#111] text-[#fff] rounded-2xl border border-slate-800 p-4 shadow-xl space-y-4 font-mono">
                  {/* Worksheet Header info block input */}
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-3 gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-amber-500 block tracking-wider">
                        Active Worksheet
                      </span>
                      <h4 className="text-sm font-black text-white px-1">
                        {currentActiveNote.lotNo}
                      </h4>
                      {(currentActiveNote.cardNumber || currentActiveNote.lineNumber) && (
                        <div className="flex gap-3 text-[10px] text-slate-400 px-1 mt-1 font-sans">
                          {currentActiveNote.cardNumber && (
                            <span>Card: <span className="text-[#a5b4fc] font-bold">#{currentActiveNote.cardNumber}</span></span>
                          )}
                          {currentActiveNote.lineNumber && (
                            <span>Line: <span className="text-[#a5b4fc] font-bold">{currentActiveNote.lineNumber}</span></span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <div>
                        <label className="text-[9px] text-slate-400 block uppercase mb-1">
                          Fixed Salary (৳)
                        </label>
                        <input
                          type="number"
                          value={currentActiveNote.packedQuantity}
                          onChange={(e) => handleUpdateBaseSalary(currentActiveNote.id, parseInt(e.target.value) || 0)}
                          className="w-24 bg-[#1e1e1e] border border-slate-700 rounded text-amber-400 font-bold px-2 py-1 text-xs text-center outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="text-[9px] text-slate-400 block uppercase mb-1">
                          OT Rate/Hr (৳)
                        </label>
                        <input
                          type="number"
                          value={currentActiveNote.cartoonCount}
                          onChange={(e) => handleUpdateOvertimeRate(currentActiveNote.id, parseInt(e.target.value) || 0)}
                          className="w-20 bg-[#1e1e1e] border border-slate-700 rounded text-amber-400 font-bold px-2 py-1 text-xs text-center outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Spreadsheet table Container */}
                  <div className="overflow-x-auto max-h-[460px] overflow-y-auto border border-slate-800 rounded-xl">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#1e1e1e] text-slate-300 font-extrabold uppercase text-[10px] border-b border-slate-800">
                          <th className="p-2 border-r border-slate-800 w-16 text-center">Day</th>
                          <th className="p-2 border-r border-slate-800">Fixed Salary</th>
                          <th className="p-2 border-r border-slate-800 w-24 text-center">Over Time</th>
                          <th className="p-2 border-r border-slate-800">Overtime Rate</th>
                          <th className="p-2 text-right pr-4 bg-indigo-950/40 text-indigo-300">Total Tk</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {computedRows.map((row, index) => {
                          const isFirstRow = index === 0;
                          return (
                            <tr key={row.dayNum} className="hover:bg-[#1a1a1a] transition-colors text-center">
                              {/* Day column */}
                              <td className="p-1 border-r border-slate-800 text-slate-400 font-bold bg-[#151515]">
                                {row.dayNum}
                              </td>

                              {/* Fixed Salary column - show only on row 1 to match the picture exactly */}
                              <td className="p-1 border-r border-slate-800 text-slate-400">
                                {isFirstRow ? (
                                  <span className="text-white font-extrabold">
                                    {currentActiveNote.packedQuantity}
                                  </span>
                                ) : (
                                  <span className="opacity-10">-</span>
                                )}
                              </td>

                              {/* Over Time (Hours) column input */}
                              <td className="p-0.5 border-r border-slate-800 text-center">
                                <input
                                  type="number"
                                  min="0"
                                  max="24"
                                  value={row.currentHours || ""}
                                  placeholder="0"
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value) || 0;
                                    handleUpdateOvertimeHours(currentActiveNote.id, row.dayIdx, val);
                                  }}
                                  className="w-16 bg-[#1f1f1f] text-green-400 font-black px-1 py-0.5 rounded text-center border border-slate-700 focus:border-green-500 focus:bg-black outline-none transition-all text-xs"
                                />
                              </td>

                              {/* Overtime Rate column - show only on row 1 to match picture exactly */}
                              <td className="p-1 border-r border-slate-800 text-[#fff]/60">
                                {isFirstRow ? (
                                  <span className="text-[#aaa]">
                                    {currentActiveNote.cartoonCount}
                                  </span>
                                ) : (
                                  <span className="opacity-10">-</span>
                                )}
                              </td>

                              {/* Total Tk column */}
                              <td className="p-1.5 text-right pr-4 font-black tracking-tight text-[#fff] bg-[#000]/10">
                                {row.totalTk}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Summary of calculations inside the spreadsheet */}
                  <div className="bg-[#181818] p-3 rounded-xl border border-slate-800 text-xs flex justify-between items-center text-slate-300">
                    <div>
                      <span>Total OT: </span>
                      <strong className="text-green-400 font-bold">{cumulativeHours} Hours</strong>
                    </div>
                    <div>
                      <span>Net Total: </span>
                      <strong className="text-amber-400 font-extrabold text-sm">
                        ৳{currentActiveNote.packedQuantity + (cumulativeHours * currentActiveNote.cartoonCount)}
                      </strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case "chat": {
      // Dynamic color palette generator for chat participants to look like a vibrant WhatsApp group
      const selectSenderColor = (name: string) => {
        const colors = [
          "text-[#00a5f4]", // Light Blue
          "text-[#3b82f6]", // Blue
          "text-[#10b981]", // Emerald Green
          "text-[#f59e0b]", // Amber
          "text-[#ec4899]", // Pink
          "text-[#8b5cf6]", // Purple
          "text-[#f97316]", // Orange
          "text-[#06b6d4]", // Cyan
          "text-[#14b8a6]"  // Teal
        ];
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
          hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % colors.length;
        return colors[index];
      };

      // Group messages by date to render beautiful date partition lines like WhatsApp
      const getGroupDateLabel = (timestampMs: number) => {
        if (!timestampMs) return "পুরাতন বার্তা / Inactive";
        const date = new Date(timestampMs);
        const today = new Date();
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
          return "আজ / Today";
        } else if (date.toDateString() === yesterday.toDateString()) {
          return "গতকাল / Yesterday";
        } else {
          return date.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
        }
      };

      // Determine which are new messages in this active browser session to give them subtle entrance alerts
      // Sort and group
      const sortedChats = [...chats].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      let lastDateLabel = "";

      return (
        <div id="sub-chat-panel" className="space-y-4 max-w-4xl mx-auto">
          {/* Main WhatsApp-Styled Container */}
          <div className="bg-[#efeae2] border border-[#d1d7db] rounded-3xl shadow-lg overflow-hidden flex flex-col h-[620px] relative">
            
            {/* WhatsApp Styled Header Bar */}
            <div className="bg-[#008069] text-white px-4 py-3 sm:px-5 flex items-center justify-between shadow-md z-10">
              <div className="flex items-center gap-3">
                {/* Simulated Group Avatar */}
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center border border-white/20 overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1542435503-956c469947f6?w=120"
                      className="w-full h-full object-cover"
                      alt="Group Avatar"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] border-2 border-[#008069] rounded-full" />
                </div>
                
                {/* Chat Details Info */}
                <div>
                  <h4 className="font-extrabold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5 leading-none">
                    Factory Live Hub (সুপারভাইজার গ্রুপ) 
                  </h4>
                  <p className="text-[10px] text-emerald-100 font-semibold mt-1 flex items-center gap-1">
                    <span>সক্রিয় সুপারভাইজার ও মিষ্টি এআই</span>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#25d366] animate-pulse" />
                  </p>
                </div>
              </div>

              {/* Header Right Actions Mockup (Call, Info, Toggle) */}
              <div className="flex items-center gap-3 sm:gap-4.5 text-white/90">
                {/* Quick Info Modal/Trigger mockup */}
                <div className="hidden sm:flex items-center gap-1 text-[10px] font-black bg-[#005e4d] px-2.5 py-1 rounded-full border border-emerald-400/20">
                  <span>TEXT ONLY</span>
                </div>

                {/* AI Automated Reply Control Toggle inside WhatsApp Bar */}
                <div className="flex items-center gap-2 bg-[#005e4d] px-2.5 py-1 rounded-xl border border-emerald-400/25">
                  <Sparkles size={11} className={`text-amber-300 ${aiEnabled ? "animate-pulse" : ""}`} />
                  <span className="text-[9px] font-extrabold font-mono tracking-tight cursor-default">
                    {aiEnabled ? "MISTI AI ON" : "MISTI AI OFF"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAiEnabled(!aiEnabled)}
                    className={`relative inline-flex h-4.5 w-8.5 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      aiEnabled ? 'bg-[#25d366]' : 'bg-slate-400'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition duration-200 ease-in-out ${
                        aiEnabled ? 'translate-x-4.5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Multiple active chatters banner */}
            {aiEnabled && chats.filter(c => c.senderId !== "u-bot-sim").reduce((acc, current) => {
              const id = current.senderId || current.mobileNumber || current.sender;
              if (!acc.includes(id)) acc.push(id);
              return acc;
              }, [] as string[]).length >= 2 && (
              <div className="bg-amber-100 border-b border-amber-200 text-amber-800 text-[10px] sm:text-xs px-4 py-2 font-bold flex items-center gap-2 z-10">
                <span className="flex h-2 w-2 relative shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span>একাধিক ব্যবহারকারী চ্যাট করছেন বিধায় মিষ্টি এআই সাময়িক বিরতিতে আছে।</span>
              </div>
            )}

            {/* Simulated WhatsApp Wallpaper Doodle Vector Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-[0.06] z-0" 
              style={{
                backgroundImage: `radial-gradient(#128c7e 1px, transparent 1px), radial-gradient(#128c7e 1px, #efeae2 1px)`,
                backgroundSize: '24px 24px',
                backgroundPosition: '0 0, 12px 12px'
              }}
            />

            {/* Chat Log Message Area */}
            <div 
              ref={chatContainerRef} 
              className="flex-1 p-3.5 sm:p-5 overflow-y-auto space-y-4.5 z-10"
              style={{ contentVisibility: "auto" }}
            >
              {/* WhatsApp Welcome Safety Banner */}
              <div className="flex justify-center my-2 max-w-md mx-auto">
                <p className="bg-[#ffeecd] text-slate-700 text-[9px] sm:text-[10px] font-semibold py-1.5 px-3 rounded-xl shadow-3xs border border-[#fce4bd] text-center leading-relaxed">
                  🔒 Messages are stored dynamically. Read/write is restricted to factory personnel. Standard guidelines apply. Only text messaging is supported in this workspace.
                </p>
              </div>

              {sortedChats.map((msg) => {
                const isSystemBot = msg.senderId === "u-bot-sim" || msg.sender === "মিষ্টি (Misti AI)";
                
                // Calculate date separator
                const currentDateLabel = getGroupDateLabel(msg.createdAt || Date.now());
                const showDateSeparator = currentDateLabel !== lastDateLabel;
                if (showDateSeparator) {
                  lastDateLabel = currentDateLabel;
                }

                // Check if this was sent very recently (less than 1 minute ago) or isToday to give visual distinction
                const isVeryRecent = msg.createdAt ? (Date.now() - msg.createdAt < 300000) : false; // 5 mins
                
                return (
                  <div key={msg.id} className="space-y-3">
                    {/* Date separation capsule line */}
                    {showDateSeparator && (
                      <div className="flex justify-center my-4 select-none">
                        <span className="bg-[#e2e7eb] px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-extrabold text-slate-650 shadow-3xs uppercase tracking-wider flex items-center gap-1.5 border border-slate-350">
                          📅 {currentDateLabel}
                        </span>
                      </div>
                    )}

                    <div 
                      className={`flex items-start gap-2 ${msg.isMe ? "justify-end" : "justify-start"}`}
                    >
                      {/* Compact Avatars for Group Feel */}
                      {!msg.isMe && (
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-slate-300 bg-white shadow-3xs">
                          <img
                            src={msg.avatarUrl || (isSystemBot ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100")}
                            alt={msg.sender}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      
                      {/* Styled Chat bubble with sharp edge look */}
                      <div className={`relative max-w-[82%] sm:max-w-[70%] p-2 px-3 rounded-2xl shadow-sm transition-all duration-350 ${
                        msg.isMe 
                          ? `bg-[#d9fdd3] text-[#111b21] rounded-tr-none border-l border-b border-black/5 ${isVeryRecent ? 'ring-2 ring-emerald-400 ring-offset-1 ring-offset-[#efeae2]' : ''}` 
                          : isSystemBot
                          ? "bg-[#e1f3ff] text-[#111b21] rounded-tl-none border border-blue-200/50"
                          : "bg-white text-[#111b21] rounded-tl-none border-r border-b border-black/5"
                      }`}>
                        
                        {/* Sender Identity & Metadata Tags */}
                        {!msg.isMe && (
                          <div className="flex items-center gap-1.5 flex-wrap mb-1 pt-0.5">
                            <span className={`text-[10px] font-black tracking-tight ${selectSenderColor(msg.sender)}`}>
                              {msg.sender}
                            </span>
                            
                            {/* Line / Card Badges */}
                            {msg.lineNumber && (
                              <span className="text-[7.5px] bg-[#e1f3ff] text-sky-800 font-extrabold px-1 rounded border border-sky-200/40 font-sans">
                                Line {msg.lineNumber}
                              </span>
                            )}
                            {msg.cardNumber && (
                              <span className="text-[7.5px] text-slate-500 font-mono font-bold bg-slate-100 px-1 rounded">
                                #{msg.cardNumber}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Phone metadata, displayed only if other person sent it */}
                        {!msg.isMe && msg.mobileNumber && (
                          <span className="text-[7px] text-slate-400 font-semibold block mb-0.5 font-mono">
                            📱 {msg.mobileNumber}
                          </span>
                        )}

                        {/* Text Message Content */}
                        <p className="text-xs sm:text-[13px] leading-relaxed whitespace-pre-line pr-2 text-[#111b21]">
                          {msg.text}
                        </p>

                        {/* Time and Blue double Ticks inside bubble footer */}
                        <div className="flex items-center justify-end gap-1.5 mt-1 pt-0.5 border-t border-black/[0.03] text-right">
                          <span className="text-[8.5px] text-slate-450 font-mono select-none">
                            {msg.timestamp}
                          </span>
                          
                          {/* Recently Sent Live Badge for new messages */}
                          {isVeryRecent && (
                            <span className="text-[7.5px] bg-red-500 text-white font-bold px-1 rounded animate-pulse">
                              নতুন / NEW
                            </span>
                          )}

                          {/* Blue Ticks simulation for user's own sent messages */}
                          {msg.isMe && (
                            <div className="flex items-center text-[#53bdeb]" title="Read by everyone">
                              <Check size={11} className="stroke-[3]" />
                              <Check size={11} className="stroke-[3] -ml-2" />
                            </div>
                          )}
                          
                          {/* Trash icon layout inside the bubble for user messages */}
                          {msg.isMe && (
                            <button
                              onClick={() => handleDeleteChatMessage(msg.id)}
                              className="ml-1 text-slate-400 hover:text-red-500 p-0.5 rounded transition-all cursor-pointer hover:bg-black/5"
                              title="বার্তাটি মুছুন"
                            >
                              <Trash2 size={10} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions Form Bar */}
            <form 
              onSubmit={handleSendChatLocally} 
              className="bg-[#f0f2f5] p-3 border-t border-[#d1d7db] flex items-center gap-2 sm:gap-3 z-10"
            >
              {/* Pill message Input Field container */}
              <div className="flex-1 bg-white rounded-2xl flex items-center px-4.5 py-1 shadow-3xs border border-[#e9edef] group focus-within:ring-1 focus-within:ring-[#008069]">
                <input
                  type="text"
                  required
                  placeholder="বার্তা লিখুন..."
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  className="flex-1 bg-transparent border-none text-xs sm:text-sm text-slate-800 py-2.5 outline-none font-semibold focus:ring-0 placeholder:text-slate-400"
                />
              </div>

              {/* Classic WhatsApp Circular Floating Green Send Button */}
              <button 
                type="submit" 
                className="bg-[#00a884] hover:bg-[#008f72] text-white w-11 h-11 rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all outline-none shrink-0"
              >
                <Send size={15} className="fill-current text-white translate-x-[1px]" />
              </button>
            </form>

          </div>
        </div>
      );
    }

    case "problem": {
      // Helper to parse DD/MM/YYYY format
      const parseDDMMYYYY = (str: string): Date | null => {
        const parts = str.trim().split(/[\/.-]/);
        if (parts.length !== 3) return null;
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // 0-indexed in JS
        const year = parseInt(parts[2], 10);
        if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
        if (day < 1 || day > 31 || month < 0 || month > 11 || year < 1920 || year > 2100) return null;
        
        const d = new Date(year, month, day);
        if (d.getDate() !== day || d.getMonth() !== month || d.getFullYear() !== year) return null;
        return d;
      };

      // Helper to parse YYYY-MM-DD
      const parseYYYYMMDD = (str: string): Date | null => {
        const d = new Date(str);
        return isNaN(d.getTime()) ? null : d;
      };

      // Get parsed date
      let parsedDate: Date | null = parseDDMMYYYY(jobJoiningDate);
      if (!parsedDate) {
        parsedDate = parseYYYYMMDD(jobJoiningDate);
      }

      // Format for Date input picker (YYYY-MM-DD)
      const datePickerValue = parsedDate ? parsedDate.toISOString().split("T")[0] : "";

      // Calculate details
      const today = new Date();
      let hasError = !parsedDate;
      let errorMsg = "";
      let years = 0;
      let months = 0;
      let days = 0;
      let totalDays = 0;
      let totalWeeks = 0;
      let remainingDaysInWeek = 0;
      let daysToNextAnniversary = 0;

      if (parsedDate) {
        if (parsedDate > today) {
          hasError = true;
          errorMsg = "ভবিষ্যতের তারিখ গ্রহণযোগ্য নয়! (Future date is not allowed)";
        } else {
          years = today.getFullYear() - parsedDate.getFullYear();
          months = today.getMonth() - parsedDate.getMonth();
          days = today.getDate() - parsedDate.getDate();

          if (days < 0) {
            months--;
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonth.getDate();
          }

          if (months < 0) {
            years--;
            months += 12;
          }

          const diffTime = today.getTime() - parsedDate.getTime();
          totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
          totalWeeks = Math.floor(totalDays / 7);
          remainingDaysInWeek = totalDays % 7;

          // Countdown to next anniversary
          const nextAnn = new Date(today.getFullYear(), parsedDate.getMonth(), parsedDate.getDate());
          if (nextAnn < today) {
            nextAnn.setFullYear(today.getFullYear() + 1);
          }
          daysToNextAnniversary = Math.ceil((nextAnn.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        }
      } else {
        errorMsg = "তারিখের ফরম্যাটটি ভুল। দয়া করে DD/MM/YYYY ফরম্যাটে লিখুন (যেমন: 13/06/2020)";
      }

      // Handle raw changes
      const handleTextChange = (val: string) => {
        setJobJoiningDate(val);
        localStorage.setItem("job_joining_date", val);
      };

      const handlePickerChange = (val: string) => {
        if (!val) return;
        const d = new Date(val);
        if (isNaN(d.getTime())) return;
        // Format to DD/MM/YYYY
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        const formatted = `${day}/${month}/${year}`;
        setJobJoiningDate(formatted);
        localStorage.setItem("job_joining_date", formatted);
      };

      // Get Misti's advisory text based on total years
      let adviceText = "";
      if (parsedDate && !hasError) {
        if (years < 1) {
          adviceText = `জনাব ${userProfile?.name || ""}, মিষ্টি বলছি। আমি কোনো অফিসের বা কোনো নির্দিষ্ট কারখানার নিজস্ব স্থায়ী কর্মচারী নই, বরং আপনাদের কমপ্লায়েন্স ও আইনি বিষয়ে একজন স্বাধীন ও নিরপেক্ষ এডভাইজার বা কনসালটেন্ট। কারখানায় আপনার কাজের বয়স মাত্র ${months} মাস ${days} দিন। নতুন কাজের পরিবেশে মনোযোগ দিয়ে কাজ শিখে পিসি ও সেফটি কমিটির সাহায্য নিয়ে নিজের দক্ষতা বাড়িয়ে চলুন। যেকোনো প্রয়োজনে চ্যাটরুমে সাহায্য চাইতে দ্বিধা করবেন না!`;
        } else if (years >= 1 && years < 3) {
          adviceText = `মাশাআল্লাহ জনাব ${userProfile?.name || ""} ভাই/আপু! মিষ্টি বলছি। একজন স্বাধীন ও তৃতীয় পক্ষ পরামর্শদাতা হিসেবে আমি জানাচ্ছি: আপনার কাজের বয়স ১ বছরের বেশি সময় সম্পন্ন হয়েছে। বাংলাদেশ শ্রম আইন ২০০৬ অনুযায়ী আপনি কারখানায় বাৎসরিক অর্জিত ছুটি (Earned Leave) পাওয়ার অধিকারী। প্রতি ১৮ দিন কাজের জন্য ১ দিন করে অর্জিত ছুটি আপনার হিসাবে জমা হয়েছে। আপনার সুস্থ শরীরে দীর্ঘ সময় কাজ করাই আমাদের প্রথম লক্ষ্য।`;
        } else if (years >= 3 && years < 5) {
          adviceText = `চমৎকার জনাব ${userProfile?.name || ""} ভাই/আপু! মিষ্টি বলছি। আমি কিন্তু কোনো অফিসের স্টাফ বা কর্মকর্তা নই, বরং সকলের জন্য একজন স্বাধীন কারিগরি ও কমপ্লায়েন্স এডভাইজার। কারখানায় আপনার যোগদানের বয়স ${years} বছর ${months} মাস সম্পন্ন হয়েছে। আপনি আপনার কার্ড #${userProfile?.cardNumber || ""} দিয়ে এখানে একনিষ্ঠ ভূমিকা রাখছেন। শ্রম আইনানুযায়ী আপনি গ্র্যাচুইটি ও স্থায়ী পদের সকল অধিকার পরিপূর্ণভাবে উপভোগ করছেন। আপনার কাজের মান ও দীর্ঘ নিষ্ঠা কারখানার ফ্লোরের অন্যদের জন্য দারুণ উৎসাহদায়ক!`;
        } else {
          adviceText = `অসাধারণ মাশাআল্লাহ, জনাব ${userProfile?.name || ""} ভাই/আপু! মিষ্টি বলছি। আমি কোনো অফিসের বা কোনো নির্দিষ্ট কারখানার সরাসরি কর্মচারী নই, তবে স্বাধীন বিশেষজ্ঞ এডভাইজার হিসেবে উপদেশ প্রদান করছি। আপনি এই কারখানায় অত্যন্ত দীর্ঘ সময় ধরে অর্থাৎ ${years} বছর ${months} মাস ${days} দিন ধরে অবদান রাখছেন। শ্রম আইন ২০০৬ এর নিয়ম অনুযায়ী আপনি কারখানায় পূর্ণ গ্র্যাচুইটি (Gratuity) ও বিশেষ সম্মানজনক দীর্ঘকালীন চাকুরিজীবী সুবিধার অধিকারী। আপনার এই অতুলনীয় ডেডিকেশনকে আমরা স্যালুট জানাই!`;
        }
      }

      // Pre-calculated stats for visual design
      const earnedLeaveDays = Math.floor(totalDays / 18);

      return (
        <div id="sub-job-age-panel" className="space-y-6">
          {/* Elegant header */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
            <div className="relative z-10 space-y-2">
              <span className="text-[10px] font-black tracking-widest text-indigo-200 uppercase bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-500/20">
                EMPLOYMENT SERVICE TENURE
              </span>
              <h3 className="font-bold text-xl md:text-2xl mt-1">আমার চাকরির বয়স ক্যালকুলেটর (Job Age Calculator)</h3>
              <p className="text-xs text-indigo-100 max-w-2xl font-medium leading-relaxed font-semibold">
                আপনার কারখানায় চাকরির জয়েনিং ডেট লিখুন। এটি বর্তমান সময়ের সাথে স্বয়ংক্রিয়ভাবে হিসাব করে আপনার মোট চাকরির বয়স ও শ্রম আইন অনুযায়ী অধিকারসমূহ বিস্তারিত প্রদর্শন করবে।
              </p>
            </div>
            {/* Visual design embellishment */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-4 translate-y-4 scale-125">
              <CalendarDays size={180} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Input card */}
            <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="bg-indigo-50 p-2 rounded-xl text-indigo-600">
                  <Calendar size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">জয়েনিং ডেট এন্ট্রি করুন</h4>
                  <p className="text-[10px] text-slate-500 font-semibold">নির্ধারিত ফরম্যাটে আপনার যোগদানের তারিখ দিন</p>
                </div>
              </div>

              {/* Text entry style */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase flex justify-between">
                  <span>যোগদানের তারিখ (DD/MM/YYYY)</span>
                  <span className="text-indigo-600 font-bold font-mono">যেমন: 13/06/2020</span>
                </label>
                <input
                  type="text"
                  value={jobJoiningDate}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="DD/MM/YYYY (যেমন: 13/06/2020)"
                  className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all shadow-3xs"
                />
              </div>

              {/* Standard date picker style */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">অথবা ক্যালেন্ডার থেকে বাছুন</label>
                <div className="relative">
                  <input
                    type="date"
                    value={datePickerValue}
                    onChange={(e) => handlePickerChange(e.target.value)}
                    max={today.toISOString().split("T")[0]}
                    className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all shadow-3xs"
                  />
                </div>
              </div>

              {hasError ? (
                <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-2xl flex gap-2">
                  <div className="text-rose-600 shrink-0 text-sm">❗️</div>
                  <p className="text-[11px] text-rose-700 font-semibold leading-relaxed">{errorMsg}</p>
                </div>
              ) : (
                <div className="p-3.5 bg-emerald-50/70 border border-emerald-100 rounded-2xl flex items-start gap-2.5">
                  <span className="text-emerald-600 shrink-0 mt-0.5 font-bold">✓</span>
                  <div>
                    <h5 className="text-[11px] font-bold text-emerald-800">ভেরিফাইড যোগদানের তারিখ</h5>
                    <p className="text-[10px] text-emerald-700 mt-0.5 font-semibold leading-relaxed">
                      {parsedDate?.toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })} খ্রি. হতে বর্তমান সময় পর্যন্ত গণনা করা হয়েছে।
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Results card */}
            <div className="md:col-span-7 space-y-4">
              {!hasError && parsedDate ? (
                <>
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-widest pl-1 font-semibold">চাকরির বর্তমান বয়স (Tenure Age Breakdowns)</h4>
                  
                  {/* Years, Months, Days Cards */}
                  <div className="grid grid-cols-3 gap-3.5">
                    {/* Years Card */}
                    <div className="bg-indigo-600 text-white p-4.5 rounded-3xl shadow-sm text-center border border-indigo-700 transform hover:-translate-y-1 transition-all">
                      <span className="text-[10px] font-bold text-indigo-100 uppercase tracking-wider block">বছর (Years)</span>
                      <span className="text-3xl md:text-4xl font-bold block mt-1 tracking-tight">{years}</span>
                      <span className="text-[10px] font-semibold text-indigo-100/90 mt-0.5 block">বছর সম্পূর্ণ</span>
                    </div>

                    {/* Months Card */}
                    <div className="bg-blue-600 text-white p-4.5 rounded-3xl shadow-sm text-center border border-blue-700 transform hover:-translate-y-1 transition-all">
                      <span className="text-[10px] font-bold text-blue-100 uppercase tracking-wider block">মাস (Months)</span>
                      <span className="text-3xl md:text-4xl font-bold block mt-1 tracking-tight">{months}</span>
                      <span className="text-[10px] font-semibold text-blue-100/90 mt-0.5 block">মাস চলমান</span>
                    </div>

                    {/* Days Card */}
                    <div className="bg-emerald-600 text-white p-4.5 rounded-3xl shadow-sm text-center border border-emerald-700 transform hover:-translate-y-1 transition-all">
                      <span className="text-[10px] font-bold text-emerald-100 uppercase tracking-wider block">দিন (Days)</span>
                      <span className="text-3xl md:text-4xl font-bold block mt-1 tracking-tight">{days}</span>
                      <span className="text-[10px] font-semibold text-emerald-100/90 mt-0.5 block">অতিরিক্ত দিন</span>
                    </div>
                  </div>

                  {/* Comprehensive Stats lists */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
                    <h5 className="font-bold text-xs text-slate-800 pb-2 border-b border-slate-100">চাকরি জীবনের পরিসংখ্যান ও মাইলস্টোন</h5>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <span className="text-[11px] font-semibold text-slate-500">মোট দিন সংখ্যা (Total Days):</span>
                        <span className="text-xs font-bold text-slate-800 font-mono bg-white px-2.5 py-1 rounded-xl border border-slate-150">{totalDays} দিন</span>
                      </div>

                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <span className="text-[11px] font-semibold text-slate-500">মোট সপ্তাহ সংখ্যা (Total Weeks):</span>
                        <span className="text-xs font-bold text-slate-800 font-mono bg-white px-2.5 py-1 rounded-xl border border-slate-150">{totalWeeks} সপ্তাহ {remainingDaysInWeek} দিন</span>
                      </div>

                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-100 sm:col-span-2">
                        <span className="text-[11px] font-semibold text-slate-500">পরবর্তী জয়েনিং অ্যানিভার্সারির বাকি (Next Anniversary):</span>
                        <span className="text-xs font-bold text-indigo-750 bg-indigo-50/50 px-2.5 py-1 rounded-xl border border-indigo-100 font-semibold">{daysToNextAnniversary} দিন</span>
                      </div>
                    </div>

                    {/* Misti AI Interactive Advisor Dialog */}
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 relative">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80"
                          alt="Misti Advisor"
                          className="w-7 h-7 rounded-full border border-indigo-200 object-cover shadow-3xs"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h6 className="text-[11px] font-bold text-indigo-950 flex items-center gap-1">
                            মিষ্টি (এআই এডভাইজার) 
                            <span className="text-[8px] bg-indigo-100 text-indigo-750 px-2.5 py-0.5 rounded-full font-bold font-semibold">Independent Advisor</span>
                          </h6>
                          <p className="text-[8px] text-slate-500 font-bold">শ্রম আইন ও অধিকার বিষয়ক বিশেষজ্ঞ</p>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-700 leading-relaxed font-semibold">
                        {adviceText}
                      </p>
                      
                      {/* Labor Law earned leave statistics representation */}
                      <div className="mt-3.5 pt-3.5 border-t border-slate-200/60 grid grid-cols-2 gap-3">
                        <div className="space-y-0.5">
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">অর্জিত ছুটির হিসাব</span>
                          <span className="text-xs font-bold text-slate-800 block">প্রায় {earnedLeaveDays} দিন জমাকৃত</span>
                          <span className="text-[8px] text-slate-400 block font-semibold">প্রতি ১৮ দিন কাজের বদলে ১ দিন ক্যাজুয়াল/ক্যাশ</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">গ্র্যাচুইটি যোগ্যতা (Gratuity)</span>
                          <span className={`text-xs font-bold block ${years >= 5 ? 'text-emerald-700' : 'text-slate-600'}`}>
                            {years >= 5 ? 'গ্র্যাচুইটি যোগ্য (Eligible)' : 'কমপক্ষে ৫ বছর প্রয়োজন'}
                          </span>
                          <span className="text-[8px] text-slate-400 block font-semibold">৫ বছর পূর্ণ হলে গ্র্যাচুইটি আইন প্রযোজ্য হবে</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-slate-50 rounded-3xl p-8 border border-dashed border-slate-300 flex flex-col items-center justify-center text-center h-full">
                  <div className="bg-slate-100 p-3 rounded-full text-slate-400 mb-3">
                    <CalendarDays size={24} />
                  </div>
                  <h4 className="font-bold text-sm text-slate-700">বৈধ জয়েনিং ডেট এন্ট্রি করুন</h4>
                  <p className="text-xs text-slate-400 max-w-xs mt-1 leading-relaxed font-semibold">
                    উপরে একটি সঠিক যোগদানের তারিখ দিন (যেমন: 13/06/2020) যাতে চাকরির বয়স ও শ্রম আইন অনুযায়ী অধিকারসমূহের বিস্তারিত গণনা দেখা যায়।
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case "qi": {
      // Filter logs by QI search state
      const filteredQiLogs = qiLogs.filter(log => {
        if (!qiSearch.trim()) return true;
        const q = qiSearch.toLowerCase();
        return (
          (log.cardNumber || "").toLowerCase().includes(q) ||
          (log.tcNo || "").toLowerCase().includes(q) ||
          (log.mNo || "").toLowerCase().includes(q) ||
          (log.inspectorName || "").toLowerCase().includes(q)
        );
      });

      return (
        <div id="sub-qi-panel" className="space-y-6">
          {/* Blue Expert Consultation Banner */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-6 relative overflow-hidden shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Overlay vector design accents */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-8 translate-y-8 scale-150">
              <Clipboard size={160} />
            </div>

            <div className="z-10 max-w-xl">
              <h2 className="text-sm md:text-base font-medium leading-normal">
                Expert consultation for garment manufacturing efficiency. Reach your targets faster.
              </h2>
            </div>
            <div className="z-10 self-start md:self-auto flex-shrink-0">
              <a
                href="https://stayllentknit.com/consultation"
                target="_blank"
                rel="noreferrer"
                className="bg-white hover:bg-slate-50 transition-all font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow-sm text-blue-600"
              >
                Learn More
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Section Heading Row */}
          <div className="flex items-center gap-4 mt-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-100 flex-shrink-0">
              <Clipboard size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight leading-none">
                QI Section (কিউআই)
              </h1>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Quality Inspection Records
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search Card#, TC#, Ma"
                value={qiSearch}
                onChange={(e) => setQiSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200/80 rounded-2xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
              />
            </div>
            <button
              onClick={() => setShowQiModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-3.5 px-6 rounded-2xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-100 flex-shrink-0"
            >
              <Plus size={16} className="stroke-[2.5]" />
              Add New
            </button>
          </div>

          {/* QI Records List */}
          <div className="space-y-4 mt-6">
            {filteredQiLogs.length === 0 ? (
              <div className="text-center py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                <span className="text-xs text-slate-400 font-medium">কোনো কিউআই রেকর্ড পাওয়া যায়নি।</span>
              </div>
            ) : (
              filteredQiLogs.map((log) => {
                const isOwn = log.inspectorName === (userProfile?.name || "Sumon Islam");
                const avatar = log.avatarUrl || (isOwn && userProfile?.avatarUrl) || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150";

                return (
                  <div key={log.id} className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm hover:shadow-md/5 transition-all relative group">
                    {/* Delete action */}
                    <button
                      onClick={() => handleDeleteItem(log.id, "qi")}
                      className="absolute right-5 top-5 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 z-10"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Left Block: 4-Grid details */}
                      <div className="grid grid-cols-2 gap-3 flex-1 max-w-md">
                        {/* Box 1: Card */}
                        <div className="bg-[#f0f4ff]/50 rounded-2xl p-3 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">CARD #</span>
                          <span className="text-xs font-bold text-slate-800 mt-1 block">{log.cardNumber}</span>
                        </div>

                        {/* Box 2: Qty */}
                        <div className="bg-indigo-50/40 rounded-2xl p-3 border border-indigo-50/30">
                          <span className="text-[10px] font-bold text-indigo-400 block tracking-wider uppercase">QTY</span>
                          <span className="text-xs font-bold text-indigo-600 mt-1 block">{log.qty}</span>
                        </div>

                        {/* Box 3: TC */}
                        <div className="bg-[#f0f4ff]/50 rounded-2xl p-3 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">TC #</span>
                          <span className="text-xs font-bold text-slate-800 mt-1 block">{log.tcNo}</span>
                        </div>

                        {/* Box 4: M */}
                        <div className="bg-[#f0f4ff]/50 rounded-2xl p-3 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">M #</span>
                          <span className="text-xs font-bold text-slate-500 mt-1 block">{log.mNo}</span>
                        </div>
                      </div>

                      {/* Right Block: Inspector info */}
                      <div className="flex items-center gap-3 self-end md:self-auto flex-shrink-0">
                        <div className="text-right">
                          <div className="flex items-center gap-1.5 justify-end">
                            <span className="text-xs font-bold text-slate-800">{log.inspectorName}</span>
                          </div>
                          
                          <div className="text-[10px] text-slate-400 mt-1 font-mono flex items-center justify-end gap-1.5 leading-none">
                            <span>{log.timestamp}</span>
                          </div>
                        </div>

                        <img
                          src={avatar}
                          alt={log.inspectorName || "Sumon Islam"}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border-2 border-slate-100 shadow-sm flex-shrink-0"
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Add New Record Modal Overlay */}
          {showQiModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full overflow-hidden p-6 relative animate-scale-up space-y-4">
                <button
                  onClick={() => setShowQiModal(false)}
                  className="absolute right-5 top-5 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all"
                >
                  <X size={18} />
                </button>

                <div>
                  <h3 className="text-base font-bold text-slate-800">
                    নতুন কিউআই রেকর্ড যোগ করুন
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Quality Inspection Record Information
                  </p>
                </div>

                <form onSubmit={handleAddQILog} className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">CARD #</label>
                    <input
                      type="text"
                      required
                      placeholder="1346"
                      value={qiCardNo}
                      onChange={(e) => setQiCardNo(e.target.value)}
                      className="w-full text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">QTY</label>
                    <input
                      type="text"
                      required
                      placeholder="12"
                      value={qiQty}
                      onChange={(e) => setQiQty(e.target.value)}
                      className="w-full text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">TC #</label>
                    <input
                      type="text"
                      required
                      placeholder="1221"
                      value={qiTcNo}
                      onChange={(e) => setQiTcNo(e.target.value)}
                      className="w-full text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">M #</label>
                    <input
                      type="text"
                      required
                      placeholder="-"
                      value={qiMNo}
                      onChange={(e) => setQiMNo(e.target.value)}
                      className="w-full text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Inspector</label>
                    <input
                      type="text"
                      required
                      placeholder="Sumon Islam"
                      value={qiInspector}
                      onChange={(e) => setQiInspector(e.target.value)}
                      className="w-full text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Line Number (সুইং লাইন)</label>
                    <input
                      type="text"
                      required
                      placeholder="Line 5"
                      value={qiLine}
                      onChange={(e) => setQiLine(e.target.value)}
                      className="w-full text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-xs transition-all shadow-md shadow-indigo-100"
                  >
                    QI রেকর্ড সংরক্ষণ করুন (Save QI Log)
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      );
    }

    case "calc": {
      // Summing pieces and total amount
      const totalPieces = salaryCalcRows.reduce((sum, row) => {
        const val = parseFloat(row.pieces);
        return isNaN(val) ? sum : sum + val;
      }, 0);

      const grandTotal = salaryCalcRows.reduce((sum, row) => {
        const p = parseFloat(row.pieces);
        const r = parseFloat(row.rate);
        const lineTotal = isNaN(p) || isNaN(r) ? 0 : p * r;
        return sum + lineTotal;
      }, 0);

      return (
        <div id="sub-calc-panel" className="space-y-6">
          {/* Main card box mirroring the layout beautifully */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-100/40">
            {/* Header section with icon */}
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/10">
                <Calculator size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-base flex items-center gap-1.5 leading-tight">
                  Salary Calculation (বেতন হিসাব)
                </h3>
              </div>
            </div>
            
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Calculate your total earnings based on piece rates. (আপনার পিস রেট অনুযায়ী মোট আয় হিসাব করুন।)
            </p>

            {/* Table layout container */}
            <div className="overflow-x-auto -mx-6 px-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-1 text-slate-400 w-10 text-center">#</th>
                    <th className="py-3 px-2 text-slate-500 w-[35%] text-center">PIECE (পিস)</th>
                    <th className="py-3 px-2 text-slate-500 w-[35%] text-center">RATE (রেট)</th>
                    <th className="py-3 px-2 text-slate-500 w-[20%] text-center">TOTAL</th>
                    <th className="py-3 px-1 w-10 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50/50">
                  {salaryCalcRows.map((row, index) => {
                    const rowPieces = parseFloat(row.pieces);
                    const rowRate = parseFloat(row.rate);
                    const rowTotal = isNaN(rowPieces) || isNaN(rowRate) ? 0 : rowPieces * rowRate;

                    return (
                      <tr key={row.id} className="hover:bg-slate-50/50 transition-colors group">
                        {/* Serial Number */}
                        <td className="py-3 px-1 text-slate-400 text-center font-mono text-xs font-medium">
                          {index + 1}
                        </td>

                        {/* Piece Input */}
                        <td className="py-2.5 px-2">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={row.pieces}
                            onChange={(e) => handleUpdateCalcRow(row.id, "pieces", e.target.value)}
                            placeholder="0"
                            className="w-full text-center font-mono font-bold text-slate-800 bg-slate-50 border border-slate-200/50 hover:bg-white focus:bg-white focus:border-blue-500 rounded-xl py-2 focus:outline-none transition-all placeholder:text-slate-300 text-xs sm:text-sm shadow-sm"
                          />
                        </td>

                        {/* Rate Input */}
                        <td className="py-2.5 px-2">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={row.rate}
                            onChange={(e) => handleUpdateCalcRow(row.id, "rate", e.target.value)}
                            placeholder="0"
                            className="w-full text-center font-mono font-bold text-slate-800 bg-slate-50 border border-slate-200/50 hover:bg-white focus:bg-white focus:border-blue-500 rounded-xl py-2 focus:outline-none transition-all placeholder:text-slate-300 text-xs sm:text-sm shadow-sm"
                          />
                        </td>

                        {/* Row Total */}
                        <td className="py-3 px-2 text-center text-slate-700 font-mono font-bold text-xs sm:text-sm">
                          {rowTotal > 0 ? rowTotal.toLocaleString() : "0"}
                        </td>

                        {/* Delete Row Button */}
                        <td className="py-3 px-1 text-center">
                          <button
                            onClick={() => handleRemoveCalcRow(row.id)}
                            className="p-1 px-1.5 text-slate-300 hover:text-red-500 outline-none transition-colors duration-150 rounded-lg group-hover:scale-105 active:scale-95"
                            title="Remove row"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {/* Summary Footer Row */}
                  <tr className="bg-blue-50/10 font-bold border-t-2 border-slate-100">
                    <td className="py-5 px-1 text-slate-700 text-left text-xs sm:text-sm">
                      Total
                    </td>
                    <td className="py-5 px-2 text-center text-blue-600 font-mono text-base sm:text-lg">
                      {totalPieces > 0 ? totalPieces : "0"}
                    </td>
                    <td className="py-5 px-2">
                      {/* Blank rate cell */}
                    </td>
                    <td className="py-4 px-2 text-center text-blue-700 font-mono text-lg sm:text-xl flex flex-col justify-center items-center">
                      <span className="leading-none">{grandTotal > 0 ? grandTotal.toLocaleString() : "0"}</span>
                      <span className="font-sans text-xs sm:text-sm text-blue-600 mt-1">৳</span>
                    </td>
                    <td className="py-5 px-1"></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Bottom Actions Mirroring Uploaded Picture */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-slate-100">
              <button
                onClick={handleAddCalcRow}
                className="flex-[2] flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-blue-500/10 active:scale-98"
              >
                <Plus size={16} /> Add Row (আরো যোগ করুন)
              </button>
              <button
                onClick={handleResetSalaryCalc}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-250 font-semibold py-3 px-6 rounded-xl text-xs sm:text-sm transition-all active:scale-98"
              >
                Reset (রিসেট করুন)
              </button>
            </div>
          </div>
        </div>
      );
    }

    case "salary": {
      // Helper calculations
      const getRowTotal = (dayNum: number) => {
        let sum = 0;
        tsStyles.forEach(style => {
          const val = tsGrid[`${dayNum}-${style.id}`] || "";
          const num = parseInt(val, 10);
          if (!isNaN(num)) sum += num;
        });
        return sum;
      };

      const getColTotal = (styleId: string) => {
        let sum = 0;
        for (let day = 1; day <= 31; day++) {
          const val = tsGrid[`${day}-${styleId}`] || "";
          const num = parseInt(val, 10);
          if (!isNaN(num)) sum += num;
        }
        return sum;
      };

      const getGrandTotal = () => {
        let sum = 0;
        (Object.values(tsGrid) as string[]).forEach(val => {
          const num = parseInt(val, 10);
          if (!isNaN(num)) sum += num;
        });
        return sum;
      };

      const handleAddStyleCol = () => {
        const newId = `style_${Date.now()}`;
        const suggestName = `xm0${tsStyles.length + 9}`;
        setTsStyles([...tsStyles, { id: newId, name: suggestName }]);
      };

      const handleDeleteStyleCol = (styleId: string) => {
        if (tsStyles.length <= 1) {
          alert("At least one Style column is required! (কমপক্ষে একটি স্টাইল কলাম থাকতে হবে!)");
          return;
        }
        if (confirm("Are you sure you want to remove this Style column? (আপনি কি এই স্টাইল কলামটি ডিলিট করতে চান?)")) {
          setTsStyles(tsStyles.filter(s => s.id !== styleId));
          // Clean grid values
          const newGrid = { ...tsGrid };
          for (let day = 1; day <= 31; day++) {
            delete newGrid[`${day}-${styleId}`];
          }
          setTsGrid(newGrid);
        }
      };

      const handleCellChange = (day: number, styleId: string, val: string) => {
        const cleaned = val.replace(/[^0-9]/g, "");
        setTsGrid(prev => ({
          ...prev,
          [`${day}-${styleId}`]: cleaned
        }));
      };

      const handleStyleNameChange = (id: string, newName: string) => {
        setTsStyles(prev => prev.map(s => s.id === id ? { ...s, name: newName } : s));
      };

      const handleClearSheet = () => {
        if (confirm("Are you sure you want to clear all numbers? (আপনি কি নিশ্চিত যে হিসাবের ঘরের সব সংখ্যা মুছে ০ করতে চান?)")) {
          setTsGrid({});
        }
      };

      const handlePrint = () => {
        window.print();
      };

      const grandSum = getGrandTotal();

      return (
        <div id="sub-salary-panel" className="space-y-6">
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              body * {
                visibility: hidden !important;
              }
              #salary-print-container, #salary-print-container * {
                visibility: visible !important;
              }
              #salary-print-container {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                background: white !important;
                color: black !important;
                padding: 10px !important;
                margin: 0 !important;
                box-shadow: none !important;
              }
              .no-print {
                display: none !important;
              }
            }
          `}} />

          {/* Intro Panel */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
            <div>
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <FileText className="text-blue-600" size={20} />
                Daily Work Pieces Register / Salary (কারখানার দৈনিক কাজের হিসাব - রেজিস্টার খাতা)
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                A digital replication of your printed register notebook. Track style styles and piece counts daily, with instant grand total calculated live.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleClearSheet}
                className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs rounded-xl transition-all border border-rose-200"
                title="Reset timesheet data"
              >
                <RotateCcw size={14} />
                Reset (মুছুন/০ করুন)
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-4.5 py-2.5 bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs rounded-xl transition-all shadow-sm"
              >
                <Printer size={14} />
                Print (প্রিন্ট করুন)
              </button>
            </div>
          </div>

          {/* Printable Register Sheet Container */}
          <div id="salary-print-container" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            
            {/* Operator Information Form (Underline Layout matches physical sheet) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-4xl pb-4 border-b border-slate-100">
              
              {/* Left Form Block */}
              <div className="space-y-4">
                <div className="flex items-end gap-2">
                  <span className="text-slate-800 font-bold text-sm min-w-[130px] pb-1">Operator Name:=</span>
                  <input
                    type="text"
                    value={tsOperatorName}
                    onChange={(e) => setTsOperatorName(e.target.value)}
                    placeholder="Operator Name"
                    className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-slate-800 font-bold text-sm min-w-[130px] pb-1">Card Number:=</span>
                  <input
                    type="text"
                    value={tsCardNo}
                    onChange={(e) => setTsCardNo(e.target.value)}
                    placeholder="Card Number"
                    className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-slate-800 font-bold text-sm min-w-[130px] pb-1">Month:=</span>
                  <input
                    type="text"
                    value={tsMonth}
                    onChange={(e) => setTsMonth(e.target.value)}
                    placeholder="Month"
                    className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300"
                  />
                </div>
              </div>

              {/* Right Form Block */}
              <div className="space-y-4">
                <div className="flex items-end gap-2">
                  <span className="text-slate-800 font-bold text-sm min-w-[160px] pb-1">Section:=</span>
                  <input
                    type="text"
                    value={tsSection}
                    onChange={(e) => setTsSection(e.target.value)}
                    placeholder="Section Name"
                    className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-slate-800 font-bold text-sm min-w-[160px] pb-1">Name Of Supervisor:=</span>
                  <input
                    type="text"
                    value={tsSupervisor}
                    onChange={(e) => setTsSupervisor(e.target.value)}
                    placeholder="Supervisor Name"
                    className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-end gap-2">
                    <span className="text-slate-800 font-bold text-sm pb-1">Line No:=</span>
                    <input
                      type="text"
                      value={tsLineNo}
                      onChange={(e) => setTsLineNo(e.target.value)}
                      placeholder="Line"
                      className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300"
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-slate-800 font-bold text-sm pb-1">Year:=</span>
                    <input
                      type="text"
                      value={tsYear}
                      onChange={(e) => setTsYear(e.target.value)}
                      placeholder="Year"
                      className="flex-1 font-bold text-base sm:text-lg text-slate-900 border-b-2 border-slate-800 focus:border-blue-600 focus:outline-none bg-transparent pb-0.5 px-1 placeholder-slate-300 font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Helper Banner */}
            <div className="bg-blue-50/50 p-2 text-slate-700 text-xs rounded-lg no-print flex items-center justify-between">
              <span>💡 Tip: Click style titles in headers (e.g. <i>xm09</i>) to change model names directly!</span>
              <button
                onClick={handleAddStyleCol}
                className="bg-blue-600 text-white font-bold px-2 py-1 rounded text-[11px] flex items-center gap-1 hover:bg-blue-700"
              >
                <Plus size={12} /> Add Style Column (স্টাইল যোগ করুন)
              </button>
            </div>

            {/* Ledger Grid Table */}
            <div className="overflow-x-auto border-2 border-slate-800">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  {/* Row 1: Headers & Style Models */}
                  <tr className="border-b-2 border-slate-800 bg-slate-50">
                    <th className="py-2 px-3 border-r-2 border-slate-800 text-center font-bold text-sm text-slate-900 w-16 select-none">
                      Date
                    </th>
                    <th className="py-2 px-1 border-r border-slate-800 text-center font-bold text-[11px] text-slate-400 w-6">
                      {/* Empty/spacer column like physical image */}
                    </th>
                    
                    {/* Style Columns */}
                    {tsStyles.map((style, sIdx) => (
                      <th key={style.id} className="py-2 px-1 border-r border-slate-800 text-center relative group min-w-[70px]">
                        <div className="flex flex-col items-center">
                          <input
                            type="text"
                            value={style.name}
                            onChange={(e) => handleStyleNameChange(style.id, e.target.value)}
                            className="font-bold italic uppercase text-center bg-transparent w-full text-slate-900 focus:bg-slate-100 hover:bg-slate-100/50 focus:outline-none text-xs sm:text-sm py-0.5 rounded cursor-pointer"
                            title="Click to rename"
                          />
                          <span className="text-[9px] font-bold tracking-tight text-slate-500 uppercase mt-0.5">QYT PCS</span>
                        </div>
                        {/* Hover delete column button */}
                        <button
                          onClick={() => handleDeleteStyleCol(style.id)}
                          className="absolute -top-1 -right-1 hidden group-hover:flex items-center justify-center w-4 h-4 bg-rose-500 text-white rounded-full hover:bg-rose-600 shadow no-print"
                          title="Remove Column"
                        >
                          <span className="text-[10px] leading-none">×</span>
                        </button>
                      </th>
                    ))}

                    {/* Column Adder Cell */}
                    <th className="py-2 px-1.5 border-r border-slate-800 text-center w-8 bg-blue-50/10 no-print select-none">
                      <button
                        onClick={handleAddStyleCol}
                        className="text-blue-600 hover:text-blue-800 font-black text-base flex justify-center items-center mx-auto"
                        title="Add Style Column"
                      >
                        <Plus size={16} />
                      </button>
                    </th>

                    {/* Grand Total Column Header */}
                    <th className="py-2 px-3 text-center font-bold text-slate-900 text-xs sm:text-sm bg-slate-100 w-24 select-none">
                      GRAND TOTAL
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {/* Dates 1 to 31 */}
                  {Array.from({ length: 31 }, (_, i) => {
                    const dayNum = i + 1;
                    const rowTotal = getRowTotal(dayNum);

                    return (
                      <tr key={dayNum} className="border-b border-slate-800 hover:bg-slate-50/40 transition-colors">
                        {/* Date Cell */}
                        <td className="py-1 px-3 border-r-2 border-slate-800 text-center font-bold text-slate-700 bg-slate-50/80 font-mono select-none">
                          {dayNum}
                        </td>
                        
                        {/* Spacer Cell */}
                        <td className="py-1 px-1 border-r border-slate-800 bg-white">
                          {/* Blank narrow Column helper */}
                        </td>

                        {/* Pieces Inputs Per Style */}
                        {tsStyles.map((style) => {
                          const val = tsGrid[`${dayNum}-${style.id}`] || "";
                          return (
                            <td key={style.id} className="p-0 border-r border-slate-800 bg-white">
                              <input
                                type="text"
                                value={val}
                                onChange={(e) => handleCellChange(dayNum, style.id, e.target.value)}
                                placeholder="000"
                                className={`w-full text-center font-bold text-slate-800 bg-transparent py-2.5 px-0.5 focus:bg-blue-50/60 focus:outline-none transition-colors border-none font-mono ${
                                  val ? "text-slate-950 font-black text-[13px]" : "text-slate-300 placeholder-slate-200"
                                }`}
                              />
                            </td>
                          );
                        })}

                        {/* Option Helper Blank Column */}
                        <td className="py-1 px-1 border-r border-slate-800 bg-slate-50/30 w-8 no-print select-none">
                          {/* Blank aligned cell */}
                        </td>

                        {/* Grand Total Row Cell */}
                        <td className="py-1 px-3 text-center font-bold font-mono text-slate-900 text-[13px] bg-slate-100/40 select-none">
                          {rowTotal > 0 ? rowTotal : ""}
                        </td>
                      </tr>
                    );
                  })}

                  {/* Summary / Totals Bottom Footer Row */}
                  <tr className="bg-slate-100 font-bold border-t-2 border-slate-800">
                    <td className="py-4 px-3 border-r-2 border-slate-800 text-left text-slate-900 text-xs sm:text-sm font-bold select-none">
                      Total
                    </td>
                    <td className="py-4 px-1 border-r border-slate-800 bg-slate-50 select-none">
                      {/* Blank spacer */}
                    </td>

                    {/* Column wise pieces totals */}
                    {tsStyles.map((style) => {
                      const colSum = getColTotal(style.id);
                      return (
                        <td key={style.id} className="py-4 px-1 border-r border-slate-800 text-center text-blue-700 font-black text-sm font-mono select-none">
                          {colSum > 0 ? colSum : ""}
                        </td>
                      );
                    })}

                    {/* Blank option bottom cell */}
                    <td className="py-4 px-1 border-r border-slate-800 bg-slate-50 no-print select-none"></td>

                    {/* Grand Total Corner */}
                    <td className="py-4 px-3 text-center bg-blue-50/80 select-none">
                      <div className="flex flex-col items-center justify-center">
                        <span className="text-blue-700 font-black text-base sm:text-lg font-mono">
                          {grandSum > 0 ? grandSum.toLocaleString() : "0"}
                        </span>
                        <span className="text-[10px] text-blue-600 font-sans leading-none mt-0.5">৳ Pieces Sum</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Print Note */}
            <div className="hidden print:block text-center text-[10px] text-slate-400 pt-6">
              Generated via Smart Sweater Factory Dashboard. System local time: {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      );
    }

    case "manpower": {
      if (!activeReport) {
        return (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
            <span className="ml-3 text-xs text-slate-500 font-semibold font-sans">নির্ভরযোগ্যভাবে ডেটা লোড হচ্ছে... (Loading Report)</span>
          </div>
        );
      }

      // Live computed mathematical summaries
      const presLinking = parseInt(activeReport.totalPresentOperator) || 0;
      const absLinking = parseInt(activeReport.absentLinking) || 0;
      const displayTotalLinking = String(presLinking + absLinking).padStart(2, '0');

      const presTrimming = parseInt(activeReport.totalPresentTrimmingOperator) || 0;
      const absTrimming = parseInt(activeReport.absentTrimming) || 0;
      const displayTotalTrimming = String(presTrimming + absTrimming).padStart(2, '0');

      const presMending = parseInt(activeReport.totalPresentMendingOperator) || 0;
      const absMending = parseInt(activeReport.absentMending) || 0;
      const displayTotalMending = String(presMending + absMending).padStart(2, '0');

      const totalPresentCount = presLinking + presTrimming + presMending;
      const totalAbsentCount = absLinking + absTrimming + absMending;

      const handlePrint = () => {
        window.print();
      };

      return (
        <div id="sub-manpower-panel" className="space-y-6">
          {/* Custom Print Media Overrides Style */}
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              /* Hide all components from screen layout except our actual report card */
              body * {
                visibility: hidden !important;
                background: none !important;
                box-shadow: none !important;
              }
              header, nav, sidebar, footer, .no-print, button, input[type="date"] {
                display: none !important;
                height: 0 !important;
                overflow: hidden !important;
              }
              #print-manpower-report, #print-manpower-report * {
                visibility: visible !important;
              }
              #print-manpower-report {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                border: none !important;
                box-shadow: none !important;
                padding: 0 !important;
                background-color: white !important;
                color: black !important;
              }
              /* Keep styled inputs looking pristine in printouts */
              input {
                border: none !important;
                background: transparent !important;
                box-shadow: none !important;
                text-align: center !important;
                font-weight: bold !important;
                color: black !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              .bg-indigo-blue-banner {
                background-color: #4F46E5 !important;
                color: white !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              .bg-present-highlight {
                background-color: #FEF3C7 !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              .bg-[#F1F5F9] {
                background-color: #F1F5F9 !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              .text-[#3B41E3] {
                color: #3B41E3 !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
            }
          `}} />

          {/* Tab Selector & Control Card */}
          <div className="bg-gradient-to-r from-slate-50 to-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center no-print">
            <div>
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Users size={20} className="text-[#3B41E3]" />
                Manpower Workspace (জনশক্তি নিয়ন্ত্রণ)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Manage daily linking machine operators, trimming staff, mending team lists and print accurate manpower report sheets.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200/60">
              <button
                onClick={() => setManpowerTab("report")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  manpowerTab === "report"
                    ? "bg-white text-slate-800 shadow-sm border border-slate-200/40"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                📊 Report (রিপোর্ট)
              </button>
              <button
                onClick={() => setManpowerTab("roster")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  manpowerTab === "roster"
                    ? "bg-white text-slate-800 shadow-sm border border-slate-200/40"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                👥 Workers (ডাটাবেজ)
              </button>
            </div>
          </div>

          {manpowerTab === "report" ? (
            <div className="space-y-6">
              {/* Report Header actions inside dashboard */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 no-print">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">Current Report</span>
                  <h4 className="font-bold text-slate-800 text-base">Manpower Report</h4>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <input
                      type="date"
                      value={selectedReportDate}
                      onChange={(e) => {
                        if (e.target.value) {
                          setSelectedReportDate(e.target.value);
                        }
                      }}
                      className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-2 cursor-pointer transition-all focus:outline-none"
                    />
                  </div>

                  {manpowerReports.length > 1 && (
                    <button
                      onClick={() => {
                        const updated = manpowerReports.filter(r => r.date !== selectedReportDate);
                        setManpowerReports(updated);
                        // Open the most recent report remaining
                        const remaining = updated[updated.length - 1] || updated[0];
                        if (remaining) {
                          setSelectedReportDate(remaining.date);
                        }
                      }}
                      className="p-2 border border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                      title="এই তারিখের রিপোর্ট মুছুন"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}

                  {/* Manual Save Button */}
                  <button
                    onClick={handleManualSave}
                    disabled={saveStatus === "saving"}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all active:scale-95 shadow-sm border ${
                      saveStatus === "saved"
                        ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700"
                        : saveStatus === "saving"
                        ? "bg-amber-500 text-white border-amber-400 cursor-not-allowed"
                        : "bg-indigo-650 bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-500"
                    }`}
                  >
                    {saveStatus === "saved" ? (
                      <>
                        <Check size={14} className="stroke-[3]" />
                        <span>সেভ হয়েছে (Saved)</span>
                      </>
                    ) : saveStatus === "saving" ? (
                      <>
                        <RotateCcw size={14} className="animate-spin" />
                        <span>সেভ হচ্ছে...</span>
                      </>
                    ) : (
                      <>
                        <Bookmark size={14} />
                        <span>রিপোর্ট সেভ করুন (Save)</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 bg-[#1F2937] hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all active:scale-95 shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
                    </svg>
                    Print
                  </button>
                </div>
              </div>

              {/* Success Save Banner Notification */}
              {saveStatus === "saved" && (
                <div className="bg-emerald-500/10 border-2 border-emerald-500/20 text-emerald-100 rounded-3xl p-5 flex items-center justify-between shadow-xl animate-fade-in no-print">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 size={22} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <h5 className="font-extrabold text-sm text-emerald-400">রিপোর্ট সফলভাবে সংরক্ষণ করা হয়েছে!</h5>
                      <p className="text-xs text-slate-550 text-slate-350">
                        ভবিষ্যতে যেকোনো সময় দেখার জন্য {selectedReportDate} তারিখের ম্যানপাওয়ার রিপোর্ট ক্লাউড ডাটাবেজে এবং লোকাল মেমরিতে সুরক্ষিত করা হয়েছে।
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setSaveStatus("idle")} className="p-1 text-slate-500 hover:text-slate-300 transition-all rounded-lg">
                    <X size={18} />
                  </button>
                </div>
              )}

              {/* 31-Day Manpower Calendar Panel */}
              <div className="bg-slate-900 rounded-[2rem] p-5 sm:p-6 text-white border border-slate-800 shadow-md space-y-4 no-print shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <History className="text-sky-400 shrink-0" size={20} />
                    <div>
                      <h5 className="font-extrabold text-sm sm:text-base uppercase tracking-wider text-slate-100">
                        ৩১ দিনের ম্যানপাওয়ার ডাটা হিস্ট্রি (31-Day Manpower Data Deck)
                      </h5>
                      <p className="text-[11px] text-slate-400 font-sans">
                        যেকোনো তারিখ সিলেক্ট করে সেই দিনের ম্যানপাওয়ার রিপোর্ট দেখতে এবং এডিট করতে পারবেন।
                      </p>
                    </div>
                  </div>
                  
                  {/* Manual input date picker */}
                  <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-1.5 rounded-2xl border border-slate-700">
                    <span className="text-[10px] uppercase font-bold text-slate-300">তারিখ:</span>
                    <input
                      type="date"
                      value={selectedReportDate}
                      onChange={(e) => {
                        if (e.target.value) {
                          setSelectedReportDate(e.target.value);
                        }
                      }}
                      className="text-xs bg-transparent border-0 text-white font-extrabold cursor-pointer focus:outline-none focus:ring-0 w-28 uppercase font-sans [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Horizontal Scroll bar for 31 days with instant metrics */}
                <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                  {(() => {
                    const days = [];
                    const baseDate = new Date();
                    for (let i = 0; i < 31; i++) {
                      const d = new Date();
                      d.setDate(baseDate.getDate() - i);
                      const yyyy = d.getFullYear();
                      const mm = String(d.getMonth() + 1).padStart(2, '0');
                      const dd = String(d.getDate()).padStart(2, '0');
                      days.push(`${yyyy}-${mm}-${dd}`);
                    }

                    return days.map((dateStr) => {
                      const isActive = selectedReportDate === dateStr;
                      const report = manpowerReports.find(r => r.date === dateStr);
                      const exists = !!report;
                      
                      let presentCount = 0;
                      if (report) {
                        const presLinking = parseInt(report.totalPresentOperator) || 0;
                        const presTrimming = parseInt(report.totalPresentTrimmingOperator) || 0;
                        const presMending = parseInt(report.totalPresentMendingOperator) || 0;
                        presentCount = presLinking + presTrimming + presMending;
                      }

                      const dateObj = new Date(dateStr);
                      const weekdayNames = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
                      const dayName = weekdayNames[dateObj.getDay()];

                      return (
                        <button
                          key={dateStr}
                          type="button"
                          onClick={() => setSelectedReportDate(dateStr)}
                          className={`flex-none w-24 p-2.5 rounded-2xl border text-center transition-all ${
                            isActive
                              ? "bg-indigo-600 border-indigo-400 ring-2 ring-indigo-500/50 text-white shadow-md scale-[1.02]"
                              : exists
                              ? "bg-slate-800 border-slate-700 hover:bg-slate-750 text-white"
                              : "bg-slate-800/35 border-slate-805/50 hover:bg-slate-800/60 text-slate-500"
                          }`}
                        >
                          <span className="text-[9px] font-bold block opacity-75">{dayName}</span>
                          <span className="text-xs font-black block tracking-tight font-sans my-0.5">
                            {dateObj.getDate()} {dateObj.toLocaleDateString("en-US", { month: "short" })}
                          </span>
                          
                          {exists ? (
                            <div className="space-y-0.5 w-full flex flex-col items-center mt-1">
                              <span className={`text-[8px] font-black px-1.5 py-0.2 rounded inline-block ${
                                isActive ? "bg-indigo-500 text-white" : "bg-sky-500/15 text-sky-300"
                              }`}>
                                👥 {presentCount} জন
                              </span>
                              <span className="text-[7px] text-emerald-400 font-extrabold block">
                                🟢 ACTIVE
                              </span>
                            </div>
                          ) : (
                            <span className="text-[8px] font-medium text-slate-500 mt-1 uppercase block">
                              EMPTY
                            </span>
                          )}
                        </button>
                      );
                    });
                  })()}
                </div>
              </div>

                {/* Other older saved reports offset beyond 31 days */}
                {(() => {
                  const baseDate = new Date();
                  const last31DaysList = [];
                  for (let i = 0; i < 31; i++) {
                    const d = new Date();
                    d.setDate(baseDate.getDate() - i);
                    const yyyy = d.getFullYear();
                    const mm = String(d.getMonth() + 1).padStart(2, '0');
                    const dd = String(d.getDate()).padStart(2, '0');
                    last31DaysList.push(`${yyyy}-${mm}-${dd}`);
                  }

                  const olderReports = manpowerReports.filter(r => !last31DaysList.includes(r.date));
                  if (olderReports.length === 0) return null;

                  return (
                    <div className="pt-3.5 border-t border-slate-800/90">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2 font-mono">
                        ৩১ দিনের আগের পুরাতন সংরক্ষিত রিপোর্টসমূহ (Older Than 31 Days)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {olderReports.map((rep) => {
                          const isActive = selectedReportDate === rep.date;
                          const presLinking = parseInt(rep.totalPresentOperator) || 0;
                          const presTrimming = parseInt(rep.totalPresentTrimmingOperator) || 0;
                          const presMending = parseInt(rep.totalPresentMendingOperator) || 0;
                          const presentCount = presLinking + presTrimming + presMending;

                          return (
                            <button
                              key={rep.date}
                              onClick={() => setSelectedReportDate(rep.date)}
                              className={`text-xs px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                                isActive
                                  ? "bg-indigo-600 border-indigo-400 text-white"
                                  : "bg-slate-800/40 border-slate-800/60 text-slate-350 hover:bg-slate-800"
                              }`}
                            >
                              <CalendarDays size={12} className="opacity-80" />
                              <span className="font-bold">{rep.date}</span>
                              <span className="opacity-45">|</span>
                              <span className="font-extrabold text-emerald-400">{presentCount} Present</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

              {/* The Paper Sheet - mimics the picture identically */}
              <div
                id="print-manpower-report"
                className="bg-white max-w-xl mx-auto p-6 md:p-8 rounded-3xl border border-slate-200 shadow-md space-y-8 text-slate-800"
              >
                {/* Image layout heading: Title and date line */}
                <div className="text-center space-y-1">
                  <h1 className="text-3xl font-black text-slate-900 tracking-wider">LEWARD COMPA</h1>
                  <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-bold font-mono">
                    <span role="img" aria-label="calendar">📅</span>
                    <span>Date: {selectedReportDate}</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-lg md:text-xl font-bold text-[#3B41E3] border-b-4 border-[#3B41E3] pb-1 inline-block uppercase tracking-wide px-3 rounded-xs">
                      Linking Floor Manpower Report
                    </span>
                  </div>
                </div>

                {/* 1 Section: Linking */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="w-6 h-6 rounded-lg bg-[#3F37C9] text-white flex items-center justify-center font-bold text-xs shadow-sm">1</span>
                    <h3 className="font-extrabold text-slate-900 text-base md:text-lg tracking-tight">Section: Linking</h3>
                  </div>

                  <div className="space-y-2 text-xs">
                    {/* Item PM */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">P.M.:</span>
                      <input
                        type="text"
                        value={activeReport.pm}
                        onChange={(e) => updateReportField("pm", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Item In-Charge */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">In-Charge:</span>
                      <input
                        type="text"
                        value={activeReport.inCharge}
                        onChange={(e) => updateReportField("inCharge", e.target.value)}
                        className="w-28 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Linking Supervisor */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Linking Supervisor:</span>
                      <input
                        type="text"
                        value={activeReport.linkingSupervisor}
                        onChange={(e) => updateReportField("linkingSupervisor", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Technician */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Technician:</span>
                      <input
                        type="text"
                        value={activeReport.technician}
                        onChange={(e) => updateReportField("technician", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Dis-Incharge */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Dis-Incharge:</span>
                      <input
                        type="text"
                        value={activeReport.disIncharge}
                        onChange={(e) => updateReportField("disIncharge", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Distributor */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Distributor:</span>
                      <input
                        type="text"
                        value={activeReport.distributor}
                        onChange={(e) => updateReportField("distributor", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Assistant Distributor Operator */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Assistant Distributor Operator:</span>
                      <input
                        type="text"
                        value={activeReport.assistantDistributorOperator}
                        onChange={(e) => updateReportField("assistantDistributorOperator", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Total Linking Operator solid banner */}
                    <div className="bg-[#4D44E4] bg-indigo-blue-banner text-white rounded-xl p-3 flex justify-between items-center shadow-xs my-2">
                      <span className="font-bold text-[12px] uppercase tracking-wide">Total Linking Operator:</span>
                      <input
                        type="text"
                        value={activeReport.totalLinkingOperator}
                        onChange={(e) => updateReportField("totalLinkingOperator", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-white/25 text-white placeholder-indigo-200 text-xs border-0 rounded-lg outline-none focus:bg-white/35 transition-all"
                      />
                    </div>

                    {/* Total present operator with orange diamond */}
                    <div className="bg-amber-50/20 border border-amber-100/50 bg-present-highlight rounded-xl p-3 flex justify-between items-center shadow-xs hover:bg-amber-55 hover:bg-amber-100/60 transition-colors my-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                        <span className="text-amber-550 text-xs">♦</span> Total present operator:
                      </span>
                      <input
                        type="text"
                        value={activeReport.totalPresentOperator}
                        onChange={(e) => updateReportField("totalPresentOperator", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-[#F1F5F9] focus:bg-white text-slate-800 text-xs border border-slate-200/80 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Absent (Linking) with orange diamond */}
                    <div className="bg-orange-50/20 border border-orange-100 bg-present-highlight rounded-xl p-3 flex justify-between items-center shadow-xs hover:bg-orange-55 hover:bg-orange-100/60 transition-colors my-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                        <span className="text-orange-500 text-xs">♦</span> Absent (Linking):
                      </span>
                      <input
                        type="text"
                        value={activeReport.absentLinking}
                        onChange={(e) => updateReportField("absentLinking", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-[#F1F5F9] focus:bg-white text-slate-800 text-xs border border-slate-200/80 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Linking QI */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Linking QI:</span>
                      <input
                        type="text"
                        value={activeReport.linkingQi}
                        onChange={(e) => updateReportField("linkingQi", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Alteration Man */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Alteration Man:</span>
                      <input
                        type="text"
                        value={activeReport.alterationMan}
                        onChange={(e) => updateReportField("alterationMan", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Auto bertak sup */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Auto bertak sup:</span>
                      <input
                        type="text"
                        value={activeReport.autoBertakSup}
                        onChange={(e) => updateReportField("autoBertakSup", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Bartak Operator */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Bartak Operator:</span>
                      <input
                        type="text"
                        value={activeReport.bartakOperator}
                        onChange={(e) => updateReportField("bartakOperator", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Overlock Operator */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Overlock Operator:</span>
                      <input
                        type="text"
                        value={activeReport.overlockOperator}
                        onChange={(e) => updateReportField("overlockOperator", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Auto Linking Operator */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Auto Linking Operator:</span>
                      <input
                        type="text"
                        value={activeReport.autoLinkingOperator}
                        onChange={(e) => updateReportField("autoLinkingOperator", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Auto/Bar Assistant */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Auto/Bar Assistant:</span>
                      <input
                        type="text"
                        value={activeReport.autoBarAssistant}
                        onChange={(e) => updateReportField("autoBarAssistant", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 2 Section: Trimming */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="w-6 h-6 rounded-lg bg-[#3F37C9] text-white flex items-center justify-center font-bold text-xs shadow-sm">2</span>
                    <h3 className="font-extrabold text-slate-900 text-base md:text-lg tracking-tight">Section: Trimming</h3>
                  </div>

                  <div className="space-y-2 text-xs">
                    {/* Total Trimming Operator banner */}
                    <div className="bg-[#4D44E4] bg-indigo-blue-banner text-white rounded-xl p-3 flex justify-between items-center shadow-xs my-2">
                      <span className="font-bold text-[12px] uppercase tracking-wide">Total Trimming Operator:</span>
                      <input
                        type="text"
                        value={activeReport.totalTrimmingOperator}
                        onChange={(e) => updateReportField("totalTrimmingOperator", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-white/25 text-white placeholder-indigo-200 text-xs border-0 rounded-lg outline-none focus:bg-white/35 transition-all"
                      />
                    </div>

                    {/* Total present Operator's */}
                    <div className="bg-amber-50/20 border border-amber-100/50 bg-present-highlight rounded-xl p-3 flex justify-between items-center shadow-xs hover:bg-amber-55 hover:bg-amber-100/60 transition-colors my-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                        <span className="text-amber-550 text-xs">♦</span> Total present Operator's:
                      </span>
                      <input
                        type="text"
                        value={activeReport.totalPresentTrimmingOperator}
                        onChange={(e) => updateReportField("totalPresentTrimmingOperator", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-[#F1F5F9] focus:bg-white text-slate-800 text-xs border border-slate-200/80 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Absent (Trimming) */}
                    <div className="bg-orange-50/20 border border-orange-100 bg-present-highlight rounded-xl p-3 flex justify-between items-center shadow-xs hover:bg-orange-55 hover:bg-orange-100/60 transition-colors my-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                        <span className="text-orange-500 text-xs">♦</span> Absent (Trimming):
                      </span>
                      <input
                        type="text"
                        value={activeReport.absentTrimming}
                        onChange={(e) => updateReportField("absentTrimming", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-[#F1F5F9] focus:bg-white text-slate-800 text-xs border border-slate-200/80 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Trimming QI */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Trimming QI:</span>
                      <input
                        type="text"
                        value={activeReport.trimmingQi}
                        onChange={(e) => updateReportField("trimmingQi", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Trimming Supervisor */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Trimming Supervisor:</span>
                      <input
                        type="text"
                        value={activeReport.trimmingSupervisor}
                        onChange={(e) => updateReportField("trimmingSupervisor", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 3 Section: Mending */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="w-6 h-6 rounded-lg bg-[#3F37C9] text-white flex items-center justify-center font-bold text-xs shadow-sm">3</span>
                    <h3 className="font-extrabold text-slate-900 text-base md:text-lg tracking-tight">Section: Mending</h3>
                  </div>

                  <div className="space-y-2 text-xs">
                    {/* Total Mending Operator banner */}
                    <div className="bg-[#4D44E4] bg-indigo-blue-banner text-white rounded-xl p-3 flex justify-between items-center shadow-xs my-2">
                      <span className="font-bold text-[12px] uppercase tracking-wide">Total Mending Operator:</span>
                      <input
                        type="text"
                        value={activeReport.totalMendingOperator}
                        onChange={(e) => updateReportField("totalMendingOperator", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-white/25 text-white placeholder-indigo-200 text-xs border-0 rounded-lg outline-none focus:bg-white/35 transition-all"
                      />
                    </div>

                    {/* Total present Operators */}
                    <div className="bg-amber-50/20 border border-amber-100/50 bg-present-highlight rounded-xl p-3 flex justify-between items-center shadow-xs hover:bg-amber-55 hover:bg-amber-100/60 transition-colors my-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                        <span className="text-amber-550 text-xs">♦</span> Total present Operators:
                      </span>
                      <input
                        type="text"
                        value={activeReport.totalPresentMendingOperator}
                        onChange={(e) => updateReportField("totalPresentMendingOperator", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-[#F1F5F9] focus:bg-white text-slate-800 text-xs border border-slate-200/80 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Absent (Mending) */}
                    <div className="bg-orange-50/20 border border-orange-100 bg-present-highlight rounded-xl p-3 flex justify-between items-center shadow-xs hover:bg-orange-55 hover:bg-orange-100/60 transition-colors my-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px]">
                        <span className="text-orange-500 text-xs">♦</span> Absent (Mending):
                      </span>
                      <input
                        type="text"
                        value={activeReport.absentMending}
                        onChange={(e) => updateReportField("absentMending", e.target.value)}
                        className="w-20 text-center font-bold px-1.5 py-1 bg-[#F1F5F9] focus:bg-white text-slate-800 text-xs border border-slate-200/80 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Mending QI */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Mending QI:</span>
                      <input
                        type="text"
                        value={activeReport.mendingQi}
                        onChange={(e) => updateReportField("mendingQi", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Mending Supervisor */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Mending Supervisor:</span>
                      <input
                        type="text"
                        value={activeReport.mendingSupervisor}
                        onChange={(e) => updateReportField("mendingSupervisor", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>

                    {/* Light Check Operator */}
                    <div className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/40 px-2 transition-colors">
                      <span className="font-bold text-slate-650 tracking-wide uppercase text-[11px]">Light Check Operator:</span>
                      <input
                        type="text"
                        value={activeReport.lightCheckOperator}
                        onChange={(e) => updateReportField("lightCheckOperator", e.target.value)}
                        className="w-24 text-center font-bold px-2 py-1 bg-[#F1F5F9] focus:bg-indigo-50/50 hover:bg-slate-200 text-slate-800 text-xs border border-slate-200/50 rounded-lg outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <hr className="border-t border-slate-200 border-dashed my-8" />

                {/* Grand Total Summary */}
                <div className="space-y-6">
                  <div className="flex items-center justify-center gap-3">
                    <div className="bg-emerald-50 text-emerald-600 p-2 rounded-2xl">
                      <Users size={22} />
                    </div>
                    <h2 className="font-black text-slate-900 text-lg md:text-xl tracking-tight uppercase">Grand Total Summary</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Live total present count card */}
                    <div className="bg-[#3F37C9] text-white p-6 rounded-3xl text-center space-y-1 relative overflow-hidden shadow-md flex flex-col justify-center transform hover:scale-[1.01] transition-transform">
                      {/* Decorative elements to match design look */}
                      <div className="absolute right-0 top-0 w-16 h-16 bg-white/5 rounded-full translate-x-2 -translate-y-2" />
                      <div className="absolute left-2 bottom-2 w-10 h-10 bg-white/5 rounded-full" />
                      
                      <span className="text-[10px] font-black uppercase tracking-wider text-indigo-200 block">Total Manpower Present</span>
                      <span className="text-4xl md:text-5xl font-black block tracking-tight pt-1 font-sans">
                        {totalPresentCount}
                      </span>
                    </div>

                    {/* Live total absent count card */}
                    <div className="bg-white border border-slate-200/80 p-6 rounded-3xl text-center shadow-sm relative flex flex-col justify-between transform hover:scale-[1.01] transition-transform h-32 md:h-36">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Total Absent</span>
                        <span className="text-4xl md:text-5xl font-black block text-slate-800 pt-1 font-sans ">
                          {totalAbsentCount > 0 ? String(totalAbsentCount).padStart(2, '0') : "00"}
                        </span>
                      </div>
                      {/* Red underline bar matches picture */}
                      <div className="w-full h-1.5 bg-red-500 rounded-full mt-2" />
                    </div>
                  </div>
                </div>

                {/* Signature Columns Line */}
                <div className="pt-20 grid grid-cols-3 gap-3 md:gap-5 text-center text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
                  <div className="space-y-2">
                    <div className="border-t border-slate-300 pt-3 md:pt-4 mx-2">Prepared By</div>
                  </div>
                  <div className="space-y-2">
                    <div className="border-t border-slate-300 pt-3 md:pt-4 mx-2">Verified By</div>
                  </div>
                  <div className="space-y-2">
                    <div className="border-t border-slate-300 pt-3 md:pt-4 mx-2">Authorized Sign</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Tab 2: Roster Database view preserved exactly for high cohesion and usability */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 no-print">
              <form onSubmit={handleAddWorker} className="md:col-span-5 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                <h4 className="font-bold text-xs uppercase text-slate-550 flex items-center gap-1.5">
                  <span className="w-1.5 h-3 bg-blue-600 rounded-full" />
                  Register New Worker (নুতন ওপারেটর যোগ)
                </h4>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Worker Name / নাম</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Md. Aminul"
                    value={workName}
                    onChange={(e) => setWorkName(e.target.value)}
                    className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-1 focus:ring-blue-600 outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Card No / কার্ড নং</label>
                    <input
                      type="text"
                      required
                      placeholder="OP-901"
                      value={workCard}
                      onChange={(e) => setWorkCard(e.target.value)}
                      className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-1 focus:ring-blue-600 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Grade / গ্রেড</label>
                    <select
                      value={workGrade}
                      onChange={(e) => setWorkGrade(e.target.value as any)}
                      className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                    >
                      <option value="A">Grade A (High skill)</option>
                      <option value="B">Grade B (Medium skill)</option>
                      <option value="C">Grade C (General)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Phone / মোবাইল</label>
                    <input
                      type="text"
                      required
                      placeholder="01712..."
                      value={workPhone}
                      onChange={(e) => setWorkPhone(e.target.value)}
                      className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-1 focus:ring-blue-600 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Shift / শিফট</label>
                    <select
                      value={workShift}
                      onChange={(e) => setWorkShift(e.target.value as any)}
                      className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                    >
                      <option value="Day">☀️ Day (দিন)</option>
                      <option value="Night">🌙 Night (রাত)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="w-full bg-[#3B41E3] hover:bg-[#2D33C2] text-white font-extrabold py-3 rounded-xl text-xs tracking-wide transition-all active:scale-[0.98] shadow-sm">
                  স্টাফ ডাটাবেজে যুক্ত করুন (Add Operator)
                </button>
              </form>

              <div className="md:col-span-7 space-y-3">
                <div className="flex justify-between items-center bg-white p-3 px-4 rounded-2xl border border-slate-200/85">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-widest">Operator Roster Directory</h4>
                  <div className="flex gap-2.5 text-[10px] text-slate-600 font-extrabold font-mono">
                    <span className="bg-emerald-50 text-emerald-600 p-1 px-1.5 rounded-lg border border-emerald-100">PRESENT: {workers.filter((w) => w.isPresent).length}</span>
                    <span className="bg-rose-50 text-rose-600 p-1 px-1.5 rounded-lg border border-rose-100">ABSENT: {workers.filter((w) => !w.isPresent).length}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
                  {workers.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-slate-400 font-sans text-xs font-bold">
                       No workers registered yet. Registered workers appear here.
                    </div>
                  ) : (
                    workers.map((w) => (
                      <div key={w.id} className="p-3 bg-white border border-slate-100 rounded-2xl shadow-xs text-xs flex justify-between items-center hover:border-slate-350 hover:shadow-sm transition-all">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-800 truncate max-w-[110px]">{w.name}</span>
                            <span className="text-[8px] bg-indigo-50 text-indigo-600 font-bold px-1 rounded-sm">Grade {w.grade}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-1 font-mono">ID: {w.cardNo} • {w.shift} Shift</p>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">{w.phone}</p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleToggleWorkerAttendance(w.id)}
                            className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-colors ${
                              w.isPresent
                                ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-100"
                                : "bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100"
                            }`}
                          >
                            {w.isPresent ? "🟢 Present" : "🔴 Absent"}
                          </button>
                          <button onClick={() => handleDeleteItem(w.id, "workers")} className="text-slate-300 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-lg transition-all">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    case "production": {
      // Find the active report for the selected date and shift
      const activeProdReport = prodReportsCustom.find(
        (r) => r.date === selectedProdDate && r.shift === selectedProdShift
      ) || {
        id: `prod-${selectedProdDate}-${selectedProdShift}`,
        date: selectedProdDate,
        shift: selectedProdShift,
        totalMachines: "0",
        runningOperators: "0",
        workingTime: "0",
        targetQuantity: "0",
        linking12G: "0",
        linking7G: "0",
        sample: "0",
        secondLinking: "0",
        trimming: "0",
        mending: "0",
        reTrimming: "0",
        zipperAttached: "0"
      };

      const updateProdField = (field: keyof ProductionReportCustom, value: string) => {
        setProdReportsCustom((prev) => {
          const exists = prev.some(
            (r) => r.date === selectedProdDate && r.shift === selectedProdShift
          );
          if (exists) {
            return prev.map((r) => {
              if (r.date === selectedProdDate && r.shift === selectedProdShift) {
                return { ...r, [field]: value };
              }
              return r;
            });
          } else {
            const newReport: ProductionReportCustom = {
              id: `prod-${selectedProdDate}-${selectedProdShift}`,
              date: selectedProdDate,
              shift: selectedProdShift,
              totalMachines: "0",
              runningOperators: "0",
              workingTime: "0",
              targetQuantity: "0",
              linking12G: "0",
              linking7G: "0",
              sample: "0",
              secondLinking: "0",
              trimming: "0",
              mending: "0",
              reTrimming: "0",
              zipperAttached: "0",
              [field]: value
            };
            return [...prev, newReport];
          }
        });
      };

      const handleSaveProdReport = () => {
        setProdSaveStatus("saving");
        // Explicitly guarantee cache storage
        localStorage.setItem("sweater_custom_production_reports_v2", JSON.stringify(prodReportsCustom));
        
        // Save to central cloud database in the background so that sharing or device resets do not erase the historical records
        fetch("/api/db/customProdReports/save-all", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(prodReportsCustom)
        })
        .then(() => {
          setProdSaveStatus("saved");
          setTimeout(() => {
            setProdSaveStatus("idle");
          }, 3000);
        })
        .catch(err => {
          console.warn("Error background saving custom production reports to DB:", err);
          // Fallback gracefully to local storage states
          setProdSaveStatus("saved");
          setTimeout(() => {
            setProdSaveStatus("idle");
          }, 3000);
        });
      };

      const handlePrintCustomProd = () => {
        window.print();
      };

      // Math parsing
      const l12Num = parseInt(activeProdReport.linking12G) || 0;
      const l7Num = parseInt(activeProdReport.linking7G) || 0;
      const sNum = parseInt(activeProdReport.sample) || 0;
      const calculatedProdTotal = l12Num + l7Num + sNum;
      
      const targetNum = parseInt(activeProdReport.targetQuantity) || 0;
      const calculatedVariation = calculatedProdTotal - targetNum;

      // Handle custom date/shift changes safely and inject new zeroed out report if doesn't exist
      const handleDateShiftChange = (newDate: string, newShift: string) => {
        setSelectedProdDate(newDate);
        setSelectedProdShift(newShift);
        const exists = prodReportsCustom.some(r => r.date === newDate && r.shift === newShift);
        if (!exists) {
          const zeroReport: ProductionReportCustom = {
            id: `prod-${newDate}-${newShift}`,
            date: newDate,
            shift: newShift,
            totalMachines: "0",
            runningOperators: "0",
            workingTime: "0",
            targetQuantity: "0",
            linking12G: "0",
            linking7G: "0",
            sample: "0",
            secondLinking: "0",
            trimming: "0",
            mending: "0",
            reTrimming: "0",
            zipperAttached: "0"
          };
          setProdReportsCustom(prev => [...prev, zeroReport]);
        }
      };

      // Formatted date string (e.g. 01/06/2026)
      const parts = selectedProdDate.split("-");
      const formattedDateLabel = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : selectedProdDate;

      return (
        <div id="sub-production-panel" className="space-y-6">
          {/* Print Style Injector */}
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              body * {
                visibility: hidden !important;
                background: none !important;
                box-shadow: none !important;
              }
              #print-custom-production-report, #print-custom-production-report * {
                visibility: visible !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              #print-custom-production-report {
                position: absolute !important;
                left: 50% !important;
                top: 20px !important;
                transform: translateX(-50%) !important;
                width: 100% !important;
                max-width: 480px !important;
                border: none !important;
                box-shadow: none !important;
                padding: 10px !important;
                background-color: white !important;
                color: black !important;
              }
              .no-print {
                display: none !important;
                height: 0 !important;
                overflow: hidden !important;
              }
            }
          `}} />

          {/* Top Actions Control Panel */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 no-print">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#5452F6]">ACTIVE RECORD</span>
              <h4 className="font-bold text-slate-800 text-base">Production Report configuration</h4>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Delete Current Date / Shift */}
              {prodReportsCustom.length > 1 && (
                <button
                  onClick={() => {
                    const updated = prodReportsCustom.filter(
                      (r) => !(r.date === selectedProdDate && r.shift === selectedProdShift)
                    );
                    setProdReportsCustom(updated);
                    localStorage.setItem("sweater_custom_production_reports_v2", JSON.stringify(updated));
                    
                    fetch("/api/db/customProdReports/save-all", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(updated)
                    }).catch(err => console.warn("Error syncing deletion to server:", err));

                    // Select first remaining report
                    if (updated[0]) {
                      setSelectedProdDate(updated[0].date);
                      setSelectedProdShift(updated[0].shift);
                    }
                  }}
                  className="p-2 border border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                  title="ডিলিট করুন"
                >
                  <Trash2 size={16} />
                </button>
              )}

              {/* Save Report Button */}
              <button
                onClick={handleSaveProdReport}
                disabled={prodSaveStatus === "saving"}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all active:scale-95 shadow-sm border ${
                  prodSaveStatus === "saved"
                    ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700"
                    : prodSaveStatus === "saving"
                    ? "bg-amber-500 text-white border-amber-400 cursor-not-allowed"
                    : "bg-[#5452F6] hover:bg-[#4341E3] text-white border-indigo-500"
                }`}
              >
                {prodSaveStatus === "saved" ? (
                  <>
                    <Check size={14} className="stroke-[3]" />
                    <span>সেভ হয়েছে (Saved)</span>
                  </>
                ) : prodSaveStatus === "saving" ? (
                  <>
                    <RotateCcw size={14} className="animate-spin" />
                    <span>সেভ হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={14} />
                    <span>রিপোর্ট সেভ করুন (Save)</span>
                  </>
                )}
              </button>

              {/* Print Button */}
              <button
                onClick={handlePrintCustomProd}
                className="flex items-center gap-1.5 bg-[#1F2937] hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all active:scale-95 shadow-sm"
              >
                <Printer size={14} />
                <span>প্রিন্ট করুন (Print)</span>
              </button>
            </div>
          </div>

          {/* 31-Day Production Calendar Panel */}
          <div className="bg-[#0F172A] rounded-3xl p-5 sm:p-6 text-white border border-slate-800 shadow-md space-y-4 no-print shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <History className="text-indigo-400 shrink-0" size={20} />
                <div>
                  <h5 className="font-extrabold text-sm sm:text-base uppercase tracking-wider text-slate-100">
                    ৩১ দিনের উৎপাদন ডাটা হিস্ট্রি (31-Day Production Data Deck)
                  </h5>
                  <p className="text-[11px] text-slate-400 font-sans">
                    যেকোনো তারিখ সিলেক্ট করে সেই দিনের শিফটের উৎপাদন ও অর্জনের হিস্ট্রি দেখতে এবং এডিট করতে পারবেন।
                  </p>
                </div>
              </div>
              
              {/* Manual input date picker / shift filter */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-1.5 rounded-2xl border border-slate-700">
                  <span className="text-[10px] uppercase font-bold text-slate-300">তারিখ:</span>
                  <input
                    type="date"
                    value={selectedProdDate}
                    onChange={(e) => handleDateShiftChange(e.target.value, selectedProdShift)}
                    className="text-xs bg-transparent border-0 text-white font-extrabold cursor-pointer focus:outline-none focus:ring-0 w-28 uppercase font-sans [color-scheme:dark]"
                  />
                </div>
                
                <div className="flex items-center gap-2 bg-slate-805/80 px-3.5 py-1.5 rounded-2xl border border-slate-700">
                  <span className="text-[10px] uppercase font-bold text-slate-300">শিফটে:</span>
                  <select
                    value={selectedProdShift}
                    onChange={(e) => handleDateShiftChange(selectedProdDate, e.target.value)}
                    className="text-xs bg-transparent border-0 text-white font-extrabold cursor-pointer focus:outline-none focus:ring-0 w-20 uppercase font-sans [color-scheme:dark]"
                  >
                    <option value="1ST">1ST</option>
                    <option value="2ND">2ND</option>
                    <option value="3RD">3RD</option>
                    <option value="GEN">GEN</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Horizontal Scroll bar for 31 days with instant metrics */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
              {(() => {
                const days = [];
                const baseDate = new Date();
                for (let i = 0; i < 31; i++) {
                  const d = new Date();
                  d.setDate(baseDate.getDate() - i);
                  const yyyy = d.getFullYear();
                  const mm = String(d.getMonth() + 1).padStart(2, '0');
                  const dd = String(d.getDate()).padStart(2, '0');
                  days.push(`${yyyy}-${mm}-${dd}`);
                }

                return days.map((dateStr) => {
                  const isActive = selectedProdDate === dateStr;
                  const dayReports = prodReportsCustom.filter(r => r.date === dateStr);
                  const exists = dayReports.length > 0;
                  
                  // Sum of all pieces for this day across all shifts
                  const totalPcs = dayReports.reduce((acc, rep) => {
                    const l12 = parseInt(rep.linking12G) || 0;
                    const l7 = parseInt(rep.linking7G) || 0;
                    const s = parseInt(rep.sample) || 0;
                    return acc + l12 + l7 + s;
                  }, 0);

                  const dateObj = new Date(dateStr);
                  const weekdayNames = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
                  const dayName = weekdayNames[dateObj.getDay()];

                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => handleDateShiftChange(dateStr, selectedProdShift)}
                      className={`flex-none w-24 p-2.5 rounded-2xl border text-center transition-all ${
                        isActive
                          ? "bg-indigo-600 border-indigo-400 ring-2 ring-indigo-500/50 text-white shadow-md scale-[1.02]"
                          : exists
                          ? "bg-slate-800 border-slate-700 hover:bg-slate-750 text-white"
                          : "bg-slate-800/35 border-slate-805/50 hover:bg-slate-800/60 text-slate-500"
                      }`}
                    >
                      <span className="text-[9px] font-bold block opacity-75">{dayName}</span>
                      <span className="text-xs font-black block tracking-tight font-sans my-0.5">
                        {dateObj.getDate()} {dateObj.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      
                      {exists ? (
                        <div className="space-y-0.5 w-full flex flex-col items-center mt-1">
                          <span className={`text-[8px] font-black px-1.5 py-0.2 rounded inline-block ${
                            isActive ? "bg-indigo-500 text-white" : "bg-sky-500/15 text-sky-300"
                          }`}>
                            🏆 {totalPcs} Pieces
                          </span>
                          
                          {/* Mini shift list indicators */}
                          <div className="flex flex-wrap gap-0.5 justify-center w-full">
                            {dayReports.map(rep => (
                              <span 
                                key={rep.shift}
                                className={`text-[6px] px-0.5 py-0.1 rounded font-extrabold ${
                                  rep.shift === selectedProdShift && isActive
                                    ? "bg-white text-indigo-750"
                                    : "bg-slate-700 text-slate-300"
                                }`}
                              >
                                {rep.shift}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[8px] font-medium text-slate-500 mt-1 uppercase block">
                          EMPTY
                        </span>
                      )}
                    </button>
                  );
                });
              })()}
            </div> 
          </div>


          {/* Success Save Banner Notification */}
          {prodSaveStatus === "saved" && (
            <div className="bg-emerald-500/10 border-2 border-emerald-500/20 text-emerald-100 rounded-3xl p-5 flex items-center justify-between shadow-xl animate-fade-in no-print">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center shrink-0">
                  <CheckCircle2 size={22} className="stroke-[2.5]" />
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-emerald-400">উৎপাদন রিপোর্ট সফলভাবে সেভ করা হয়েছে!</h5>
                  <p className="text-xs text-slate-300">
                    {selectedProdDate} ({selectedProdShift} Shift) তারিখের উৎপাদন রিপোর্ট মেমরিতে সংরক্ষিত ও আপডেটেড রয়েছে।
                  </p>
                </div>
              </div>
              <button onClick={() => setProdSaveStatus("idle")} className="p-1 text-slate-500 hover:text-slate-300 transition-all rounded-lg">
                <X size={18} />
              </button>
            </div>
          )}

          {/* Pixel-Perfect Production Report Sheet (Matches Picture Exactly) */}
          <div className="flex justify-center py-2">
            <div
              id="print-custom-production-report"
              className="bg-white max-w-[440px] w-full rounded-[3rem] shadow-xl border border-slate-100 p-8 space-y-6 text-slate-850 relative"
            >
              
              {/* Curved Capsule Header Banner */}
              <div className="flex justify-center mt-2 mb-4">
                <div className="bg-[#5452F6] text-white text-center py-4 px-12 rounded-[2.3rem] font-black tracking-[0.18em] text-lg leading-tight uppercase w-full max-w-[280px] shadow-sm select-none">
                  PRODUCTION <br /> REPORT
                </div>
              </div>

              {/* Date & Shift Info Container */}
              <div className="flex items-center justify-center gap-1.5 text-slate-600 font-extrabold text-sm mb-6 pb-2 select-none">
                <span className="text-base">📅</span>
                <span className="text-slate-400 font-extrabold">Date:</span>
                <span className="text-slate-800 font-black tracking-tight font-mono">{formattedDateLabel}</span>
                <span className="text-slate-300 mx-1">•</span>
                <span className="text-[#5452F6] font-black uppercase tracking-wider">{activeProdReport.shift}</span>
              </div>

              {/* Lightning Bolt and SECTION: LINKING Divider */}
              <div className="space-y-1 mb-6">
                <div className="flex items-center gap-2 select-none">
                  <span className="text-[#5452F6] text-xl font-bold">⚡</span>
                  <h3 className="text-xl font-black tracking-wide text-slate-900 uppercase">
                    SECTION: LINKING
                  </h3>
                </div>
                <div className="h-[2.5px] bg-slate-900 w-full" />
              </div>

              {/* Section parameters list */}
              <div className="space-y-4">
                {/* Total Machines */}
                <div className="flex items-center justify-between py-2 border-b border-dashed border-slate-100">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                    TOTAL MACHINES <br />(ACTUAL)
                  </span>
                  <input
                    type="number"
                    value={activeProdReport.totalMachines}
                    onChange={(e) => updateProdField("totalMachines", e.target.value)}
                    className="w-32 text-right font-black text-slate-800 p-2.5 bg-[#F1F5F9] border-0 rounded-2xl outline-none focus:bg-[#E2E8F0] focus:ring-2 focus:ring-[#5452F6]/15 transition-all font-mono text-base"
                  />
                </div>

                {/* Running Operators */}
                <div className="flex items-center justify-between py-2 border-b border-dashed border-slate-100">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                    RUNNING <br />OPERATORS
                  </span>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="number"
                      value={activeProdReport.runningOperators}
                      onChange={(e) => updateProdField("runningOperators", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2.5 bg-[#F1F5F9] border-0 rounded-2xl outline-none focus:bg-[#E2E8F0] focus:ring-2 focus:ring-[#5452F6]/15 transition-all font-mono text-base"
                    />
                    <span className="text-xs text-slate-400 font-extrabold w-16 select-none">Persons</span>
                  </div>
                </div>

                {/* Working Time */}
                <div className="flex items-center justify-between py-2 border-b border-dashed border-slate-100">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                    WORKING <br />TIME
                  </span>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="number"
                      value={activeProdReport.workingTime}
                      onChange={(e) => updateProdField("workingTime", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2.5 bg-[#F1F5F9] border-0 rounded-2xl outline-none focus:bg-[#E2E8F0] focus:ring-2 focus:ring-[#5452F6]/15 transition-all font-mono text-base"
                    />
                    <span className="text-xs text-slate-400 font-extrabold w-16 select-none">Minutes</span>
                  </div>
                </div>
              </div>

              {/* Deep Midnight Summary Card */}
              <div className="bg-[#0D1527] text-white p-5 rounded-[2.2rem] shadow-lg space-y-4 my-6">
                
                {/* Target row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-red-400 text-sm">🎯</span>
                    <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">
                      TARGET QUANTITY
                    </span>
                  </div>
                  <input
                    type="number"
                    value={activeProdReport.targetQuantity}
                    onChange={(e) => updateProdField("targetQuantity", e.target.value)}
                    className="w-32 text-center font-black bg-[#1E293B] text-white border-0 outline-none p-2.5 rounded-2xl text-base font-mono focus:ring-2 focus:ring-[#5452F6]/50"
                  />
                </div>

                {/* Production Quantity row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-emerald-400 text-sm">✅</span>
                    <span className="text-[10px] uppercase font-black tracking-widest text-[#93C5FD]">
                      PRODUCTION QUANTITY
                    </span>
                  </div>
                  <div className="w-32 text-center font-black bg-[#121E36] text-[#60A5FA] p-2.5 rounded-2xl text-base font-mono tracking-tight select-all">
                    {calculatedProdTotal}
                  </div>
                </div>

                {/* Variation row */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-cyan-400 text-sm">➕/➖</span>
                    <span className="text-[10px] uppercase font-black tracking-widest text-slate-500">
                      VARIATION
                    </span>
                  </div>
                  
                  {/* Circular visual high contrast badge */}
                  <div className={`flex flex-col justify-center items-center py-2.5 px-5 rounded-[1.4rem] min-w-[110px] text-center ${
                    calculatedVariation >= 0
                      ? "bg-[#064E3B] text-[#34D399]"
                      : "bg-[#7F1D1D] text-[#F87171]"
                  }`}>
                    <span className="text-base font-black tracking-tight leading-none font-mono">
                      {calculatedVariation >= 0 ? `+${calculatedVariation}` : calculatedVariation}
                    </span>
                    <span className="text-[8px] font-black uppercase mt-1 tracking-wider opacity-90 select-none">Pcs</span>
                  </div>
                </div>
              </div>

              {/* Subheader: Wrench and PRODUCTION BREAKDOWN */}
              <div className="my-6">
                <div className="flex items-center gap-2 mb-2 select-none">
                  <Wrench className="text-blue-500 stroke-[2.5]" size={16} />
                  <h4 className="text-base font-black tracking-wider text-slate-800 uppercase italic">
                    PRODUCTION BREAKDOWN
                  </h4>
                </div>
                <div className="h-[1.5px] bg-slate-200 w-full mb-4" />

                {/* Breakdown parameters list inputs */}
                <div className="space-y-4">
                  {/* LINKING 12G */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-400 tracking-wider select-none">
                      LINKING 12G
                    </span>
                    <input
                      type="number"
                      value={activeProdReport.linking12G}
                      onChange={(e) => updateProdField("linking12G", e.target.value)}
                      className="w-32 text-right font-black text-slate-800 p-2.5 bg-[#F1F5F9] border-0 rounded-2xl outline-none focus:bg-[#E2E8F0] focus:ring-2 focus:ring-[#5452F6]/15 transition-all font-mono text-base"
                    />
                  </div>

                  {/* LINKING 7G */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-400 tracking-wider select-none">
                      LINKING 7G
                    </span>
                    <input
                      type="number"
                      value={activeProdReport.linking7G}
                      onChange={(e) => updateProdField("linking7G", e.target.value)}
                      className="w-32 text-right font-black text-slate-800 p-2.5 bg-[#F1F5F9] border-0 rounded-2xl outline-none focus:bg-[#E2E8F0] focus:ring-2 focus:ring-[#5452F6]/15 transition-all font-mono text-base"
                    />
                  </div>

                  {/* SAMPLE */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-400 tracking-wider select-none">
                      SAMPLE
                    </span>
                    <input
                      type="number"
                      value={activeProdReport.sample}
                      onChange={(e) => updateProdField("sample", e.target.value)}
                      className="w-32 text-right font-black text-slate-800 p-2.5 bg-[#F1F5F9] border-0 rounded-2xl outline-none focus:bg-[#E2E8F0] focus:ring-2 focus:ring-[#5452F6]/15 transition-all font-mono text-base"
                    />
                  </div>

                  {/* Divider */}
                  <div className="h-[2px] bg-slate-900 my-4" />

                  {/* GRAND TOTAL ROW */}
                  <div className="flex items-center justify-between py-1 select-all">
                    <span className="text-sm font-black text-slate-700 tracking-wide uppercase flex items-center gap-1.5 select-none">
                      <span>➡️</span> GRAND TOTAL
                    </span>
                    <span className="text-lg font-black text-[#5452F6] font-mono tracking-tight">
                      {calculatedProdTotal} Pcs
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Cards List (Pill shapes with light gray background matching picture) */}
              <div className="space-y-3 pt-3">
                
                {/* 2ND - LINKING */}
                <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-slate-100/90 rounded-[1.3rem] shadow-xs hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-slate-500">🔁</span>
                    <span className="text-xs font-black text-slate-600 tracking-wide uppercase">
                      2ND - LINKING
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={activeProdReport.secondLinking}
                      onChange={(e) => updateProdField("secondLinking", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#5452F6] transition-all font-mono text-sm"
                    />
                    <span className="text-[10px] text-slate-400 font-extrabold w-8 select-none">Pcs</span>
                  </div>
                </div>

                {/* TRIMMING */}
                <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-slate-100/90 rounded-[1.3rem] shadow-xs hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-slate-500">✂️</span>
                    <span className="text-xs font-black text-slate-600 tracking-wide uppercase">
                      TRIMMING
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={activeProdReport.trimming}
                      onChange={(e) => updateProdField("trimming", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#5452F6] transition-all font-mono text-sm"
                    />
                    <span className="text-[10px] text-slate-400 font-extrabold w-8 select-none">Pcs</span>
                  </div>
                </div>

                {/* MENDING */}
                <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-slate-100/90 rounded-[1.3rem] shadow-xs hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-slate-500">🧵</span>
                    <span className="text-xs font-black text-slate-600 tracking-wide uppercase">
                      MENDING
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={activeProdReport.mending}
                      onChange={(e) => updateProdField("mending", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#5452F6] transition-all font-mono text-sm"
                    />
                    <span className="text-[10px] text-slate-400 font-extrabold w-8 select-none">Pcs</span>
                  </div>
                </div>

                {/* RE-TRIMMING/2ND/MENDING */}
                <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-slate-100/90 rounded-[1.3rem] shadow-xs hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-slate-500">🔄</span>
                    <span className="text-[10px] sm:text-xs font-black text-slate-600 tracking-wide uppercase">
                      RE-TRIMMING/2ND/MENDING
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={activeProdReport.reTrimming}
                      onChange={(e) => updateProdField("reTrimming", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#5452F6] transition-all font-mono text-sm"
                    />
                    <span className="text-[10px] text-slate-400 font-extrabold w-8 select-none">Pcs</span>
                  </div>
                </div>

                {/* ZIPPER ATTACHED */}
                <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-slate-100/90 rounded-[1.3rem] shadow-xs hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 select-none">
                    <span className="text-slate-500">🔘</span>
                    <span className="text-xs font-black text-slate-600 tracking-wide uppercase">
                      ZIPPER ATTACHED
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={activeProdReport.zipperAttached}
                      onChange={(e) => updateProdField("zipperAttached", e.target.value)}
                      className="w-24 text-right font-black text-slate-800 p-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#5452F6] transition-all font-mono text-sm"
                    />
                    <span className="text-[10px] text-slate-400 font-extrabold w-8 select-none">Pcs</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      );
    }

    case "vip_notes":
      return (
        <div id="sub-vip-panel" className="space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <Bookmark className="text-amber-500" size={18} />
              VIP Notes & Critical Directives (ভিআইপি নোট ও নির্দেশনা)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Store high-priority internal warning memos, auditor schedule flags, and needles safety enforcement notes.
              (ম্যানেজমেন্ট এবং ফ্লোর ইন্সপেক্টরদের জন্য অতি জরুরি নিরাপত্তা নির্দেশনাবলী স্টোরেজ।)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <form onSubmit={handleAddVipNote} className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h4 className="font-bold text-xs uppercase text-slate-500">Add Priority Note</h4>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-600">Directive Title / শিরোনাম</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Audit checklist for Monday"
                  value={vipTitle}
                  onChange={(e) => setVipTitle(e.target.value)}
                  className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-600">Content / বিস্তারিত নির্দেশনা</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Insert critical instructions for production lines here..."
                  value={vipContent}
                  onChange={(e) => setVipContent(e.target.value)}
                  className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-600">Priority Tier / গুরুত্ব স্তর</label>
                <select
                  value={vipPriority}
                  onChange={(e) => setVipPriority(e.target.value as any)}
                  className="w-full text-xs text-slate-800 p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="High">🔴 Urgent / অত্যধিক জরুরি</option>
                  <option value="Medium">🟠 Medium / মাঝারি</option>
                  <option value="Low">🟢 Low / সাধারণ</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 rounded-xl text-xs shadow-md transition-all">
                ভিআইপি নোট সংরক্ষণ করুন
              </button>
            </form>

            <div className="md:col-span-7 space-y-3.5">
              <h4 className="font-bold text-xs text-slate-500 uppercase">Interactive Sticky Memo Board</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                {vipNotes.map((vip) => (
                  <div key={vip.id} className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 shadow-xs relative group ${
                    vip.priority === "High"
                      ? "bg-red-50/50 border-red-100 text-slate-800"
                      : vip.priority === "Medium"
                      ? "bg-amber-50/50 border-amber-100 text-slate-800"
                      : "bg-blue-50/40 border-blue-100 text-slate-800"
                  }`}>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                          vip.priority === "High"
                            ? "bg-red-100 text-red-700"
                            : vip.priority === "Medium"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-100 text-blue-700"
                        }`}>
                          {vip.priority} Priority
                        </span>
                        <button
                          onClick={() => handleDeleteItem(vip.id, "vip")}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-opacity"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <h5 className="font-bold text-xs text-slate-800 mt-2">{vip.title}</h5>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-1">{vip.content}</p>
                    </div>
                    <span className="text-[9px] text-slate-400 block pt-1 border-t border-slate-100 mt-2 font-mono">{vip.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "supervisor": {
      // Handlers for Custom workers spreadsheet
      const handleUpdateWorkerField = (id: string, field: keyof CustomWorkerRow, value: any) => {
        const updated = supWorkers.map(w => {
          if (w.id === id) {
            return { ...w, [field]: value };
          }
          return w;
        });
        saveSupervisorWorkers(updated);
      };

      const handleAddWorkerRow = () => {
        const nextSerial = supWorkers.length + 1;
        const newRow: CustomWorkerRow = {
          id: "w-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
          workerName: `Worker ${nextSerial}`,
          status: "p",
          target: 60,
          achievement: 0
        };
        const updated = [...supWorkers, newRow];
        saveSupervisorWorkers(updated);
      };

      const handleRemoveWorkerRow = (id: string) => {
        const updated = supWorkers.filter(w => w.id !== id);
        saveSupervisorWorkers(updated);
      };

      const handleResetWorkersList = () => {
        if (confirm("আপনি কি নতুন করে ১০ জন ডিফল্ট ওয়ার্কার লিস্ট রিস্টোর করতে চান?")) {
          const defaultList: CustomWorkerRow[] = [
            { id: "w-1", workerName: "Sakib", status: "p", target: 60, achievement: 62 },
            { id: "w-2", workerName: "Nahid", status: "p", target: 50, achievement: 55 },
            { id: "w-3", workerName: "Selim", status: "p", target: 70, achievement: 72 },
            { id: "w-4", workerName: "Ismail", status: "a", target: 60, achievement: 65 },
            { id: "w-5", workerName: "Rahul", status: "p", target: 60, achievement: 63 },
            { id: "w-6", workerName: "Shahin", status: "p", target: 50, achievement: 60 },
            { id: "w-7", workerName: "kamrul", status: "p", target: 55, achievement: 62 },
            { id: "w-8", workerName: "shakil", status: "a", target: 60, achievement: 65 },
            { id: "w-9", workerName: "Habib", status: "p", target: 60, achievement: 50 },
            { id: "w-10", workerName: "Nobi", status: "p", target: 70, achievement: 62 }
          ];
          saveSupervisorWorkers(defaultList);
        }
      };

      // Math computations for the custom sheet
      const totalWorkers = supWorkers.length;
      const totalTarget = supWorkers.reduce((acc, curr) => acc + (Number(curr.target) || 0), 0);
      const totalAchievement = supWorkers.reduce((acc, curr) => acc + (Number(curr.achievement) || 0), 0);
      const totalPresent = supWorkers.filter(w => w.status === "p").length;
      const totalAbsent = supWorkers.filter(w => w.status === "a").length;
      const averageEfficiency = totalTarget > 0 ? Math.round((totalAchievement / totalTarget) * 100) : 0;

      // Isolated Handover actions
      const handleAddSupervisorHandoffWithProfile = (e: React.FormEvent) => {
        e.preventDefault();
        const nameToUse = supProfile ? supProfile.name : supName;
        const lineToUse = supProfile ? supProfile.lineNumber : supLine;
        if (!nameToUse || !supRemarks) return;
        const newHand: SupervisorHandover = {
          id: "hnd-" + Date.now(),
          supervisorName: nameToUse,
          targetLine: lineToUse,
          remarks: supRemarks,
          activeStatus: "On Shift",
          timestamp: new Date().toLocaleString("bn-BD"),
        };
        saveSupervisorHandovers([newHand, ...supHandovers]);
        setSupRemarks("");
      };

      const handleCompleteSupervisorHandover = (id: string) => {
        const updated = supHandovers.map(h =>
          h.id === id ? { ...h, activeStatus: h.activeStatus === "On Shift" ? "Handed Over" : "On Shift" } : h
        );
        saveSupervisorHandovers(updated);
      };

      const handleDeleteSupervisorHandover = (id: string) => {
        if (!isAdmin) {
          alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
          return;
        }
        const updated = supHandovers.filter(h => h.id !== id);
        saveSupervisorHandovers(updated);
      };

      const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setSupProfAvatar(reader.result as string);
          };
          reader.readAsDataURL(file);
        }
      };

      const handleCreateOrUpdateSupervisorProfile = (e: React.FormEvent) => {
        e.preventDefault();
        setSupProfSaveStatus("saving");
        const newProfile: SupervisorProfile = {
          name: supProfName,
          factoryName: supProfFactory,
          cardNumber: supProfCard,
          lineNumber: supProfLine,
          mobileNumber: supProfMobile,
          avatarUrl: supProfAvatar
        };
        setTimeout(() => {
          setSupProfile(newProfile);
          if (setUserProfile && userProfile) {
            const updatedUser = {
              ...userProfile,
              name: supProfName,
              factoryName: supProfFactory,
              cardNumber: supProfCard,
              lineNumber: supProfLine,
              mobileNumber: supProfMobile,
              avatarUrl: supProfAvatar
            };
            setUserProfile(updatedUser);
            localStorage.setItem("sweater_profile", JSON.stringify(updatedUser));

            // Persist the main user profile
            fetch("/api/db/userProfiles/save-one", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(updatedUser)
            }).catch(err => console.warn("Error background updating user account profile:", err));
          }
          localStorage.setItem("sweater_sup_profile_" + supProfMobile, JSON.stringify(newProfile));
          setSupProfIsEditing(false);
          setSupProfSaveStatus("saved");
          setTimeout(() => setSupProfSaveStatus("idle"), 2500);
        }, 800);
      };

      const handleClearSupervisorProfile = () => {
        if (confirm("আপনি কি নিশ্চিতভাবে এই সুপারভাইজার প্রোফাইলটি মুছে নতুন করে কনফিগার করতে চান?")) {
          setSupProfile(null);
          setSupProfName("");
          setSupProfFactory("");
          setSupProfCard("");
          setSupProfLine("Line 5");
          setSupProfMobile("");
          setSupProfAvatar("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80");
          setSupProfIsEditing(true);
        }
      };

      // If no profile exists OR we are actively editing/updating, show setup form
      if (!supProfile || supProfIsEditing) {
        return (
          <div id="sub-supervisor-panel" className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0">
                  <UserCheck size={24} className="stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">
                    Supervisor Profile Setup (সুপারভাইজার প্রোফাইল সেটআপ)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    পোস্ট বা সেকশন পরিচালনা করার জন্য সুপারভাইজারদের নিজস্ব প্রোফাইল কনফিগার করতে হবে।
                  </p>
                </div>
              </div>
            </div>

            <div className="max-w-xl mx-auto bg-white rounded-[2.5rem] border border-slate-105 shadow-xl p-8 space-y-6">
              <div className="text-center space-y-1">
                <div className="inline-block bg-indigo-100/80 text-indigo-800 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  Profile Registration
                </div>
                <h4 className="font-black text-xl text-slate-850">সুপারভাইজার প্রোফাইল খুলুন</h4>
                <p className="text-xs text-slate-400">নিচের সকল তথ্য নির্ভুলভাবে পূরণ করে প্রোফাইল চালু করুন</p>
              </div>

              <form onSubmit={handleCreateOrUpdateSupervisorProfile} className="space-y-5">
                {/* Profile Picture Upload & Selection */}
                <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-150">
                  <span className="text-xs font-black text-slate-700 block text-center sm:text-left">
                    Profile Photo / প্রোফাইল ছবি আপলোড <span className="text-red-500">*</span>
                  </span>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-5 justify-center sm:justify-start">
                    {/* Active Avatar Preview with Camera overlay click to upload */}
                    <div className="relative group shrink-0">
                      <img
                        src={supProfAvatar}
                        alt="Supervisor avatar"
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 rounded-3xl object-cover ring-4 ring-indigo-500/15 border-2 border-indigo-500 shadow-md"
                      />
                      <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-3xl opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                        <Camera size={18} />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <p className="text-[11px] text-slate-500 font-medium">
                        প্রোফাইলের ছবি হিসেবে যুক্ত করতে নিচে ক্লিক করে আপনার গ্যালারি থেকে ছবি সিলেক্ট করুন, অথবা পাশের যেকোনো একটি দ্রুত সিলেক্ট করুন।
                      </p>
                      
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start items-center">
                        {/* Custom upload button */}
                        <label className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[10px] font-black rounded-lg cursor-pointer transition-all flex items-center gap-1">
                          <Upload size={10} />
                          <span>ফাইল আপলোড</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarFileChange}
                            className="hidden"
                          />
                        </label>

                        {/* Presets */}
                        {[
                          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
                          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
                        ].map((url, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setSupProfAvatar(url)}
                            className={`h-7 w-7 rounded-lg overflow-hidden border-2 transition-all relative ${
                              supProfAvatar === url ? "border-indigo-600 scale-105 shadow-sm" : "border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <img src={url} alt={`Preset ${i}`} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                            {supProfAvatar === url && (
                              <div className="absolute inset-0 bg-indigo-600/20 flex items-center justify-center">
                                <Check size={8} className="text-white bg-indigo-650 rounded-full" />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Supervisor Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-600 block">
                    Supervisor Name / সুপারভাইজার নাম <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">👤</span>
                    <input
                      type="text"
                      required
                      placeholder="Sumon Islam"
                      value={supProfName}
                      onChange={(e) => setSupProfName(e.target.value)}
                      className="w-full text-sm font-bold text-slate-800 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200/85 hover:border-slate-300 focus:border-indigo-500 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Factory Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-600 block">
                    Factory Name / ফ্যাক্টরি নাম <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🏢</span>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: Skyline Sweaters Ltd"
                      value={supProfFactory}
                      onChange={(e) => setSupProfFactory(e.target.value)}
                      className="w-full text-sm font-bold text-slate-800 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200/85 hover:border-slate-300 focus:border-indigo-500 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Grid for Card Number & Line Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Card Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-600 block">
                      Card Number / কার্ড নাম্বার <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🪪</span>
                      <input
                        type="text"
                        required
                        placeholder="যেমন: 1346"
                        value={supProfCard}
                        onChange={(e) => setSupProfCard(e.target.value)}
                        className="w-full text-sm font-black text-slate-800 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200/85 hover:border-slate-300 focus:border-indigo-500 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Line Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-600 block">
                      Line Number / লাইন নাম্বার <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">📐</span>
                      <input
                        type="text"
                        required
                        placeholder="যেমন: Line 5"
                        value={supProfLine}
                        onChange={(e) => setSupProfLine(e.target.value)}
                        className="w-full text-sm font-bold text-slate-800 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200/85 hover:border-slate-300 focus:border-indigo-500 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-sans"
                      />
                    </div>
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-600 block">
                    Mobile Number / মোবাইল নাম্বার <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">📞</span>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: 01712XXXXXX"
                      value={supProfMobile}
                      onChange={(e) => setSupProfMobile(e.target.value)}
                      className="w-full text-sm font-black text-slate-800 pl-11 pr-4 py-3 bg-slate-50 border border-slate-200/85 hover:border-slate-300 focus:border-indigo-500 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-mono"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  {supProfile && (
                    <button
                      type="button"
                      onClick={() => setSupProfIsEditing(false)}
                      className="flex-1 py-3 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all rounded-2xl"
                    >
                      বাতিল করুন
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={supProfSaveStatus === "saving"}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-750 disabled:bg-amber-500 text-white py-3 text-sm font-extrabold rounded-2xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    {supProfSaveStatus === "saving" ? (
                      <>
                        <RotateCcw size={16} className="animate-spin" />
                        <span>প্রোফাইল তৈরি হচ্ছে...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={16} />
                        <span>প্রোফাইল সংরক্ষণ করুন</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        );
      }

      // If profile exists and we are not editing, show active Supervisor Profile dashboard and options
      return (
        <div id="sub-supervisor-panel" className="space-y-6">
          {/* Supervisor Identity Card */}
          <div className="bg-[#1E293B] rounded-[2.5rem] border border-slate-800 shadow-xl p-6 sm:p-8 text-white relative overflow-hidden">
            
            {/* Background decoration */}
            <div className="absolute right-0 top-0 w-44 h-44 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-1/3 bottom-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                {/* Visual Avatar representative card */}
                <div className="h-20 w-20 rounded-[2rem] relative shadow-lg ring-4 ring-indigo-500/20 text-white border-2 border-indigo-400 shrink-0 bg-[#312E81]">
                  {supProfile.avatarUrl ? (
                    <img
                      src={supProfile.avatarUrl}
                      alt={supProfile.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-[1.8rem] object-cover"
                    />
                  ) : (
                    <span className="flex items-center justify-center h-full w-full font-black text-2xl">
                      {supProfile.name ? supProfile.name.split(" ").map(w => w[0]).join("").toUpperCase().substring(0,2) : "SP"}
                    </span>
                  )}
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full shadow-sm text-white z-10 whitespace-nowrap">
                    ACTIVE
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                      OFFICIAL SUPERVISOR
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-400 text-[9px] font-extrabold px-2 py-0.5 rounded-md inline-flex items-center gap-1 border border-emerald-500/10">
                      <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      প্রোফাইল রানিং
                    </span>
                  </div>
                  <h3 className="font-black text-2xl text-slate-100 leading-tight">{supProfile.name}</h3>
                  <p className="text-xs text-slate-350 font-semibold flex items-center justify-center sm:justify-start gap-1">
                    <Building2 size={12} className="text-indigo-400 animate-pulse" />
                    <span>{supProfile.factoryName}</span>
                  </p>
                </div>
              </div>

              {/* Edit and Logout actions */}
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  onClick={() => {
                    setSupProfName(supProfile.name);
                    setSupProfFactory(supProfile.factoryName);
                    setSupProfCard(supProfile.cardNumber);
                    setSupProfLine(supProfile.lineNumber);
                    setSupProfMobile(supProfile.mobileNumber);
                    setSupProfAvatar(supProfile.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80");
                    setSupProfIsEditing(true);
                  }}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-705 text-white border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold transition-all active:scale-95"
                >
                  <Edit2 size={12} className="text-indigo-400" />
                  <span>প্রোফাইল পরিবর্তন (Edit)</span>
                </button>
                <button
                  onClick={handleClearSupervisorProfile}
                  className="p-2.5 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-650 text-rose-300 hover:text-white rounded-xl transition-all"
                  title="রিসেট প্রোফাইল"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            {/* Quick dashboard specification variables */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 text-slate-300">
              {/* Card number */}
              <div className="flex items-center gap-3 bg-slate-800/45 p-3 rounded-2xl border border-slate-800/60">
                <div className="h-9 w-9 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                  <CreditCard size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide block">CARD NUMBER</span>
                  <span className="text-xs font-black text-slate-105 font-mono tracking-wide">{supProfile.cardNumber}</span>
                </div>
              </div>

              {/* Line number */}
              <div className="flex items-center gap-3 bg-slate-800/45 p-3 rounded-2xl border border-slate-800/60">
                <div className="h-9 w-9 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-400 shrink-0">
                  <Layers size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide block">ACTIVE LINE</span>
                  <span className="text-xs font-black text-slate-105 font-sans tracking-wide">{supProfile.lineNumber}</span>
                </div>
              </div>

              {/* Mobile number */}
              <div className="flex items-center gap-3 bg-slate-800/45 p-3 rounded-2xl border border-slate-800/60">
                <div className="h-9 w-9 bg-slate-800 rounded-xl flex items-center justify-center text-sky-400 shrink-0">
                  <Phone size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide block">MOBILE NUMBER</span>
                  <span className="text-xs font-black text-slate-105 font-mono tracking-wide">{supProfile.mobileNumber}</span>
                </div>
              </div>

              {/* Active Status */}
              <div className="flex items-center gap-3 bg-slate-800/45 p-3 rounded-2xl border border-slate-800/60">
                <div className="h-9 w-9 bg-slate-800 rounded-xl flex items-center justify-center text-purple-400 shrink-0">
                  <UserCheck size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide block">WORKSPACE STATUS</span>
                  <span className="text-xs font-black text-emerald-400 font-sans tracking-wide">AUTHORIZED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Worker Seat Allocation & Daily Target Board (সুপারভাইজার ওয়ার্কার সিট ও ডেইলি এচিভমেন্ট এন্ট্রি) */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-6 sm:p-8 space-y-6">
            {/* 31-Day Supervisor Calendar Panel */}
            <div className="bg-slate-900 rounded-[2rem] p-5 sm:p-6 text-white border border-slate-800 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="text-sky-400 shrink-0" size={20} />
                  <div>
                    <h5 className="font-extrabold text-sm sm:text-base uppercase tracking-wider text-slate-100">
                      ৩১ দিনের সুপারভাইজার ডেটা হিস্ট্রি (31-Day Supervisor Data Deck)
                    </h5>
                    <p className="text-[11px] text-slate-400 font-sans">
                      যেকোনো তারিখ সিলেক্ট করে সেই দিনের সিটপ্ল্যান, হাজিরা ও অর্জন হিস্ট্রি দেখতে এবং এডিট করতে পারবেন।
                    </p>
                  </div>
                </div>
                
                {/* Manual input date picker */}
                <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-1.5 rounded-2xl border border-slate-700">
                  <span className="text-[10px] uppercase font-bold text-slate-300">তারিখ:</span>
                  <input
                    type="date"
                    value={selectedSupDate}
                    onChange={(e) => setSelectedSupDate(e.target.value)}
                    className="text-xs bg-transparent border-0 text-white font-extrabold cursor-pointer focus:outline-none focus:ring-0 w-28 uppercase font-sans [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Horizontal Scroll bar for 31 days with instant metrics */}
              <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {(() => {
                  const days = [];
                  const baseDate = new Date();
                  for (let i = 0; i < 31; i++) {
                    const d = new Date();
                    d.setDate(baseDate.getDate() - i);
                    const yyyy = d.getFullYear();
                    const mm = String(d.getMonth() + 1).padStart(2, '0');
                    const dd = String(d.getDate()).padStart(2, '0');
                    days.push(`${yyyy}-${mm}-${dd}`);
                  }

                  return days.map((dateStr) => {
                    const isActive = selectedSupDate === dateStr;
                    // Retrieve list for this dateStr safely using map or fallback
                    const daySheet = supWorkersByDateMap[dateStr] || (dateStr === "2026-06-02" ? supWorkers : []);
                    const exists = !!supWorkersByDateMap[dateStr] || dateStr === "2026-06-02";
                    
                    const presentCount = daySheet.filter(w => w.status === "p").length;
                    const totalPcs = daySheet.reduce((acc, w) => acc + (Number(w.achievement) || 0), 0);
                    
                    const dateObj = new Date(dateStr);
                    const weekdayNames = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
                    const dayName = weekdayNames[dateObj.getDay()];

                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => setSelectedSupDate(dateStr)}
                        className={`flex-none w-24 p-2.5 rounded-2xl border text-center transition-all ${
                          isActive
                            ? "bg-indigo-600 border-indigo-400 ring-2 ring-indigo-500/50 text-white shadow-md scale-[1.02]"
                            : exists && daySheet.length > 0
                            ? "bg-slate-800 border-slate-700 hover:bg-slate-750 text-white"
                            : "bg-slate-800/35 border-slate-805/50 hover:bg-slate-800/60 text-slate-500"
                        }`}
                      >
                        <span className="text-[9px] font-bold block opacity-75">{dayName}</span>
                        <span className="text-xs font-black block tracking-tight font-sans my-0.5">
                          {dateObj.getDate()} {dateObj.toLocaleDateString("en-US", { month: "short" })}
                        </span>
                        
                        {(exists && daySheet.length > 0) || totalPcs > 0 ? (
                          <div className="space-y-0.5 w-full flex flex-col items-center mt-1">
                            <span className={`text-[8px] font-black px-1 py-0.2 rounded inline-block ${
                              isActive ? "bg-indigo-500 text-white" : "bg-sky-500/15 text-sky-305"
                            }`}>
                              🏆 {totalPcs} Pcs
                            </span>
                            <span className="text-[7px] text-emerald-400 font-extrabold block">
                              🟢 {presentCount} জন
                            </span>
                          </div>
                        ) : (
                          <span className="text-[8px] font-medium text-slate-500 mt-1 uppercase block">
                            EMPTY
                          </span>
                        )}
                      </button>
                    );
                  });
                })()}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-emerald-100 font-mono">
                  Live Spreadsheet / ওয়ার্কার সিট প্ল্যান
                </span>
                <h4 className="font-black text-slate-900 text-lg">অপারেটর প্রডাকশন ও এচিভমেন্ট শিট (Operator Production & Achievement Board)</h4>
                <p className="text-xs text-slate-400">
                  নিচের স্প্রেডশীটে অপারেটরদের কাজ, হাজিরা, ডেইলি টার্গেট এবং সঠিক অর্জন (Achievement) এন্ট্রি করতে পারবেন। টোটাল ফলাফল স্বয়ংক্রিয়ভাবে হিসাব হবে।
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetWorkersList}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all active:scale-95"
                  title="আবার ১০ জন ডিফল্ট ওয়ার্কার সেট করুন"
                >
                  <RotateCcw size={13} className="text-slate-500" />
                  <span>১০ জনের ডিফল্ট লিস্ট</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddWorkerRow}
                  className="flex items-center gap-1.5 bg-indigo-650 hover:bg-indigo-700 hover:text-white px-4 py-2.5 rounded-2xl text-xs font-bold transition-all active:scale-95 shadow-sm shadow-indigo-100 text-white animate-pulse"
                  title="১১তম বা তার বেশি যেকোনো সংখ্যক ওয়ার্কার যোগ করতে এখানে ক্লিক করুন"
                >
                  <Plus size={14} className="stroke-[3]" />
                  <span>১০ জনের বেশি ওয়ার্কার যোগ করুন (+)</span>
                </button>
              </div>
            </div>

            {/* Quick overview metric badges of the sheet */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
              <div className="bg-slate-50/50 border border-slate-100 p-3.5 rounded-2xl text-center">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wider">Total Operators</span>
                <span className="text-lg font-black text-slate-800 font-mono">{totalWorkers} জন</span>
              </div>
              <div className="bg-emerald-50/40 border border-emerald-100 p-3.5 rounded-2xl text-center">
                <span className="text-[10px] text-emerald-600 font-extrabold uppercase block tracking-wider">Present (উপস্থিত)</span>
                <span className="text-lg font-black text-emerald-700 font-mono">🟢 {totalPresent}</span>
              </div>
              <div className="bg-rose-50/40 border border-rose-100 p-3.5 rounded-2xl text-center">
                <span className="text-[10px] text-rose-600 font-extrabold uppercase block tracking-wider">Absent (অনুপস্থিত)</span>
                <span className="text-lg font-black text-rose-700 font-mono">🔴 {totalAbsent}</span>
              </div>
              <div className="bg-indigo-50/40 border border-indigo-100 p-3.5 rounded-2xl text-center">
                <span className="text-[10px] text-indigo-600 font-extrabold uppercase block tracking-wider">Total Target</span>
                <span className="text-lg font-black text-indigo-700 font-mono">{totalTarget} Pcs</span>
              </div>
              <div className="bg-sky-50/40 border border-sky-100 p-3.5 rounded-2xl text-center col-span-2 lg:col-span-1">
                <span className="text-[10px] text-sky-600 font-extrabold uppercase block tracking-wider">Total Achievement / Efficiency</span>
                <div className="flex items-center justify-center gap-1.5 mt-0.5">
                  <span className="text-lg font-black text-sky-700 font-mono">{totalAchievement} Pcs</span>
                  <span className="text-xs bg-sky-100 text-sky-800 font-black px-1.5 py-0.2 rounded font-sans">
                    {averageEfficiency}%
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Spreadsheet Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-3xl shadow-xs">
              <table className="w-full text-left border-collapse font-sans min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 text-slate-750 uppercase text-[10px] font-black tracking-wider border-b border-slate-200">
                    <th className="py-4 px-4 text-center border-r border-slate-200 w-20">Serial No</th>
                    <th className="py-4 px-5 border-r border-slate-200 w-64">Worker Name (অপারেটরের নাম)</th>
                    <th className="py-4 px-4 text-center border-r border-slate-200 w-28">Absent (অনুপস্থিত)</th>
                    <th className="py-4 px-4 text-center border-r border-slate-200 w-28">Present (উপস্থিত)</th>
                    <th className="py-4 px-5 text-right border-r border-slate-200 w-40">Target (টার্গেট)</th>
                    <th className="py-4 px-5 text-right border-r border-slate-200 w-40">Achievement (অর্জন)</th>
                    <th className="py-4 px-3 text-center w-20">মুছে দিন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {supWorkers.map((w, index) => {
                    const isAbsent = w.status === "a";
                    const isPresent = w.status === "p";
                    return (
                      <tr key={w.id} className="hover:bg-slate-50/40 transition-colors">
                        {/* Serial Number */}
                        <td className="py-2.5 px-3 text-center border-r border-slate-150 font-black text-slate-500 font-mono">
                          {index + 1}
                        </td>

                        {/* Worker Name Input Field */}
                        <td className="py-2.5 px-4 border-r border-slate-150">
                          <input
                            type="text"
                            value={w.workerName}
                            onChange={(e) => handleUpdateWorkerField(w.id, "workerName", e.target.value)}
                            placeholder="যেমনঃ Sumon"
                            className="w-full text-xs font-extrabold text-slate-800 px-3 py-2 bg-transparent hover:bg-slate-100/50 focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded-xl outline-none transition-all font-sans"
                          />
                        </td>

                        {/* Clickable Absent status - matches 'a' */}
                        <td
                          className="py-2.5 px-3 text-center border-r border-slate-150 cursor-pointer select-none"
                          onClick={() => handleUpdateWorkerField(w.id, "status", "a")}
                          title="অনুপস্থিত চিহ্নিত করতে ক্লিক করুন"
                        >
                          <div className="flex items-center justify-center h-full w-full py-1">
                            {isAbsent ? (
                              <span className="h-7 w-7 rounded-lg bg-rose-500 text-white font-black text-xs flex items-center justify-center shadow-xs animate-scale-in">
                                a
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-300 hover:text-rose-400 font-bold font-mono">-</span>
                            )}
                          </div>
                        </td>

                        {/* Clickable Present status - matches 'p' */}
                        <td
                          className="py-2.5 px-3 text-center border-r border-slate-150 cursor-pointer select-none"
                          onClick={() => handleUpdateWorkerField(w.id, "status", "p")}
                          title="উপস্থিত চিহ্নিত করতে ক্লিক করুন"
                        >
                          <div className="flex items-center justify-center h-full w-full py-1">
                            {isPresent ? (
                              <span className="h-7 w-7 rounded-lg bg-emerald-500 text-white font-black text-xs flex items-center justify-center shadow-xs animate-scale-in">
                                p
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-300 hover:text-emerald-400 font-bold font-mono">-</span>
                            )}
                          </div>
                        </td>

                        {/* Target Value Input Field */}
                        <td className="py-2.5 px-4 border-r border-slate-150 text-right">
                          <input
                            type="number"
                            min="0"
                            value={w.target}
                            onChange={(e) => handleUpdateWorkerField(w.id, "target", Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full max-w-[120px] ml-auto text-right text-xs font-black text-indigo-700 px-3 py-2 bg-transparent hover:bg-slate-100/50 focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded-xl outline-none transition-all font-mono"
                          />
                        </td>

                        {/* Achievement Value Input Field */}
                        <td className="py-2.5 px-4 border-r border-slate-150 text-right">
                          <input
                            type="number"
                            min="0"
                            value={w.achievement}
                            onChange={(e) => handleUpdateWorkerField(w.id, "achievement", Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full max-w-[120px] ml-auto text-right text-xs font-black text-sky-700 px-3 py-2 bg-transparent hover:bg-slate-100/50 focus:bg-white border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded-xl outline-none transition-all font-mono"
                          />
                        </td>

                        {/* Delete Action button */}
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveWorkerRow(w.id)}
                            className="p-2 text-slate-355 hover:text-rose-500 hover:bg-rose-50 active:scale-95 transition-all rounded-xl"
                            title="অপারেটর ডিলিট করুন"
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {/* Empty state fallback inside spreadsheet */}
                  {supWorkers.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400 bg-slate-50/50">
                        <span className="text-3xl block mb-2">📋</span>
                        <p className="text-xs font-bold text-slate-505">স্প্রেডশীটে কোনো ওয়ার্কার নেই।</p>
                        <button
                          type="button"
                          onClick={handleAddWorkerRow}
                          className="mt-3 inline-flex items-center gap-1.5 bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold px-3.5 py-1.5 rounded-xl text-xs transition-all active:scale-95"
                        >
                          <Plus size={12} className="stroke-[3]" />
                          <span>নতুন ওয়ার্কার যোগ করুন</span>
                        </button>
                      </td>
                    </tr>
                  )}

                  {/* Automatic Sum Total Row */}
                  <tr className="bg-slate-100/80 font-black text-slate-800 text-xs border-t-2 border-slate-250">
                    <td className="py-4 px-3 text-center border-r border-slate-200 font-mono">
                      Σ
                    </td>
                    <td className="py-4 px-5 border-r border-slate-200 font-sans tracking-wide">
                      মোট / Total
                    </td>
                    <td className="py-4 px-4 text-center border-r border-slate-200 text-rose-600 font-mono font-bold">
                      {totalAbsent} Absent
                    </td>
                    <td className="py-4 px-4 text-center border-r border-slate-200 text-emerald-600 font-mono font-bold">
                      {totalPresent} Present
                    </td>
                    {/* Target Sum Total */}
                    <td className="py-4 px-5 text-right border-r border-slate-200 font-mono text-indigo-900 text-sm font-black">
                      {totalTarget}
                    </td>
                    {/* Achievement Sum Total */}
                    <td className="py-4 px-5 text-right border-r border-slate-200 font-mono text-sky-905 text-sm font-black">
                      {totalAchievement}
                    </td>
                    <td className="py-4 px-3 text-center bg-slate-200/50">
                      <span className="text-[9px] text-indigo-700 bg-indigo-100/60 px-2.5 py-0.5 rounded-full uppercase tracking-widest font-black font-sans">
                        LIVE SUMMARY
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Quick action to add worker at bottom of table */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="text-left">
                <p className="text-xs font-black text-indigo-900">📈 ওয়ার্কার সীমিত নয়! (Unlimited Workers)</p>
                <p className="text-[11px] text-slate-500 font-medium">আপনার লাইনে ১০ জনের বেশি অপারেটর থাকলে নিচের বাটনটি ক্লিক করে যত খুশি ওয়ার্কার এড করুন।</p>
              </div>
              <button
                type="button"
                onClick={handleAddWorkerRow}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-750 text-white px-5 py-3 rounded-2xl text-xs font-extrabold transition-all active:scale-95 shadow-md shadow-indigo-100"
              >
                <Plus size={14} className="stroke-[3]" />
                <span>১০ জনের বেশি ওয়ার্কার যোগ করুন (+)</span>
              </button>
            </div>

            {/* Hint message explaining interaction */}
            <div className="bg-amber-50/50 border border-amber-100/85 p-4 rounded-2xl flex items-start gap-2.5 text-[11px] text-slate-600 font-medium">
              <span className="text-amber-500 text-md">💡</span>
              <p className="leading-relaxed font-semibold">
                <strong>ব্যবহারবিধি ও ওয়ার্কার সংখ্যা বৃদ্ধি:</strong> <br />
                ১. <strong>১০ জনের বেশি এড করা:</strong> এই স্প্রেডশীটে কোনো লিমিট নেই। উপরে বা নিচের নীল রঙের <strong>"১০ জনের বেশি ওয়ার্কার যোগ করুন (+)"</strong> বাটনে যতবার ক্লিক করবেন ততজন নতুন অপারেটর আপনার লিস্টে যুক্ত হবে (১০, ১১, ১২, ২০ জন বা তার বেশি)। <br />
                ২. <strong>সম্পাদনা:</strong> স্প্রেডশীটে যেকোনো ঘরের (Cell) নামের উপর ক্লিক করে সরাসরি কিবোর্ড দিয়ে নাম ও মান পরিবর্তন করতে পারবেন। স্ট্যাটাস ‘p’ (Present) অথবা ‘a’ (Absent) এর ঘরে ক্লিক করে হাজিরা টগল করতে পারবেন।
              </p>
            </div>
          </div>

          {/* Core Information Alert Box */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50/70 border border-blue-100 p-5 rounded-3xl">
            <div className="flex items-start gap-3.5">
              <span className="text-indigo-605 shrink-0 text-xl">🚀</span>
              <div className="space-y-1">
                <h5 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">সুপারভাইজার অপশনস প্যানেল (Supervisor Menu & Features)</h5>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  সুপারভাইজারদের প্রোফাইলের ভিতরের আরো অনেক নতুন এন্ট্রি অপশন বা লিস্টগুলো পরবর্তী ধাপে যুক্ত হওয়া শুরু হবে। বর্তমানে নিচে লাইভ থাকা <strong>"শিফট হ্যান্ডওভার (Shift Handover)"</strong> ফিচার দিয়ে লাইন ট্রান্সফার বুক পরিচালনা করতে পারবেন।
                </p>
                <div className="pt-2 text-[10px] font-black text-[#5452F6]">
                  STATUS: WAITING FOR YOUR NEXT OPTIONS LIST / পরবর্তী অপশনগুলোর জন্য প্রস্তুত
                </div>
              </div>
            </div>
          </div>

          {/* Shift Handover Module nested inside the Profile */}
          <div className="bg-white rounded-[2rem] border border-slate-100 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <span className="text-lg">🔁</span>
              <div>
                <h4 className="font-black text-slate-900 text-base">Shift Handover & Remarks Book (শিফট হ্যান্ডওভার ও মন্তব্য বুক)</h4>
                <p className="text-xs text-slate-400">ডিউটি শেষে পরবর্তী শিফটের কাছে লাইন বা কাজের দায়িত্ব হস্তান্তর এবং মন্তব্য লিখে রাখুন।</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Add handover form */}
              <form onSubmit={handleAddSupervisorHandoffWithProfile} className="md:col-span-5 bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-extrabold text-xs uppercase tracking-wide text-slate-600">হ্যান্ডওভার মন্তব্য এন্ট্রি করুন</h5>
                  <span className="text-[10px] font-black bg-indigo-55 text-indigo-600 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {supProfile.lineNumber}
                  </span>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 block">Supervisor Name (অটোমেটিক প্রোফাইল থেকে প্রাপ্ত)</label>
                  <input
                    type="text"
                    disabled
                    value={supProfile.name}
                    className="w-full text-xs font-bold text-slate-500 p-2.5 bg-slate-100 border border-slate-200/50 rounded-xl cursor-not-allowed select-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 block">Active Line No (অটোমেটিক প্রোফাইল থেকে প্রাপ্ত)</label>
                  <input
                    type="text"
                    disabled
                    value={supProfile.lineNumber}
                    className="w-full text-xs font-bold text-slate-500 p-2.5 bg-slate-100 border border-slate-200/50 rounded-xl cursor-not-allowed select-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-700 block">Handover Checklist / মন্তব্য লিখুন <span className="text-red-500">*</span></label>
                  <textarea
                    required
                    rows={4}
                    placeholder="যেমনঃ 'কাজের সব বডি পার্ট ঠিক রয়েছে, ৩টি নিডেল গেজ চেক করা হয়েছে, পরবর্তী শিফটকে মেশিন ১২টি রানিং বুঝিয়ে দেওয়া হলো...'"
                    value={supRemarks}
                    onChange={(e) => setSupRemarks(e.target.value)}
                    className="w-full text-xs text-slate-800 p-3 bg-white border border-slate-200 hover:border-slate-300 rounded-xl resize-none outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                  />
                </div>

                <button type="submit" className="w-full bg-[#5452F6] hover:bg-[#4341E3] text-white font-extrabold py-2.5 rounded-xl text-xs transition-all active:scale-95 shadow-sm">
                  হ্যান্ডওভার রেজিস্টার সম্পূর্ণ করুন (Submit)
                </button>
              </form>

              {/* Handover List logs */}
              <div className="md:col-span-7 space-y-3">
                <span className="text-xs font-black text-slate-550 uppercase tracking-widest block font-mono">
                  Duty Handover Records (হ্যান্ডওভার রেকর্ড বুক)
                </span>
                <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {supHandovers.length === 0 ? (
                    <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                      <span className="text-2xl block mb-1">📝</span>
                      <p className="text-[11px] text-slate-450 font-bold">এখনো কোনো হ্যান্ডওভার রেকর্ড রেজিস্টার করা হয়নি।</p>
                    </div>
                  ) : (
                    supHandovers.map((h) => (
                      <div key={h.id} className="p-4 bg-slate-50 hover:bg-slate-50/80 border border-slate-100 rounded-2xl shadow-xs text-xs space-y-2 transition-all">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-extrabold text-slate-800 block text-xs">{h.supervisorName}</span>
                            <span className="text-[9px] text-indigo-650 bg-indigo-50 border border-indigo-100 px-1.5 py-0.2 rounded font-black uppercase tracking-wider mt-0.5 inline-block font-mono">
                              Line: {h.targetLine}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleCompleteSupervisorHandover(h.id)}
                              className={`px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wide uppercase transition-all ${
                                h.activeStatus === "Handed Over"
                                  ? "bg-slate-200 text-slate-600"
                                  : "bg-teal-50 text-teal-600 border border-teal-200/50"
                              }`}
                            >
                              {h.activeStatus === "Handed Over" ? "✓ Handed Over" : "⚡ Active Shift"}
                            </button>
                            <button onClick={() => handleDeleteSupervisorHandover(h.id)} className="text-slate-450 hover:text-rose-500 p-0.5 transition-colors">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-slate-750 font-medium bg-white p-2.5 border border-slate-100/50 rounded-xl italic">
                          "{h.remarks}"
                        </p>
                        <span className="text-[9px] text-slate-400 block font-mono text-right">📅 {h.timestamp}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Briefcase className="text-slate-350 mx-auto mb-2" size={32} />
          <p className="text-xs text-slate-500">নির্বাচনে কোনো ট্যাব সক্রিয় নেই। অনুগ্রহ করে যেকোনো অপশন সিলেক্ট করুন।</p>
        </div>
      );
  }
  })();

  return (
    <div className="space-y-6">
      {/* Active Screen Main Panel */}
      {mainContent}

      {/* Global Embedded Ad Section (Shows at the bottom of all screens as requested) */}
      {sponsoredAds && sponsoredAds.some(ad => ad.isActive && !closedAdIds.includes(ad.id)) && (
        <div className="space-y-4 max-w-md mx-auto pt-4 border-t border-slate-200/50 pb-2">
          {sponsoredAds.map((ad) => {
            if (!ad.isActive) return null;
            if (closedAdIds.includes(ad.id)) return null;

            const isImageAd = !!ad.imageUrl;

            return (
              <div 
                key={ad.id}
                className="relative overflow-hidden rounded-[32px] p-6 text-white shadow-md hover:shadow-lg transition-all flex flex-col justify-between min-h-[190px] text-left"
                style={{ 
                  background: isImageAd 
                    ? `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url(${ad.imageUrl}) center/cover no-repeat` 
                    : `linear-gradient(135deg, ${ad.gradientFrom || '#4f46e5'}, ${ad.gradientTo || '#2563eb'})`,
                  color: ad.textColor || '#ffffff'
                }}
              >
                {!isImageAd && (
                  <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-25 pointer-events-none select-none max-xs:hidden">
                    <svg className="w-full h-full text-white/10" viewBox="0 0 200 200" fill="currentColor">
                      <path d="M 0,100 C 50,55 80,120 120,80 C 150,50 180,100 200,60 L 200,200 L 0,200 Z"></path>
                    </svg>
                  </div>
                )}

                <div className="flex items-center justify-between relative z-10 w-full mb-2">
                  <div className="flex items-center gap-1 bg-white/15 backdrop-blur-xs px-2.5 py-1 rounded-full text-[9px] uppercase font-black tracking-widest text-amber-300">
                    <Megaphone size={10} className="text-amber-300 animate-pulse shrink-0" />
                    <span>Sponsored Content</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 animate-pulse">
                    {isAdmin && (
                      <button
                        onClick={() => {
                          setSelectedAdToEdit(ad);
                          setAdTitle(ad.title);
                          setAdText(ad.text);
                          setAdButtonText(ad.buttonText);
                          setAdButtonUrl(ad.buttonUrl);
                          setAdImageUrl(ad.imageUrl || "");
                          setPresetGradient(
                            ad.gradientFrom === "#4f46e5" 
                              ? "indigo" 
                              : ad.gradientFrom === "#10b981" 
                                ? "emerald" 
                                : ad.gradientFrom === "#f43f5e" 
                                  ? "rose" 
                                  : "custom"
                          );
                          setAdColorFrom(ad.gradientFrom);
                          setAdColorTo(ad.gradientTo);
                          setAdTextColor(ad.textColor);
                          setAdIsActive(ad.isActive);
                          setShowAdModal(true);
                        }}
                        type="button"
                        className="px-2 py-1 text-[9px] font-bold bg-white/15 hover:bg-white/25 rounded-md transition-all flex items-center gap-1 backdrop-blur-xs pointer-events-auto cursor-pointer"
                      >
                        <Settings size={10} />
                        <span>এডিট</span>
                      </button>
                    )}
                    
                    <button
                      type="button"
                      onClick={() => handleCloseAd(ad.id)}
                      className="p-1 hover:bg-black/25 text-white/80 hover:text-white rounded-full transition-colors backdrop-blur-xs pointer-events-auto cursor-pointer"
                      title="Hide advertisement"
                    >
                      <X size={13} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 flex-1 space-y-1 my-1 text-left">
                  <h4 className="text-sm font-extrabold tracking-tight text-white leading-tight font-sans drop-shadow-xs">
                    {ad.title}
                  </h4>
                  <p className="text-[10.5px] text-white/90 font-medium leading-relaxed font-sans drop-shadow-xs">
                    {ad.text}
                  </p>
                </div>

                <div className="mt-3 relative z-10 text-left">
                  <a 
                    href={ad.buttonUrl.startsWith("http") ? ad.buttonUrl : `https://${ad.buttonUrl}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 bg-white text-slate-800 font-extrabold py-1.5 px-3 rounded-lg text-[9.5px] shadow-3xs hover:bg-slate-50 transition-all select-none uppercase font-sans border border-slate-100"
                  >
                    <span>{ad.buttonText}</span>
                    <ExternalLink size={9} strokeWidth={2.5} className="ml-0.5 text-slate-500 shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Global Admin Ads Trigger Button (Shown underneath active choices lists/footers) */}
      {isAdmin && (
        <div className="max-w-md mx-auto pt-2">
          <button
            onClick={() => {
              setSelectedAdToEdit(null);
              setAdTitle("");
              setAdText("");
              setAdButtonText("Learn More");
              setAdButtonUrl("https://");
              setAdImageUrl("");
              setPresetGradient("indigo");
              setAdColorFrom("#4f46e5");
              setAdColorTo("#2563eb");
              setAdTextColor("#ffffff");
              setAdIsActive(true);
              setShowAdModal(true);
            }}
            type="button"
            className="w-full text-indigo-700 font-extrabold border border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 hover:border-indigo-400 py-3 px-6 rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-2xs active:scale-[0.98] cursor-pointer outline-none uppercase font-sans"
          >
            <Megaphone size={14} /> Promote Center (বিজ্ঞাপন ম্যানেজমেন্ট)
          </button>
        </div>
      )}

      {/* Ad Management Popup Modal */}
      {showAdModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="my-8 bg-white rounded-3xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto border border-slate-150 p-6 space-y-5 flex flex-col relative animate-scale-in text-left">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                <Megaphone className="text-indigo-600" size={16} /> Sponsored Ads Control Panel
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowAdModal(false);
                  setSelectedAdToEdit(null);
                }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-50 transition-colors pointer-events-auto cursor-pointer"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            {closedAdIds.length > 0 && (
              <div className="bg-indigo-50/50 p-3 rounded-2xl border border-indigo-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-600 leading-tight">বিজ্ঞাপনগুলো গ্রাহকরা হাইড করেছেন?</span>
                <button
                  type="button"
                  onClick={handleResetClosedAds}
                  className="text-[9px] bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold px-3 py-1.5 rounded-lg transition-all shadow-3xs pointer-events-auto cursor-pointer"
                >
                  Reset Hides (বিজ্ঞাপন আবার দেখান)
                </button>
              </div>
            )}

            <form onSubmit={handleAddOrEditAd} className="space-y-4">
              <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide border-b border-slate-100 pb-1 mb-2 font-sans">
                {selectedAdToEdit ? "Edit Existing Space" : "Configure New Ad Template"}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Campaign Name / টাইটেল</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Leward Professional Services"
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Promotional copy / বিজ্ঞাপনের লেখা</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Expert consultation for garment manufacturing efficiency..."
                  value={adText}
                  onChange={(e) => setAdText(e.target.value)}
                  className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Button Text / বাটন টেক্সট</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Learn More"
                    value={adButtonText}
                    onChange={(e) => setAdButtonText(e.target.value)}
                    className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Target Link / বাটন লিঙ্ক</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. https://leward.org"
                    value={adButtonUrl}
                    onChange={(e) => setAdButtonUrl(e.target.value)}
                    className="w-full text-xs font-bold text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Upload Background / ব্যানার ফটো (ঐচ্ছিক)</label>
                <div className="flex items-center gap-3">
                  {adImageUrl ? (
                    <div className="relative w-24 h-16 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-50 shrink-0">
                      <img src={adImageUrl} alt="Ad Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button
                        type="button"
                        onClick={() => setAdImageUrl("")}
                        className="absolute top-0.5 right-0.5 bg-red-600 text-white rounded-full p-0.5 hover:bg-red-700 transition"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <div className="relative flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setAdImageUrl(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                        id="ad-image-uploader-modal-file-global"
                      />
                      <label
                        htmlFor="ad-image-uploader-modal-file-global"
                        className="flex flex-col items-center justify-center p-4 border border-dashed border-slate-200 hover:border-indigo-500 rounded-xl bg-slate-50 hover:bg-indigo-50/10 cursor-pointer transition select-none text-center"
                      >
                        <span className="text-xs font-bold text-indigo-650">নতুন ছবি আপলোড করতে চাপ দিন</span>
                        <span className="text-[9px] text-slate-400 mt-0.5">JPG, PNG, WEBP</span>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              {!adImageUrl && (
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-2xl border border-slate-150">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block font-sans">Preset Colors / থিম কালার</label>
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setPresetGradient("indigo")}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition font-sans cursor-pointer ${presetGradient === "indigo" ? "border-indigo-600 bg-indigo-50 text-indigo-750" : "border-slate-200 bg-white text-slate-600"}`}
                    >
                      Indigo
                    </button>
                    <button
                      type="button"
                      onClick={() => setPresetGradient("emerald")}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition font-sans cursor-pointer ${presetGradient === "emerald" ? "border-emerald-600 bg-emerald-50 text-emerald-750" : "border-slate-200 bg-white text-slate-600"}`}
                    >
                      Emerald
                    </button>
                    <button
                      type="button"
                      onClick={() => setPresetGradient("rose")}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition font-sans cursor-pointer ${presetGradient === "rose" ? "border-rose-600 bg-rose-50 text-rose-750" : "border-slate-200 bg-white text-slate-600"}`}
                    >
                      Sunset
                    </button>
                    <button
                      type="button"
                      onClick={() => setPresetGradient("custom")}
                      className={`p-2 rounded-xl text-[10px] font-bold border transition font-sans cursor-pointer ${presetGradient === "custom" ? "border-slate-700 bg-slate-800 text-slate-900" : "border-slate-300 bg-white text-slate-600"}`}
                    >
                      Custom HEX
                    </button>
                  </div>

                  {presetGradient === "custom" && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-bold text-slate-400 uppercase">From (HEX)</span>
                        <input
                          type="text"
                          value={adColorFrom}
                          onChange={(e) => setAdColorFrom(e.target.value)}
                          placeholder="#4f46e5"
                          className="w-full text-xs font-mono font-bold p-1 px-2 border border-slate-250 bg-white rounded-lg outline-none"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-bold text-slate-400 uppercase">To (HEX)</span>
                        <input
                          type="text"
                          value={adColorTo}
                          onChange={(e) => setAdColorTo(e.target.value)}
                          placeholder="#2563eb"
                          className="w-full text-xs font-mono font-bold p-1 px-2 border border-slate-250 bg-white rounded-lg outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between py-1 border-t border-b border-slate-100 uppercase select-none">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={adIsActive}
                    onChange={(e) => setAdIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-650 accent-indigo-650 shrink-0"
                  />
                  <span className="text-[9.5px] font-black text-slate-600">বিজ্ঞাপন দেখান (Is Active)</span>
                </label>

                {selectedAdToEdit && (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("এই বিজ্ঞাপনটি চূড়ান্তভাবে মুছে ফেলতে চান?")) {
                        handleDeleteAd(selectedAdToEdit.id);
                        setShowAdModal(false);
                      }
                    }}
                    className="text-[9px] text-red-650 hover:text-red-700 font-extrabold px-2 py-1 rounded hover:bg-red-55 transition pointer-events-auto cursor-pointer uppercase"
                  >
                    মুছে ফেলুন (Delete)
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="w-full text-white font-extrabold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm uppercase pointer-events-auto cursor-pointer"
                style={{ backgroundColor: "#4f46e5" }}
              >
                <Check size={14} strokeWidth={2.5} /> {selectedAdToEdit ? "নিশ্চিত পরিবর্তন করুন" : "অ্যাডস কালেকশনে যুক্ত করুন"}
              </button>

            </form>

            {sponsoredAds && sponsoredAds.length > 0 && (
              <div className="border-t border-slate-100 pt-3 space-y-2">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1 font-sans">
                  Active Campaigns ({sponsoredAds.length})
                </div>
                
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {sponsoredAds.map((adItem) => (
                    <div key={adItem.id} className="p-2.5 bg-slate-50 border border-slate-150 rounded-2xl flex items-center justify-between gap-3 text-left font-sans">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${adItem.isActive ? "bg-green-500 animate-pulse" : "bg-slate-300"}`} />
                          <h5 className="font-bold text-xs truncate text-slate-800">{adItem.title}</h5>
                        </div>
                        <p className="text-[9.5px] text-slate-400 truncate mt-0.5">{adItem.text}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAdToEdit(adItem);
                            setAdTitle(adItem.title);
                            setAdText(adItem.text);
                            setAdButtonText(adItem.buttonText);
                            setAdButtonUrl(adItem.buttonUrl);
                            setAdImageUrl(adItem.imageUrl || "");
                            setPresetGradient("custom");
                            setAdColorFrom(adItem.gradientFrom);
                            setAdColorTo(adItem.gradientTo);
                            setAdTextColor(adItem.textColor);
                            setAdIsActive(adItem.isActive);
                          }}
                          className="text-[10px] font-extrabold bg-white hover:bg-slate-100 border border-slate-200 px-2 rounded-lg text-slate-700 transition pointer-events-auto cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm("নিশ্চিতভাবে এই বিজ্ঞাপনটি ডিলিট করতে চান?")) {
                              handleDeleteAd(adItem.id);
                            }
                          }}
                          className="p-1 bg-red-50 hover:bg-red-100 hover:text-red-700 border border-red-200/20 rounded-lg text-red-600 transition pointer-events-auto cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
