import { useState, useEffect, useRef, useCallback } from "react";

// ─── Translation Data ───────────────────────────────────────────────────────
const T = {
  en: {
    appName: "JanSehat",
    tagline: "Smart Healthcare for Every Citizen",
    nav: { home: "Home", book: "Book Appointment", queue: "Queue Status", emergency: "Emergency", admin: "Admin", helpdesk: "Helpdesk" },
    hero: { title: "Your Health, Our Priority", sub: "Book appointments, skip queues, get timely care — all in one place.", cta: "Book Appointment", emergency: "Emergency Slot" },
    dept: "Select Department",
    doctor: "Select Doctor",
    date: "Select Date",
    slot: "Select Time Slot",
    name: "Full Name",
    phone: "Phone Number",
    age: "Age",
    bookBtn: "Book Appointment",
    tokenMsg: "Your Token Number",
    queuePos: "Queue Position",
    waitTime: "Estimated Wait",
    mins: "mins",
    deptList: ["General OPD", "Cardiology", "Orthopaedics", "Pediatrics", "Gynecology", "Neurology", "Dermatology", "ENT", "Ophthalmology", "Psychiatry", "Dentistry", "Emergency"],
    available: "Available",
    unavailable: "Unavailable",
    beds: "Beds Available",
    ambulance: "Ambulance",
    doctors: "Doctors",
    reminder: "Reminder Set ✓",
    smsAlert: "SMS Alert Sent ✓",
    confirmTitle: "Appointment Confirmed!",
    voice: "Voice Book",
    listening: "Listening...",
    stopVoice: "Stop",
    lang: "Language",
    adminTitle: "Admin Dashboard",
    totalAppts: "Total Appointments",
    avgWait: "Avg Wait Time",
    chatPlaceholder: "Ask me anything about JanSehat...",
    send: "Send",
    healthIssue: "Describe your health issue",
    symptoms: "Select Symptoms",
    emergency_book: "Book Emergency Slot",
    noSlots: "No slots available",
    loading: "Loading...",
  },
  hi: {
    appName: "जनसेहत",
    tagline: "हर नागरिक के लिए स्मार्ट स्वास्थ्य सेवा",
    nav: { home: "होम", book: "अपॉइंटमेंट बुक करें", queue: "कतार स्थिति", emergency: "आपातकाल", admin: "व्यवस्थापक", helpdesk: "सहायता" },
    hero: { title: "आपका स्वास्थ्य, हमारी प्राथमिकता", sub: "अपॉइंटमेंट बुक करें, कतार से बचें — सब एक जगह।", cta: "अपॉइंटमेंट बुक करें", emergency: "आपातकालीन स्लॉट" },
    dept: "विभाग चुनें",
    doctor: "डॉक्टर चुनें",
    date: "तारीख चुनें",
    slot: "समय स्लॉट चुनें",
    name: "पूरा नाम",
    phone: "फ़ोन नंबर",
    age: "आयु",
    bookBtn: "अपॉइंटमेंट बुक करें",
    tokenMsg: "आपका टोकन नंबर",
    queuePos: "कतार में स्थान",
    waitTime: "अनुमानित प्रतीक्षा",
    mins: "मिनट",
    deptList: ["सामान्य OPD", "हृदय रोग", "अस्थि रोग", "बाल रोग", "स्त्री रोग", "न्यूरोलॉजी", "त्वचा रोग", "कान-नाक-गला", "नेत्र रोग", "मनोचिकित्सा", "दंत चिकित्सा", "आपातकाल"],
    available: "उपलब्ध",
    unavailable: "अनुपलब्ध",
    beds: "बिस्तर उपलब्ध",
    ambulance: "एम्बुलेंस",
    doctors: "डॉक्टर",
    reminder: "रिमाइंडर सेट ✓",
    smsAlert: "SMS अलर्ट भेजा ✓",
    confirmTitle: "अपॉइंटमेंट की पुष्टि हुई!",
    voice: "आवाज़ से बुक करें",
    listening: "सुन रहा है...",
    stopVoice: "रोकें",
    lang: "भाषा",
    adminTitle: "व्यवस्थापक डैशबोर्ड",
    totalAppts: "कुल अपॉइंटमेंट",
    avgWait: "औसत प्रतीक्षा समय",
    chatPlaceholder: "जनसेहत के बारे में कुछ भी पूछें...",
    send: "भेजें",
    healthIssue: "अपनी स्वास्थ्य समस्या बताएं",
    symptoms: "लक्षण चुनें",
    emergency_book: "आपातकालीन स्लॉट बुक करें",
    noSlots: "कोई स्लॉट उपलब्ध नहीं",
    loading: "लोड हो रहा है...",
  },
  mr: {
    appName: "जनआरोग्य",
    tagline: "प्रत्येक नागरिकासाठी स्मार्ट आरोग्यसेवा",
    nav: { home: "मुखपृष्ठ", book: "अपॉइंटमेंट बुक करा", queue: "रांग स्थिती", emergency: "आणीबाणी", admin: "प्रशासक", helpdesk: "मदत" },
    hero: { title: "तुमचे आरोग्य, आमची जबाबदारी", sub: "अपॉइंटमेंट बुक करा, रांगेत थांबणे टाळा.", cta: "अपॉइंटमेंट बुक करा", emergency: "आणीबाणी स्लॉट" },
    dept: "विभाग निवडा",
    doctor: "डॉक्टर निवडा",
    date: "तारीख निवडा",
    slot: "वेळ स्लॉट निवडा",
    name: "पूर्ण नाव",
    phone: "फोन नंबर",
    age: "वय",
    bookBtn: "अपॉइंटमेंट बुक करा",
    tokenMsg: "तुमचा टोकन नंबर",
    queuePos: "रांगेतील स्थान",
    waitTime: "अंदाजे प्रतीक्षा",
    mins: "मिनिटे",
    deptList: ["सामान्य OPD", "हृदयरोग", "अस्थिरोग", "बालरोग", "स्त्रीरोग", "न्यूरोलॉजी", "त्वचारोग", "कान-नाक-घसा", "नेत्ररोग", "मनोचिकित्सा", "दंतचिकित्सा", "आणीबाणी"],
    available: "उपलब्ध",
    unavailable: "अनुपलब्ध",
    beds: "बेड उपलब्ध",
    ambulance: "रुग्णवाहिका",
    doctors: "डॉक्टर",
    reminder: "रिमाइंडर सेट ✓",
    smsAlert: "SMS अलर्ट पाठवला ✓",
    confirmTitle: "अपॉइंटमेंट निश्चित झाली!",
    voice: "आवाजाने बुक करा",
    listening: "ऐकत आहे...",
    stopVoice: "थांबा",
    lang: "भाषा",
    adminTitle: "प्रशासक डॅशबोर्ड",
    totalAppts: "एकूण अपॉइंटमेंट",
    avgWait: "सरासरी प्रतीक्षा वेळ",
    chatPlaceholder: "जनआरोग्याबद्दल काहीही विचारा...",
    send: "पाठवा",
    healthIssue: "तुमची आरोग्य समस्या सांगा",
    symptoms: "लक्षणे निवडा",
    emergency_book: "आणीबाणी स्लॉट बुक करा",
    noSlots: "कोणतेही स्लॉट उपलब्ध नाही",
    loading: "लोड होत आहे...",
  },
};

