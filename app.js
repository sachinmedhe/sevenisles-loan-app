// SevenIsles Bank – Personal Loan Application
// Shared utilities for all stages

const SIB = {
  save(stage, data) {
    localStorage.setItem('sib_' + stage, JSON.stringify(data));
  },
  load(stage) {
    try { return JSON.parse(localStorage.getItem('sib_' + stage)); }
    catch { return null; }
  },
  clear() {
    for (let i = 1; i <= 5; i++) localStorage.removeItem('sib_stage' + i);
  },

  // EMI: principal, annual rate (%), tenure months
  calcEMI(p, annualRate, months) {
    const r = annualRate / 1200;
    if (!r) return Math.round(p / months);
    return Math.round(p * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1));
  },

  formatINR(n) {
    return '₹' + Number(n).toLocaleString('en-IN');
  },

  // ── Validators ──
  validatePAN(p)     { return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(p.toUpperCase()); },
  validateMobile(m)  { return /^[6-9]\d{9}$/.test(m); },
  validateAadhaar(a) { return /^\d{12}$/.test(a.replace(/[\s-]/g, '')); },
  validateIFSC(i)    { return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(i.toUpperCase()); },
  validateEmail(e)   { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); },
  validateUPI(u)     { return /^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/.test(u); },

  // Only alpha + spaces
  validateAlpha(s)   { return /^[A-Za-z\s]+$/.test(s.trim()); },
  // Only digits
  validateDigits(s)  { return /^\d+$/.test(s); },

  // ── Mock UIDAI (Aadhaar eKYC) data ──
  mockUIDAI: {
    name:   'Arjun Mahesh Pillai',
    dob:    '1990-08-22',
    gender: 'Male',
    address: {
      line1:   'Flat 4B, Vasant Vihar Apartments',
      line2:   'Sector 12, Dwarka',
      city:    'New Delhi',
      state:   'Delhi',
      pincode: '110075',
      full:    'Flat 4B, Vasant Vihar Apartments, Sector 12, Dwarka, New Delhi, Delhi – 110075',
    },
  },

  // ── Mock PAN data ──
  mockPAN: {
    name:   'ARJUN MAHESH PILLAI',
    dob:    '22/08/1990',
    status: 'ACTIVE',
  },

  // ── Mock pincode → city/state ──
  pincodes: {
    '400001': { city: 'Mumbai', state: 'Maharashtra' },
    '400051': { city: 'Mumbai (Bandra)', state: 'Maharashtra' },
    '110001': { city: 'New Delhi', state: 'Delhi' },
    '110075': { city: 'New Delhi (Dwarka)', state: 'Delhi' },
    '560001': { city: 'Bengaluru', state: 'Karnataka' },
    '600001': { city: 'Chennai', state: 'Tamil Nadu' },
    '700001': { city: 'Kolkata', state: 'West Bengal' },
    '500001': { city: 'Hyderabad', state: 'Telangana' },
    '411001': { city: 'Pune', state: 'Maharashtra' },
    '380001': { city: 'Ahmedabad', state: 'Gujarat' },
    '302001': { city: 'Jaipur', state: 'Rajasthan' },
    '226001': { city: 'Lucknow', state: 'Uttar Pradesh' },
    '440001': { city: 'Nagpur', state: 'Maharashtra' },
    '682001': { city: 'Kochi', state: 'Kerala' },
    '160001': { city: 'Chandigarh', state: 'Chandigarh' },
    '800001': { city: 'Patna', state: 'Bihar' },
    '452001': { city: 'Indore', state: 'Madhya Pradesh' },
    '208001': { city: 'Kanpur', state: 'Uttar Pradesh' },
    '751001': { city: 'Bhubaneswar', state: 'Odisha' },
  },
  lookupPincode(pin) { return this.pincodes[pin] || null; },

  // ── Mock IFSC ──
  ifscBanks: {
    'HDFC': 'HDFC Bank', 'ICIC': 'ICICI Bank', 'SBIN': 'State Bank of India',
    'AXIS': 'Axis Bank', 'KKBK': 'Kotak Mahindra Bank', 'PUNB': 'Punjab National Bank',
    'BARB': 'Bank of Baroda', 'CNRB': 'Canara Bank', 'INDB': 'IndusInd Bank',
    'UBIN': 'Union Bank of India', 'YESB': 'Yes Bank', 'IDFB': 'IDFC First Bank',
    'RATN': 'RBL Bank', 'FDRL': 'Federal Bank', 'SIBL': 'South Indian Bank',
  },
  lookupIFSC(ifsc) {
    return this.ifscBanks[ifsc.slice(0, 4).toUpperCase()] || null;
  },

  // ── Valid UPI bank handles ──
  validUPIHandles: [
    'okaxis', 'oksbi', 'okicici', 'okhdfc', 'okhdfcbank',
    'ybl', 'ibl', 'apl', 'upi', 'paytm',
    'sbi', 'icici', 'hdfc', 'axisbank', 'kotak', 'rbl',
    'fbl', 'freecharge', 'airtel', 'jiomoney', 'pockets',
    'indus', 'aubank', 'kbl', 'united', 'cub', 'federal',
  ],

  verifyUPI(upiId) {
    if (!this.validateUPI(upiId)) return false;
    const handle = upiId.split('@')[1].toLowerCase();
    return this.validUPIHandles.includes(handle);
  },

  // ── Account number masking ──
  maskAccountNo(accNo) {
    const clean = accNo.replace(/\s/g, '');
    if (clean.length <= 4) return clean;
    return '•'.repeat(clean.length - 4) + clean.slice(-4);
  },

  // ── Mock AA-linked savings accounts ──
  mockAAAccounts: [
    { id:1, bank:'HDFC Bank',           display:'••••••••4521', type:'Savings', ifsc:'HDFC0000123', avgMonthlyCredit:'₹1,18,450', isSalaryAcc:true,  tag:'Salary Credit Detected' },
    { id:2, bank:'State Bank of India', display:'••••••••8834', type:'Savings', ifsc:'SBIN0001234', avgMonthlyCredit:'₹28,000',   isSalaryAcc:false, tag:null },
    { id:3, bank:'ICICI Bank',          display:'••••••••2290', type:'Savings', ifsc:'ICIC0002345', avgMonthlyCredit:'₹42,300',   isSalaryAcc:false, tag:null },
  ],

  genLoanNo() {
    return 'SIB' + Date.now().toString().slice(-9);
  },
};

