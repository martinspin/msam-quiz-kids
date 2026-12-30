// msam quiz kids: Schüler-Login, Cloud-Datenbank & Lehrpersonen-Cockpit (Teil 1/4)

const MSAM_PROTO = "https" + "://";
const MSAM_HOST = "firestore" + ".googleapis.com";
const MSAM_PROJECT_ID = "msam-quiz-kids";
const MSAM_BASE_URL = `${MSAM_PROTO}${MSAM_HOST}/v1/projects/${MSAM_PROJECT_ID}/databases/(default)/documents`;
const MSAM_FIRESTORE_URL = `${MSAM_BASE_URL}/msam_schueler`;
const MSAM_LP_URL = `${MSAM_BASE_URL}/msam_lehrpersonen`;
const LP_REG_CODE = "meister2027";
const MSAM_SCHULE = "Musikschule Appenzeller Mittelland (MSAM)";
const AFF_SCHULE = "Musikschule Affeltrangen";
const MSAM_LEHRPERSONEN = Array.of(
  { id: "adrian_popp", name: "Adrian Popp (Drumset / Perkussion)", pin: "1001" },
  { id: "albert_graf", name: "Albert Graf (Hackbrett)", pin: "1002" },
  { id: "alessia_heim", name: "Alessia Heim (Hackbrett)", pin: "1003" },
  { id: "aline_spaltenstein", name: "Aline Spaltenstein (Kontrabass)", pin: "1004" },
  { id: "alla_ternova", name: "Alla Ternova (Streicher)", pin: "1005" },
  { id: "anna_fronczak", name: "Anna Fronczak (Klarinette / Gesang)", pin: "1006" },
  { id: "clarigna_kueng", name: "Clarigna Küng (Violine / Viola)", pin: "1007" },
  { id: "claudia_mantovani", name: "Claudia Mantovani (Harfe)", pin: "1008" },
  { id: "daniel_weniger", name: "Daniel Weniger (Gitarre / E-Gitarre)", pin: "1009" },
  { id: "dieter_magsam", name: "Dieter Magsam (Gitarre / Ukulele)", pin: "1010" },
  { id: "dionys_tschopp", name: "Dionys Tschopp (Cornet / Trompete)", pin: "1011" },
  { id: "eliane_buechel", name: "Eliane Büchel (Akkordeon / Schwyzerörgeli)", pin: "1012" },
  { id: "emanuel_andriescu", name: "Emanuel Andriescu (Saxofon)", pin: "1013" },
  { id: "enrico_cerpelloni", name: "Enrico Cerpelloni (Horn / Alphorn)", pin: "1014" },
  { id: "knight_eun_joo", name: "Eun-Joo Knight (Blockflöte)", pin: "1015" },
  { id: "franziska_raymann", name: "Franziska Raymann (Eltern-Kind-Singen)", pin: "1016" },
  { id: "frida_sailer", name: "Frida Sailer (Jugendchor / El-Ki-Si)", pin: "1017" },
  { id: "hiroko_haag", name: "Hiroko Haag (Gesang / Orgel / El-Ki-Si)", pin: "1018" },
  { id: "jasmin_knobel", name: "Jasmin Knobel (Akkordeon / Schwyzerörgeli)", pin: "1019" },
  { id: "kinga_horvath", name: "Kinga Horvath (Querflöte / Blockflöte)", pin: "1020" },
  { id: "krasimir_stefanov", name: "Krasimir Stefanov (Posaune)", pin: "1021" },
  { id: "linus_tschopp", name: "Linus Tschopp (Euphonium / Es-Horn / Posaune)", pin: "1022" },
  { id: "livia_loewe", name: "Livia Loewe (Violine / Viola)", pin: "1023" },
  { id: "manuela_engel", name: "Manuela Engel (Klavier)", pin: "1024" },
  { id: "martin_senn", name: "Martin Senn (Klavier / E-Piano / Keyboard)", pin: "1025" },
  { id: "mathieu_casareale", name: "Mathieu Casareale (Drumset / Perkussion)", pin: "1026" },
  { id: "mihaela_stefanova", name: "Mihaela Stefanova (Klavier / Orgel)", pin: "1027" },
  { id: "milena_salvatti", name: "Milena Salvatti (Violoncello)", pin: "1028" },
  { id: "olaf_krueger", name: "Olaf Krüger (Violoncello)", pin: "1029" },
  { id: "oleksii_samoriezov", name: "Oleksii Samoriezov (Gitarre / Ukulele / E-Gitarre)", pin: "1030" },
  { id: "patrick_kessler", name: "Patrick Kessler (Kontrabass)", pin: "1031" },
  { id: "regula_weiss", name: "Regula Weiss (Oboe)", pin: "1032" },
  { id: "ruediger_schwedes", name: "Rüdiger Schwedes (Fagott)", pin: "1033" },
  { id: "sarah_fleten", name: "Sarah Fleten (Querflöte)", pin: "1034" },
  { id: "sari_weber", name: "Sari Weber (Klavier)", pin: "1035" },
  { id: "sissi_riegg", name: "Sissi Riegg (Jodel)", pin: "1036" },
  { id: "stephane_boelingen", name: "Stéphane Bölingen (Klavier)", pin: "1037" },
  { id: "thorsten_pabst", name: "Thorsten Pabst (Klavier)", pin: "1038" },
  { id: "ute_weyrich", name: "Ute Weyrich (Trompete)", pin: "1039" },
  { id: "wolfgang_wahl", name: "Wolfgang Wahl (Drums)", pin: "1040" },
  { id: "aff_sandra_brander", name: "Sandra Brander (Gesang)", pin: "2001", schule: AFF_SCHULE },
  { id: "aff_romeo_brenn", name: "Romeo Brenn (Violine)", pin: "2002", schule: AFF_SCHULE },
  { id: "aff_regina_buehler", name: "Regina Maria Bühler (Querflöte / El-Ki-Si)", pin: "2003", schule: AFF_SCHULE },
  { id: "aff_willi_forster", name: "Willi Forster (Schlagzeug / Perkussion)", pin: "2004", schule: AFF_SCHULE },
  { id: "aff_anna_fronczak", name: "Anna Fronczak (Leitung Klangbandi Juniors)", pin: "2005", schule: AFF_SCHULE },
  { id: "aff_jasmin_knobel", name: "Jasmin Knobel (Akkordeon / Schwyzerörgeli / Keyboard / Gitarre / Ukulele)", pin: "2006", schule: AFF_SCHULE },
  { id: "aff_aledin_qizmolli", name: "Aledin Qizmolli (Gitarre / E-Gitarre / Ukulele)", pin: "2007", schule: AFF_SCHULE },
  { id: "aff_hansjoerg_rechsteiner", name: "Hansjörg Rechsteiner (Panflöte / Gitarre)", pin: "2008", schule: AFF_SCHULE },
  { id: "aff_hanspeter_schneider", name: "Hanspeter Schneider (Klavier / E-Piano / Orgel)", pin: "2009", schule: AFF_SCHULE },
  { id: "aff_andreas_signer", name: "Andreas Signer (Posaune / Euphonium / Tuba)", pin: "2010", schule: AFF_SCHULE },
  { id: "aff_kristin_thielemann", name: "Kristin Thielemann (Trompete / Cornet)", pin: "2011", schule: AFF_SCHULE },
  { id: "aff_vitalij_vosnjak", name: "Vitalij Vosnjak (Klarinette / Saxophon / Blockflöte)", pin: "2012", schule: AFF_SCHULE },
  { id: "aff_ute_weyrich", name: "Ute Weyrich (Trompete / Cornet)", pin: "2013", schule: AFF_SCHULE }
);

