import React, { useState, useEffect, useRef } from "react";
import {
  initialStyles,
  initialLewardNotes,
  initialCompleteNotes,
  initialChatMessages,
  initialProblemReports,
  initialQILogs,
  initialWorkers,
  initialProductionHours,
  initialVipNotes,
  initialSupervisorHandovers,
  initialSponsoredAds,
} from "./data/mockData";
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
  UserProfile,
  LewardWorker,
  LewardWorkRecord,
  TimesheetConfig,
  TimesheetGridData,
  ManpowerReportData,
  SponsoredAd,
} from "./types";
import DashboardItem from "./components/DashboardItem";
import DetailScreens from "./components/DetailScreens";
import SignUp from "./components/SignUp";

import {
  Shirt,
  Layers,
  Package,
  MessageSquare,
  AlertCircle,
  ShieldCheck,
  Calculator,
  Banknote,
  Users,
  TrendingUp,
  Bookmark,
  UserCheck,
  Shield,
  LogOut,
  Smartphone,
  Monitor,
  CheckCircle,
  X,
  RefreshCw,
  Bell,
  Cpu,
  Trash2,
  Heart,
  ThumbsUp,
  Globe,
  Image,
  CalendarDays
} from "lucide-react";

export default function App() {
  // Option selection state (Initially Style/ডিজাইন)
  const [activeItem, setActiveItem] = useState("style");

  // Admin passcode lock states
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return sessionStorage.getItem("is_admin_sweater") === "true";
  });
  const [showAdminPasswordModal, setShowAdminPasswordModal] = useState<boolean>(false);
  const [pendingSelectionItem, setPendingSelectionItem] = useState<string | null>(null);
  const [adminPasswordInput, setAdminPasswordInput] = useState<string>("");
  const [adminPasswordError, setAdminPasswordError] = useState<string>("");

  const adminInputRef = useRef<HTMLInputElement>(null);

  const handlePinUpdate = (val: string) => {
    const sanitized = val.replace(/[^0-9]/g, "").slice(0, 4);
    setAdminPasswordInput(sanitized);
    setAdminPasswordError("");
    
    if (sanitized === "6699") {
      setIsAdmin(true);
      sessionStorage.setItem("is_admin_sweater", "true");
      setShowAdminPasswordModal(false);
      if (pendingSelectionItem) {
        setActiveItem(pendingSelectionItem);
        setMobileScreen("details");
      }
      setPendingSelectionItem(null);
      setAdminPasswordInput("");
    } else if (sanitized.length === 4) {
      setAdminPasswordError("ভুল কোড! আবার চেষ্টা করুন।");
      setTimeout(() => {
        setAdminPasswordInput("");
        setAdminPasswordError("");
      }, 1000);
    }
  };

  useEffect(() => {
    if (showAdminPasswordModal) {
      const timer = setTimeout(() => {
        adminInputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [showAdminPasswordModal]);

  // Keep a reference of the last serialized state posted to / saved from the DB to avoid redundant requests/endless write loops that exhaust Firestore free tier
  const lastSyncedStateRef = useRef<Record<string, string>>({});

  // Helper to load state from localStorage safely
  const loadState = <T,>(key: string, defaultValue: T): T => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch (e) {
      console.warn("Storage warning: Error reading localStorage key", key, e);
      return defaultValue;
    }
  };

  // Mock states to allow dynamic creations and edits across the 12 sections with LocalStorage persistent storage
  const [styles, setStyles] = useState<Style[]>(() => loadState("sweater_styles", initialStyles));
  const [lewardNotes, setLewardNotes] = useState<LewardNote[]>(() => loadState("sweater_lewardNotes", initialLewardNotes));
  const [lewardWorkers, setLewardWorkers] = useState<LewardWorker[]>(() => loadState("sweater_lewardWorkers", []));
  const [lewardWorkRecords, setLewardWorkRecords] = useState<LewardWorkRecord[]>(() => loadState("sweater_lewardWorkRecords", []));
  const [completeNotes, setCompleteNotes] = useState<CompleteNote[]>(() => loadState("sweater_completeNotes", initialCompleteNotes));
  const [chats, setChats] = useState<ChatMessage[]>(() => loadState("sweater_chats", initialChatMessages));
  const [problems, setProblems] = useState<ProblemReport[]>(() => loadState("sweater_problems", initialProblemReports));
  const [qiLogs, setQiLogs] = useState<QILog[]>(() => loadState("sweater_qiLogs", initialQILogs));
  const [workers, setWorkers] = useState<Worker[]>(() => loadState("sweater_workers", initialWorkers));
  const [productionHours, setProductionHours] = useState<ProductionHour[]>(() => loadState("sweater_productionHours", initialProductionHours));
  const [vipNotes, setVipNotes] = useState<VipNote[]>(() => loadState("sweater_vipNotes", initialVipNotes));
  const [handovers, setHandovers] = useState<SupervisorHandover[]>(() => loadState("sweater_handovers", initialSupervisorHandovers));
  const [sponsoredAds, setSponsoredAds] = useState<SponsoredAd[]>(() => loadState("sweater_sponsoredAds", initialSponsoredAds));
  const [salarySlips, setSalarySlips] = useState<SalarySlip[]>(() => loadState("sweater_salarySlips", [
    {
      id: "sal-1",
      workerName: "Md. Rashedul Islam",
      cardNo: "OP-441",
      pieceCount: 320,
      ratePerPiece: 14.5,
      totalSalary: 4640,
      date: "2026-05-29",
    },
    {
      id: "sal-2",
      workerName: "Jasmine Akhter",
      cardNo: "OP-332",
      pieceCount: 410,
      ratePerPiece: 15.0,
      totalSalary: 6150,
      date: "2026-05-28",
    }
  ]));

  const [timesheetConfigs, setTimesheetConfigs] = useState<TimesheetConfig[]>(() => {
    const cached = loadState<TimesheetConfig[] | null>("sweater_timesheetConfig", null);
    if (cached && cached.length > 0) return cached;
    return [
      {
        id: "timesheet-meta",
        tsOperatorName: "Sumon Islam",
        tsCardNo: "1346",
        tsMonth: "May",
        tsSection: "Knitting",
        tsSupervisor: "Selim",
        tsLineNo: "05",
        tsYear: "2026",
        tsStyles: [
          { id: "style_1", name: "xm09" },
          { id: "style_2", name: "xm07" },
          { id: "style_3", name: "xm08" }
        ]
      }
    ];
  });

  const [timesheetGrids, setTimesheetGrids] = useState<TimesheetGridData[]>(() => {
    const cached = loadState<TimesheetGridData[] | null>("sweater_timesheetGridData", null);
    if (cached && cached.length > 0) return cached;
    return [{ id: "timesheet-grid-data", tsGrid: {} }];
  });

  const [manpowerReports, setManpowerReports] = useState<ManpowerReportData[]>(() => {
    const cached = loadState<ManpowerReportData[] | null>("sweater_manpowerReports", null);
    if (cached && cached.length > 0) return cached;
    return [
      {
        id: "rep-2026-06-01",
        date: "2026-06-01",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "04",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "42",
        absentLinking: "03",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "18",
        absentTrimming: "02",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "14",
        absentMending: "01",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-31",
        date: "2026-05-31",
        pm: "01",
        inCharge: "02(linking)",
        linkingSupervisor: "03",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "05",
        totalLinkingOperator: "45",
        totalPresentOperator: "40",
        absentLinking: "05",
        linkingQi: "04",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "07",
        overlockOperator: "08",
        autoLinkingOperator: "05",
        autoBarAssistant: "06",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "19",
        absentTrimming: "01",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "13",
        absentMending: "02",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-30",
        date: "2026-05-30",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "03",
        technician: "02",
        disIncharge: "01",
        distributor: "05",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "43",
        absentLinking: "02",
        linkingQi: "05",
        alterationMan: "01",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "09",
        autoLinkingOperator: "06",
        autoBarAssistant: "05",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "17",
        absentTrimming: "03",
        trimmingQi: "01",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "14",
        absentMending: "01",
        mendingQi: "01",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-29",
        date: "2026-05-29",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "03",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "44",
        absentLinking: "01",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "18",
        absentTrimming: "02",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "15",
        absentMending: "00",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-28",
        date: "2026-05-28",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "04",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "41",
        absentLinking: "04",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "19",
        absentTrimming: "01",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "13",
        absentMending: "02",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-27",
        date: "2026-05-27",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "03",
        technician: "03",
        disIncharge: "01",
        distributor: "05",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "42",
        absentLinking: "03",
        linkingQi: "04",
        alterationMan: "01",
        autoBertakSup: "01",
        bartakOperator: "07",
        overlockOperator: "08",
        autoLinkingOperator: "05",
        autoBarAssistant: "05",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "18",
        absentTrimming: "02",
        trimmingQi: "01",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "14",
        absentMending: "01",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-25",
        date: "2026-05-25",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "03",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "44",
        absentLinking: "01",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "18",
        absentTrimming: "02",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "14",
        absentMending: "01",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-22",
        date: "2026-05-22",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "04",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "40",
        absentLinking: "05",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "19",
        absentTrimming: "01",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "14",
        absentMending: "01",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-20",
        date: "2026-05-20",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "03",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "43",
        absentLinking: "02",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "18",
        absentTrimming: "02",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "14",
        absentMending: "01",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      },
      {
        id: "rep-2026-05-15",
        date: "2026-05-15",
        pm: "01",
        inCharge: "02",
        linkingSupervisor: "03",
        technician: "03",
        disIncharge: "01",
        distributor: "06",
        assistantDistributorOperator: "04",
        totalLinkingOperator: "45",
        totalPresentOperator: "42",
        absentLinking: "03",
        linkingQi: "05",
        alterationMan: "02",
        autoBertakSup: "01",
        bartakOperator: "08",
        overlockOperator: "10",
        autoLinkingOperator: "06",
        autoBarAssistant: "04",
        totalTrimmingOperator: "20",
        totalPresentTrimmingOperator: "18",
        absentTrimming: "02",
        trimmingQi: "02",
        trimmingSupervisor: "01",
        totalMendingOperator: "15",
        totalPresentMendingOperator: "13",
        absentMending: "02",
        mendingQi: "02",
        mendingSupervisor: "01",
        lightCheckOperator: "03"
      }
    ];
  });


  // Mobile View Navigation state (Menu list vs active option details screen)
  const [mobileScreen, setMobileScreen] = useState<"menu" | "details">("menu");

  // Facebook Style status feed state
  const [likedStyles, setLikedStyles] = useState<string[]>(() => loadState("sweater_likedStyles", ["s1"]));
  const [styleComments, setStyleComments] = useState<Record<string, Array<{id: string, text: string, sender: string, date: string}>>>(() => loadState("sweater_styleComments", {
    "s1": [
      { id: "1", text: "এই ডিজাইনের ফিনিশিং মেটেরিয়াল কোয়ালিটি অত্যন্ত চমৎকার! 👍", sender: "Supervisor Karim", date: "May 29, 2026" },
      { id: "2", text: "Neck and Shoulder alignment is highly precise.", sender: "QC Inspector", date: "May 29, 2026" }
    ]
  }));
  const [activeCommentForStyle, setActiveCommentForStyle] = useState<string | null>(null);
  const [commentTexts, setCommentTexts] = useState<Record<string, string>>({});

  // Facebook Style problem feed state
  const [likedProblems, setLikedProblems] = useState<string[]>(() => loadState("sweater_likedProblems", []));
  const [problemComments, setProblemComments] = useState<Record<string, Array<{id: string, text: string, sender: string, date: string, avatarUrl?: string}>>>(() => loadState("sweater_problemComments", {
    "p1": [
      { id: "pc1", text: "Maintenance team notified. Technician is resolving Line 3 machine issue now.", sender: "Admin Rashed", date: "May 30, 2026" }
    ]
  }));
  const [activeCommentForProblem, setActiveCommentForProblem] = useState<string | null>(null);
  const [problemCommentTexts, setProblemCommentTexts] = useState<Record<string, string>>({});

  // Problem Composer State
  const [composerText, setComposerText] = useState("");
  const [composerCategory, setComposerCategory] = useState<"Machine Breakdown" | "Yarn Shortage" | "Electric Issue" | "Operator Absent" | "Other">("Other");
  const [composerImage, setComposerImage] = useState("");

  // User Profile state
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => loadState<UserProfile | null>("sweater_profile", null));
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Profile forms editable fields state
  const [editName, setEditName] = useState("");
  const [editFactory, setEditFactory] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [editCard, setEditCard] = useState("");
  const [editLine, setEditLine] = useState("");
  const [editAvatar, setEditAvatar] = useState("");

  // Init profile editable fields
  useEffect(() => {
    if (userProfile) {
      setEditName(userProfile.name);
      setEditFactory(userProfile.factoryName);
      setEditMobile(userProfile.mobileNumber);
      setEditCard(userProfile.cardNumber);
      setEditLine(userProfile.lineNumber);
      setEditAvatar(userProfile.avatarUrl);
    }
  }, [userProfile]);

  // Helper to persist collection changes securely
  const persistCollection = async (colName: string, dataArray: any[]) => {
    const serialized = JSON.stringify(dataArray);
    if (lastSyncedStateRef.current[colName] === serialized) {
      // Data is identical to the cloud cache state, skip writing to avoid quota usage!
      return;
    }
    // Update reference cache immediately to block parallel duplicate invocations
    lastSyncedStateRef.current[colName] = serialized;

    try {
      await fetch(`/api/db/${colName}/save-all`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: serialized
      });
    } catch (err) {
      console.warn(`Post update warning for ${colName}:`, err);
    }
  };

  // Hydrate all collections from Live Firestore on startup
  useEffect(() => {
    const syncCollectionsFromFirestoreOnBoot = async () => {
      const collectionsToSync = [
        { name: "styles", setter: setStyles, defaultVal: initialStyles },
        { name: "lewardNotes", setter: setLewardNotes, defaultVal: initialLewardNotes },
        { name: "lewardWorkers", setter: setLewardWorkers, defaultVal: [] },
        { name: "lewardWorkRecords", setter: setLewardWorkRecords, defaultVal: [] },
        { name: "completeNotes", setter: setCompleteNotes, defaultVal: initialCompleteNotes },
        { name: "problems", setter: setProblems, defaultVal: initialProblemReports },
        { name: "qiLogs", setter: setQiLogs, defaultVal: initialQILogs },
        { name: "workers", setter: setWorkers, defaultVal: initialWorkers },
        { name: "productionHours", setter: setProductionHours, defaultVal: initialProductionHours },
        { name: "vipNotes", setter: setVipNotes, defaultVal: initialVipNotes },
        { name: "handovers", setter: setHandovers, defaultVal: initialSupervisorHandovers },
        { name: "salarySlips", setter: setSalarySlips, defaultVal: salarySlips },
        { name: "timesheetConfigs", setter: setTimesheetConfigs, defaultVal: timesheetConfigs },
        { name: "timesheetGrids", setter: setTimesheetGrids, defaultVal: timesheetGrids },
        { name: "manpowerReports", setter: setManpowerReports, defaultVal: manpowerReports },
        { name: "sponsoredAds", setter: setSponsoredAds, defaultVal: initialSponsoredAds }
      ];

      for (const col of collectionsToSync) {
        try {
          const res = await fetch(`/api/db/${col.name}`);
          if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data) && data.length > 0) {
              col.setter(data);
              // Store matched loaded baseline to prevent startup auto-save loop
              lastSyncedStateRef.current[col.name] = JSON.stringify(data);
            } else if (col.defaultVal && col.defaultVal.length > 0) {
              col.setter(col.defaultVal);
              // Store baseline default value BEFORE we post seed to prevent write-loop
              lastSyncedStateRef.current[col.name] = JSON.stringify(col.defaultVal);

              // If live DB is empty on first load, seed cloud container to secure them
              await fetch(`/api/db/${col.name}/seed`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(col.defaultVal)
              });
            }
          }
        } catch (e) {
          console.warn(`Boot hydration warning for ${col.name}:`, e);
        }
      }
    };

    // Also load userProfile from cloud store if available
    const syncUserProfile = async () => {
      try {
        const localCachedUser = localStorage.getItem("sweater_profile");
        if (!localCachedUser) {
          // New device or fresh install, show SignUp
          setUserProfile(null);
          return;
        }

        const parsedLocal = JSON.parse(localCachedUser);
        if (!parsedLocal || !parsedLocal.mobileNumber) {
          setUserProfile(null);
          return;
        }

        // Set local cached user immediately for instantaneous UI loading
        setUserProfile(parsedLocal);

        const res = await fetch("/api/db/userProfiles");
        if (res.ok) {
          const profiles = await res.json();
          if (profiles && Array.isArray(profiles) && profiles.length > 0) {
            // Find current user's actual profile from Firestore
            const matched = profiles.find(
              (p: any) => p.id === parsedLocal.id || p.mobileNumber === parsedLocal.mobileNumber
            );
            if (matched) {
              setUserProfile(matched);
              localStorage.setItem("sweater_profile", JSON.stringify(matched));
              lastSyncedStateRef.current["userProfiles"] = JSON.stringify([matched]);
            }
          }
        }
      } catch (e) {
        console.warn("Profile restore warning:", e);
      }
    };

    const runSync = async () => {
      await syncCollectionsFromFirestoreOnBoot();
      await syncUserProfile();
      setIsHydrated(true);
    };
    runSync();
  }, []);

  // Auto-persistence Effects
  useEffect(() => {
    localStorage.setItem("sweater_styles", JSON.stringify(styles));
    if (isHydrated) {
      persistCollection("styles", styles);
    }
  }, [styles, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_lewardNotes", JSON.stringify(lewardNotes));
    if (isHydrated) {
      persistCollection("lewardNotes", lewardNotes);
    }
  }, [lewardNotes, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_lewardWorkers", JSON.stringify(lewardWorkers));
    if (isHydrated) {
      persistCollection("lewardWorkers", lewardWorkers);
    }
  }, [lewardWorkers, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_lewardWorkRecords", JSON.stringify(lewardWorkRecords));
    if (isHydrated) {
      persistCollection("lewardWorkRecords", lewardWorkRecords);
    }
  }, [lewardWorkRecords, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_completeNotes", JSON.stringify(completeNotes));
    if (isHydrated) {
      persistCollection("completeNotes", completeNotes);
    }
  }, [completeNotes, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_problems", JSON.stringify(problems));
    if (isHydrated) {
      persistCollection("problems", problems);
    }
  }, [problems, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_qiLogs", JSON.stringify(qiLogs));
    if (isHydrated) {
      persistCollection("qiLogs", qiLogs);
    }
  }, [qiLogs, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_workers", JSON.stringify(workers));
    if (isHydrated) {
      persistCollection("workers", workers);
    }
  }, [workers, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_productionHours", JSON.stringify(productionHours));
    if (isHydrated) {
      persistCollection("productionHours", productionHours);
    }
  }, [productionHours, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_vipNotes", JSON.stringify(vipNotes));
    if (isHydrated) {
      persistCollection("vipNotes", vipNotes);
    }
  }, [vipNotes, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_handovers", JSON.stringify(handovers));
    if (isHydrated) {
      persistCollection("handovers", handovers);
    }
  }, [handovers, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_salarySlips", JSON.stringify(salarySlips));
    if (isHydrated) {
      persistCollection("salarySlips", salarySlips);
    }
  }, [salarySlips, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_timesheetConfig", JSON.stringify(timesheetConfigs));
    if (isHydrated) {
      persistCollection("timesheetConfigs", timesheetConfigs);
    }
  }, [timesheetConfigs, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_timesheetGridData", JSON.stringify(timesheetGrids));
    if (isHydrated) {
      persistCollection("timesheetGrids", timesheetGrids);
    }
  }, [timesheetGrids, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_manpowerReports", JSON.stringify(manpowerReports));
    if (isHydrated) {
      persistCollection("manpowerReports", manpowerReports);
    }
  }, [manpowerReports, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_sponsoredAds", JSON.stringify(sponsoredAds));
    if (isHydrated) {
      persistCollection("sponsoredAds", sponsoredAds);
    }
  }, [sponsoredAds, isHydrated]);

  useEffect(() => {
    localStorage.setItem("sweater_likedStyles", JSON.stringify(likedStyles));
  }, [likedStyles]);

  useEffect(() => {
    localStorage.setItem("sweater_styleComments", JSON.stringify(styleComments));
  }, [styleComments]);

  useEffect(() => {
    localStorage.setItem("sweater_likedProblems", JSON.stringify(likedProblems));
  }, [likedProblems]);

  useEffect(() => {
    localStorage.setItem("sweater_problemComments", JSON.stringify(problemComments));
  }, [problemComments]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem("sweater_profile", JSON.stringify(userProfile));
      if (isHydrated) {
        fetch("/api/db/userProfiles/save-one", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userProfile)
        }).catch(err => console.warn("Error saving userProfile:", err));
      }
    } else {
      localStorage.removeItem("sweater_profile");
    }
  }, [userProfile, isHydrated]);

  // Shared chat synchronization with backend
  useEffect(() => {
    const syncChats = async () => {
      try {
        const res = await fetch("/api/chats");
        if (res.ok) {
          const data = await res.json();
          const mapped = data.map((m: any) => ({
            ...m,
            isMe: userProfile ? (m.senderId === userProfile.id || m.mobileNumber === userProfile.mobileNumber) : false
          }));
          // Sort chronologically (oldest first, newest at the bottom)
          mapped.sort((a: any, b: any) => (a.createdAt || 0) - (b.createdAt || 0));
          setChats(mapped);
        }
      } catch (e) {
        console.warn("Failed to load backend chats:", e);
      }
    };

    syncChats();
    const interval = setInterval(syncChats, 2000);
    return () => clearInterval(interval);
  }, [userProfile]);

  // Log Out confirmation dialog state
  const [showLogOutModal, setShowLogOutModal] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  // Quick Stats Counter
  const totalStyleCount = styles.length;
  const activeProblemsCount = problems.filter((p) => p.status === "Pending").length;
  const totalRosterCount = workers.length;

  // 12 Navigation Items layout maps
  const dashboardItems = [
    { id: "style", title: "Style", titleBn: "ডিজাইন", icon: <Shirt size={20} /> },
    { id: "leward_note", title: "Daily Work Note", titleBn: "দৈনিক কাজের নোট", icon: <Layers size={20} /> },
    { id: "complete_note", title: "Fixed Salary", titleBn: "ফিক্সড স্যালারি", icon: <Package size={20} /> },
    { id: "chat", title: "Chat", titleBn: "আলোচনা", icon: <MessageSquare size={20} /> },
    { id: "problem", title: "Job Age", titleBn: "চাকরির বয়স", icon: <CalendarDays size={20} /> },
    { id: "qi", title: "QI", titleBn: "কিউআই", icon: <ShieldCheck size={20} /> },
    { id: "calc", title: "Salary Calculation", titleBn: "বেতন হিসাব", icon: <Calculator size={20} /> },
    { id: "salary", title: "Salary", titleBn: "বেতন", icon: <Banknote size={20} /> },
    { id: "manpower", title: "Manpower", titleBn: "জনশক্তি", icon: <Users size={20} /> },
    { id: "production", title: "Production Report", titleBn: "উৎপাদন রিপোর্ট", icon: <TrendingUp size={20} /> },
    { id: "vip_notes", title: "VIP Notes", titleBn: "নোট", icon: <Bookmark size={20} /> },
    { id: "supervisor", title: "Supervisor", titleBn: "সুপারভাইজার", icon: <UserCheck size={20} /> },
  ];

  // Act on Menu selection
  const handleSelectMenuItem = (id: string) => {
    const restrictedItems = ["salary", "manpower", "production", "supervisor", "vip_notes"];
    if (restrictedItems.includes(id) && !isAdmin) {
      setPendingSelectionItem(id);
      setShowAdminPasswordModal(true);
      setAdminPasswordInput("");
      setAdminPasswordError("");
    } else {
      setActiveItem(id);
      setMobileScreen("details");
    }
  };

  // Status Feed interactive operations
  const handleAddFeedComment = (styleId: string) => {
    const text = commentTexts[styleId]?.trim();
    if (!text) return;
    
    const newComment = {
      id: "comm-" + Date.now(),
      text: text,
      sender: userProfile ? userProfile.name : "Supervisor Rashed",
      avatarUrl: userProfile ? userProfile.avatarUrl : "",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setStyleComments(prev => ({
      ...prev,
      [styleId]: [...(prev[styleId] || []), newComment]
    }));

    setCommentTexts(prev => ({
      ...prev,
      [styleId]: ""
    }));
  };

  const handleToggleLikeStyle = (styleId: string) => {
    setLikedStyles(prev => {
      if (prev.includes(styleId)) {
        return prev.filter(id => id !== styleId);
      } else {
        return [...prev, styleId];
      }
    });
  };

  const handleDeleteStyleFeed = (styleId: string) => {
    if (!isAdmin) {
      alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
      return;
    }
    setStyles(prev => prev.filter(st => st.id !== styleId));
  };

  const handleToggleLikeProblem = (id: string) => {
    setLikedProblems(prev => prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]);
  };

  const handleDeleteProblemFeed = (id: string) => {
    if (!isAdmin) {
      alert("ডিলিট করার জন্য এডমিন মোড সক্রিয় করুন! (পাসওয়ার্ড: 6699)");
      return;
    }
    setProblems(prev => prev.filter(p => p.id !== id));
  };

  const handleAddProblemComment = (problemId: string) => {
    const text = problemCommentTexts[problemId]?.trim();
    if (!text) return;
    
    const newComment = {
      id: "pc-" + Date.now(),
      text,
      sender: userProfile ? userProfile.name : "Employee (Self)",
      avatarUrl: userProfile ? userProfile.avatarUrl : "",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setProblemComments(prev => ({
      ...prev,
      [problemId]: [...(prev[problemId] || []), newComment]
    }));

    setProblemCommentTexts(prev => ({
      ...prev,
      [problemId]: ""
    }));
  };

  const handlePostProblemFromComposer = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!composerText.trim()) return;

    const catMapBn = {
      "Machine Breakdown": "মেশিন বিকল",
      "Yarn Shortage": "সুতার অভাব",
      "Electric Issue": "বৈদ্যুতিক সমস্যা",
      "Operator Absent": "অপারেটর অনুপস্থিত",
      "Other": "অন্যান্য"
    };

    const newProb: ProblemReport = {
      id: "p-" + Date.now(),
      category: composerCategory,
      categoryBn: catMapBn[composerCategory] || "অন্যান্য",
      desc: composerText.trim(),
      status: "Pending",
      reportedBy: userProfile ? userProfile.name : "Self Profile",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      imageUrl: composerImage || undefined
    };

    setProblems([newProb, ...problems]);
    setComposerText("");
    setComposerCategory("Other");
    setComposerImage("");
  };

  // Reset/Restart session 
  const handleConfirmLogOutAction = () => {
    setIsLoggedOut(true);
    setShowLogOutModal(false);
    
    // Smooth reset the states to default
    setTimeout(() => {
      // Clear persistent entries
      const keys = [
        "sweater_styles",
        "sweater_lewardNotes",
        "sweater_lewardWorkers",
        "sweater_lewardWorkRecords",
        "sweater_completeNotes",
        "sweater_chats",
        "sweater_problems",
        "sweater_qiLogs",
        "sweater_workers",
        "sweater_productionHours",
        "sweater_vipNotes",
        "sweater_handovers",
        "sweater_salarySlips",
        "sweater_likedStyles",
        "sweater_styleComments",
      ];
      keys.forEach((key) => {
        try {
          localStorage.removeItem(key);
        } catch (e) {
          console.warn("Could not remove key", key, e);
        }
      });

      setStyles(initialStyles);
      setLewardNotes(initialLewardNotes);
      setLewardWorkers([]);
      setLewardWorkRecords([]);
      setCompleteNotes(initialCompleteNotes);
      setChats(initialChatMessages);
      setProblems(initialProblemReports);
      setQiLogs(initialQILogs);
      setWorkers(initialWorkers);
      setProductionHours(initialProductionHours);
      setVipNotes(initialVipNotes);
      setHandovers(initialSupervisorHandovers);
      
      // Salary slips fallback
      setSalarySlips([
        {
          id: "sal-1",
          workerName: "Md. Rashedul Islam",
          cardNo: "OP-441",
          pieceCount: 320,
          ratePerPiece: 14.5,
          totalSalary: 4640,
          date: "2026-05-29",
        },
        {
          id: "sal-2",
          workerName: "Jasmine Akhter",
          cardNo: "OP-332",
          pieceCount: 410,
          ratePerPiece: 15.0,
          totalSalary: 6150,
          date: "2026-05-28",
        }
      ]);
      setLikedStyles(["s1"]);
      setStyleComments({
        "s1": [
          { id: "1", text: "এই ডিজাইনের ফিনিশিং মেটেরিয়াল কোয়ালিটি অত্যন্ত চমৎকার! 👍", sender: "Supervisor Karim", date: "May 29, 2026" },
          { id: "2", text: "Neck and Shoulder alignment is highly precise.", sender: "QC Inspector", date: "May 29, 2026" }
        ]
      });

      setActiveItem("style");
      setMobileScreen("menu");
      setIsLoggedOut(false);
    }, 1500);
  };

  if (!userProfile) {
    return <SignUp onSignUpComplete={(profile) => setUserProfile(profile)} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 md:bg-radial md:from-slate-800 md:to-slate-950 text-slate-800 flex flex-col font-sans relative antialiased md:py-4 md:px-2 justify-center items-center">
      
      {/* 
        Unified Mobile Container Style.
        Scales cleanly to mobile size & nests an elegant frame on desktop screens.
      */}
      <div className="w-full max-w-md md:h-[840px] md:rounded-[44px] bg-[#F4F6F9] text-slate-800 flex flex-col relative md:shadow-2xl md:border-8 md:border-slate-800/90 overflow-hidden shrink-0 min-h-screen md:min-h-0">
        
        {/* iPhone speaker cutout bar at the very top (Only visible on centered desktop view) */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5.5 bg-slate-900 rounded-b-xl z-50 flex items-center justify-center gap-1">
          <span className="w-8 h-1 bg-slate-800 rounded-full" />
          <span className="w-2 h-2 bg-indigo-950 rounded-full border border-slate-800" />
        </div>

        {/* Factory App Header Banner */}
        <header className="bg-white border-b border-slate-200/80 px-4.5 py-3 pt-4 flex items-center justify-between shrink-0 shadow-xs z-30">
          <div className="flex items-center gap-2.5">
            {/* Bangladesh flag styled rounded logo avatar */}
            <div className="relative w-9 h-9 bg-emerald-655 text-white rounded-xl flex items-center justify-center shadow-md shrink-0 overflow-hidden">
              <div className="absolute w-4 h-4 bg-red-600 rounded-full" />
              <Cpu size={14} className="text-white relative z-10 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-black text-sm tracking-tight text-slate-900">Sweater</span>
                <span className="font-black text-sm tracking-tight text-blue-600 font-sans">Note</span>
                <span className="text-[8px] font-mono bg-blue-50 text-blue-600 px-1 py-0.2 rounded font-bold border border-blue-100">PRO</span>
              </div>
              <p className="text-[9.5px] font-bold text-slate-400">স্মার্ট সোয়েটার উৎপাদন ট্র্যাকিং</p>
            </div>
          </div>

          {/* Active User Badge & Admin Mode */}
          <div className="flex items-center gap-2 shrink-0">
            {isAdmin ? (
              <button
                type="button"
                onClick={() => {
                  setIsAdmin(false);
                  sessionStorage.removeItem("is_admin_sweater");
                  const restrictedItems = ["salary", "manpower", "production", "supervisor", "vip_notes"];
                  if (restrictedItems.includes(activeItem)) {
                    setActiveItem("style");
                    setMobileScreen("menu");
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-black rounded-xl border border-rose-200/60 shadow-3xs transition-all active:scale-95 cursor-pointer text-[10.5px]"
                title="লগআউট এডমিন মোড"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping shrink-0" />
                <span>এডমিন 🔓</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPendingSelectionItem(null);
                  setShowAdminPasswordModal(true);
                  setAdminPasswordInput("");
                  setAdminPasswordError("");
                }}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100/90 text-slate-600 font-extrabold rounded-xl border border-slate-200/80 shadow-3xs transition-all active:scale-95 cursor-pointer text-[10.5px]"
                title="এডমিন মোড চালু করুন"
              >
                <span>এডমিন 🔒</span>
              </button>
            )}

            {userProfile && (
              <button
                type="button"
                onClick={() => setShowProfileModal(true)}
                className="flex items-center gap-1.5 text-left bg-slate-50 hover:bg-slate-100/80 p-0.5 pr-2.5 rounded-full border border-slate-200/80 transition-all outline-none shadow-3xs"
                title="View Digital ID Card"
                id="header-profile-btn"
              >
                <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 border border-slate-250 shadow-3xs">
                  <img
                    src={userProfile.avatarUrl}
                    alt={userProfile.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="leading-none max-w-[70px]">
                  <span className="font-black text-[9px] text-[#1e1b4b] truncate block">
                    {userProfile.name.split(" ")[0]}
                  </span>
                  <span className="text-[7.5px] text-blue-600 font-mono font-bold leading-none block mt-0.5">
                    {userProfile.lineNumber}
                  </span>
                </div>
              </button>
            )}
          </div>
        </header>

        {/* Main dynamic workspace navigation body section */}
        <div className="flex-1 overflow-y-auto p-4 pb-12 custom-scrollbar relative">
          
          {isLoggedOut && (
            <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs z-50 flex flex-col items-center justify-center text-white space-y-3.5 px-6 text-center animate-fade-in">
              <RefreshCw size={36} className="animate-spin text-blue-400" />
              <h4 className="font-extrabold text-sm">Resetting App Logs / মেমরি রিলোড হচ্ছে...</h4>
              <p className="text-[11px] text-slate-400 font-medium font-sans">নিরাপদে কারখানার কাজ ও ডিফল্ট ডাটা মেমরি রিলোড করা হচ্ছে।</p>
            </div>
          )}

          {mobileScreen === "menu" ? (
            <div className="space-y-4 animate-fade-in">

              {/* Grid Header and Helper info */}
              <div className="flex items-center justify-between px-1">
                <span className="text-[10.5px] font-black text-slate-500 uppercase tracking-widest">
                  MODULE INDEX / সাব-মেনু সূচী
                </span>
                <span className="text-[9px] font-bold bg-slate-200 text-slate-650 px-2 py-0.5 rounded-full border border-slate-350/10">
                  12 Active Blocks
                </span>
              </div>

              {/* 12 Grid list inside mobile application */}
              <div className="grid grid-cols-3 gap-2.5 pb-2">
                {dashboardItems.map((item, index) => (
                  <DashboardItem
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    titleBn={item.titleBn}
                    icon={item.icon}
                    isActive={activeItem === item.id}
                    onSelect={() => handleSelectMenuItem(item.id)}
                    index={index}
                  />
                ))}
              </div>

              {/* High-visibility prominent Admin Unlock card/banner when inactive */}
              {!isAdmin && (
                <div 
                  onClick={() => {
                    setPendingSelectionItem(null);
                    setShowAdminPasswordModal(true);
                    setAdminPasswordInput("");
                    setAdminPasswordError("");
                  }}
                  className="bg-gradient-to-r from-indigo-50 to-indigo-100/50 hover:from-indigo-100 hover:to-indigo-150/50 border border-indigo-200/80 rounded-[24px] p-4 flex items-center justify-between text-left transition-all active:scale-99 cursor-pointer group shadow-xs animate-fade-in"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center shrink-0">
                      <Shield size={18} className="text-indigo-600 animate-pulse" />
                    </div>
                    <div>
                      <h5 className="font-extrabold text-[12.5px] text-indigo-950">এডমিন মোড সক্রিয় করুন 🔒</h5>
                      <p className="text-[10px] text-indigo-650/80 font-bold mt-0.5">বেতন, জনশক্তি ও লক করা রিপোর্টগুলো দেখতে এখানে চাপ দিন</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-indigo-100 bg-indigo-600 group-hover:bg-indigo-700 px-3 py-1.5 rounded-xl border border-indigo-500 transition-colors shrink-0">
                    চালু করুন
                  </span>
                </div>
              )}

                     {/* Facebook-style Problem Center */}
              <div className="pt-4 border-t border-slate-200 space-y-4">

                {/* Status Composer block: "What's on your problem?" */}
                <div className="bg-white border border-slate-150 rounded-[24px] p-4.5 shadow-xs space-y-4">
                  <div className="flex items-center gap-3">
                    {/* Poster Avatar picture */}
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200/80 shrink-0 bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                      {userProfile?.avatarUrl ? (
                        <img 
                          src={userProfile.avatarUrl} 
                          alt="Profile Avatar" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span>M</span>
                      )}
                    </div>
                    
                    {/* Input field representing "What's on your problem?" */}
                    <form onSubmit={handlePostProblemFromComposer} className="flex-1 flex gap-2">
                      <input 
                        type="text" 
                        required
                        placeholder="What's on your problem? / সমস্যাটি লিখুন..."
                        value={composerText}
                        onChange={(e) => setComposerText(e.target.value)}
                        className="flex-1 bg-[#f0f2f5] hover:bg-[#e4e6eb] focus:bg-white text-slate-800 rounded-full px-5 py-2.5 outline-none text-xs transition-colors border border-transparent focus:border-[#1877f2] font-semibold cursor-text placeholder-slate-500"
                      />
                      
                      {/* Hidden input file tag */}
                      <input
                        id="problem-composer-file-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setComposerImage(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />

                      {/* Photo upload button */}
                      <button 
                        type="button"
                        onClick={() => document.getElementById("problem-composer-file-input")?.click()}
                        className="p-2 text-[#45bd62] hover:bg-slate-100 rounded-full transition-colors shrink-0"
                        title="Upload Photo option"
                      >
                        <Image size={24} />
                      </button>
                    </form>
                  </div>

                  {/* Image preview box */}
                  {composerImage && (
                    <div className="relative mt-2 rounded-xl overflow-hidden border border-slate-200">
                      <img src={composerImage} alt="Attachment Preview" className="max-h-48 w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setComposerImage("")}
                        className="absolute top-2 right-2 bg-rose-600 hover:bg-rose-700 text-white rounded-full p-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                        title="Remove Image"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  )}

                  {/* Dropdown selectors and custom posting tools inside composer box */}
                  {(composerText.trim().length > 0 || composerImage) && (
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 animate-fade-in">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase">Category:</span>
                        <select 
                          value={composerCategory}
                          onChange={(e) => setComposerCategory(e.target.value as any)}
                          className="text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:border-blue-500 outline-none font-bold text-slate-700"
                        >
                          <option value="Machine Breakdown">Machine Breakdown (মেশিন বিকল)</option>
                          <option value="Yarn Shortage">Yarn Shortage (সুতার অভাব)</option>
                          <option value="Electric Issue">Electric Issue (বৈদ্যুতিক সমস্যা)</option>
                          <option value="Operator Absent">Operator Absent (অপারেটর অনুপস্থিত)</option>
                          <option value="Other">Other (অন্যান্য)</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => handlePostProblemFromComposer()}
                        className="bg-[#1877f2] hover:bg-[#1565c0] text-white font-extrabold text-[11px] px-5 py-2 rounded-full transition-all shadow-sm uppercase tracking-wider"
                      >
                        Post Problem
                      </button>
                    </div>
                  )}
                </div>

                {/* PROBLEMS DYNAMIC FEED */}
                <div className="space-y-4.5">
                  {problems.length === 0 ? (
                    <div className="bg-white rounded-[24px] p-6 text-center border border-slate-150 shadow-xs">
                      <p className="text-xs font-bold text-slate-400">No active problems reported in factory feed.</p>
                    </div>
                  ) : (
                    problems.map((p) => {
                      const isLiked = likedProblems.includes(p.id);
                      const commentsList = problemComments[p.id] || [];
                      const hasCommentsOpen = activeCommentForProblem === p.id;
                      
                      // Assign color tags to categories for modern visuals
                      const categoryColors: Record<string, string> = {
                        "Machine Breakdown": "bg-rose-50 border-rose-150 text-rose-600",
                        "Yarn Shortage": "bg-amber-50 border-amber-150 text-amber-600",
                        "Electric Issue": "bg-yellow-50 border-yellow-150 text-yellow-600",
                        "Operator Absent": "bg-purple-50 border-purple-150 text-purple-600",
                        "Other": "bg-slate-50 border-slate-200 text-slate-650"
                      };

                      return (
                        <div 
                          key={p.id} 
                          className="bg-white border border-slate-150 rounded-[28px] p-4.5 space-y-4 shadow-xs"
                        >
                          {/* Post Header: Profile Pic, Sender, Timestamp, Globe design */}
                          <div className="flex items-center justify-between pb-1">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shrink-0 bg-[#eef2f6] flex items-center justify-center font-black text-indigo-700 text-xs shadow-3xs uppercase">
                                {p.reportedBy.charAt(0)}
                              </div>
                              <div>
                                <h4 className="font-extrabold text-slate-800 text-xs leading-none">
                                  {p.reportedBy}
                                </h4>
                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold mt-1">
                                  <span>{p.timestamp || "Just now"}</span>
                                  <span>•</span>
                                  <Globe size={11} className="text-slate-400" />
                                </div>
                              </div>
                            </div>

                            {/* Status and Deletion */}
                            <div className="flex items-center gap-2">
                              <span className={`text-[9.5px] font-black px-2.5 py-1 rounded-full uppercase ${
                                p.status === "Pending" ? "bg-red-50 text-red-600 border border-red-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              }`}>
                                {p.status}
                              </span>

                              <button
                                onClick={() => handleDeleteProblemFeed(p.id)}
                                className="p-1 px-[7px] text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent"
                                title="Delete Problem Log"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>

                          {/* Post Body containing the reported Problem */}
                          <div className="space-y-2.5">
                            <p className="text-slate-800 font-semibold text-xs leading-relaxed font-sans text-left">
                              {p.desc}
                            </p>

                            {p.imageUrl && (
                              <div className="mt-2 rounded-2xl overflow-hidden border border-slate-150 max-h-72 bg-slate-50 flex items-center justify-center">
                                <img 
                                  src={p.imageUrl} 
                                  alt="Problem Visual Attachment" 
                                  className="w-full h-auto max-h-72 object-cover" 
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            )}
                            
                            <div className="flex items-center gap-1.5 justify-start">
                              <span className={`text-[10px] font-black border uppercase px-2.5 py-0.5 rounded-md ${categoryColors[p.category] || categoryColors["Other"]}`}>
                                {p.category}
                              </span>
                              {p.categoryBn && (
                                <span className="text-[9.5px] font-bold text-slate-400">
                                  ({p.categoryBn})
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Post Action Bar: Like/React, Comment, Resolve toggles */}
                          <div className="flex items-center justify-between border-t border-b border-slate-100/80 py-2.5 text-slate-500 text-xs select-none">
                            <button
                              onClick={() => handleToggleLikeProblem(p.id)}
                              className={`flex-1 flex justify-center items-center gap-1.5 font-bold hover:bg-slate-50 py-1.5 rounded-lg transition-colors ${
                                isLiked ? "text-[#1877f2]" : "text-slate-550"
                              }`}
                            >
                              <ThumbsUp size={14} className={isLiked ? "fill-current" : ""} />
                              <span>Agree ({isLiked ? 1 : 0})</span>
                            </button>

                            <button
                              onClick={() => setActiveCommentForProblem(hasCommentsOpen ? null : p.id)}
                              className={`flex-1 flex justify-center items-center gap-1.5 font-bold hover:bg-slate-50 py-1.5 rounded-lg transition-colors ${
                                hasCommentsOpen ? "text-[#1877f2]" : "text-slate-550"
                              }`}
                            >
                              <MessageSquare size={14} />
                              <span>Discuss ({commentsList.length})</span>
                            </button>

                            <button
                              onClick={() => {
                                setProblems(prev => prev.map(item => item.id === p.id ? { ...item, status: item.status === "Pending" ? "Resolved" : "Pending" } : item));
                              }}
                              className={`flex-1 flex justify-center items-center gap-1.5 font-bold hover:bg-slate-50 py-1.5 rounded-lg transition-colors ${
                                p.status === "Resolved" ? "text-emerald-600" : "text-slate-550"
                              }`}
                            >
                              <CheckCircle size={14} />
                              <span>{p.status === "Pending" ? "Mark Solved" : "Re-open"}</span>
                            </button>
                          </div>

                          {/* Feed Comments / Discussions block */}
                          {hasCommentsOpen && (
                            <div className="bg-slate-50/80 rounded-2xl p-3.5 space-y-3.5 border border-slate-150/40 animate-fade-in text-xs">
                              <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                                {commentsList.length === 0 ? (
                                  <p className="text-slate-400 text-center text-[11px] py-2">No comments published yet. Start the discussion!</p>
                                ) : (
                                  commentsList.map((comm) => (
                                    <div key={comm.id} className="bg-white rounded-xl p-2.5 shadow-3xs border border-slate-150/30 flex gap-2.5 items-start">
                                      <div className="w-6.5 h-6.5 rounded-full overflow-hidden shrink-0 bg-slate-100 border border-slate-200 flex items-center justify-center font-extrabold text-[#1e1b4b] text-[9px] uppercase">
                                        {comm.sender.charAt(0)}
                                      </div>
                                      <div className="flex-1 min-w-0 text-left">
                                        <div className="flex justify-between items-center mb-0.5">
                                          <span className="font-extrabold text-[#1ea7f2] text-[10.5px] truncate">{comm.sender}</span>
                                          <span className="text-[9px] text-slate-400 font-bold shrink-0">{comm.date}</span>
                                        </div>
                                        <p className="text-slate-700 font-medium leading-relaxed text-[11px] mt-0.5">{comm.text}</p>
                                      </div>
                                    </div>
                                  ))
                                )}
                              </div>

                              {/* Write comment input drawer */}
                              <div className="flex gap-2 pt-1.5 border-t border-slate-200/50">
                                <input
                                  type="text"
                                  placeholder="Write a comment..."
                                  value={problemCommentTexts[p.id] || ""}
                                  onChange={(e) => setProblemCommentTexts({ ...problemCommentTexts, [p.id]: e.target.value })}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      handleAddProblemComment(p.id);
                                    }
                                  }}
                                  className="flex-1 text-xs px-3.5 py-2 bg-white rounded-xl border border-slate-205 outline-none focus:border-[#1877f2] focus:ring-1 focus:ring-blue-100 font-medium"
                                />
                                <button
                                  onClick={() => handleAddProblemComment(p.id)}
                                  className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] px-4 py-2 rounded-xl transition-all shadow-xs"
                                >
                                  Comment
                                </button>
                              </div>
                            </div>
                          )}

                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>
          ) : (
            <div className="space-y-3.5 animate-fade-in-up pb-8">
              
              {/* Sticky-like Navigation Header bar inside mobile screen */}
              <div className="flex items-center justify-between pb-1 select-none">
                <button
                  onClick={() => setMobileScreen("menu")}
                  className="text-[11px] text-blue-650 hover:text-blue-700 font-extrabold bg-white hover:bg-slate-50 px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-slate-200 hover:border-slate-300 shadow-sm active:scale-95 transition-all"
                >
                  ← Back to Menu (মেনু)
                </button>

                <div className="text-right">
                  <span className="text-[9px] font-black text-slate-400 block tracking-widest uppercase">ACTIVE SLOT</span>
                  <span className="text-[11px] font-black text-indigo-750">
                    {dashboardItems.find((i) => i.id === activeItem)?.title} • {dashboardItems.find((i) => i.id === activeItem)?.titleBn}
                  </span>
                </div>
              </div>

              {/* Sub-menu dynamic detail screens list wrapper */}
              <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-md">
                <DetailScreens
                  isAdmin={isAdmin}
                  activeId={activeItem}
                  userProfile={userProfile}
                  setUserProfile={setUserProfile}
                  styles={styles}
                  setStyles={setStyles}
                  lewardNotes={lewardNotes}
                  setLewardNotes={setLewardNotes}
                  lewardWorkers={lewardWorkers}
                  setLewardWorkers={setLewardWorkers}
                  lewardWorkRecords={lewardWorkRecords}
                  setLewardWorkRecords={setLewardWorkRecords}
                  completeNotes={completeNotes}
                  setCompleteNotes={setCompleteNotes}
                  chats={chats}
                  setChats={setChats}
                  problems={problems}
                  setProblems={setProblems}
                  qiLogs={qiLogs}
                  setQiLogs={setQiLogs}
                  workers={workers}
                  setWorkers={setWorkers}
                  productionHours={productionHours}
                  setProductionHours={setProductionHours}
                  vipNotes={vipNotes}
                  setVipNotes={setVipNotes}
                  handovers={handovers}
                  setHandovers={setHandovers}
                  salarySlips={salarySlips}
                  setSalarySlips={setSalarySlips}
                  timesheetConfigs={timesheetConfigs}
                  setTimesheetConfigs={setTimesheetConfigs}
                  timesheetGrids={timesheetGrids}
                  setTimesheetGrids={setTimesheetGrids}
                  manpowerReports={manpowerReports}
                  setManpowerReports={setManpowerReports}
                  sponsoredAds={sponsoredAds}
                  setSponsoredAds={setSponsoredAds}
                />
              </div>

              {/* Direct menu jump back list item helper bar */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => setMobileScreen("menu")}
                  className="text-[11px] font-black text-slate-400 hover:text-slate-650 bg-slate-200/50 hover:bg-slate-200 px-4 py-2 rounded-xl transition-all"
                >
                  ← Close workspace (মেনু ফিরে যান)
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* Admin Passcode Modal (পাসওয়ার্ড: 6699) */}
      {showAdminPasswordModal && (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div 
            className="bg-slate-900 border border-slate-800 rounded-[32px] p-6 max-w-xs w-full text-center relative animate-scale-in text-white shadow-2xl"
          >
            {/* Beautiful visible and accessible input field */}
            <input
              ref={adminInputRef}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              maxLength={4}
              value={adminPasswordInput}
              onChange={(e) => handlePinUpdate(e.target.value)}
              className="w-32 mx-auto text-center tracking-[0.5em] pl-4 font-mono text-xl font-black bg-slate-950/90 text-white rounded-2xl py-2.5 px-3 border border-slate-700/80 focus:outline-none focus:border-indigo-500 transition-all shadow-inner block mb-3.5"
              placeholder="••••"
              autoFocus
            />

            {/* Close button */}
            <button
              onClick={() => {
                setShowAdminPasswordModal(false);
                setPendingSelectionItem(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors p-1"
            >
              <X size={18} />
            </button>

            {/* Lock Circle Icon */}
            <div className="mx-auto w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mb-3 shadow-inner">
              <Shield size={20} className="text-indigo-400 animate-pulse" />
            </div>

            <div className="space-y-1.5 mb-4 select-none">
              <h4 className="font-extrabold text-white text-[14px] tracking-tight">এডমিন পাসওয়ার্ড দিন</h4>
              <p className="text-[9.5px] text-slate-400 font-medium leading-relaxed">
                {pendingSelectionItem ? (
                  <span>এই সেকশনটি লক করা। প্রবেশ করতে ৪ সংখ্যার কোড দিন।</span>
                ) : (
                  <span>এডমিন মোড সক্রিয় করতে ৪ সংখ্যার কোড দিন।</span>
                )}
              </p>
            </div>

            {/* Visual Password Dots */}
            <div className="flex justify-center gap-3.5 mb-5">
              {[0, 1, 2, 3].map((idx) => {
                const filled = adminPasswordInput.length > idx;
                return (
                  <div
                    key={idx}
                    className={`w-3.5 h-3.5 rounded-full transition-all duration-205 ${
                      filled
                        ? "bg-indigo-400 scale-120 shadow-[0_0_8px_rgba(129,140,248,0.8)]"
                        : "bg-slate-850 border-2 border-slate-700/80"
                    }`}
                  />
                );
              })}
            </div>

            {/* Keypad & Input controller */}
            {adminPasswordError && (
              <p className="text-[10px] text-red-400 font-bold mb-4 animate-pulse">
                ⚠️ {adminPasswordError}
              </p>
            )}

            {/* Tactile 3D Keypad Grid */}
            <div className="grid grid-cols-3 gap-2.5 max-w-[210px] mx-auto select-none">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    if (adminPasswordInput.length < 4) {
                      handlePinUpdate(adminPasswordInput + num);
                    }
                  }}
                  className="w-12 h-12 rounded-full bg-slate-800/80 hover:bg-slate-755 active:scale-95 font-mono text-base font-extrabold text-white flex items-center justify-center border border-slate-700/50 hover:border-slate-600 transition-all cursor-pointer shadow-3xs"
                >
                  {num}
                </button>
              ))}
              
              {/* Reset Clear button */}
              <button
                type="button"
                onClick={() => {
                  setAdminPasswordInput("");
                  setAdminPasswordError("");
                }}
                className="w-12 h-12 rounded-full text-slate-400 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                title="Clear input"
              >
                Clear
              </button>

              {/* Number 0 */}
              <button
                type="button"
                onClick={() => {
                  if (adminPasswordInput.length < 4) {
                    handlePinUpdate(adminPasswordInput + "0");
                  }
                }}
                className="w-12 h-12 rounded-full bg-slate-800/80 hover:bg-slate-755 active:scale-95 font-mono text-base font-extrabold text-white flex items-center justify-center border border-slate-700/50 hover:border-slate-600 transition-all cursor-pointer shadow-3xs"
              >
                0
              </button>

              {/* Backspace button */}
              <button
                type="button"
                onClick={() => {
                  handlePinUpdate(adminPasswordInput.slice(0, -1));
                }}
                className="w-12 h-12 rounded-full text-slate-400 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                title="Backspace"
              >
                ←
              </button>
            </div>
            
            {/* Quick Helper text focusing target and keyboard trigger details */}
            <div className="mt-4 text-[9px] text-slate-550 font-bold select-none font-sans">
              পাসকোডটি হচ্ছে: <span className="font-mono text-indigo-400">6699</span>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Logout/Reset modal */}
      {showLogOutModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-55 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5.5 max-w-xs w-full border border-slate-200 text-slate-800 space-y-4 shadow-2xl relative animate-scale-in">
            
            <button
              onClick={() => setShowLogOutModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-650"
            >
              <X size={16} />
            </button>

            <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-650 flex items-center justify-center shadow-xs">
              <LogOut size={18} />
            </div>

            <div className="space-y-1">
              <h4 className="font-extrabold text-slate-900 text-[14.5px]">Reset All Log Workspaces? / রিলোড দিতে চান?</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                This will clear any newly added style, leward, problems logs, and restore the default database.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <button
                onClick={() => setShowLogOutModal(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 py-2.5 rounded-xl transition-colors"
              >
                Cancel / বাতিল
              </button>
              <button
                onClick={handleConfirmLogOutAction}
                className="w-full bg-red-600 hover:bg-red-700 font-bold text-white py-2.5 rounded-xl transition-colors shadow-md"
                id="modal-confirm-logout-btn"
              >
                Reset / রিলোড দিন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic User Profile Modal / Digital ID Card */}
      {showProfileModal && userProfile && (
        <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-55 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-5 max-w-sm w-full border border-slate-200 text-slate-800 shadow-2xl relative animate-scale-in overflow-hidden">
            
            {/* Elegant Header */}
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
                {isEditingProfile ? "প্রোফাইল পরিবর্তন / Edit Profile" : "ডিজিটাল আইডি কার্ড / Digital ID Card"}
              </h3>
              <button
                onClick={() => {
                  setShowProfileModal(false);
                  setIsEditingProfile(false);
                }}
                className="p-1 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-lg text-xs font-bold transition-colors"
              >
                বন্ধ (Close)
              </button>
            </div>

            {/* Profile ID View Body */}
            {!isEditingProfile ? (
              <div className="space-y-5 pt-4">
                
                {/* Visual Identity Corporate Card Wrapper */}
                <div className="relative bg-gradient-to-br from-[#1e1b4b] to-slate-900 text-white rounded-2xl p-4.5 border border-slate-750/50 shadow-lg overflow-hidden flex flex-col space-y-4">
                  {/* Bangladesh flag watermark */}
                  <div className="absolute -right-8 -top-8 w-24 h-24 bg-emerald-600/10 rounded-full blur-xl" />
                  <div className="absolute right-2 top-2 px-2 py-0.5 rounded bg-blue-600 text-[7.5px] font-mono tracking-widest font-black uppercase text-blue-50">
                    FACTORY AUTH
                  </div>

                  {/* Card Main Info layout */}
                  <div className="flex gap-4 items-center relative z-10">
                    <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-white/40 shadow-md">
                      <img
                        src={userProfile.avatarUrl}
                        alt={userProfile.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <h4 className="font-black text-sm tracking-tight text-white leading-tight truncate">
                        {userProfile.name}
                      </h4>
                      <p className="text-[10px] text-emerald-400 font-extrabold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        ACTIVE MEMBER
                      </p>
                      <p className="text-[9.5px] text-slate-350 font-bold truncate">
                        {userProfile.factoryName}
                      </p>
                    </div>
                  </div>

                  {/* Sub-details block info */}
                  <div className="grid grid-cols-2 gap-2.5 pt-3.5 border-t border-white/10 text-xs relative z-10 font-sans">
                    <div>
                      <span className="text-[8.5px] font-black tracking-wider text-slate-400 uppercase block">CARD NUMBER</span>
                      <span className="font-mono font-bold text-[11px] text-white leading-relaxed">{userProfile.cardNumber}</span>
                    </div>
                    <div>
                      <span className="text-[8.5px] font-black tracking-wider text-slate-400 uppercase block">LINE ALLOCATED</span>
                      <span className="font-bold text-[11px] text-blue-300 leading-relaxed">{userProfile.lineNumber}</span>
                    </div>
                    <div>
                      <span className="text-[8.5px] font-black tracking-wider text-slate-400 uppercase block">MOBILE PHONE</span>
                      <span className="font-mono text-[11px] text-white leading-relaxed">{userProfile.mobileNumber}</span>
                    </div>
                    <div className="flex justify-end items-end pb-0.5">
                      <span className="text-[8px] font-mono text-zinc-400">SweaterNote v2.0</span>
                    </div>
                  </div>

                </div>

                {/* Card Operation Suite */}
                <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="w-full bg-blue-50/80 hover:bg-blue-105 border border-blue-200 text-blue-750 font-black py-2.5 rounded-xl transition-all flex items-center justify-center gap-1"
                  >
                    তথ্য সংশোধন (Edit Details)
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("আপনি কি নিশ্চিতভাবে এই আইডি থেকে সাইন আউট করতে চান? আপনার বর্তমান মেসেজ ও সমস্যা সংরক্ষিত থাকবে।")) {
                        setUserProfile(null);
                        setShowProfileModal(false);
                      }
                    }}
                    className="w-full bg-red-50 hover:bg-red-100 border border-red-150 text-red-650 font-black py-2.5 rounded-xl transition-all flex items-center justify-center gap-1"
                  >
                    অন্য আইডিতে যান (Logout)
                  </button>
                </div>

              </div>
            ) : (
              /* Profile Editing View Body */
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!editName.trim() || !editFactory.trim() || !editMobile.trim() || !editCard.trim()) {
                    alert("দয়া করে সব তথ্য পূরণ করুন!");
                    return;
                  }
                  const updatedProfile: UserProfile = {
                    ...userProfile,
                    name: editName.trim(),
                    factoryName: editFactory.trim(),
                    mobileNumber: editMobile.trim(),
                    cardNumber: editCard.trim(),
                    lineNumber: editLine,
                    avatarUrl: editAvatar,
                  };
                  setUserProfile(updatedProfile);
                  setIsEditingProfile(false);
                }}
                className="space-y-4 pt-4 max-h-[460px] overflow-y-auto pr-0.5"
              >
                {/* Visual Image Modifier Section */}
                <div className="space-y-2 bg-slate-50 rounded-2xl p-3 border border-slate-200/65 shadow-3xs">
                  <label className="text-[9.5px] font-black text-slate-500 uppercase tracking-wider block text-center">
                    প্রোফাইল ছবি পরিবর্তন করুন
                  </label>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-500 shadow-md">
                      <img src={editAvatar} alt="Edit Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  {/* Preset avatar swap picker */}
                  <div className="grid grid-cols-6 gap-1.5 pt-1">
                    {[
                      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
                      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
                      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
                      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
                    ].map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setEditAvatar(av)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                          editAvatar === av ? "border-blue-600 scale-102 ring-2 ring-blue-500/20" : "border-slate-205"
                        }`}
                      >
                        <img src={av} alt={`Avatar Preset Option ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields modifications */}
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider block">NAME / নাম</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider block">FACTORY NAME / ফ্যাক্টরির নাম</label>
                    <input
                      type="text"
                      required
                      value={editFactory}
                      onChange={(e) => setEditFactory(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider block">MOBILE PHONE / মোবাইল</label>
                    <input
                      type="tel"
                      required
                      value={editMobile}
                      onChange={(e) => setEditMobile(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider block">CARD NUMBER / কার্ড নম্বর</label>
                      <input
                        type="text"
                        required
                        value={editCard}
                        onChange={(e) => setEditCard(e.target.value)}
                        className="w-full text-xs text-slate-800 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider block">LINE NO / লাইন</label>
                      <input
                        type="text"
                        required
                        placeholder="যেমন: Line 12"
                        value={editLine}
                        onChange={(e) => setEditLine(e.target.value)}
                        className="w-full text-xs text-slate-800 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-semibold"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit operations */}
                <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl transition-colors"
                  >
                    বাতিল (Cancel)
                  </button>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition-colors shadow-md"
                  >
                    পরিবর্তন সংরক্ষণ করুন
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
