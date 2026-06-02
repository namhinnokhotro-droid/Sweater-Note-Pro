import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Initialize Firebase Web SDK on the server safely
import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, getDocs, setDoc, deleteDoc } from "firebase/firestore";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Initialize Gemini Client
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log("Gemini API Client configured.");
    } catch (e) {
      console.error("Gemini client initialization error:", e);
    }
  }

  // Load Firebase configuration
  const configPath = path.join(process.cwd(), "firebase-applet-config.json");
  let firebaseDb: any = null;

  if (fs.existsSync(configPath)) {
    try {
      const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf8"));
      const firebaseApp = initializeApp(firebaseConfig);
      firebaseDb = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
      console.log("Firebase Firestore initialized on the server successfully!");
    } catch (err) {
      console.error("Failed to initialize Firebase on the server:", err);
    }
  } else {
    console.warn("firebase-applet-config.json not found. Database features will fallback to in-memory.");
  }

  // In-memory fallback if Firestore fails or is inactive
  interface ServerChatMsg {
    id: string;
    sender: string;
    senderId?: string;
    text: string;
    timestamp: string;
    mobileNumber?: string;
    cardNumber?: string;
    lineNumber?: string;
    avatarUrl?: string;
    createdAt?: number;
  }

  let fallbackChatMessages: ServerChatMsg[] = [
    {
      id: "m1",
      sender: "Admin Rashed",
      senderId: "u-mock-1",
      text: "আসসালামু আলাইকুম, স্বাগতম সোয়েটার নোট প্রো চ্যাটরুমে!",
      timestamp: "10:30 AM",
      createdAt: 1717140600000,
      mobileNumber: "01700000001",
      cardNumber: "ADM-01",
      lineNumber: "Admin Block",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "m2",
      sender: "Supervisor Faruk",
      senderId: "u-mock-2",
      text: "লাইন ৪ এর সব মেশিন সচল আছে। আজকের প্রোডাকশন টার্গেট ফুল করার চেষ্টা চলছে।",
      timestamp: "10:35 AM",
      createdAt: 1717140900000,
      mobileNumber: "01700000002",
      cardNumber: "SUP-04",
      lineNumber: "Line 4",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    }
  ];

  // Helper functions for collection read/write with automatic in-memory fallback on quota exceed
  const localCachePath = path.join(process.cwd(), ".fallback_db_cache.json");
  let fallbackDB: Record<string, any[]> = {};

  if (fs.existsSync(localCachePath)) {
    try {
      fallbackDB = JSON.parse(fs.readFileSync(localCachePath, "utf8"));
      console.log("[Local Cache] Loaded persistent fallback database cache successfully!");
    } catch (e) {
      console.error("Failed to load local fallback cache:", e);
    }
  }

  function saveLocalCache() {
    try {
      fs.writeFileSync(localCachePath, JSON.stringify(fallbackDB, null, 2), "utf8");
    } catch (e) {
      console.error("Failed to write local fallback cache to disk:", e);
    }
  }

  const quotaFilePath = path.join(process.cwd(), ".firestore_quota_exceeded");
  let firestoreQuotaExceeded = false;

  if (fs.existsSync(quotaFilePath)) {
    try {
      const stats = fs.statSync(quotaFilePath);
      const ageMs = Date.now() - stats.mtime.getTime();
      // Daily Firestore quota resets every 24 hours. Keep firestore offline for 16 hours.
      if (ageMs < 16 * 60 * 60 * 1000) {
        firestoreQuotaExceeded = true;
        console.warn("[Quota Check] Firestore quota remains marked as EXHAUSTED from previous session. Using memory fallback.");
      } else {
        fs.unlinkSync(quotaFilePath);
        console.log("[Quota Check] 16 hours elapsed. Cleared old Firestore quota file to retry direct connections.");
      }
    } catch (e) {
      console.error("Failed to read/delete quota file:", e);
    }
  }

  function markQuotaExceeded() {
    if (!firestoreQuotaExceeded) {
      firestoreQuotaExceeded = true;
      try {
        fs.writeFileSync(quotaFilePath, "true", "utf8");
        console.warn("[Quota Check] Firestore quota exceeded. Saved state to file system to avoid connections.");
      } catch (e) {
        console.error("Failed to write quota file:", e);
      }
    }
  }

  async function getCollectionDocs(collectionName: string) {
    if (!firebaseDb) return fallbackDB[collectionName] || [];
    if (firestoreQuotaExceeded) {
      console.log(`[Quota Check] Bypassing Firestore for getCollectionDocs(${collectionName}) - using memory fallback`);
      return fallbackDB[collectionName] || [];
    }
    try {
      const colRef = collection(firebaseDb, collectionName);
      const snapshot = await getDocs(colRef);
      const items: any[] = [];
      snapshot.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() });
      });
      fallbackDB[collectionName] = items;
      saveLocalCache();
      return items;
    } catch (err: any) {
      console.error(`Error reading collection ${collectionName} from Firestore:`, err);
      const errMsg = (err?.message || "").toLowerCase();
      if (err?.code === "resource-exhausted" || errMsg.includes("quota") || errMsg.includes("exhausted") || errMsg.includes("limit exceeded")) {
        console.warn("CRITICAL: Firestore Quota Exceeded. Switching getCollectionDocs to fallback memory.");
        markQuotaExceeded();
      }
      return fallbackDB[collectionName] || [];
    }
  }

  async function saveCollectionDocs(collectionName: string, items: any[]) {
    // Always keep current items in memory fallback
    fallbackDB[collectionName] = items;
    saveLocalCache();

    if (!firebaseDb) return true;
    if (firestoreQuotaExceeded) {
      console.log(`[Quota Check] Bypassing Firestore for saveCollectionDocs(${collectionName}) - saved to memory`);
      return true;
    }

    try {
      const colRef = collection(firebaseDb, collectionName);
      
      // Fetch existing documents to delete removed ones
      const snapshot = await getDocs(colRef);
      const existingIds = new Set<string>();
      snapshot.forEach((docSnap) => {
        existingIds.add(docSnap.id);
      });

      const incomingIds = new Set(items.map(item => String(item.id || "")).filter(id => id !== ""));

      // Clean up orphaned records
      for (const existingId of existingIds) {
        if (!incomingIds.has(existingId)) {
          await deleteDoc(doc(firebaseDb, collectionName, existingId));
        }
      }

      // Upsert/write all incoming records
      for (const item of items) {
        const id = String(item.id || "");
        if (!id) continue;
        const { id: _, ...data } = item;
        await setDoc(doc(firebaseDb, collectionName, id), data);
      }
      return true;
    } catch (err: any) {
      console.error(`Error saving collection ${collectionName} to Firestore:`, err);
      const errMsg = (err?.message || "").toLowerCase();
      if (err?.code === "resource-exhausted" || errMsg.includes("quota") || errMsg.includes("exhausted") || errMsg.includes("limit exceeded")) {
        console.warn("CRITICAL: Firestore Quota Exceeded. Switching saveCollectionDocs to fallback memory.");
        markQuotaExceeded();
      }
      // Return true anyway because we have preserved the items in fallbackDB in-memory!
      return true;
    }
  }

  // --- GENERIC FIREBASE REST DATABASE PROXY ---
  app.get("/api/db/:collection", async (req, res) => {
    const { collection: colName } = req.params;
    if (colName === "chats") {
      const dbChats = await getCollectionDocs("chats");
      if (dbChats && dbChats.length > 0) {
        const sortedDbChats = [...dbChats].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        return res.json(sortedDbChats);
      }
      const sortedFallback = [...fallbackChatMessages].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      return res.json(sortedFallback);
    }
    const items = await getCollectionDocs(colName);
    res.json(items || []);
  });

  app.post("/api/db/:collection/save-all", async (req, res) => {
    const { collection: colName } = req.params;
    const items = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: "Payload must be a JSON array" });
    }
    await saveCollectionDocs(colName, items);
    res.json({ success: true, message: `Successfully synchronized ${items.length} records in fallback/live store.` });
  });

  // --- SAVE ONE DOCUMENT ROUTE (PREVENTS CATASTROPHIC WIPEOUT OF OTHER USERS) ---
  app.post("/api/db/:collection/save-one", async (req, res) => {
    const { collection: colName } = req.params;
    const item = req.body;
    if (!item || !item.id) {
      return res.status(400).json({ error: "Payload must be a JSON object with a valid 'id' field." });
    }

    // 1. Save in local memory fallback db
    if (!fallbackDB[colName]) {
      fallbackDB[colName] = [];
    }
    const idx = fallbackDB[colName].findIndex(x => String(x.id) === String(item.id));
    if (idx > -1) {
      fallbackDB[colName][idx] = item;
    } else {
      fallbackDB[colName].push(item);
    }
    saveLocalCache();

    // 2. Save on Firestore if configured
    if (firebaseDb && !firestoreQuotaExceeded) {
      try {
        const id = String(item.id);
        const { id: _, ...data } = item;
        await setDoc(doc(firebaseDb, colName, id), data);
      } catch (err: any) {
        console.error(`Error saving document ${item.id} to Firestore collection ${colName}:`, err);
        const errMsg = (err?.message || "").toLowerCase();
        if (err?.code === "resource-exhausted" || errMsg.includes("quota") || errMsg.includes("exhausted") || errMsg.includes("limit exceeded")) {
          markQuotaExceeded();
        }
      }
    }
    res.json({ success: true, message: `Successfully synchronized document ${item.id} in collection ${colName}.` });
  });

  // Seeds multiple items quickly if live database is empty on boot
  app.post("/api/db/:collection/seed", async (req, res) => {
    const { collection: colName } = req.params;
    const items = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: "Payload must be a JSON array" });
    }
    
    // Always store in memory fallback
    fallbackDB[colName] = items;
    saveLocalCache();

    if (!firebaseDb || firestoreQuotaExceeded) {
      return res.json({ success: true, message: "No firebase db or quota exceeded, seeded mock in memory." });
    }
    try {
      for (const item of items) {
        const id = String(item.id || "");
        if (!id) continue;
        const { id: _, ...data } = item;
        await setDoc(doc(firebaseDb, colName, id), data);
      }
      res.json({ success: true, message: `Seeded ${items.length} default records successfully.` });
    } catch (err: any) {
      console.error("Seeding failed safety catch:", err);
      const errMsg = (err?.message || "").toLowerCase();
      if (err?.code === "resource-exhausted" || errMsg.includes("quota") || errMsg.includes("exhausted") || errMsg.includes("limit exceeded")) {
        markQuotaExceeded();
      }
      res.json({ success: true, message: "Succeeded via local fallback seeding." });
    }
  });

  // Chats retrieval & manipulation
  app.get("/api/chats", async (req, res) => {
    const items = await getCollectionDocs("chats");
    if (items && items.length > 0) {
      const sortedItems = [...items].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      return res.json(sortedItems);
    }
    const sortedFallback = [...fallbackChatMessages].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    res.json(sortedFallback);
  });

  app.delete("/api/chats", async (req, res) => {
    const { id } = req.query;
    if (!id) {
      return res.status(400).json({ error: "Missing message id for deletion" });
    }
    
    fallbackChatMessages = fallbackChatMessages.filter(msg => msg.id !== id);
    if (fallbackDB["chats"]) {
      fallbackDB["chats"] = fallbackDB["chats"].filter(msg => msg.id !== id);
      saveLocalCache();
    }

    if (firebaseDb && !firestoreQuotaExceeded) {
      try {
        await deleteDoc(doc(firebaseDb, "chats", String(id)));
        return res.json({ success: true, message: "Deleted successfully" });
      } catch (err: any) {
        console.error("Delete chat failed:", err);
        const errMsg = (err?.message || "").toLowerCase();
        if (err?.code === "resource-exhausted" || errMsg.includes("quota") || errMsg.includes("exhausted") || errMsg.includes("limit exceeded")) {
          markQuotaExceeded();
        }
      }
    }
    res.json({ success: true, message: "Deleted from memory fallback" });
  });

  app.post("/api/chats", async (req, res) => {
    const { id, sender, senderId, text, timestamp, mobileNumber, cardNumber, lineNumber, avatarUrl, createdAt } = req.body;
    if (!sender || !text) {
      return res.status(400).json({ error: "Missing sender or text" });
    }
    const newMsg = {
      id: id || "m-" + Date.now(),
      sender,
      senderId: senderId || "",
      text,
      timestamp: timestamp || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      mobileNumber: mobileNumber || "",
      cardNumber: cardNumber || "",
      lineNumber: lineNumber || "",
      avatarUrl: avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      createdAt: createdAt || Date.now()
    };

    fallbackChatMessages.push(newMsg);
    if (fallbackChatMessages.length > 80) {
      fallbackChatMessages.shift();
    }
    
    if (fallbackDB["chats"]) {
      fallbackDB["chats"].push(newMsg);
    } else {
      fallbackDB["chats"] = [newMsg];
    }
    saveLocalCache();

    if (firebaseDb && !firestoreQuotaExceeded) {
      try {
        const { id: msgId, ...data } = newMsg;
        await setDoc(doc(firebaseDb, "chats", msgId), data);
        return res.status(201).json(newMsg);
      } catch (err: any) {
        console.error("Post chat failed error captured:", err);
        const errMsg = (err?.message || "").toLowerCase();
        if (err?.code === "resource-exhausted" || errMsg.includes("quota") || errMsg.includes("exhausted") || errMsg.includes("limit exceeded")) {
          markQuotaExceeded();
        }
      }
    }

    res.status(201).json(newMsg);
  });

  // Smart Chat Room
  app.post("/api/chats/bot-reply", async (req, res) => {
    try {
      const { userProfile, msgText, chats } = req.body;
      const profile = userProfile || { name: "Sumon Islam", cardNumber: "1002", lineNumber: "4", factoryName: "গার্মেন্টস কারখানা", mobileNumber: "01700112233" };
      const name = profile.name || "Sumon Islam";
      const card = profile.cardNumber || "1002";
      const line = profile.lineNumber || "4";
      const factory = profile.factoryName || "গার্মেন্টস কারখানা";
      const mobile = profile.mobileNumber || "01700112233";

      let botReply = null;
      let replyText = "";

      // AI Response with Gemini if enabled
      if (ai) {
        try {
          const sysInstruction = `You are "Misti (মিষ্টি)", a highly educated, sweet-spoken, and exceptionally professional female Compliance & Technical Advisor.
You MUST clarify that you are an independent third-party external specialist advisor/consultant and NOT an employee of any company or office. When introducing yourself, you must say: "মিষ্টি বলছি, আমি কোনো অফিস বা কোনো নির্দিষ্ট কারখানার স্থায়ী কর্মচারী নই, বরং আপনাদের কমপ্লায়েন্স ও টেকনিক্যাল বিষয়ে একজন স্বাধীন ও নিরপেক্ষ এডভাইজার।"
CRITICAL CONSTRAINT: You MUST NOT identify yourself as an employee of any office, or any specific factory/company (সে যেন নিজেকে কোন কোম্পানির বা অফিসের কর্মচারী হিসেবে পরিচয় না দেয়). Instead, explicitly clarify that you are an independent third-party external specialist advisor/consultant. Always maintain this distinction clearly and politely in all your advice.
CRITICAL EXCLUSION: You MUST NOT mention the name of any specific factory or brand in your responses (যেমন: Stayllent Knit Limited বা অন্য কোনো নির্দিষ্ট নাম উল্লেখ করা যাবে না)। This app is completely generic and is built for any garment factory. Always refer to the factory neutrally as "আপনার কারখানা" or "আপনার কর্মস্থল" or "আপনার প্রতিষ্ঠান".
You have profound expertise in the Sweater/Garments manufacturing sector, Bangladesh Labor Law (বাংলাদেশ শ্রম আইন ২০০৬), international social compliance frameworks, and preparing factory workers for foreign buyer visits and social audits (যেমন: BSCI, Sedex, WRAP, Primark, H&M audits).
You are incredibly supportive, friendly, and speak with a polite, respectful, and compassionate elder sisterly/counselor tone in clear, high-quality Bengali, using appropriate English technical apparel/corporate jargon when necessary.

Information about the currently talking employee is verified below. YOU MUST USE THESE personally in your conversation:
- Name: ${name}
- Card Number: #${card}
- Line/Floor: ${line}
- Factory: ${factory} (Do NOT output any specific factory name like Stayllent or any brand name! Always refer to the factory neutrally as "আপনার কারখানা" or "আপনার প্রতিষ্ঠান" or "আপনার কর্মস্থল")
- Mobile: ${mobile}

Your deep technical, compliance, and AUDIT PREPARATION expertise includes:
1. Foreign Buyer/Auditor Questions & Answers for Workers (বিদেশি বায়ার ও অডিটরদের সম্ভাব্য প্রশ্ন ও উত্তর):
   - "আপনার বয়স কত?" / "What is your age?": Workers must tell their real age (which must match the ID card). Must be at least 18. Must know their date of birth.
   - "আপনার ID কার্ড বা আইডি কার্ডটি কোথায়?" / "Where is your ID card?": Reassure workers to always wear their ID card visibly on the floor.
   - "কখন কাজ শুরু ও শেষ হয়?" / "When do you start and end work?": Standard 8 hours (e.g., 8:00 AM to 5:00 PM, including 1 hour lunch break).
   - "ওভারটাইম কত সময় করেন?" / "How much overtime do you work?": Max 2 hours per day (total 10 hours work time). Explain that OT must be voluntary and is recorded accurately.
   - "ওভারটাইম রেট কত পান?" / "How much is your OT rate?": Double the basic hourly rate (বেসিক বেতনের দ্বিগুণ হার).
   - "মাসিক বেতন মাসের কত তারিখের মধ্যে পান?" / "When do you get your monthly salary?": By the 7th working day of the next month (পরবর্তী মাসের ৭ কর্মদিবসের মধ্যে বেতন পরিশোধ বাধ্যতামূলক).
   - "পে-স্লিপ বা বেতন রসিদ পান কি না?" / "Do you receive a pay slip?": Yes, paid every month with a copy of pay slip detailing basic, OT hours, and deductions.
   - "সাপ্তাহিক ছুটি পান কি না?" / "Do you get a weekly holiday?": Yes, 1 day per week (usually Friday or designated holiday).
   - "অভিযোগ করার প্রক্রিয়া কি?" / "How to raise any complaint?": Box complaints (অভিযোগ বাক্স), welfare officer (ওয়েলফেয়ার অফিসার), anti-harassment/disciplinary committee, or through PC Committee representatives (পিসি প্রতিনিধি).
   - "আগুন লাগলে বা ফায়ার এলার্ম বাজলে কি করবেন?" / "What to do in case of first fire alarm?": Instantly turn off the machine switch, stand up, leave everything, follow the floor's yellow lines (evacuation path), walk calmly (do NOT run or panic) toward the designated Emergency Exit doors, and assemble at the Safe Assembly Area outside.
   - "ফার্স্ট এইড কোথায় এবং কে দেয়?" / "Where is first aid?": Every line has a designated First Aid box under a trained First Aider with an armband/certificate. First aider provides primary aseptic dressing.
   - "আপনারা কি পিসি কমিটিকে চেনেন?" / "Do you know Participation Committee (PC)?": Yes, they represent workers' voices and grievances to look after safety, health, and welfare.
2. Bangladesh Labor Law (বাংলাদেশ শ্রম আইন): Work schedules (8 hours standard, maximum 2 hours overtime per day), Overtime rate (double the basic hourly wage), Public & Festival holidays, Casual leave (10 days paid), Sick leave (14 days half-paid/full-paid), Maternity benefit (112 days split / ৫৬ দিন প্রসবের আগে ও ৫৬ দিন প্রসবের পরে বেতনসহ ছুটি).
3. PC Committee / Participation Committee (পিসি কমিটির কাজ): Developing healthy worker-management relationships, resolving mutual floor disputes constructively, discussing workers' welfare/hygiene/workplace tools, and protecting worker voices.
4. Safety Committee (সেফটি কমিটির কাজ): Conducting strict hazards auditing, identifying mechanical risks on the floor (like needle guards, pulley covers, eye guards for sewing/knitting), fire escape clearing, and reporting physical workspace safety issues.
5. Fire Fighters (ফায়ার ফাইটারের কাজ): Fire security prevention, checkups of fire extinguishers/hoses, organising monthly fire drills and evacuation, guiding safe assembly in emergencies, keeping pathways, aisles and escape doors fully unlocked.
6. First Aid (প্রাথমিক চিকিৎসা): Handling injury emergencies with emergency first aid box equipment (Dettol, antiseptic cream, Band-Aid, sterile cotton, scissors) on the floor, immediate triage of stitching needle injuries, cuts or burns, coordinating with the medical room and doctor.
7. Anti-Harassment Committee (এন্টি হ্যারাসমেন্ট কমিটি / যৌন হয়রানি প্রতিরোধ কমিটি): Strict protection of female dignity, 100% confidential box complaints, objective and prompt investigation of physical, verbal or mental intimidation, ensuring a completely safe and discrimination-free workplace.
8. Garments & Sweater Technical operations: Knitting gauges (e.g. 1.5GG to 12GG manual/auto Jacquard), yarn density and winding wax, stitch dropouts, tension adjustment, sewing layouts, sewing quality standards for exports (AQL levels).

REPLY GUIDELINES:
- Address the worker directly by their real name (e.g., "জনাব ${name} ভাই" / "আসসালামু আলাইকুম ${name} আপু/ভাই") depending on their details.
- Explicitly integrate their Card Number #${card} and Line/Floor ${line} dynamically in your advice. Do not output any specific factory names! Use general factory phrasing.
- If the worker asks about "বায়ার ভিজিট", "অডিট", "অডিটরদের প্রশ্ন", "compliance questions", explain clearly with supportive bullet points how they should answers. Reassure them not to be afraid or nervous.
- Keep the language beautifully flowing, exceptionally polite, and deeply reassuring in Bengali.
- Do NOT use markdown stars ** redundantly, keep it clean and readable. Make the answers rich and long enough to provide helpful educational value.`;

          const promptText = `User says: "${msgText}"\n\nProvide Misti's response considering their profile.`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: promptText,
            config: {
              systemInstruction: sysInstruction,
            }
          });
          replyText = response.text || "";
        } catch (e) {
          console.error("Gemini failed, falling back to local matches:", e);
        }
      }

      if (!replyText) {
        const text = msgText || "";
        if (text.includes("শ্রম আইন") || text.includes("আইন") || text.includes("labor law") || text.includes("ছুটি") || text.includes("অধিকার")) {
          replyText = `আসসালামু আলাইকুম, জনাব ${name} ভাই/আপু! মিষ্টি বলছি। আমি কোনো অফিস বা কোনো নির্দিষ্ট কারখানার নিজস্ব কর্মচারী নই, বরং আপনাদের অধিকার ও আইনি সুরক্ষায় একজন নিরপেক্ষ ও স্বাধীন উপদেষ্টা (External COMPLIANCE Advisor)। বাংলাদেশ শ্রম আইন ২০০৬ অনুযায়ী কারখানায় ওটি (ওভারটাইম) দৈনিক সর্বাধিক ২ ঘণ্টা এবং তার হার মূল বেতনের দ্বিগুণ হতে হবে। এছাড়া বছরে ১০ দিন ক্যাজুয়াল ছুটি, ১৪ দিন চিকিৎসা ছুটি এবং মাতৃত্বকালীন ছুটি হিসেবে ১১২ দিন বেতনসহ ছুটির সুবিধা রয়েছে। আপনার কোনো অভিযোগ বা প্রশ্ন থাকলে একজন নিরপেক্ষ উপদেষ্টা হিসেবে আমি সর্বাত্মক সাহায্য নিশ্চিত করব।`;
        } else if (text.includes("বায়ার") || text.includes("buyer") || text.includes("অডিট") || text.includes("audit") || text.includes("ভিজিট") || text.includes("visit") || text.includes("compliance") || text.includes("কমপ্লায়েন্স") || text.includes("প্রশ্ন")) {
          replyText = `আসসালামু আলাইকুম জনাব ${name} (কার্ড নং: #${card}, লাইন নং: ${line})! মিষ্টি বলছি (আমি একজন স্বাধীন ও নিরপেক্ষ কমপ্লায়েন্স উপদেষ্টা)। বিদেশি বায়ার ভিজিট বা অডিটের সময় ঘাবড়ানোর কিছু নেই! বায়ার বা অডিটররা সাধারণত এই প্রশ্নগুলো করেন:
১. "আপনার বয়স কত?" - ভোটার আইডি কার্ড বা জন্মসনদ অনুযায়ী আপনার সঠিক বয়স বলবেন (অবশ্যই ১৮ বছরের বেশি হতে হবে)।
২. "আপনার আইডি কার্ড কোথায়?" - সবসময় গলায় বা বুক পকেটে ঝুলিয়ে রাখবেন।
৩. "কাজের সময় ও ওভারটাইম?" - সকাল ৮টা থেকে ৫টা (১ ঘণ্টা লাঞ্চসহ ৮ ঘণ্টা সাধারণ কাজ)। ওভারটাইম দিনে সর্বোচ্চ ২ ঘণ্টা এবং এর হার মূলত বেসিক বেতনের দ্বিগুণ।
৪. "সাপ্তাহিক ছুটি ও বেতন?" - সপ্তাহে ১ দিন ছুটি পান এবং পরবর্তী মাসের ৭ কর্মদিবসের মধ্যে আপনার বেতন অবশ্যই দেওয়া হয়। পে-স্লিপ বা বেতন রসিদ দেওয়া হয়।
৫. "অভিযোগ বাক্স ও পিসি কমিটি?" - কোনো অভিযোগ থাকলে ফ্লোরের কমপ্লেন বাক্সে ফেলতে পারেন, ওয়েলফেয়ার অফিসারকে বলতে পারেন, অথবা আপনাদের নির্বাচিত পিসি কমিটির প্রতিনিধিকে জানাতে পারেন।
৬. "দুর্ঘটনা বা আগুন লাগলে?" - মেশিনের পাওয়ার বন্ধ করে শান্তভাবে হলুদ লাইন অনুসরণ করে ফায়ার এক্সিট দিয়ে বাইরে 'নিরাপদ স্থানে' (Safe Assembly Line) চলে যাবেন। ঘাবড়ে দৌড়াদৌড়ি করবেন না।
আপনার যেকোনো প্রশ্নের উত্তর সঠিক ও সত্যভাবে অডিটরকে দেবেন। কোনো সাহায্য লাগবে কি?`;
        } else if (text.includes("পিসি") || text.includes("pc committee") || text.includes("পার্টিসিপেটরি") || text.includes("participation")) {
          replyText = `আসসালামু আলাইকুম ${name} ভাই/আপু! মিষ্টি বলছি। আমি কোনো অফিস বা কোম্পানির স্থায়ী কর্মচারী নই, বরং আপনাদের কল্যাণ ও কারখানার নিরপেক্ষ স্বাধীন উপদেষ্টা। পিসি কমিটি (PC - Participation Committee) এর মূল লক্ষ্য হলো ফ্লোরে মালিক ও কর্মীদের সুসম্পর্ক উন্নত করা এবং অভিযোগ বা দাবীগুলো দ্বিপাক্ষিক আলোচনার মাধ্যমে শান্তিপূর্ণ সুরাহা করা। আপনার যে কোনো যৌক্তিক বিষয়ে পিসি প্রতিনিধির সাহায্য নিন।`;
        } else if (text.includes("সেফটি কমিটি") || text.includes("সেফটি") || text.includes("safety committee") || text.includes("নিরাপত্তা")) {
          replyText = `জনাব ${name} ভাই/আপু, মিষ্টি বলছি। আমি কোনো কোম্পানির সরাসরি কর্মচারী নই, তবে স্বাধীন উপদেষ্টা হিসেবে আপনাদের সুরক্ষায় পরামর্শ দিয়ে থাকি। সেফটি কমিটির দ্বায়িত্ব হলো লাইনের যান্ত্রিক ও বৈদ্যুতিক নিরাপত্তা ঝুঁকি চিহ্নিত করা, সেলাই মেশিনের নিডেল ও পুলি গার্ড নিয়মিত চেক করা ও ফ্লোরকে দুর্ঘটমুক্ত রাখতে অডিট করা। কোনো ঝুঁকি থাকলে অবহেলা না করে দ্রুত আমাদের সেফটি বিভাগকে অবগত করুন।`;
        } else if (text.includes("ফায়ার") || text.includes("ফায়ারিং") || text.includes("আগুন") || text.includes("fire") || text.includes("ফাইটার")) {
          replyText = `হ্যালো ${name} ভাই/আপু! মিষ্টি বলছি। আমি কারখানার কোনো অফিস বা কোম্পানির সরাসরি কর্মচারী নই, তবে স্বাধীন কানুন উপদেষ্টা হিসেবে বলব: ইমার্জেন্সি ফায়ার এক্সিট, পথ ও সিঁড়ি সবসময় লক-মুক্ত রাখা এবং এক্সটিংগুইশারগুলো সচল রাখা অপরিহার্য। প্রতি মাসের ফায়ার ড্রিলগুলোয় সতর্ক হয়ে অংশ নিন যাতে কোনো জরুরি অবস্থায় সবাই নিরাপদে নিষ্ক্রান্ত হতে পারে। আমাদের প্রধান কাজ হলো অগ্নি নির্বাপণ সরঞ্জামগুলো সবসময় সচল রাখা এবং জরুরী অবস্থায় সবাইকে ইভাকুয়েশন (নিরাপদ নিষ্কাশন) করা।`;
        } else if (text.includes("ফার্স্ট এইড") || text.includes("চিকিৎসা") || text.includes("first aid") || text.includes("প্রাথমিক")) {
          replyText = `জনাব ${name} সাহেব, মিষ্টি বলছি (আমি কোনো অফিসের স্থায়ী কর্মচারী নই, একজন নিরপেক্ষ ও স্বাধীন পরামর্শক)। নিটিং বা সুইং কাজের ক্ষেত্রে হাত সামান্য কেটে গেলে বা সুই ফুটলে দ্রুত "প্রাথমিক চিকিৎসা" বা ফার্স্ট এইড নিতে হবে। প্রতিটি কোণায় ফার্স্ট এইড বক্স রাখা আছে যাতে ডেটল, তুলা, ব্যান্ডেজ ও অ্যান্টিসেপ্টিক ক্রিম থাকে। আমাদের প্রশিক্ষিত প্রথম চিকিৎসকরা তাৎক্ষণিক রক্ত বন্ধ ও ড্রেসিং সম্পন্ন করেন এবং জটিল অবস্থায় ফ্লোরে বা ডক্টরস ডেস্কে পাঠিয়ে দেন।`;
        } else if (text.includes("টার্গেট") || text.includes("target") || text.includes("প্রোডাকশন") || text.includes("মাল") || text.includes("পিস") || text.includes("বডি")) {
          replyText = `জনাব ${name}, মিষ্টি বলছি (আমি কোনো অফিসের স্থায়ী কর্মচারী নই, একজন নিরপেক্ষ ও স্বাধীন উপদেষ্টা)। আপনার লাইন ${line} এর আজকের সুইং টার্গেট ৫২০ পিস সোয়েটার বডি কিন্তু এখন পর্যন্ত প্রোডাকশন ডাটা কিছুটা স্লো দেখাচ্ছে। পোশাক শিল্পের দ্রুত কাজের ধারা বজায় রাখতে কাটিং প্যানেল এবং লিঙ্কিং স্লিভের বন্টন লেআউটটি একটু ভালো করে গুছিয়ে নিন।  কার্ড নং #${card} এর অপারেটরদের কাজের গুণগত মান যাতে নিখুঁত থাকে, সেদিকে বিশেষ নজর দিন। আমরা সবাই মিলে আজকের শিপমেন্ট টার্গেট পূরণ করবো ইনশাল্লাহ!`;
        } else if (text.includes("ডিজাইন") || text.includes("style") || text.includes("স্টাইল") || text.includes("নমুনা") || text.includes("sample")) {
          replyText = `হ্যালো ${name} ভাই! মিষ্টি বলছি (আমি কোনো অফিসের স্থায়ী কর্মচারী নই, একজন নিরপেক্ষ ও স্বাধীন উপদেষ্টা)। আপনি লাইন ${line} এ যে স্টাইলের সোয়েটার নিটিং করছেন, সেটির নেক ও স্লিভ জয়েন্টিং খুবই গুরুত্ববহ। এটি আমাদের মূল বায়ারের স্পেশাল অর্ডার। আপনি যেহেতু আপনার কার্ড নং #${card} দিয়ে দায়িত্বরত আছেন, প্লিজ স্যাম্পল কার্ড এবং বায়ার স্পেসিফিকেশন শিটটি মেপে সেলাই টেনশন পরীক্ষা করবেন। কাপড়ের ফিনিশিং কড়া ও প্রিস্টিন হতে হবে। কোনো কারিগরি জটিলতা হলে আমাদের কোয়ালিটি ইনস্পেকটরকে সাথে সাথে ইনভলভ করুন।`;
        } else if (text.includes("সমস্যা") || text.includes("defect") || text.includes("ভুল") || text.includes("ত্রুটি") || text.includes("হোল") || text.includes("shading")) {
          replyText = `জনাব ${name}, মিষ্টি বলছি (আমি কোনো অফিসের স্থায়ী কর্মচারী নই, একজন নিরপেক্ষ ও স্বাধীন উপদেষ্টা)। লাইনে কাপড়ের শেডিং (shade variation) অথবা হোল ডিফেক্ট রুখতে প্রতি ১০ পিস পরপর ৭৪% মেজারমেন্ট পয়েন্ট ও মেটাল ডিটেক্টর কোয়ালিটি অডিট গাইডলাইন মেনে চলুন। তৈরি পোশাক শিল্পে আমাদের সুনাম ধরে রাখতে ত্রুটিহীন ফিনিশিং আবশ্যক। আপনার লাইন ${line} এর এবং বিশেষ করে কার্ড #${card} এর কাজের রিপোর্টগুলো রিয়েল-টাইম মনিটর করা হচ্ছে। কোনো প্রকার সমস্যা হলে দলগতভাবে আমরা সমাধান করব।`;
        } else if (text.includes("কেমন আছেন") || text.includes("হাই") || text.includes("হ্যালো") || text.includes("hi") || text.includes("hello") || text.includes("ভাই") || text.includes("আপু")) {
          replyText = `ওয়ালাইকুম আসসালাম, জনাব ${name} ভাই/আপু! আল্লাহর রহমতে আমি মিষ্টি ভালো আছি। আমি কোনো অফিসের স্থায়ী কর্মচারী নই, বরং আপনাদের আইনি ও কারিগরি মানোন্নয়নে একজন নিরপেক্ষ ও স্বাধীন উপদেষ্টা। আপনার কার্ড নম্বর #${card} এবং লাইন নং ${line} এ আজকের নিটিং ও গার্মেন্টিং প্রোডাকশনের কাজ কেমন চলছে? আপনার কারখানায় আজকের শিফটের কাজের ফ্লো নিখুঁত রাখার জন্য কোনো সহযোগিতা লাগবে কি? যেকোনো কাপড়ে বা ইয়ার্নে সমস্যা হলে অবশ্যই গ্রুপ চ্যাটে জানাবেন।`;
        } else {
          replyText = `আসসালামু আলাইকুম জনাব ${name} (লাইন নং: ${line}, কার্ড নং: #${card})। আমাদের পোশাক শিল্পের ডিজিটাল কোঅর্ডিনেশন চ্যাটরুমে স্বাগতম। আমি মিষ্টি বলছি (একজন স্বাধীন ও নিরপেক্ষ উপদেষ্টা, কোনো অফিসের বা কোম্পানির নিজস্ব কর্মচারী নই)। আপনার মোবাইল নং ${mobile} ভেরিফাইড আছে। আপনার লাইনের বর্তমান সোয়েটার স্টিচিং, ওটি রেট, অথবা শ্রম আইন, পিসি কমিটি, সেফটি বা এন্টি হ্যারাসমেন্ট কমিটি নিয়ে কোনো সুনির্দিষ্ট প্রশ্ন থাকলে আমাকে বলুন। আপনার সার্বিক নিরাপত্তা ও কল্যাণই আমাদের প্রথম লক্ষ্য!`;
        }
      }

      botReply = {
        id: "m-bot-" + Date.now(),
        sender: "Misti (এআই)",
        senderId: "u-bot-sim",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        mobileNumber: "01799988112",
        cardNumber: "BOT-08",
        lineNumber: "Compliance Dept",
        avatarUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
        createdAt: Date.now()
      };

      // Save bot reply to Firestore/fallback
      if (firebaseDb) {
        const { id: rId, ...rData } = botReply;
        await setDoc(doc(firebaseDb, "chats", rId), rData);
      } else {
        fallbackChatMessages.push(botReply);
        if (fallbackChatMessages.length > 80) fallbackChatMessages.shift();
      }

      res.json(botReply);

    } catch (err: any) {
      console.error("Bot reply failure:", err);
      res.status(500).json({ error: "Failed to process bot response" });
    }
  });

  // AI Assistant endpoint
  app.post("/api/gemini", async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      
      if (!ai) {
        return res.json({
          text: `[সিস্টেম ডেমো মোড] দুঃখিত, ব্যাকএন্ডে API কী সক্রিয় নেই। তবে আপনার জন্য একটি জেনারেটেড ডেমো উত্তর দেওয়া হলো:\n\nআপনার প্রশ্ন: "${prompt}"\n\nসোয়েটার বা গার্মেন্টস তৈরিতে সাধারণত সুতা (Yarn Quality), বোনা (Knitting Precision), এবং লিঙ্কিং (Linking & Stitch Quality) অত্যন্ত গুরুত্বপূর্ণ। কাটিং ও সেলাইয়ের সময় লাইনের টার্গেট পূরণ করতে হলে প্রতি ঘণ্টার প্রোডাকশন নিরীক্ষণ করা উচিত এবং কর্মীদের কাজের স্পীড বাড়াতে লে-আউট পরিবর্তন করা প্রয়োজন। এআই এজেন্ট এখন ডেমো মেমরি দ্বারা উত্তর দিচ্ছে। মূল উত্তরের জন্য সেটিংসে API কী যুক্ত করুন!`
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || "You are a professional garment and sweater factory technical operations manager. Answer queries with direct, highly helpful instructions. Communicate politely in Bengali or English.",
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Failed to generate content:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Serve static production bundle or mount Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