window._msamMemoryProfil = window._msamMemoryProfil || null;

async function holeAlleLPs() {
  try {
    const res = await fetch(`${MSAM_LP_URL}?pageSize=200`, { cache: "no-store" });
    const data = res.ok ? await res.json() : {};
    const ext = (data.documents || []).map((d) => {
      const f = d.fields || {};
      return {
        id: d.name.split("/").pop(),
        name: f.name?.stringValue || "Unbekannt",
        pin: f.pin?.stringValue || "",
        schule: f.schule?.stringValue || "Weitere Musikschule",
        extern: true
      };
    });
    const map = new Map();
    [...MSAM_LEHRPERSONEN, ...ext].forEach((lp) => map.set(lp.id, { ...(map.get(lp.id) || {}), ...lp }));
    return Array.from(map.values());

  } catch (e) {
    return MSAM_LEHRPERSONEN;
  }
}

function ladeMsamProfil() {
  if (window._msamMemoryProfil) return window._msamMemoryProfil;
  try {
    const roh = localStorage.getItem("msamSchuelerProfil");
    if (roh) {
      window._msamMemoryProfil = JSON.parse(roh);
      return window._msamMemoryProfil;
    }
  } catch (e) {}
  return null;
}

function speichereMsamProfil(profil) {
  window._msamMemoryProfil = profil;
  try { localStorage.setItem("msamSchuelerProfil", JSON.stringify(profil)); } catch (e) {}
}