// ── Render the 5-step progress bar into #progress-steps ──
// Completed steps become clickable links for back/forward navigation.
function buildProgress(current) {
  const steps = [
    { n: 1, label: 'Personal\nInfo',    url: 'stage1.html' },
    { n: 2, label: 'Loan\nOffer',       url: 'stage2.html' },
    { n: 3, label: 'KYC &\nEmployment', url: 'stage3.html' },
    { n: 4, label: 'NACH\nSetup',       url: 'stage4.html' },
    { n: 5, label: 'Video\nKYC',        url: 'stage5.html' },
  ];

  // Determine max navigable step (current or any step that has saved data)
  const savedKeys = ['stage1','stage2','stage3','stage4','stage5'];
  const maxSaved  = savedKeys.reduce((m, s, i) => SIB.load(s) ? i + 1 : m, 0);
  const navUpTo   = Math.max(current, maxSaved);

  let h = '<div style="display:flex;align-items:flex-start;justify-content:center;padding:12px 8px;gap:0;">';
  steps.forEach((s, i) => {
    const done    = s.n < current;
    const active  = s.n === current;
    const canNav  = s.n !== current && s.n <= navUpTo;

    const circleStyle = done
      ? 'background:#1e3a8a;color:white;'
      : active
        ? 'background:#2563eb;color:white;box-shadow:0 0 0 4px rgba(37,99,235,0.25);'
        : 'background:#e5e7eb;color:#9ca3af;';
    const labelColor  = (done || active) ? '#1e3a8a' : '#9ca3af';
    const labelWeight = active ? '600' : '400';
    const icon        = done ? '&#10003;' : s.n;
    const lineColor   = done ? '#1e3a8a' : '#e5e7eb';

    if (i > 0) {
      h += `<div style="flex:1;height:2px;background:${lineColor};margin-top:15px;min-width:12px;max-width:40px;"></div>`;
    }

    const inner = `<div style="width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;transition:all 0.2s;${circleStyle}">${icon}</div>
      <div style="font-size:11px;text-align:center;margin-top:4px;white-space:pre-line;line-height:1.3;color:${labelColor};font-weight:${labelWeight};">${s.label}</div>`;

    if (canNav) {
      h += `<a href="${s.url}" style="display:flex;flex-direction:column;align-items:center;min-width:56px;text-decoration:none;" title="Go to ${s.label.replace('\n',' ')}">${inner}</a>`;
    } else {
      h += `<div style="display:flex;flex-direction:column;align-items:center;min-width:56px;">${inner}</div>`;
    }
  });
  h += '</div>';
  return h;
}

// ── Smooth reveal sections ──
function revealSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'block';
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  requestAnimationFrame(() => {
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
  });
}
