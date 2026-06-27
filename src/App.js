import React, { useState, useRef, useEffect } from 'react';
import Tesseract from 'tesseract.js';
import './App.css';

const UI_STRINGS = {
  en: {
    title: "MEDI-LENS",
    tagline: "Your medicine, made simple",
    heroTitle: "Everything Meds Automated!",
    heroSub: "INTELLIGENT MEDICINE IDENTIFICATION & SAFETY ASSISTISTANT 👁️🔊",
    openCam: "1. OPEN CAMERA",
    closeCam: "1. CLOSE CAMERA",
    identify: "2. IDENTIFY MEDICINE",
    analyzing: "SCANNING & ANALYZING...",
    replay: "🔊 Listen",
    closeBtn: "❌ Close",
    saveCabinet: "📥 SAVE TO CABINET",
    savedText: "✓ SAVED TO CABINET",
    cabinetTitle: "My Medicine Cabinet",
    noCabinet: "Your medicine cabinet is empty. Scan medicines to save them here.",
    emergencyTitle: "Emergency Contacts",
    noEmergency: "No contact saved yet.",
    signedIn: "Signed in",
    signOut: "Sign out",
    criticalWarning: "CRITICAL WARNING: Always verify dosages with a certified practitioner before consumption.",
    nav: { home: "Home", feat: "Features", work: "How it works", know: "Knowledge" },
    guides: {
      child: { title: "Child Care", sub: "Safe medicine for children.", steps: ["Always check the child's weight before giving medicine.", "Never give adult tablets to children.", "Use the spoon or cup that comes in the box.", "Call a doctor if a fever lasts more than 2 days."] },
      elder: { title: "Elder Care", sub: "Help for taking many medicines.", steps: ["Keep an updated list of all medications.", "Use a pill organizer box sorted by days.", "Check for drug interactions with your doctor.", "Set reminders for timed daily dosages."] },
      balance: { title: "Balanced Life", sub: "Simple daily habits for good health.", steps: ["Drink 8-10 glasses of water daily.", "Maintain a consistent sleep schedule.", "Take medications at the exact same time everyday.", "Incorporate light movement or walks."] }
    }
  },
  te: {
    title: "మెడి-లెన్స్",
    tagline: "మీ మందు, చాలా సులభం",
    heroTitle: "అన్నీ మెడిసిన్ వివరాలు ఆటోమేటెడ్!",
    heroSub: "ఇంటెలిజెంట్ మెడిసిన్ ఐడెంటిఫికేషన్ & సేఫ్టీ అసిస్టెంట్ 👁️🔊",
    openCam: "1. కెమెరా తెరవండి",
    closeCam: "1. కెమెరా మూసివేయండి",
    identify: "2. గుర్తించండి",
    analyzing: "విశ్లేషిస్తోంది...",
    replay: "🔊 వినండి",
    closeBtn: "❌ మూసివేయి",
    saveCabinet: "📥 క్యాబినెట్‌లో దాచు",
    savedText: "✓ సేవ్ చేయబడింది",
    cabinetTitle: "నా మందుల కేబినెట్",
    noCabinet: "మీ మెడిసిన్ క్యాబినెట్ ఖాళీగా ఉంది.",
    emergencyTitle: "అత్యవసర కాంటాక్ట్‌లు",
    noEmergency: "ఇంకా ఏ కాంటాక్ట్ సేవ్ చేయలేదు.",
    signedIn: "లాగిన్ అయ్యారు",
    signOut: "లాగ్ అవుట్",
    criticalWarning: "ముఖ్య గమనిక: మందులు వేసుకునే ముందు ఒకసారి డాక్టర్‌ని సంప్రదించండి.",
    nav: { home: "హోమ్", feat: "ఫీచర్లు", work: "ఎలా పనిచేస్తుంది", know: "విజ్ఞానం" },
    guides: {
      child: { title: "పిల్లల సంరక్షణ", sub: "పిల్లల కోసం సురక్షితమైన మందులు.", steps: ["మందు ఇచ్చే ముందు ఎల్లప్పుడూ పిల్లల బరువును తనిఖీ చేయండి.", "పిల్లలకు పెద్దల మాత్రలు ఇవ్వకండి.", "బాక్స్‌లో వచ్చే చెంచా లేదా కప్పును ఉపయోగించండి.", "జ్వరం 2 రోజుల కంటే ఎక్కువ ఉంటే డాక్టర్‌ను పిలవండి."] },
      elder: { title: "వృద్ధుల సంరక్షణ", sub: "ఎక్కువ మందులు తీసుకోవడానికి సహాయం.", steps: ["అన్ని మందుల నవీకరించబడిన జాబితాను ఉంచండి.", "రోజుల వారీగా క్రమబద్ధీకరించిన పిల్ నిర్వాహకుడు బాక్స్ ఉపయోగించండి.", "మీ వైద్యునితో మందుల పరస్పర చర్యలను తనిఖీ చేయండి.", "రోజువారీ మోతాదుల కోసం రిమైండర్‌లను సెట్ చేయండి."] },
      balance: { title: "సమతుల్య జీవితం", sub: "మంచి ఆరోగ్యం కోసం సాధారణ రోజువారీ అలవాట్లు.", steps: ["రోజుకు 8-10 గ్లాసుల నీరు త్రాగాలి.", "స్థిరమైన నిద్ర షెడ్యూల్‌ను నిర్వహించండి.", "ప్రతిరోజూ ఖచ్చితమైన సమయంలో మందులు తీసుకోండి.", "తేలికపాటి నడకను అలవాటు చేసుకోండి."] }
    }
  }
};