function abmeldenMsamKind() {
  window._msamMemoryProfil = null;
  window._msamMemoryStand = { sterne: 0, erledigt: [] };
  try {
    localStorage.removeItem("msamSchuelerProfil");
    localStorage.removeItem("klavierEntdeckerFortschritt");
  } catch (e) {}
  const starEl = document.getElementById("star-count");
  if (starEl) starEl.textContent = "0";
  if (typeof zeigeMsamAnmeldung === "function") zeigeMsamAnmeldung(false);
  else location.reload();
}

function baueMsamStatusLeiste() {
  if (!ladeMsamProfil()) return "";
  const istSchonApp = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const appBtn = istSchonApp
    ? ""
    : `<button type="button" class="btn-ghost" onclick="installiereMsamPwa()" style="border-color:#e11d48; color:#be123c; font-weight:800;">📲 Als App speichern</button>`;

  return `
    <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:12px;">
      <button class="btn-ghost" onclick="zeigeMsamRangliste(false)">🏆 Rangliste</button>
      <button class="btn-ghost" onclick="zeigeMsamAnmeldung(true)">✏️ Name / Lehrperson</button>
      <button class="btn-ghost" onclick="zeigeMsamLehrpersonenLogin()">👩‍🏫 Cockpit</button>
      <button class="btn-ghost" onclick="abmeldenMsamKind()" style="border-color:#fca5a5; color:#b91c1c;">🚪 Abmelden</button>
      ${appBtn}
    </div>`;
}


// === TEIL 2/4: CLOUD-SYNC & DATENBANK ===