// ─── Mock Data ───────────────────────────────────────────────────────────────
const DOCTORS = {
  "General OPD": [
    { id: 1, name: "Dr. Priya Sharma", available: true, nextSlot: "10:30 AM", patients: 8, maxPatients: 20, avgTime: 8 },
    { id: 2, name: "Dr. Ramesh Gupta", available: true, nextSlot: "11:00 AM", patients: 12, maxPatients: 20, avgTime: 7 },
  ],
  Cardiology: [
    { id: 3, name: "Dr. Anil Mehta", available: true, nextSlot: "09:30 AM", patients: 5, maxPatients: 15, avgTime: 15 },
    { id: 4, name: "Dr. Sunita Patel", available: false, nextSlot: "02:00 PM", patients: 0, maxPatients: 15, avgTime: 15 },
  ],
  Orthopaedics: [
    { id: 5, name: "Dr. Vikram Singh", available: true, nextSlot: "10:00 AM", patients: 3, maxPatients: 12, avgTime: 20 },
  ],
  Pediatrics: [
    { id: 6, name: "Dr. Kavya Nair", available: true, nextSlot: "09:00 AM", patients: 10, maxPatients: 18, avgTime: 10 },
    { id: 7, name: "Dr. Mohan Das", available: true, nextSlot: "11:30 AM", patients: 6, maxPatients: 18, avgTime: 10 },
  ],
  Gynecology: [{ id: 8, name: "Dr. Meera Joshi", available: true, nextSlot: "10:15 AM", patients: 7, maxPatients: 14, avgTime: 12 }],
  Neurology: [{ id: 9, name: "Dr. Suresh Verma", available: true, nextSlot: "09:45 AM", patients: 4, maxPatients: 10, avgTime: 20 }],
  Dermatology: [{ id: 10, name: "Dr. Anita Rao", available: true, nextSlot: "10:30 AM", patients: 9, maxPatients: 16, avgTime: 8 }],
  ENT: [{ id: 11, name: "Dr. Kiran Kumar", available: false, nextSlot: "03:00 PM", patients: 0, maxPatients: 14, avgTime: 10 }],
  Ophthalmology: [{ id: 12, name: "Dr. Deepa Iyer", available: true, nextSlot: "09:15 AM", patients: 6, maxPatients: 14, avgTime: 12 }],
  Psychiatry: [{ id: 13, name: "Dr. Rajiv Bose", available: true, nextSlot: "11:00 AM", patients: 3, maxPatients: 8, avgTime: 30 }],
  Dentistry: [{ id: 14, name: "Dr. Pooja Malhotra", available: true, nextSlot: "10:00 AM", patients: 5, maxPatients: 12, avgTime: 20 }],
  Emergency: [
    { id: 15, name: "Dr. Amit Saxena", available: true, nextSlot: "IMMEDIATE", patients: 2, maxPatients: 999, avgTime: 15 },
    { id: 16, name: "Dr. Fatima Khan", available: true, nextSlot: "IMMEDIATE", patients: 1, maxPatients: 999, avgTime: 15 },
  ],
};

const TIME_SLOTS = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM"];

const SYMPTOMS_MAP = {
  "Chest pain / Heart issues": "Cardiology",
  "Bone / Joint pain": "Orthopaedics",
  "Child health": "Pediatrics",
  "Women's health": "Gynecology",
  "Headache / Seizures": "Neurology",
  "Skin problems": "Dermatology",
  "Ear / Nose / Throat": "ENT",
  "Eye problems": "Ophthalmology",
  "Mental health": "Psychiatry",
  "Dental issues": "Dentistry",
  "Fever / Cold / General": "General OPD",
  "Emergency / Critical": "Emergency",
};