const MED_DATABASE = {
  "dolo": {
    name: "Dolo 650", dosage: "650 mg",
    en: { time: "🕒 Anytime", food: "🍛 After Meal", info: "Take one tablet for fever after food.", warning: "Max 4 tablets daily." },
    te: { time: "🕒 ఎప్పుడైనా", food: "🍽️ భోజనం తర్వాత", info: "జ్వరం కోసం భోజనం తర్వాత ఒక టాబ్లెట్ తీసుకోండి.", warning: "రోజుకు 4 మించవద్దు." }
  },
  "crocin": {
    name: "Crocin Advance", dosage: "500 mg",
    en: { time: "🕒 Anytime", food: "🍛 After Meal", info: "Take one tablet for fever after food.", warning: "Keep out of reach of children." },
    te: { time: "🕒 ఎప్పుడైనా", food: "🍽️ భోజనం తర్వాత", info: "జ్వరం కోసం భోజనం తర్వాత ఒక టాబ్లెట్ తీసుకోండి.", warning: "పిల్లలకు దూరంగా ఉంచండి." }
  },
  "augmentin": {
    name: "Augmentin 625", dosage: "625 mg",
    en: { time: "☀️ Morning/Night", food: "🍛 After Meal", info: "Antibiotic for bacterial infections. Complete course.", warning: "Take with food to prevent stomach upset." },
    te: { time: "☀️ ఉదయం/రాత్రి", food: "🍽️ భోజనం తర్వాత", info: "యాంటీబయాటిక్ కోర్సు పూర్తి చేయండి.", warning: "కడుపు నొప్పి రాకుండా ఆహారంతో తీసుకోండి." }
  },
  "metformin": {
    name: "Metformin XR", dosage: "1000 mg",
    en: { time: "🌙 Night", food: "🍛 After Meal", info: "Take with evening meal for blood sugar management.", warning: "Do not crush or chew extended-release pills." },
    te: { time: "🌙 రాత్రి", food: "🍽️ భోజనం తర్వాత", info: "షుగర్ నియంత్రణ కోసం సాయంత్రం భోజనంతో తీసుకోండి.", warning: "మాత్రను నలగగొట్టవద్దు." }
  }
};