async function msamSafeFirestorePatch(profil, body) {
  const docUrl = `${MSAM_FIRESTORE_URL}/${encodeURIComponent(profil.id)}`;
  let finalSterne = Number(body.fields.sterne?.integerValue || 0);
  let finalErledigt = (body.fields.erledigt?.arrayValue?.values || []).map((v) => v.stringValue).filter(Boolean);
  if (finalSterne === 0 && finalErledigt.length === 0) return;
  try {
    const getRes = await fetch(docUrl);
    if (getRes.ok && body?.fields) {
      const cf = (await getRes.json()).fields || {};
      finalSterne = Math.max(Number(cf.sterne?.integerValue || cf.sterne?.doubleValue || 0), finalSterne);
      body.fields.sterne = { integerValue: String(finalSterne) };

      const cloudErledigt = (cf.erledigt?.arrayValue?.values || []).map((v) => v.stringValue).filter(Boolean);
      finalErledigt = Array.from(new Set([...cloudErledigt, ...finalErledigt]));
      body.fields.erledigt = { arrayValue: { values: finalErledigt.map((id) => ({ stringValue: id })) } };

      const maxAnzahl = Math.max(Number(cf.erledigtAnzahl?.integerValue || 0), finalErledigt.length);
      body.fields.erledigtAnzahl = { integerValue: String(maxAnzahl) };
    }
  } catch (e) {}

  try {
    const keys = new Set(["klavierEntdeckerFortschritt", `msam_quizkids_stand_${profil.id}`]);
    if (typeof speicherSchluessel === "function") keys.add(speicherSchluessel());
    keys.forEach((key) => {
      let lokal = {};
      try { lokal = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
      localStorage.setItem(key, JSON.stringify({ ...lokal, sterne: finalSterne, erledigt: finalErledigt }));
    });
    const starEl = document.getElementById("star-count");
    if (starEl) starEl.textContent = String(finalSterne);
    if (typeof aktualisiereSterneAnzeige === "function") aktualisiereSterneAnzeige();
  } catch (e) {}

  return fetch(docUrl, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}

async function synchronisiereFortschrittMitCloud(direktStand = null) {
  const profil = ladeMsamProfil();
  if (!profil || profil.istLehrperson) return;

  let lokaleSterne = Math.max(Number(direktStand?.sterne) || 0, Number(window._msamMemoryStand?.sterne) || 0);
  let lokaleErledigt = Array.from(new Set([...(direktStand?.erledigt || []), ...(window._msamMemoryStand?.erledigt || [])]));

  const keys = [`msam_quizkids_stand_${profil.id}`, "klavierEntdeckerFortschritt"];
  if (typeof speicherSchluessel === "function") keys.unshift(speicherSchluessel());
  keys.forEach((key) => {
    try {
      const p = JSON.parse(localStorage.getItem(key) || "null");
      if (p?.sterne > lokaleSterne) lokaleSterne = p.sterne;
      if (Array.isArray(p?.erledigt)) lokaleErledigt = Array.from(new Set([...lokaleErledigt, ...p.erledigt]));
    } catch (e) {}
  });

  let cloudSterne = 0, cloudErledigt = [];
  try {
    const getRes = await fetch(`${MSAM_FIRESTORE_URL}/${profil.id}`);
    if (getRes.ok) {
      const f = (await getRes.json()).fields || {};
      cloudSterne = Number(f.sterne?.integerValue || 0);
      cloudErledigt = (f.erledigt?.arrayValue?.values || []).map((v) => v.stringValue).filter(Boolean);
    }
  } catch (e) {}

  const besteSterne = Math.max(lokaleSterne, cloudSterne);
  const alleErledigt = Array.from(new Set([...lokaleErledigt, ...cloudErledigt]));
  keys.forEach((key) => {
    try {
      const alt = JSON.parse(localStorage.getItem(key) || "{}");
      localStorage.setItem(key, JSON.stringify({ ...alt, sterne: besteSterne, erledigt: alleErledigt }));
    } catch (e) {}
  });
  const starEl = document.getElementById("star-count");
  if (starEl) starEl.textContent = String(besteSterne);

  await msamSafeFirestorePatch(profil, {
    fields: {
      vorname: { stringValue: profil.vorname },
      nachname: { stringValue: profil.nachname },
      schule: { stringValue: profil.schule || MSAM_SCHULE },
      lehrpersonId: { stringValue: profil.lehrpersonId },
      lehrpersonName: { stringValue: profil.lehrpersonName },
      sterne: { integerValue: String(besteSterne) },
      erledigtAnzahl: { integerValue: String(alleErledigt.length) },
      erledigt: { arrayValue: { values: alleErledigt.slice(-180).map((id) => ({ stringValue: String(id) })) } },
      letztesSpiel: { stringValue: new Date().toISOString() }
    }
  });
}

async function ladeAlleMsamSchuelerAusCloud() {
  const res = await fetch(`${MSAM_FIRESTORE_URL}?pageSize=300`);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  return (data.documents || []).map((doc) => {
    const f = doc.fields || {};
    return {
      id: doc.name.split("/").pop(),
      vorname: f.vorname?.stringValue || "",
      nachname: f.nachname?.stringValue || "",
      schule: f.schule?.stringValue || MSAM_SCHULE,
      lehrpersonId: f.lehrpersonId?.stringValue || "",
      lehrpersonName: f.lehrpersonName?.stringValue || "",
      sterne: Number(f.sterne?.integerValue || 0),
      erledigtAnzahl: Number(f.erledigtAnzahl?.integerValue || 0),
      letztesSpiel: f.letztesSpiel?.stringValue || ""
    };
  });
}
// === TEIL 3/4: ANMELDUNG & SELBST-REGISTRIERUNG ===

async function zeigeMsamAnmeldung(alsModal = false) {
  const p = ladeMsamProfil();

  const baueFormular = (lps) => {
    const schulen = Array.from(new Set([MSAM_SCHULE, AFF_SCHULE, ...lps.map((lp) => lp.schule || MSAM_SCHULE)]));
    const aktSchule = p?.schule && schulen.includes(p.schule) ? p.schule : "";

    const schulOpts = `<option value="">1. Musikschule auswählen ...</option>` +
      schulen.map((s) => `<option value="${s}" ${aktSchule === s ? "selected" : ""}>${s}</option>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="max-width:480px; margin:20px auto; text-align:center; border-top:6px solid #e11d48;">
        <div style="font-size:48px;">🏆🎶</div>
        <h2 style="margin:6px 0;">music quiz kids</h2>
        <p class="quiz-hint">Gib deinen Namen ein und wähle zuerst deine Musikschule!</p>
        <div style="text-align:left; margin-top:14px; display:flex; flex-direction:column; gap:10px;">
          <input id="msam-vorname" type="text" placeholder="Vorname (z. B. Mia)" value="${p?.vorname || ""}" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; font-size:16px;" />
          <input id="msam-nachname" type="text" placeholder="Nachname (z. B. Muster)" value="${p?.nachname || ""}" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; font-size:16px;" />
          <select id="msam-schule" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; font-size:16px; background:#fff;">${schulOpts}</select>
          <select id="msam-lehrperson" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; font-size:16px; background:#fff; display:${aktSchule ? "block" : "none"};"></select>
        </div>
        <p id="msam-login-fehler" style="color:#dc2626; font-weight:700; margin-top:8px;"></p>
        <div style="margin-top:14px; display:flex; gap:10px; justify-content:center;">
          <button class="btn-primary" onclick="speichereMsamLogin()">Mitspielen ▶</button>
          ${alsModal ? `<button class="btn-ghost" onclick="zeigeStartseite()">Abbrechen</button>` : ""}
        </div>
        <hr style="border:none; border-top:1px solid #e2e8f0; margin:16px 0 12px;" />
        <div style="font-size:12px; color:#64748b; margin-bottom:8px;">Für Lehrpersonen:</div>
        <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
          <button class="btn-ghost" style="font-size:13px;" onclick="zeigeMsamLehrpersonenLogin()">👩‍🏫 Cockpit öffnen</button>
          <button class="btn-ghost" style="font-size:13px;" onclick="zeigeLpRegistrierung()">➕ Neue Musikschule / LP</button>
        </div>
      </div>`;


    const fuelleLps = (schule) => {
      const lpSel = document.getElementById("msam-lehrperson");
      if (!schule) { lpSel.style.display = "none"; lpSel.innerHTML = ""; return; }
      const passend = lps.filter((lp) => (lp.schule || MSAM_SCHULE) === schule);
      lpSel.innerHTML = `<option value="">2. Lehrperson auswählen ...</option>` +
        passend.map((lp) => `<option value="${lp.id}" ${p?.lehrpersonId === lp.id ? "selected" : ""}>${lp.name}</option>`).join("");
      lpSel.style.display = "block";
    };

    document.getElementById("msam-schule").onchange = (e) => fuelleLps(e.target.value);
    if (aktSchule) fuelleLps(aktSchule);
  };

  baueFormular(MSAM_LEHRPERSONEN);
  holeAlleLPs().then((alle) => {
    if (document.getElementById("msam-schule") && alle.length > MSAM_LEHRPERSONEN.length) {
      baueFormular(alle);
    }
  });
}


window.speichereMsamLogin = async () => {
  const vorname = document.getElementById("msam-vorname").value.trim();
  const nachname = document.getElementById("msam-nachname").value.trim();
  const schule = document.getElementById("msam-schule")?.value || "";
  const lpId = document.getElementById("msam-lehrperson")?.value || "";
  if (!vorname || !nachname) {
    document.getElementById("msam-login-fehler").textContent = "Bitte Vor- und Nachname eingeben!";
    return;
  }
  if (!schule || !lpId) {
    document.getElementById("msam-login-fehler").textContent = "Bitte Musikschule und Lehrperson auswählen!";
    return;
  }

  const lps = await holeAlleLPs();
  const lp = lps.find((l) => l.id === lpId) || MSAM_LEHRPERSONEN.at(0);
  const id = `${vorname.toLowerCase()}_${nachname.toLowerCase()}_${lp.id}`.replace(/[^a-z0-9_]/g, "");

  speichereMsamProfil({
    id,
    vorname,
    nachname,
    schule: lp.schule || MSAM_SCHULE,
    lehrpersonId: lp.id,
    lehrpersonName: lp.name
  });

  try { await synchronisiereFortschrittMitCloud(); } catch (e) {}
  if (typeof aktualisiereSterneAnzeige === "function") aktualisiereSterneAnzeige();
  zeigeStartseite();
};

window.zeigeLpRegistrierung = async () => {
  const lps = await holeAlleLPs();
  const schulen = Array.from(new Set([MSAM_SCHULE, AFF_SCHULE, ...lps.map((lp) => lp.schule || MSAM_SCHULE)]));
  const schulOpts = `<option value="">1. Bestehende Musikschule wählen ...</option>` +
    schulen.map((s) => `<option value="${s}">${s}</option>`).join("") +
    `<option value="__NEU__">➕ Neue Musikschule anlegen ...</option>`;

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="max-width:440px; margin:20px auto; text-align:center; border-top:6px solid #4f46e5;">
      <h2>👩‍🏫 Lehrperson registrieren</h2>
      <p class="quiz-hint">Trage dich ein, damit dich deine Schülerinnen und Schüler auswählen können.</p>
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">
        <select id="reg-schule-wahl" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; background:#fff;">${schulOpts}</select>
        <input id="reg-schule" placeholder="Name der neuen Musikschule (z. B. Musikschule Romanshorn)" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; display:none;" />
        <input id="reg-name" placeholder="Name & Instrument (z. B. Anna Meier (Klavier))" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1;" />
        <input id="reg-pin" type="password" placeholder="Eigener Cockpit-PIN (mind. 4 Zeichen)" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1;" />
        <input id="reg-code" placeholder="Freischalt-Code" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1;" />
      </div>
      <p id="reg-fehler" style="color:#dc2626; font-weight:700; margin-top:8px;"></p>
      <div style="margin-top:12px; display:flex; gap:10px; justify-content:center;">
        <button class="btn-primary" onclick="speichereNeueLp()">Speichern ✅</button>
        <button class="btn-ghost" onclick="zeigeMsamAnmeldung(false)">Zurück</button>
      </div>
    </div>`;

  document.getElementById("reg-schule-wahl").onchange = (e) => {
    const neuInput = document.getElementById("reg-schule");
    neuInput.style.display = e.target.value === "__NEU__" ? "block" : "none";
  };
};

window.speichereNeueLp = async () => {
  const wahl = document.getElementById("reg-schule-wahl")?.value || "";
  const schule = wahl === "__NEU__" ? document.getElementById("reg-schule").value.trim() : wahl;
  const name = document.getElementById("reg-name").value.trim();
  const pin = document.getElementById("reg-pin").value.trim();
  const code = document.getElementById("reg-code").value.trim();
  const fehlerEl = document.getElementById("reg-fehler");


  if (!name || !schule || pin.length < 4) {
    fehlerEl.textContent = "Bitte alle Felder ausfüllen (PIN min. 4 Zeichen).";
    return;
  }
  if (code !== LP_REG_CODE) {
    fehlerEl.textContent = "Falscher Freischalt-Code!";
    return;
  }

  fehlerEl.style.color = "#4f46e5";
  fehlerEl.textContent = "⏳ Speichere Eintrag...";

  try {
    const lpId = `${schule}_${name}`.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 35) + "_" + Date.now().toString().slice(-3);
    const res = await fetch(`${MSAM_LP_URL}/${lpId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: {
          name: { stringValue: name },
          schule: { stringValue: schule },
          pin: { stringValue: pin }
        }
      })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error ? err.error.message : "HTTP " + res.status);
    }

    speichereMsamProfil({
      id: "lp_gast_" + lpId,
      vorname: name,
      nachname: "(Lehrperson)",
      schule: schule,
      lehrpersonId: lpId,
      lehrpersonName: name,
      istLehrperson: true
    });
    zeigeStartseite();
  } catch (e) {
    fehlerEl.style.color = "#dc2626";
    fehlerEl.textContent = "Fehler beim Speichern: " + e.message;
  }
};