const CHATBOT_RESPONSES = {
  appointment: "You can book an appointment by clicking 'Book Appointment' in the navigation. Select your department, doctor, date, and available time slot.",
  timing: "OPD timings: Monday–Saturday, 9:00 AM – 5:00 PM. Emergency services are available 24/7.",
  doctor: "You can check doctor availability in the 'Book Appointment' section or the 'Queue Status' page.",
  queue: "Your queue position and estimated wait time are shown on your token confirmation screen and the Queue Status page.",
  emergency: "For emergencies, click the red 'Emergency Slot' button for immediate assistance or call 108.",
  bed: "Current bed availability is shown on the home page dashboard. You can also check with the admin.",
  ambulance: "Ambulance services are available 24/7. Call 108 or book through the Emergency section.",
  cancel: "To cancel an appointment, please call the hospital helpline at 1800-XXX-XXXX or visit the counter.",
  default: "I'm JanSehat Assistant. I can help with: appointment booking, doctor availability, queue status, hospital timings, emergency services, and more. What would you like to know?",
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function generateToken() {
  return "JS-" + Math.floor(1000 + Math.random() * 9000);
}
function calcWait(patients, avgTime) {
  return patients * avgTime;
}
function getBotResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes("appoint") || m.includes("book")) return CHATBOT_RESPONSES.appointment;
  if (m.includes("time") || m.includes("hour") || m.includes("timing")) return CHATBOT_RESPONSES.timing;
  if (m.includes("doctor") || m.includes("dr")) return CHATBOT_RESPONSES.doctor;
  if (m.includes("queue") || m.includes("wait") || m.includes("token")) return CHATBOT_RESPONSES.queue;
  if (m.includes("emergency") || m.includes("urgent")) return CHATBOT_RESPONSES.emergency;
  if (m.includes("bed")) return CHATBOT_RESPONSES.bed;
  if (m.includes("ambulance") || m.includes("108")) return CHATBOT_RESPONSES.ambulance;
  if (m.includes("cancel")) return CHATBOT_RESPONSES.cancel;
  return CHATBOT_RESPONSES.default;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function JanSehat() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [appointments, setAppointments] = useState([]);
  const [confirmed, setConfirmed] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ from: "bot", text: "Hello! I'm JanSehat Assistant. How can I help you today?" }]);
  const [chatInput, setChatInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [notification, setNotification] = useState(null);
  const [adminView, setAdminView] = useState("overview");
  const [bedCount] = useState({ general: 45, icu: 8, emergency: 12, total: 120, occupied: 67 });
  const [ambulances] = useState([{ id: "AMB-01", status: "available" }, { id: "AMB-02", status: "dispatched" }, { id: "AMB-03", status: "available" }, { id: "AMB-04", status: "maintenance" }]);
  const [liveQueue, setLiveQueue] = useState({ "General OPD": 8, Cardiology: 5, Pediatrics: 10, Orthopaedics: 3 });
  const t = T[lang];

  // Live queue ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveQueue(q => {
        const keys = Object.keys(q);
        const updated = { ...q };
        keys.forEach(k => { if (Math.random() > 0.6) updated[k] = Math.max(0, updated[k] + (Math.random() > 0.5 ? 1 : -1)); });
        return updated;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const showNotif = (msg) => { setNotification(msg); setTimeout(() => setNotification(null), 3500); };

  const handleBook = (data) => {
    const token = generateToken();
    const doc = (DOCTORS[data.dept] || []).find(d => d.name === data.doctor) || {};
    const queuePos = (liveQueue[data.dept] || 0) + 1;
    const waitMins = calcWait(queuePos, doc.avgTime || 10);
    const appt = { ...data, token, queuePos, waitMins, id: Date.now(), status: "confirmed", isEmergency: data.isEmergency || false };
    setAppointments(prev => [...prev, appt]);
    setConfirmed(appt);
    setLiveQueue(q => ({ ...q, [data.dept]: (q[data.dept] || 0) + 1 }));
    showNotif(`${t.smsAlert} — Token: ${token}`);
    setPage("confirmation");
  };

  return (
    <div style={{ fontFamily: "'Noto Sans', 'Hind', sans-serif", minHeight: "100vh", background: "#f0f7ff", color: "#1a2340" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700;800&family=Hind:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #e8f0fe; } ::-webkit-scrollbar-thumb { background: #1565c0; border-radius: 3px; }
        .btn-primary { background: linear-gradient(135deg, #1565c0, #0d47a1); color: white; border: none; padding: 12px 24px; border-radius: 10px; font-weight: 700; cursor: pointer; font-size: 15px; transition: all 0.2s; box-shadow: 0 4px 15px rgba(21,101,192,0.3); }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(21,101,192,0.4); }
        .btn-emergency { background: linear-gradient(135deg, #c62828, #b71c1c); color: white; border: none; padding: 12px 24px; border-radius: 10px; font-weight: 700; cursor: pointer; font-size: 15px; transition: all 0.2s; box-shadow: 0 4px 15px rgba(198,40,40,0.3); animation: pulse-red 2s infinite; }
        .btn-emergency:hover { transform: translateY(-2px); }
        @keyframes pulse-red { 0%,100% { box-shadow: 0 4px 15px rgba(198,40,40,0.3); } 50% { box-shadow: 0 4px 25px rgba(198,40,40,0.6); } }
        .card { background: white; border-radius: 16px; box-shadow: 0 2px 20px rgba(21,101,192,0.08); padding: 24px; }
        .input-field { width: 100%; padding: 12px 16px; border: 2px solid #e3f2fd; border-radius: 10px; font-size: 15px; outline: none; transition: border 0.2s; font-family: inherit; }
        .input-field:focus { border-color: #1565c0; }
        .badge-green { background: #e8f5e9; color: #2e7d32; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .badge-red { background: #ffebee; color: #c62828; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .badge-orange { background: #fff3e0; color: #e65100; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .nav-link { padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.2s; font-size: 14px; }
        .nav-link:hover { background: #e3f2fd; }
        .nav-link.active { background: #1565c0; color: white; }
        .token-box { background: linear-gradient(135deg, #1565c0, #0d47a1); color: white; border-radius: 20px; padding: 32px; text-align: center; }
        .stat-card { background: white; border-radius: 16px; padding: 20px; box-shadow: 0 2px 16px rgba(21,101,192,0.08); border-left: 4px solid #1565c0; }
        .chat-bubble-bot { background: #e3f2fd; border-radius: 16px 16px 16px 4px; padding: 10px 14px; max-width: 80%; margin: 4px 0; }
        .chat-bubble-user { background: #1565c0; color: white; border-radius: 16px 16px 4px 16px; padding: 10px 14px; max-width: 80%; margin: 4px 0 4px auto; }
        .slot-btn { padding: 8px 14px; border: 2px solid #1565c0; border-radius: 8px; background: white; color: #1565c0; cursor: pointer; font-weight: 600; font-size: 13px; transition: all 0.15s; }
        .slot-btn:hover, .slot-btn.selected { background: #1565c0; color: white; }
        .dept-card { padding: 16px; border: 2px solid #e3f2fd; border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: center; font-weight: 600; font-size: 13px; }
        .dept-card:hover, .dept-card.selected { border-color: #1565c0; background: #e3f2fd; color: #1565c0; }
        .pulse-dot { width: 10px; height: 10px; border-radius: 50%; background: #4caf50; animation: pulse-dot 1.5s infinite; display: inline-block; margin-right: 6px; }
        @keyframes pulse-dot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }
        .fade-in { animation: fadeIn 0.4s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .progress-bar { height: 8px; border-radius: 4px; background: #e3f2fd; overflow: hidden; }
        .progress-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, #1565c0, #42a5f5); transition: width 0.5s; }
        @media (max-width: 600px) { .hide-mobile { display: none !important; } }
      `}</style>

      {/* Notification Toast */}
      {notification && (
        <div style={{ position: "fixed", top: 20, right: 20, background: "#1b5e20", color: "white", padding: "14px 22px", borderRadius: 12, zIndex: 9999, fontWeight: 600, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", animation: "fadeIn 0.3s ease" }}>
          🔔 {notification}
        </div>
      )}

      {/* Header */}
      <header style={{ background: "white", borderBottom: "2px solid #e3f2fd", padding: "0 20px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(21,101,192,0.08)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", gap: 16, height: 64 }}>
          <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#1565c0,#0d47a1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 20 }}>🏥</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, color: "#1565c0", lineHeight: 1 }}>{t.appName}</div>
              <div style={{ fontSize: 10, color: "#78909c" }}>{t.tagline}</div>
            </div>
          </div>
          <nav style={{ display: "flex", gap: 4, marginLeft: 20, flexWrap: "wrap" }} className="hide-mobile">
            {Object.entries(t.nav).map(([key, label]) => (
              <span key={key} className={`nav-link ${page === key ? "active" : ""}`} onClick={() => setPage(key)}>{label}</span>
            ))}
          </nav>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
            <select className="input-field" style={{ width: "auto", padding: "6px 10px", fontSize: 13 }} value={lang} onChange={e => setLang(e.target.value)}>
              <option value="en">🇬🇧 English</option>
              <option value="hi">🇮🇳 हिंदी</option>
              <option value="mr">🇮🇳 मराठी</option>
            </select>
            <button className="btn-emergency" style={{ padding: "8px 14px", fontSize: 13 }} onClick={() => setPage("emergency")}>🚨 {t.nav.emergency}</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px" }}>
        {page === "home" && <HomePage t={t} liveQueue={liveQueue} bedCount={bedCount} ambulances={ambulances} setPage={setPage} lang={lang} />}
        {page === "book" && <BookingPage t={t} onBook={handleBook} isEmergency={false} lang={lang} />}
        {page === "emergency" && <BookingPage t={t} onBook={handleBook} isEmergency={true} lang={lang} />}
        {page === "queue" && <QueuePage t={t} liveQueue={liveQueue} appointments={appointments} />}
        {page === "confirmation" && confirmed && <ConfirmationPage t={t} appt={confirmed} setPage={setPage} showNotif={showNotif} />}
        {page === "admin" && <AdminPage t={t} appointments={appointments} liveQueue={liveQueue} bedCount={bedCount} ambulances={ambulances} adminView={adminView} setAdminView={setAdminView} />}
        {page === "helpdesk" && <HelpdeskPage t={t} />}
      </main>

      {/* Floating Chatbot */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 200 }}>
        {chatOpen && (
          <div className="fade-in" style={{ width: 340, background: "white", borderRadius: 20, boxShadow: "0 8px 40px rgba(21,101,192,0.2)", marginBottom: 12, overflow: "hidden", border: "2px solid #e3f2fd" }}>
            <div style={{ background: "linear-gradient(135deg,#1565c0,#0d47a1)", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "white", fontWeight: 700 }}>🤖 JanSehat Assistant</div>
              <span style={{ color: "white", cursor: "pointer", fontSize: 18 }} onClick={() => setChatOpen(false)}>✕</span>
            </div>
            <div style={{ height: 280, overflowY: "auto", padding: 16 }}>
              {chatMessages.map((m, i) => (
                <div key={i} className={m.from === "bot" ? "chat-bubble-bot" : "chat-bubble-user"} style={{ fontSize: 14 }}>{m.text}</div>
              ))}
            </div>
            <div style={{ padding: 12, borderTop: "1px solid #e3f2fd", display: "flex", gap: 8 }}>
              <input className="input-field" style={{ flex: 1 }} placeholder={t.chatPlaceholder} value={chatInput} onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && chatInput.trim()) { const q = chatInput.trim(); setChatMessages(prev => [...prev, { from: "user", text: q }, { from: "bot", text: getBotResponse(q) }]); setChatInput(""); }}} />
              <button className="btn-primary" style={{ padding: "10px 16px" }} onClick={() => { if (chatInput.trim()) { const q = chatInput.trim(); setChatMessages(prev => [...prev, { from: "user", text: q }, { from: "bot", text: getBotResponse(q) }]); setChatInput(""); } }}>{t.send}</button>
            </div>
          </div>
        )}
        <button onClick={() => setChatOpen(!chatOpen)} style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#1565c0,#0d47a1)", border: "none", color: "white", fontSize: 26, cursor: "pointer", boxShadow: "0 4px 20px rgba(21,101,192,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {chatOpen ? "✕" : "💬"}
        </button>
      </div>
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage({ t, liveQueue, bedCount, ambulances, setPage, lang }) {
  const availableAmbs = ambulances.filter(a => a.status === "available").length;
  const bedPct = Math.round((bedCount.occupied / bedCount.total) * 100);

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #1565c0 0%, #0d47a1 50%, #1a237e 100%)", borderRadius: 24, padding: "48px 40px", color: "white", marginBottom: 28, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -60, right: 80, width: 150, height: 150, background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
        <div style={{ fontSize: 14, marginBottom: 8, opacity: 0.8 }}><span className="pulse-dot" style={{ background: "#69f0ae" }} />Government of India — Smart Health Initiative</div>
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 12, lineHeight: 1.2 }}>{t.hero.title}</h1>
        <p style={{ opacity: 0.85, fontSize: 16, marginBottom: 28, maxWidth: 520 }}>{t.hero.sub}</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn-primary" style={{ background: "white", color: "#1565c0" }} onClick={() => setPage("book")}>📅 {t.hero.cta}</button>
          <button className="btn-emergency" onClick={() => setPage("emergency")}>🚨 {t.hero.emergency}</button>
          <button onClick={() => setPage("queue")} style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)", color: "white", padding: "12px 24px", borderRadius: 10, fontWeight: 700, cursor: "pointer", fontSize: 15 }}>📋 Queue Status</button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { icon: "🛏️", label: t.beds, value: `${bedCount.total - bedCount.occupied}/${bedCount.total}`, color: "#1565c0" },
          { icon: "🚑", label: t.ambulance, value: `${availableAmbs}/4 ${t.available}`, color: "#2e7d32" },
          { icon: "👨‍⚕️", label: t.doctors, value: `${Object.values(DOCTORS).flat().filter(d=>d.available).length} Online`, color: "#6a1b9a" },
          { icon: "🏥", label: "ICU Beds", value: `${bedCount.icu} ${t.available}`, color: "#c62828" },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ borderLeftColor: s.color }}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.color, margin: "4px 0" }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "#78909c", fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Bed Capacity */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: "#1565c0" }}>🏥 Hospital Capacity Overview</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
          {[
            { label: "General Wards", total: bedCount.general + 20, occ: 32, color: "#1565c0" },
            { label: "ICU", total: bedCount.icu, occ: 5, color: "#c62828" },
            { label: "Emergency", total: bedCount.emergency, occ: 7, color: "#e65100" },
            { label: "Pediatric", total: 20, occ: 11, color: "#2e7d32" },
          ].map((b, i) => {
            const pct = Math.round((b.occ / b.total) * 100);
            return (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{b.label}</span>
                  <span style={{ fontSize: 13, color: "#78909c" }}>{b.total - b.occ} free / {b.total}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${b.color}, ${b.color}88)` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Queue + Ambulance */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: "#1565c0" }}>📊 Live Queue Status</h3>
          {Object.entries(liveQueue).map(([dept, count]) => {
            const doc = (DOCTORS[dept] || []).find(d => d.available);
            const wait = calcWait(count, doc?.avgTime || 10);
            return (
              <div key={dept} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{dept}</span>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "#78909c" }}>{count} patients</span>
                  <span className={wait > 40 ? "badge-red" : wait > 20 ? "badge-orange" : "badge-green"}>{wait} {T["en"].mins}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: "#1565c0" }}>🚑 Ambulance Fleet</h3>
          {ambulances.map(a => (
            <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
              <div style={{ fontWeight: 600 }}>🚑 {a.id}</div>
              <span className={a.status === "available" ? "badge-green" : a.status === "dispatched" ? "badge-orange" : "badge-red"}>{a.status.toUpperCase()}</span>
            </div>
          ))}
          <button className="btn-emergency" style={{ width: "100%", marginTop: 16 }} onClick={() => alert("Emergency call placed to 108. Ambulance dispatched!")}>📞 Call Ambulance (108)</button>
        </div>
      </div>
    </div>
  );
}

// ─── Booking Page ─────────────────────────────────────────────────────────────
function BookingPage({ t, onBook, isEmergency, lang }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", age: "", dept: isEmergency ? "Emergency" : "", doctor: "", date: "", slot: "", symptom: "", isEmergency });
  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const recognitionRef = useRef(null);

  const depts = isEmergency ? ["Emergency"] : Object.keys(DOCTORS);
  const doctors = DOCTORS[form.dept] || [];
  const today = new Date().toISOString().split("T")[0];

  const startVoice = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setVoiceStatus("Voice not supported in this browser. Please use Chrome.");
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onstart = () => { setIsListening(true); setVoiceStatus(t.listening); };
    rec.onresult = (e) => {
      const txt = e.results[0][0].transcript.toLowerCase();
      setVoiceStatus(`Heard: "${txt}"`);
      // Parse voice for dept
      const deptFound = depts.find(d => txt.includes(d.toLowerCase().split(" ")[0]));
      if (deptFound) setForm(f => ({ ...f, dept: deptFound }));
      // Parse name
      const nameMatch = txt.match(/(?:my name is|i am|name is) ([a-z\s]+)/i);
      if (nameMatch) setForm(f => ({ ...f, name: nameMatch[1].trim() }));
      // Parse phone
      const phoneMatch = txt.match(/\d{10}/);
      if (phoneMatch) setForm(f => ({ ...f, phone: phoneMatch[0] }));
      setIsListening(false);
    };
    rec.onerror = () => { setIsListening(false); setVoiceStatus("Voice error. Try again."); };
    rec.onend = () => setIsListening(false);
    rec.start();
    recognitionRef.current = rec;
  };

  const stopVoice = () => { recognitionRef.current?.stop(); setIsListening(false); };

  const canProceed1 = form.name && form.phone && form.age;
  const canProceed2 = form.dept && form.doctor;
  const canProceed3 = form.date && form.slot;

  return (
    <div className="fade-in">
      <div className="card" style={{ maxWidth: 700, margin: "0 auto" }}>
        {isEmergency && (
          <div style={{ background: "#ffebee", border: "2px solid #c62828", borderRadius: 12, padding: 16, marginBottom: 20, display: "flex", gap: 12 }}>
            <span style={{ fontSize: 28 }}>🚨</span>
            <div><div style={{ fontWeight: 700, color: "#c62828", fontSize: 16 }}>Emergency Booking</div><div style={{ color: "#b71c1c", fontSize: 14 }}>You will be assigned an immediate slot. Please proceed to Emergency ward upon arrival.</div></div>
          </div>
        )}

        <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ flex: 1, height: 6, borderRadius: 3, background: step >= s ? "#1565c0" : "#e3f2fd", transition: "background 0.3s" }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, fontSize: 13, color: "#78909c" }}>
          <span style={{ color: step >= 1 ? "#1565c0" : undefined, fontWeight: step === 1 ? 700 : 400 }}>1. Patient Info</span>
          <span style={{ color: step >= 2 ? "#1565c0" : undefined, fontWeight: step === 2 ? 700 : 400 }}>2. Department & Doctor</span>
          <span style={{ color: step >= 3 ? "#1565c0" : undefined, fontWeight: step === 3 ? 700 : 400 }}>3. Date & Time</span>
        </div>

        {/* Voice Module */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center", background: "#e3f2fd", padding: 12, borderRadius: 12 }}>
          <span style={{ fontSize: 20 }}>🎤</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#1565c0" }}>{t.voice}</div>
            {voiceStatus && <div style={{ fontSize: 12, color: "#546e7a", marginTop: 2 }}>{voiceStatus}</div>}
          </div>
          {!isListening ? (
            <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 13 }} onClick={startVoice}>🎙️ {t.voice}</button>
          ) : (
            <button onClick={stopVoice} style={{ padding: "8px 16px", fontSize: 13, background: "#c62828", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700 }}>{t.stopVoice}</button>
          )}
        </div>

        {step === 1 && (
          <div className="fade-in">
            <h3 style={{ fontWeight: 700, marginBottom: 16, color: "#1565c0" }}>Patient Information</h3>
            {/* Symptom Helper */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>{t.healthIssue}</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 8 }}>
                {Object.keys(SYMPTOMS_MAP).map(s => (
                  <div key={s} className={`dept-card ${form.symptom === s ? "selected" : ""}`} style={{ fontSize: 12, padding: 10 }} onClick={() => setForm(f => ({ ...f, symptom: s, dept: SYMPTOMS_MAP[s] }))}>{s}</div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ gridColumn: "1/-1" }}>
                <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 6 }}>{t.name} *</label>
                <input className="input-field" placeholder={t.name} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 6 }}>{t.phone} *</label>
                <input className="input-field" placeholder="10-digit number" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} maxLength={10} />
              </div>
              <div>
                <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 6 }}>{t.age} *</label>
                <input className="input-field" placeholder={t.age} type="number" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} />
              </div>
            </div>
            <button className="btn-primary" style={{ marginTop: 20, width: "100%" }} disabled={!canProceed1} onClick={() => setStep(2)}>Next →</button>
          </div>
        )}

        {step === 2 && (
          <div className="fade-in">
            <h3 style={{ fontWeight: 700, marginBottom: 16, color: "#1565c0" }}>Select Department & Doctor</h3>
            <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>{t.dept}</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 8, marginBottom: 20 }}>
              {depts.map(d => (
                <div key={d} className={`dept-card ${form.dept === d ? "selected" : ""}`} onClick={() => setForm(f => ({ ...f, dept: d, doctor: "" }))}>{d}</div>
              ))}
            </div>
            {form.dept && (
              <>
                <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>{t.doctor}</label>
                {doctors.map(doc => (
                  <div key={doc.id} onClick={() => doc.available && setForm(f => ({ ...f, doctor: doc.name }))} style={{ padding: 14, border: `2px solid ${form.doctor === doc.name ? "#1565c0" : "#e3f2fd"}`, borderRadius: 12, marginBottom: 10, cursor: doc.available ? "pointer" : "not-allowed", opacity: doc.available ? 1 : 0.5, background: form.doctor === doc.name ? "#e3f2fd" : "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{doc.name}</div>
                      <div style={{ fontSize: 13, color: "#78909c" }}>Next slot: {doc.nextSlot} • {doc.patients}/{doc.maxPatients} patients</div>
                    </div>
                    <span className={doc.available ? "badge-green" : "badge-red"}>{doc.available ? t.available : t.unavailable}</span>
                  </div>
                ))}
              </>
            )}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, padding: 12, border: "2px solid #1565c0", borderRadius: 10, background: "white", color: "#1565c0", fontWeight: 700, cursor: "pointer" }}>← Back</button>
              <button className="btn-primary" style={{ flex: 2 }} disabled={!canProceed2} onClick={() => setStep(3)}>Next →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="fade-in">
            <h3 style={{ fontWeight: 700, marginBottom: 16, color: "#1565c0" }}>Select Date & Time</h3>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>{t.date}</label>
              <input className="input-field" type="date" min={today} value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            {isEmergency ? (
              <div style={{ background: "#ffebee", border: "2px solid #c62828", borderRadius: 12, padding: 16 }}>
                <div style={{ fontWeight: 700, color: "#c62828" }}>🚨 Emergency Slot: IMMEDIATE</div>
                <div style={{ fontSize: 14, color: "#b71c1c" }}>You will be attended immediately upon arrival.</div>
              </div>
            ) : (
              <>
                <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>{t.slot}</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {TIME_SLOTS.map(s => (
                    <button key={s} className={`slot-btn ${form.slot === s ? "selected" : ""}`} onClick={() => setForm(f => ({ ...f, slot: s }))}>{s}</button>
                  ))}
                </div>
              </>
            )}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, padding: 12, border: "2px solid #1565c0", borderRadius: 10, background: "white", color: "#1565c0", fontWeight: 700, cursor: "pointer" }}>← Back</button>
              <button className={isEmergency ? "btn-emergency" : "btn-primary"} style={{ flex: 2 }} disabled={!form.date || (!form.slot && !isEmergency)} onClick={() => onBook({ ...form, slot: isEmergency ? "IMMEDIATE" : form.slot })}>
                {isEmergency ? "🚨 " + t.emergency_book : "✅ " + t.bookBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Confirmation Page ────────────────────────────────────────────────────────
function ConfirmationPage({ t, appt, setPage, showNotif }) {
  const [timeLeft, setTimeLeft] = useState(appt.waitMins * 60);

  useEffect(() => {
    const iv = setInterval(() => setTimeLeft(p => Math.max(0, p - 1)), 1000);
    return () => clearInterval(iv);
  }, []);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="fade-in" style={{ maxWidth: 600, margin: "0 auto" }}>
      <div className="token-box" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{t.confirmTitle}</h2>
        <div style={{ opacity: 0.8, marginBottom: 20 }}>{appt.isEmergency ? "🚨 Emergency slot assigned" : "Regular appointment confirmed"}</div>
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: 4, background: "rgba(255,255,255,0.15)", borderRadius: 16, padding: "12px 24px", display: "inline-block", marginBottom: 8 }}>{appt.token}</div>
        <div style={{ opacity: 0.9, fontSize: 14 }}>{t.tokenMsg}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#1565c0" }}>{appt.isEmergency ? "NOW" : `#${appt.queuePos}`}</div>
          <div style={{ fontSize: 13, color: "#78909c" }}>{t.queuePos}</div>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: appt.isEmergency ? "#c62828" : "#2e7d32" }}>
            {appt.isEmergency ? "0 min" : `${mins}m ${secs.toString().padStart(2, "0")}s`}
          </div>
          <div style={{ fontSize: 13, color: "#78909c" }}>{t.waitTime}</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 12, color: "#1565c0" }}>📋 Appointment Details</h3>
        {[
          ["👤 Patient", appt.name],
          ["📱 Phone", appt.phone],
          ["🏥 Department", appt.dept],
          ["👨‍⚕️ Doctor", appt.doctor],
          ["📅 Date", appt.date],
          ["🕐 Time", appt.slot],
          ["🎫 Token", appt.token],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
            <span style={{ fontSize: 14, color: "#78909c" }}>{k}</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <button className="btn-primary" onClick={() => { showNotif(t.smsAlert + " — " + appt.token); }}>📱 {t.smsAlert}</button>
        <button className="btn-primary" style={{ background: "linear-gradient(135deg,#2e7d32,#1b5e20)" }} onClick={() => { showNotif(t.reminder); }}>⏰ {t.reminder}</button>
      </div>

      <button className="btn-primary" style={{ width: "100%" }} onClick={() => setPage("queue")}>📊 View Queue Status</button>
    </div>
  );
}

// ─── Queue Page ───────────────────────────────────────────────────────────────
function QueuePage({ t, liveQueue, appointments }) {
  return (
    <div className="fade-in">
      <h2 style={{ fontWeight: 800, marginBottom: 20, color: "#1565c0" }}>📊 {t.nav.queue}</h2>
      {appointments.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Your Appointments</h3>
          {appointments.map(a => {
            const doc = (DOCTORS[a.dept] || []).find(d => d.name === a.doctor);
            const currentQueue = liveQueue[a.dept] || 0;
            const updatedPos = Math.max(1, a.queuePos - Math.floor(Math.random() * 2));
            const updatedWait = calcWait(updatedPos, doc?.avgTime || 10);
            return (
              <div key={a.id} className="card" style={{ marginBottom: 12, borderLeft: `4px solid ${a.isEmergency ? "#c62828" : "#1565c0"}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <span style={{ fontWeight: 800, fontSize: 20, color: "#1565c0", marginRight: 12 }}>{a.token}</span>
                    <span className={a.isEmergency ? "badge-red" : "badge-green"}>{a.isEmergency ? "EMERGENCY" : "Regular"}</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, color: "#1565c0", fontSize: 18 }}>#{updatedPos} in queue</div>
                    <div style={{ fontSize: 13, color: "#78909c" }}>~{updatedWait} mins wait</div>
                  </div>
                </div>
                <div style={{ marginTop: 8, fontSize: 14, color: "#546e7a" }}>{a.dept} • {a.doctor} • {a.date} at {a.slot}</div>
              </div>
            );
          })}
        </div>
      )}
      <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Live Department Queues</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
        {Object.entries(DOCTORS).map(([dept, docs]) => {
          const activeDocs = docs.filter(d => d.available);
          const q = liveQueue[dept] || 0;
          const wait = calcWait(q, docs[0]?.avgTime || 10);
          return (
            <div key={dept} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontWeight: 700 }}>{dept}</span>
                <span className={wait > 40 ? "badge-red" : wait > 20 ? "badge-orange" : "badge-green"}>{wait} mins</span>
              </div>
              <div style={{ fontSize: 13, color: "#78909c", marginBottom: 8 }}>{q} patients waiting • {activeDocs.length} doctor{activeDocs.length !== 1 ? "s" : ""} active</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${Math.min(100, (q / 20) * 100)}%` }} />
              </div>
              {activeDocs.map(d => (
                <div key={d.id} style={{ marginTop: 8, fontSize: 13, display: "flex", justifyContent: "space-between" }}>
                  <span>{d.name}</span>
                  <span className="badge-green">Active</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminPage({ t, appointments, liveQueue, bedCount, ambulances, adminView, setAdminView }) {
  const totalPatients = Object.values(liveQueue).reduce((a, b) => a + b, 0);
  const allDocs = Object.values(DOCTORS).flat();
  const activeDocs = allDocs.filter(d => d.available).length;
  const availAmbs = ambulances.filter(a => a.status === "available").length;

  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontWeight: 800, color: "#1565c0" }}>🏥 {t.adminTitle}</h2>
        <div style={{ display: "flex", gap: 8 }}>
          {["overview", "doctors", "appointments", "beds"].map(v => (
            <button key={v} onClick={() => setAdminView(v)} style={{ padding: "8px 14px", border: "2px solid", borderColor: adminView === v ? "#1565c0" : "#e3f2fd", borderRadius: 8, background: adminView === v ? "#1565c0" : "white", color: adminView === v ? "white" : "#546e7a", cursor: "pointer", fontWeight: 600, fontSize: 13, textTransform: "capitalize" }}>{v}</button>
          ))}
        </div>
      </div>

      {adminView === "overview" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, marginBottom: 24 }}>
            {[
              { label: "Today's Appointments", value: appointments.length + 42, icon: "📅", color: "#1565c0" },
              { label: "Patients in Queue", value: totalPatients, icon: "👥", color: "#2e7d32" },
              { label: "Active Doctors", value: `${activeDocs}/${allDocs.length}`, icon: "👨‍⚕️", color: "#6a1b9a" },
              { label: "Available Ambulances", value: `${availAmbs}/4`, icon: "🚑", color: "#e65100" },
              { label: "Free Beds", value: bedCount.total - bedCount.occupied, icon: "🛏️", color: "#c62828" },
            ].map((s, i) => (
              <div key={i} className="stat-card" style={{ borderLeftColor: s.color }}>
                <div style={{ fontSize: 28 }}>{s.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#78909c" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 14, color: "#1565c0" }}>Department Load (Real-time)</h3>
            {Object.entries(liveQueue).map(([dept, count]) => (
              <div key={dept} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{dept}</span>
                  <span style={{ fontSize: 13, color: "#78909c" }}>{count} patients</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${Math.min(100, (count / 20) * 100)}%`, background: count > 15 ? "linear-gradient(90deg,#c62828,#ef9a9a)" : count > 10 ? "linear-gradient(90deg,#e65100,#ffcc02)" : "linear-gradient(90deg,#1565c0,#42a5f5)" }} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {adminView === "doctors" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
          {Object.entries(DOCTORS).map(([dept, docs]) => (
            <div key={dept} className="card">
              <h4 style={{ fontWeight: 700, color: "#1565c0", marginBottom: 10 }}>{dept}</h4>
              {docs.map(d => (
                <div key={d.id} style={{ padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</span>
                    <span className={d.available ? "badge-green" : "badge-red"}>{d.available ? "Active" : "Off"}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#78909c" }}>Patients: {d.patients}/{d.maxPatients} • Avg: {d.avgTime}min</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {adminView === "appointments" && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 14, color: "#1565c0" }}>All Appointments ({appointments.length})</h3>
          {appointments.length === 0 ? (
            <div style={{ textAlign: "center", color: "#78909c", padding: 40 }}>No appointments booked yet. Book from the main portal.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead><tr style={{ background: "#e3f2fd" }}>{["Token","Patient","Dept","Doctor","Date","Time","Status"].map(h => <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700 }}>{h}</th>)}</tr></thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                    <td style={{ padding: "10px 12px", fontWeight: 700, color: "#1565c0" }}>{a.token}</td>
                    <td style={{ padding: "10px 12px" }}>{a.name}</td>
                    <td style={{ padding: "10px 12px" }}>{a.dept}</td>
                    <td style={{ padding: "10px 12px" }}>{a.doctor}</td>
                    <td style={{ padding: "10px 12px" }}>{a.date}</td>
                    <td style={{ padding: "10px 12px" }}>{a.slot}</td>
                    <td style={{ padding: "10px 12px" }}><span className={a.isEmergency ? "badge-red" : "badge-green"}>{a.isEmergency ? "EMERGENCY" : "Confirmed"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {adminView === "beds" && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 14, color: "#1565c0" }}>Bed & Ambulance Management</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 20 }}>
            {[
              { label: "General Ward", total: 65, occ: 45, color: "#1565c0" },
              { label: "ICU", total: bedCount.icu, occ: 5, color: "#c62828" },
              { label: "Emergency", total: bedCount.emergency, occ: 7, color: "#e65100" },
              { label: "Pediatric", total: 20, occ: 11, color: "#2e7d32" },
              { label: "Maternity", total: 15, occ: 4, color: "#6a1b9a" },
            ].map((b, i) => {
              const free = b.total - b.occ;
              return (
                <div key={i} style={{ background: "#f8f9fa", borderRadius: 12, padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: b.color }}>{free}</div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{b.label}</div>
                  <div style={{ fontSize: 12, color: "#78909c" }}>{b.occ}/{b.total} occupied</div>
                </div>
              );
            })}
          </div>
          <h4 style={{ fontWeight: 700, marginBottom: 12 }}>Ambulance Fleet</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 10 }}>
            {ambulances.map(a => (
              <div key={a.id} style={{ background: "#f8f9fa", borderRadius: 12, padding: 14, textAlign: "center" }}>
                <div style={{ fontSize: 28 }}>🚑</div>
                <div style={{ fontWeight: 700 }}>{a.id}</div>
                <span className={a.status === "available" ? "badge-green" : a.status === "dispatched" ? "badge-orange" : "badge-red"}>{a.status.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Helpdesk Page ────────────────────────────────────────────────────────────
function HelpdeskPage({ t }) {
  const [messages, setMessages] = useState([{ from: "bot", text: "👋 Hello! I'm JanSehat Virtual Assistant. I can help you with appointments, doctor info, timings, emergency services, and more!" }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  const sendMsg = (msg = input) => {
    if (!msg.trim()) return;
    setMessages(m => [...m, { from: "user", text: msg }]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setMessages(m => [...m, { from: "bot", text: getBotResponse(msg) }]);
      setIsTyping(false);
    }, 800);
  };

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const quickQs = ["How to book appointment?", "Doctor availability", "Hospital timings", "Emergency services", "Ambulance contact", "Cancel appointment"];

  return (
    <div className="fade-in" style={{ maxWidth: 700, margin: "0 auto" }}>
      <div style={{ background: "linear-gradient(135deg,#1565c0,#0d47a1)", borderRadius: "20px 20px 0 0", padding: "20px 24px", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 48, height: 48, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🤖</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>JanSehat AI Assistant</div>
            <div style={{ opacity: 0.8, fontSize: 13 }}><span className="pulse-dot" style={{ background: "#69f0ae" }} />Always Online</div>
          </div>
        </div>
      </div>
      <div style={{ background: "white", minHeight: 400, maxHeight: 500, overflowY: "auto", padding: 20, borderLeft: "2px solid #e3f2fd", borderRight: "2px solid #e3f2fd" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start", marginBottom: 10 }}>
            <div className={m.from === "bot" ? "chat-bubble-bot" : "chat-bubble-user"} style={{ fontSize: 14 }}>{m.text}</div>
          </div>
        ))}
        {isTyping && <div className="chat-bubble-bot" style={{ fontSize: 14, width: 60 }}>• • •</div>}
        <div ref={endRef} />
      </div>
      <div style={{ background: "white", padding: 16, borderLeft: "2px solid #e3f2fd", borderRight: "2px solid #e3f2fd" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          {quickQs.map(q => (
            <button key={q} onClick={() => sendMsg(q)} style={{ padding: "5px 12px", border: "1.5px solid #1565c0", borderRadius: 20, background: "white", color: "#1565c0", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{q}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, background: "white", padding: "0 16px 16px", borderRadius: "0 0 20px 20px", border: "2px solid #e3f2fd", borderTop: "none" }}>
        <input className="input-field" placeholder={t.chatPlaceholder} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} />
        <button className="btn-primary" onClick={() => sendMsg()}>{t.send}</button>
      </div>
    </div>
  );
}
