// TaxTami — Firebase initialisation
// Replace the placeholder firebaseConfig values with the ones from your
// Firebase console (Project settings → Your apps → SDK setup and configuration).
// See SETUP-FIREBASE.md for the full setup guide.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your Firebase web app configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUl7yzdu25JA-5r3vR6Sm2MH622VcAs_4",
  authDomain: "taxtami.firebaseapp.com",
  projectId: "taxtami",
  storageBucket: "taxtami.firebasestorage.app",
  messagingSenderId: "409055706110",
  appId: "1:409055706110:web:7b431fe9ae76b365cbdeaf",
  measurementId: "G-CBZ2RMNH25"
};

// Course family taxonomy — used by dashboard, certificates and progress rollups.
// Keys = course family ID; value.lessons = array of lesson IDs (HTML filename without .html).
export const COURSES = {
  itc: {
    name: "Income Tax Course",
    color: "#2c724f",
    menu: "itcmenu.html"
  },
  vat: {
    name: "Value Added Tax",
    color: "#36568f",
    menu: "vatmenu.html"
  },
  cgt: {
    name: "Capital Gains Tax",
    color: "#c97a37",
    menu: "cgtmenu.html"
  },
  debt: {
    name: "Debt Management",
    color: "#8e3a5e",
    menu: "debtmenu.html"
  },
  tarms: {
    name: "TaRMS Essentials",
    color: "#5a3e8a",
    menu: "tarmsmenu.html"
  }
};

// Map a lesson ID (filename without .html) to its course family.
// Heuristic by filename prefix.
export function lessonToCourse(lessonId) {
  if (!lessonId) return null;
  const id = lessonId.toLowerCase();
  if (id.startsWith("cgt") || id.startsWith("calculationofcapital")) return "cgt";
  if (id.startsWith("vat")) return "vat";
  if (id.startsWith("debt")) return "debt";
  if (id.startsWith("tarms")) return "tarms";
  if (id.startsWith("itc") || id.startsWith("itf") || id.startsWith("paye") ||
    id.includes("incometax") || id.startsWith("returns-payments") ||
    id.startsWith("incomesources")) return "itc";
  return null;
}

// Pages that should NOT trigger the auth gate even if the script is loaded.
// (Public pages where login is optional.)
export const PUBLIC_PAGES = new Set([
  "index.html", "about.html", "contact.html", "ai-use-policy.html",
  "sign-in.html", "sign-up.html", "forgot-password.html",
  "dashboard.html", "profile.html", "certificate.html",
  "calculators.html",
  // Phase 1 calculators
  "calculator-paye.html", "calculator-vat.html", "calculator-cgt.html",
  "calculator-vehicle-import.html", "calculator-corporate.html",
  "calculator-imtt.html", "calculator-penalty.html", "calculator-wht.html",
  // Phase 2 — personal & employment
  "calculator-bonus.html", "calculator-itf1.html", "calculator-fbt.html",
  // Phase 2 — business & corporate
  "calculator-presumptive.html", "calculator-wht-tenders.html",
  "calculator-dividend-resident.html", "calculator-dividend-nonresident.html",
  "calculator-nr-fees.html",
  // Phase 2 — indirect
  "calculator-vat-apportionment.html", "calculator-excise.html", "calculator-customs-duty.html",
  // Phase 2 — capital & property
  "calculator-cgt-suspensive.html", "calculator-stamp-duty.html",
  "calculator-estate-duty.html", "calculator-mining-royalties.html",
  // Phase 2 — compliance & dispute
  "calculator-tcc-eligibility.html", "calculator-objection-deadline.html",
  "calculator-refund.html", "calculator-fx.html",
  // Phase 2 — TaRMS utilities
  "calculator-tarms-duedate.html", "calculator-paye-itf16.html", "calculator-vat7.html",
  "itcmenu.html", "vatmenu.html", "cgtmenu.html", "debtmenu.html", "tarmsmenu.html",
  ""
]);

// Initialise Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// Keep users signed in across browser sessions until they explicitly sign out
setPersistence(auth, browserLocalPersistence).catch(() => { });

export { app, auth, db, googleProvider, serverTimestamp };

// Helper used by every page: get current page's lesson ID.
export function currentLessonId() {
  const path = window.location.pathname;
  const file = path.split("/").pop() || "index.html";
  return file.replace(/\.html$/i, "");
}

// Helper used by every page: get current page's filename.
export function currentPageName() {
  const path = window.location.pathname;
  return path.split("/").pop() || "index.html";
}