// === TEIL 4/4: COCKPIT, RANGLISTE & AUTO-SYNC ===

async function zeigeMsamLehrpersonenLogin() {
  const lps = await holeAlleLPs();
  const schulen = Array.from(new Set([MSAM_SCHULE, AFF_SCHULE, ...lps.map((lp) => lp.schule || MSAM_SCHULE)]));
  const schulOpts = `<option value="">1. Musikschule auswählen ...</option>` +
    schulen.map((s) => `<option value="${s}">${s}</option>`).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="max-width:440px; margin:20px auto; text-align:center;">
      <div style="font-size:44px;">👩‍🏫👨‍🏫</div>
      <h2>Lehrpersonen-Cockpit</h2>
      <select id="lp-login-schule" style="width:100%; padding:12px; border-radius:12px; border:2px solid #cbd5e1; margin-top:10px; background:#fff;">${schulOpts}</select>
      <select id="lp-login-id" style="width:100%; padding:12px; border-radius:12px; border:2px solid #cbd5e1; margin-top:10px; background:#fff; display:none;"></select>
      <input id="lp-login-pin" type="password" placeholder="PIN" style="width:100%; padding:12px; border-radius:12px; border:2px solid #cbd5e1; text-align:center; margin-top:10px; box-sizing:border-box;" />
      <p id="lp-login-fehler" style="color:#dc2626; font-weight:700; margin-top:8px;"></p>
      <div style="margin-top:12px; display:flex; gap:10px; justify-content:center;">
        <button class="btn-primary" onclick="pruefeMsamLehrpersonenPin()">Öffnen</button>
        <button class="btn-ghost" onclick="ladeMsamProfil() ? zeigeStartseite() : zeigeMsamAnmeldung(false)">Zurück</button>
      </div>
      <button class="btn-ghost" style="margin-top:12px; font-size:13px;" onclick="zeigeLpPinReset()">🔑 PIN vergessen / neu setzen</button>
    </div>`;


  document.getElementById("lp-login-schule").onchange = (e) => {
    const schule = e.target.value;
    const lpSel = document.getElementById("lp-login-id");
    if (!schule) { lpSel.style.display = "none"; lpSel.innerHTML = ""; return; }
    const passend = lps.filter((lp) => (lp.schule || MSAM_SCHULE) === schule);
    lpSel.innerHTML = `<option value="">2. Lehrperson auswählen ...</option>` +
      passend.map((lp) => `<option value="${lp.id}">${lp.name}</option>`).join("");
    lpSel.style.display = "block";
  };
}

window.loescheMsamSchueler = async (schuelerId, name) => {
  if (!confirm(`Eintrag von "${name}" wirklich löschen?`)) return;
  await fetch(`${MSAM_FIRESTORE_URL}/${schuelerId}`, { method: "DELETE" });
  const p = ladeMsamProfil();
  if (p && p.id === schuelerId) {
    localStorage.removeItem("msamSchuelerProfil");
    localStorage.removeItem("klavierEntdeckerFortschritt");
    localStorage.removeItem(`msam_quizkids_stand_${schuelerId}`);
  }
  pruefeMsamLehrpersonenPin();
};

window.zeigeLpPinReset = async () => {
  const lps = await holeAlleLPs();
  const schulen = Array.from(new Set([MSAM_SCHULE, AFF_SCHULE, ...lps.map((lp) => lp.schule || MSAM_SCHULE)]));
  const schulOpts = `<option value="">1. Musikschule auswählen ...</option>` +
    schulen.map((s) => `<option value="${s}">${s}</option>`).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="max-width:440px; margin:20px auto; text-align:center; border-top:6px solid #0284c7;">
      <h2>🔑 Neuen Cockpit-PIN setzen</h2>
      <p class="quiz-hint">Wähle deinen Namen, gib den Freischalt-Code ein und vergib deinen eigenen PIN.</p>
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">
        <select id="reset-schule" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; background:#fff;">${schulOpts}</select>
        <select id="reset-lp-id" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1; background:#fff; display:none;"></select>
        <input id="reset-code" placeholder="Freischalt-Code (von Admin / Schulleitung)" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1;" />
        <input id="reset-pin" type="password" placeholder="Neuer eigener PIN (mind. 4 Zeichen)" style="padding:12px; border-radius:12px; border:2px solid #cbd5e1;" />
      </div>
      <p id="reset-fehler" style="color:#dc2626; font-weight:700; margin-top:8px;"></p>
      <div style="margin-top:12px; display:flex; gap:10px; justify-content:center;">
        <button class="btn-primary" onclick="speichereNeuenLpPin()">PIN speichern ✅</button>
        <button class="btn-ghost" onclick="zeigeMsamLehrpersonenLogin()">Zurück</button>
      </div>
    </div>`;

  document.getElementById("reset-schule").onchange = (e) => {
    const schule = e.target.value;
    const lpSel = document.getElementById("reset-lp-id");
    if (!schule) { lpSel.style.display = "none"; lpSel.innerHTML = ""; return; }
    const passend = lps.filter((lp) => (lp.schule || MSAM_SCHULE) === schule);
    lpSel.innerHTML = `<option value="">2. Lehrperson auswählen ...</option>` +
      passend.map((lp) => `<option value="${lp.id}">${lp.name}</option>`).join("");
    lpSel.style.display = "block";
  };
};

