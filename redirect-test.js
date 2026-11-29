/* Stage 4 preview test — upload to the PREVIEW BRANCH ONLY, never to main. */
const IDS = ["aiko-665w", "astronergy-590w", "bat-crown-10-24kwh", "bat-crown-16kwh", "bat-crown-5-12kwh-wall-mounted-24v", "bat-crown-5-12kwh-wall-mounted-48v", "bat-dyness-dl2-5-2-56kwh", "bat-dyness-dl5-0c-5-12kwh", "bat-dyness-powerbox-g2-10-24kwh", "bat-dyness-powerbrick-14-33kwh", "bat-dyness-powerbrick-sc-16kwh", "bat-inverex-inv-lv10-6-10-65kwh", "bat-inverex-inv-lv2-6-2-66kwh", "bat-inverex-inv-lv5-3-5-32kwh", "bat-pylontech-fidus-plus-16kwh", "bat-pylontech-force-h3-5-12kwh-hv", "bat-sofar-16kwh", "bat-solis-intellihouse-5kwh", "bat-soluna-10k-pack-10-24kwh", "bat-soluna-bes-5k-pack-5-12kwh", "bat-soluna-jupiter-32k-pack-32kwh", "bat-soluna-lyra-5k-5-12kwh", "bat-soluna-venus-16k-pack-16kwh", "canadian-585w", "canadian-615w", "canadian-630w-hjt", "goodwe-6kw", "goodwe-8kw", "hisel-51v", "itel-1-6kw-ip54", "itel-10-24kwh", "itel-10kw-ip54", "itel-12kw-ip54", "itel-12v-100ah", "itel-14kwh", "itel-16kwh", "itel-2-56kwh", "itel-3kw-pro-ip54", "itel-4kw-pro-ip54", "itel-5-12kwh-24v", "itel-5-12kwh-51v", "itel-6kw-pro-ip54", "itel-8kw-ip54", "itel-sparta-6-6kw", "ja-625w", "jesko-585w", "jinko-645w", "knox-hv-base-100ah", "knox-hv-base-52ah", "knox-hv-box-100ah", "knox-hv-box-52ah", "knox-hv-pack-21kwh", "knox-hv-pack-32kwh", "knox-hv-pack-51kwh", "knox-hv-pack-61kwh", "knox-krypton-12002", "knox-krypton-13002", "knox-krypton-15002", "knox-krypton-9055", "knox-krypton-eco-6600", "knox-krypton-pv11008-8kw", "knox-powerbase-10", "knox-powerbase-16kwh", "knox-powerbase-32", "knox-powerstack-10-hv", "knox-powerstack-5-hv", "knox-powerwall-3-0-24v", "knox-powerwall-4-15", "knox-powerwall-6-0-51v", "knox-powerwall-6-11-51v", "knox-pv5000-4kw", "knox-pv6500-4-5kw", "knox-pv9000-6-2kw", "knox-system-zapher-30kw-20kwh", "knox-system-zapher-30kw-30kwh", "knox-system-zapher-50kw-50kwh", "knox-system-zapher-50kw-60kwh", "knox-xenon-12066", "knox-zapher-11-2kw", "knox-zapher-12kw-3p", "knox-zapher-15kw-3p", "knox-zapher-20kw-3p", "knox-zapher-30kw-3p", "knox-zapher-50kw-3p", "knox-zapher-6-6kw", "knox-zapher-pv16000-9-2kw", "knox-zynex-10kw", "knox-zynex-8kw", "longi-x10-645w-bifacial", "maxpower-pvtech-1200", "maxpower-pvtech-3000-2kw", "maxpower-pvtech-5000-4kw", "maxpower-pvtech-6000-5kw", "ns-pv2000-1-6kw", "photon-aero-10kw", "photon-aero-12kw", "photon-aero-5kw", "photon-aero-6-5kw", "photon-aero-8kw", "photon-hpt-6kw-sp", "photon-pi-eco-1-5kw", "photon-pi-eco-3-5kw", "photon-pi-eco-4-2kw", "photon-pi-eco-6-2kw", "photon-sth-10kw-sp", "photon-sth-12kw-sp", "photon-sth-15kw-tp", "photon-sth-20kw-tp", "photon-sth-8kw-sp", "photon-wallx-1-25kwh", "photon-wallx-10-4kwh", "photon-wallx-16kwh-pro", "photon-wallx-2-5kwh", "photon-wallx-2-6kwh", "photon-wallx-5-12kwh-pro", "photon-wallx-5-2kwh-24v", "photon-wallx-5-2kwh-51v", "pylontech-51v", "pytes-51v", "risen-740w-hjt", "royal-51v", "sofar-16kw", "sofar-51v", "sofar-5kw", "solis-10kw", "solis-6kw", "solis-8kw", "volnex-51v"];

const out = document.getElementById("out"), sum = document.getElementById("sum");
const row = (ok, what, detail) => { const tr = document.createElement("tr"); tr.className = ok ? "ok" : "bad";
  [ok ? "PASS" : "FAIL", what, detail].forEach(t => { const td = document.createElement("td"); td.textContent = t; tr.appendChild(td); }); out.appendChild(tr); return ok; };
(async () => {
  let pass = 0, fail = 0; const add = ok => ok ? pass++ : fail++;
  for (const id of IDS) {
    const oldU = "/" + id + ".html", newU = "/product/" + id + ".html";
    try {
      const r = await fetch(oldU, { cache: "no-store" });
      const t = await r.text(); const end = new URL(r.url).pathname;
      const canon = (t.match(/rel="canonical" href="([^"]+)"/) || [])[1];
      add(row(r.redirected && end === newU && r.status === 200 && canon === "https://sungosolar.pk" + newU, oldU + " → " + newU,
        `redirected=${r.redirected} final=${end} status=${r.status} canonical=${canon}`));
      const m = await fetch(newU, { cache: "no-store", redirect: "manual" });
      add(row(m.type !== "opaqueredirect" && m.status === 200, newU + " loads directly (no loop)", `status=${m.status} type=${m.type}`));
    } catch (e) { add(row(false, oldU, String(e))); }
    sum.textContent = `${pass} passed, ${fail} failed (checking…)`;
  }
  for (const [s, d] of [["/brand-longi.html", "/solar-panels.html"], ["/brand-fronus", "/brands.html"]]) {
    const r = await fetch(s, { cache: "no-store" }); add(row(new URL(r.url).pathname === d && r.status === 200, "existing redirect " + s, "final=" + new URL(r.url).pathname));
  }
  for (const p of ["/", "/products.html", "/brand-photon.html", "/contact.html"]) {
    const r = await fetch(p, { cache: "no-store", redirect: "manual" }); add(row(r.status === 200, "normal page " + p, "status=" + r.status));
  }
  sum.textContent = `${pass} passed, ${fail} failed — ${fail ? "NOT READY" : "ALL PASSED"}`;
  sum.className = fail ? "bad" : "ok";
})();