function App() {
  const [activeTab, setActiveTab] = useState('Home'); 
  const [medInfo, setMedInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scanStatus, setScanStatus] = useState(""); 
  const [lang, setLang] = useState('en');
  const [db] = useState(MED_DATABASE);
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState({ name: "Srinivas", isLoggedIn: true });
  const [isSaved, setIsSaved] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  
  const [cabinet, setCabinet] = useState(() => {
    const savedData = localStorage.getItem('mediLensCabinet');
    return savedData ? JSON.parse(savedData) : [
      { name: 'Crocin Advance', dosage: '500 mg', time: '🕒 Anytime', info: 'Take one tablet for fever after food.', date: '26/6/2026' },
      { name: 'Augmentin 625', dosage: '625 mg', time: '☀️ Morning/Night', info: 'Antibiotic for bacterial infections.', date: '25/6/2026' },
      { name: 'Metformin XR', dosage: '1000 mg', time: '🌙 Night', info: 'Take with evening meal.', date: '23/6/2026' }
    ];
  });

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('mediLensCabinet', JSON.stringify(cabinet));
  }, [cabinet]);

  const toggleCamera = async () => {
    if (cameraActive) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current) videoRef.current.srcObject = null;
      setCameraActive(false);
      setScanStatus("");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCameraActive(true);
        setScanStatus("SCANNING");
      } catch (err) { 
        alert("Camera Error. Please verify device permissions."); 
      }
    }
  };

  const scanMedicine = async () => {
    if (!cameraActive) {
      alert("Please open the camera first!");
      return;
    }
    if (window.speechSynthesis) window.speechSynthesis.speak(new SpeechSynthesisUtterance(""));
    setLoading(true);
    setScanStatus("Analyzing Label...");
    setMedInfo(null); 
    setIsSaved(false);

    try {
      const context = canvasRef.current.getContext('2d');
      context.drawImage(videoRef.current, 0, 0, 640, 480);
      
      const { data: { text } } = await Tesseract.recognize(canvasRef.current.toDataURL(), 'eng');
      const input = text.toLowerCase().trim();
      
      if (input.length > 2) {
        const foundKey = Object.keys(db).find(key => input.includes(key));
        if (foundKey) {
          const data = db[foundKey][lang];
          setMedInfo({ id: foundKey, name: db[foundKey].name, dosage: db[foundKey].dosage, time: data.time, food: data.food, info: data.info, warning: data.warning });
          speak(`${data.info}. ${data.warning}`, lang);
          setScanStatus("SCANNING");
        } else { 
          setScanStatus("Medicine label not recognized in local index."); 
        }
      } else { 
        setScanStatus("Could not extract clean text from camera feed."); 
      }
    } catch (error) {
      setScanStatus("Scanning processing interrupted.");
    }
    setLoading(false);
  };

  const speak = (text, langCode) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    if (langCode === 'te') {
      msg.voice = voices.find(v => v.lang.includes('te-IN')) || voices[0];
      msg.lang = 'te-IN';
    } else {
      msg.voice = voices.find(v => v.lang.includes('en-IN')) || voices[0];
      msg.lang = 'en-IN';
    }
    msg.rate = 0.9;
    window.speechSynthesis.speak(msg);
  };

  const handleGuideListen = (key) => {
    const stepsText = UI_STRINGS[lang].guides[key].steps.join('. ');
    speak(`${UI_STRINGS[lang].guides[key].title}. ${stepsText}`, lang);
  };

  const addToCabinet = () => {
    if (!medInfo) return;
    const exists = cabinet.some(item => item.name === medInfo.name);
    if (!exists) {
      const currentDate = new Date().toLocaleDateString('en-GB');
      setCabinet([...cabinet, { ...medInfo, date: currentDate }]);
    }
    setIsSaved(true);
  };

  const deleteFromCabinet = (nameToDelete) => {
    setCabinet(cabinet.filter(item => item.name !== nameToDelete));
  };

  return (
    <div className="app-viewport">
      {/* PREMIUM TEAL NAVBAR */}
      <header className="lovable-navbar">
        <div className="nav-left-brand">
          <div className="brand-logo-icon">🔲</div>
          <div className="brand-text-group">
            <span className="brand-title">{UI_STRINGS[lang].title}</span>
            <span className="brand-tagline">{UI_STRINGS[lang].tagline}</span>
          </div>
        </div>

        <nav className="nav-center-links">
  {['Home', 'Features', 'How it works', 'Knowledge'].map((tab) => {
    // Correctly map the tab strings to the dictionary keys
    const keyMap = {
      'Home': 'home',
      'Features': 'feat',
      'How it works': 'work',
      'Knowledge': 'know'
    };
    const currentKey = keyMap[tab];

    return (
      <button 
        key={tab} 
        className={`nav-tab-btn ${activeTab === tab ? 'active' : ''}`}
        onClick={() => setActiveTab(tab)}
      >
        {lang === 'en' ? tab : UI_STRINGS['te'].nav[currentKey]}
      </button>
    );
  })}
</nav>

        <div className="nav-right-controls">
          <div className="lang-pill-toggle">
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'te' ? 'active' : ''} onClick={() => setLang('te')}>తెలుగు</button>
          </div>
          
          <div className="profile-wrapper">
            <button className="avatar-circle-btn" onClick={() => setShowProfile(!showProfile)}>
              {user.isLoggedIn ? user.name[0] : "?"} <span className="chevron-down">▾</span>
            </button>
            
            {showProfile && user.isLoggedIn && (
              <div className="lovable-dropdown-menu">
                <div className="dropdown-user-info">
                  <div className="dropdown-avatar">{user.name[0]}</div>
                  <div>
                    <h4>Hello, {user.name}</h4>
                    <p>• {UI_STRINGS[lang].signedIn}</p>
                  </div>
                </div>
                <hr className="menu-divider" />
                <button className="menu-item" onClick={() => { setActiveTab('Home'); setShowProfile(false); }}>
                  <span className="icon">🕒</span> {UI_STRINGS[lang].cabinetTitle} <span className="badge">{cabinet.length}</span>
                </button>
                <div className="menu-item-static">
                  <span className="icon">📞</span> 
                  <div>
                    <span className="label">{UI_STRINGS[lang].emergencyTitle}</span>
                    <p className="subtext">{UI_STRINGS[lang].noEmergency}</p>
                  </div>
                </div>
                <hr className="menu-divider" />
                <button className="menu-item signout-btn" onClick={() => { setUser({ name: "", isLoggedIn: false }); setShowProfile(false); }}>
                  <span className="icon">🔄</span> {UI_STRINGS[lang].signOut}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* CORE VIEWPORT HUB */}
      <main className="main-content-container">
        {activeTab === 'Home' && (
          <>
            <section className="lovable-hero">
              <h1>{UI_STRINGS[lang].heroTitle}</h1>
              <p className="hero-subtitle">{UI_STRINGS[lang].heroSub}</p>
            </section>

            <section className="scan-card-surface">
              <div className="camera-view-window">
                <video ref={videoRef} autoPlay playsInline className="live-video-frame" />
                {loading && <div className="scanning-laser-line" />}
                {cameraActive && !loading && (
                  <div className="scanning-overlay-mock">
                    <div className="bottle-outline-vector">🧴</div>
                    {scanStatus && <span className="live-scan-status-pill">• {scanStatus}</span>}
                  </div>
                )}
              </div>

              <div className="action-button-stack">
                <button 
                  className={`action-btn ${cameraActive ? 'btn-danger-critical' : 'btn-secondary-outline'}`} 
                  onClick={toggleCamera}
                >
                  <span>📷</span> {cameraActive ? UI_STRINGS[lang].closeCam : UI_STRINGS[lang].openCam}
                </button>
                <button className="action-btn btn-primary-teal" onClick={scanMedicine} disabled={loading || !cameraActive}>
                  <span>🔍</span> {loading ? UI_STRINGS[lang].analyzing : UI_STRINGS[lang].identify}
                </button>
              </div>
            </section>

            {/* LIVE DYNAMIC CRITICAL WARNING & RESULTS PANEL */}
            {medInfo && (
              <section className="scan-card-surface result-surface animate-scale-up">
                <div className="critical-warning-banner-strip">
                  ⚠️ {UI_STRINGS[lang].criticalWarning}
                </div>
                <div className="result-card-padding-box">
                  <span className="result-badge-tag">SCAN RESULT</span>
                  <h2 className="med-result-title">{medInfo.name} <span className="dosage-subtext">({medInfo.dosage})</span></h2>
                  <div className="result-metric-grid">
                    <div className="metric-box"><span>{medInfo.time}</span></div>
                    <div className="metric-box"><span>{medInfo.food}</span></div>
                  </div>
                  <p className="result-warning-alert">⚠️ {medInfo.warning}</p>
                  <p className="result-detailed-info-text">{medInfo.info}</p>
                  <div className="action-button-stack horizontal">
                    <button className="action-btn btn-secondary-outline" onClick={() => speak(medInfo.info, lang)}>
                      {UI_STRINGS[lang].replay}
                    </button>
                    <button className={`action-btn btn-primary-teal ${isSaved ? 'saved-state' : ''}`} onClick={addToCabinet}>
                      {isSaved ? UI_STRINGS[lang].savedText : UI_STRINGS[lang].saveCabinet}
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* MEDICINE CABINET GRID DISPLAY */}
            <section className="cabinet-surface-section">
              <div className="cabinet-section-header">
                <h3>🕒 {UI_STRINGS[lang].cabinetTitle}</h3>
                <span className="counter-pill">{cabinet.length}</span>
              </div>

              {cabinet.length === 0 ? (
                <p className="empty-cabinet-msg">{UI_STRINGS[lang].noCabinet}</p>
              ) : (
                <div className="lovable-cards-grid">
                  {cabinet.map((item, idx) => (
                    <div key={idx} className="lovable-med-card">
                      <div className="card-top-info">
                        <div className="pill-avatar-icon">💊</div>
                        <div>
                          <h4>{item.name}</h4>
                          <p className="card-dosage-meta">{item.dosage || 'Formulation'} • {item.date || 'Recent'}</p>
                        </div>
                      </div>
                      <div className="card-action-row">
                        <button className="card-btn" onClick={() => { setMedInfo(item); speak(item.info, lang); }}><span className="icon">👁️</span> View</button>
                        <button className="card-btn" onClick={() => alert(`Sharing formulation metrics for ${item.name}`)}><span className="icon">🔗</span> Share</button>
                        <button className="card-btn delete-trigger" onClick={() => deleteFromCabinet(item.name)}><span className="icon">🗑️</span> Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* WHAT MEDI-LENS DOES FOR YOU */}
        {activeTab === 'Features' && (
          <section className="features-showcase-hub">
            <h2 className="section-main-heading">What Medi-Lens does for you</h2>
            <div className="features-quad-grid">
              <div className="feature-card-item">
                <div className="success-check-badge">✓</div>
                <h3>Reads the label</h3>
                <p>Our camera reads small medicine print so you don't have to.</p>
              </div>
              <div className="feature-card-item">
                <div className="success-check-badge">✓</div>
                <h3>Speaks aloud</h3>
                <p>Clear voice instructions in English and Telugu.</p>
              </div>
              <div className="feature-card-item">
                <div className="success-check-badge">✓</div>
                <h3>Warns about danger</h3>
                <p>Tells you when food, alcohol, or other meds may not mix.</p>
              </div>
              <div className="feature-card-item">
                <div className="success-check-badge">✓</div>
                <h3>Remembers for you</h3>
                <p>Saves every medicine you scan to your local safe cabinet.</p>
              </div>
            </div>
          </section>
        )}

        {/* HOW IT WORKS WORKFLOW STEPS */}
        {activeTab === 'How it works' && (
          <section className="workflow-steps-hub">
            <h2 className="section-main-heading">How it works</h2>
            <div className="vertical-workflow-stack">
              <div className="workflow-step-row">
                <div className="step-number-bubble">1</div>
                <p>Tap <strong>OPEN CAMERA</strong> and point at the medicine label.</p>
              </div>
              <div className="workflow-step-row">
                <div className="step-number-bubble">2</div>
                <p>Tap <strong>IDENTIFY MEDICINE</strong> to analyze and read the label text.</p>
              </div>
              <div className="workflow-step-row">
                <div className="step-number-bubble">3</div>
                <p>Read the big structured breakdown text metrics, or tap <strong>Listen</strong> to hear it live.</p>
              </div>
              <div className="workflow-step-row">
                <div className="step-number-bubble">4</div>
                <p>Always verify critical safety warning indicators before taking any medicine formulations.</p>
              </div>
            </div>
          </section>
        )}

        {/* KNOWLEDGE HUB WITH INTERACTIVE RESOURCE MODALS */}
        {activeTab === 'Knowledge' && (
          <section className="knowledge-base-hub">
            <h2 className="section-main-heading">Helpful guides</h2>
            <div className="knowledge-tri-grid">
              {Object.keys(UI_STRINGS[lang].guides).map((key) => {
                const guide = UI_STRINGS[lang].guides[key];
                const icons = { child: "👶", elder: "👤", balance: "🌿" };
                return (
                  <div key={key} className="knowledge-topic-card" onClick={() => setActiveModal(key)}>
                    <div className="topic-avatar-pill">{icons[key]}</div>
                    <h3>{guide.title}</h3>
                    <p>{guide.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* POPUP ACCESSIBILITY MODAL VIEWPORT */}
            {activeModal && (
              <div className="accessibility-modal-backdrop" onClick={() => setActiveModal(null)}>
                <div className="lovable-modal-surface animate-scale-up" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header-teal-strip">
                    <h2>{UI_STRINGS[lang].guides[activeModal].title}</h2>
                    <p>{UI_STRINGS[lang].guides[activeModal].sub}</p>
                    <button className="modal-absolute-close-btn" onClick={() => setActiveModal(null)}>×</button>
                  </div>
                  <div className="modal-body-scroll-content">
                    <div className="modal-steps-ordered-list">
                      {UI_STRINGS[lang].guides[activeModal].steps.map((step, stepIdx) => (
                        <div key={stepIdx} className="modal-step-item-row">
                          <div className="step-index-dot">{stepIdx + 1}</div>
                          <p>{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="modal-footer-actions-row">
                    <button className="modal-action-btn primary-listen" onClick={() => handleGuideListen(activeModal)}>
                      🔊 Listen
                    </button>
                    <button className="modal-action-btn secondary-close" onClick={() => setActiveModal(null)}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <canvas ref={canvasRef} style={{ display: 'none' }} width="640" height="480" />
    </div>
  );
}

export default App;