window.speichereNeuenLpPin = async () => {
  const lpId = document.getElementById("reset-lp-id")?.value || "";
  const code = document.getElementById("reset-code").value.trim();
  const neuerPin = document.getElementById("reset-pin").value.trim();
  const fehlerEl = document.getElementById("reset-fehler");

  if (!lpId) { fehlerEl.textContent = "Bitte Musikschule und Lehrperson auswählen!"; return; }
  if (code !== LP_REG_CODE) { fehlerEl.textContent = "Falscher Freischalt-Code!"; return; }
  if (neuerPin.length < 4) { fehlerEl.textContent = "Der neue PIN muss mindestens 4 Zeichen lang sein!"; return; }

  const lp = (await holeAlleLPs()).find((l) => l.id === lpId);
  if (!lp) return;

  fehlerEl.style.color = "#0284c7";
  fehlerEl.textContent = "⏳ Speichere neuen PIN...";

  try {
    const res = await fetch(`${MSAM_LP_URL}/${encodeURIComponent(lp.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: {
          name: { stringValue: lp.name },
          schule: { stringValue: lp.schule || MSAM_SCHULE },
          pin: { stringValue: neuerPin }
        }
      })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    await zeigeMsamLehrpersonenLogin();
    document.getElementById("lp-login-fehler").style.color = "#16a34a";

    document.getElementById("lp-login-fehler").textContent = "✅ Neuer PIN gespeichert! Jetzt damit einloggen.";
  } catch (e) {
    fehlerEl.style.color = "#dc2626";
    fehlerEl.textContent = "Fehler beim Speichern: " + e.message;
  }
};

window.pruefeMsamLehrpersonenPin = async () => {
  const lpId = document.getElementById("lp-login-id").value;
  const pin = document.getElementById("lp-login-pin").value.trim();
  const alle = await holeAlleLPs();
  const cloudEintrag = alle.find((l) => l.id === lpId && l.extern);
  const basisEintrag = MSAM_LEHRPERSONEN.find((l) => l.id === lpId);
  const lp = cloudEintrag || basisEintrag;
  const erwarteterPin = cloudEintrag?.pin || LP_REG_CODE;

  if (!lp || pin !== erwarteterPin) {
    return (document.getElementById("lp-login-fehler").textContent = "Falscher PIN!");
  }


  const meine = (await ladeAlleMsamSchuelerAusCloud()).filter((s) => s.lehrpersonId === lp.id).sort((a, b) => b.sterne - a.sterne);
  const liste = meine.map((s) => {
    const datum = s.letztesSpiel ? new Date(s.letztesSpiel).toLocaleDateString("de-CH") : "–";
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border:1px solid #e2e8f0; border-radius:12px; margin-bottom:6px;">
      <div style="text-align:left;"><b>${s.vorname} ${s.nachname}</b><br><small>${s.erledigtAnzahl}/30 Spiele • ${datum}</small></div>
      <div><b>${s.sterne} ⭐</b> <button class="btn-ghost" onclick="loescheMsamSchueler('${s.id}','${s.vorname}')">🗑️</button></div>
    </div>`;
  }).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0;">📋 ${lp.name}</h3>
        <button class="btn-ghost" onclick="zeigeStartseite()">← Zurück</button>
      </div>
      ${liste || "<p>Noch keine Schüler angemeldet.</p>"}
    </div>`;
};

async function zeigeMsamRangliste(alleSchulen = false) {
  const ziel = document.getElementById("main-content");
  ziel.innerHTML = `<div class="card" style="max-width:600px; margin:20px auto; text-align:center;"><h3>⏳ Lade Rangliste...</h3></div>`;
  const meineSchule = ladeMsamProfil()?.schule || MSAM_SCHULE;

  try {
    let alle = await ladeAlleMsamSchuelerAusCloud();
    if (!alleSchulen) alle = alle.filter((s) => (s.schule || MSAM_SCHULE) === meineSchule);
    alle.sort((a, b) => b.sterne - a.sterne);

    const zeilen = alle.map((s, i) => {
      const rang = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`;
      return `<div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border:1px solid #e2e8f0; border-radius:12px; margin-bottom:6px;">
        <div style="text-align:left;"><b>${rang} ${s.vorname} ${s.nachname}</b><br><small style="color:#64748b;">${s.lehrpersonName}</small></div>
        <b style="color:#4f46e5;">${s.sterne} ⭐</b>
      </div>`;
    }).join("");

    ziel.innerHTML = `
      <div class="card" style="max-width:600px; margin:20px auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <h2 style="margin:0;">🏆 Rangliste (${alleSchulen ? "Alle Schulen" : meineSchule})</h2>
          <div>
            <button class="btn-ghost" onclick="zeigeMsamRangliste(${!alleSchulen})">${alleSchulen ? "Nur meine Schule" : "Alle Schulen"}</button>
            <button class="btn-ghost" onclick="zeigeStartseite()">← Zurück</button>
          </div>
        </div>
        ${zeilen || "<p>Noch keine Einträge.</p>"}
      </div>`;
  } catch (e) {
    ziel.innerHTML = `<div class="card" style="text-align:center; color:#dc2626;"><p>Fehler: ${e.message}</p><button class="btn-ghost" onclick="zeigeStartseite()">← Zurück</button></div>`;
  }
}

window.addEventListener("pagehide", () => { if (ladeMsamProfil()) synchronisiereFortschrittMitCloud(); });
window.addEventListener("load", () => { if (ladeMsamProfil()) synchronisiereFortschrittMitCloud(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && ladeMsamProfil()) synchronisiereFortschrittMitCloud(); });
