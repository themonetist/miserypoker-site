// Questions: taken from the forms of Team 651, bitB Spins, BBZ and SmartSpin (research/stables/), 2 Jan 2027
var ENDPOINT = "https://script.google.com/macros/s/AKfycbyrJxeibt7g9uHJeOHACTXcLuSjEHhfe3ENVG_yu_hakTvAwpbZ4_9b5CzHjsuBI3lP/exec";
var S = [
 { t: "You", q: [
  { id: "name", l: "Your name", r: 1 }, { id: "age", l: "Age", k: "number", min: 18, max: 99, r: 1, half: 1 }, { id: "country", l: "Country you live in", r: 1, half: 1 },
  { id: "discord", l: "Discord name", h: "We contact you there.", r: 1 }, { id: "email", l: "Email", k: "email", r: 1 },
  { id: "social", l: "Instagram or other social profile" }, { id: "english", l: "How good is your English?", o: ["Fluent", "Good enough for coaching", "Basic"], r: 1 } ] },
 { t: "Your game", q: [
  { id: "format", l: "What do you mainly play?", o: ["3-handed hypers (Spin & Gold, Spin & Go, Twister, Spinz)", "Regular-speed spins", "Tournaments", "Cash games"], r: 1 },
  { id: "sites", l: "Where do you play?", m: 1, o: ["GGPoker / Natural8", "PokerStars", "iPoker", "ACR / WPN", "Winamax", "ClubGG", "Other"], r: 1 },
  { id: "names", l: "All your screen names, with the site", h: "Example: Max Misery - Natural8", a: 1, r: 1 },
  { id: "stakes", l: "Which buy-ins do you play now?", r: 1, half: 1 }, { id: "volume", l: "Average games per month", r: 1, half: 1 },
  { id: "days", l: "Days per week you play", half: 1 }, { id: "years", l: "Years you have played", half: 1 } ] },
 { t: "Your results", q: [
  { id: "tracker", l: "Which tracker do you use?", m: 1, o: ["PokerTracker 4", "Hand2Note", "Holdem Manager 3", "Other", "None"], r: 1 },
  { id: "cev", l: "Chip EV per game", half: 1 }, { id: "profit", l: "Profit, last 12 months", half: 1 },
  { id: "files", l: "Screenshot of your last 12 months", h: "Your graph from SharkScope or your tracker. Up to 3 pictures, 8 MB each.", f: 1 },
  { id: "scope", l: "Can we see your results on SharkScope?", o: ["Yes, I'm opted in", "No, but I can do it", "I don't know"], r: 1 },
  { id: "downswing", l: "What was your worst downswing, and how did you deal with it?", a: 1, r: 1 },
  { id: "study", l: "Hours per month you study", o: ["I don't study much yet", "1-5", "5-20", "More than 20"], r: 1 }, { id: "studyhow", l: "How do you study?", a: 1 } ] },
 { t: "Your situation", q: [
  { id: "job", l: "Do you have a job besides poker?", o: ["Full-time", "Part-time", "Student", "No, poker only"], r: 1 },
  { id: "expenses", l: "Your monthly expenses", half: 1 }, { id: "savings", l: "Months of expenses you have saved", half: 1 },
  { id: "duties", l: "Any debts, or people who depend on your money?", a: 1 },
  { id: "stable", l: "Have you had a stable, backer or coach?", o: ["No", "Yes, right now", "Yes, in the past"], r: 1 },
  { id: "stablewho", l: "With whom, how did it end, and is any makeup open?", a: 1, when: ["stable", "Yes"] },
  { id: "vouch", l: "Who in poker can vouch for you?" } ] },
 { t: "Your goals", q: [
  { id: "want", l: "What are you looking for?", o: ["Staking with coaching", "Coaching with my own bankroll", "Open to both", "Not sure yet"], r: 1 },
  { id: "target", l: "Which buy-ins do you want to play?" }, { id: "journey", l: "Where did you start, where are you now, and what holds you back?", a: 1, r: 1 },
  { id: "success", l: "Where do you want to be in 12 months?", a: 1, r: 1 }, { id: "whyus", l: "Why Misery Poker?", a: 1 },
  { id: "heard", l: "How did you find us?", o: ["Twitch", "Discord", "YouTube", "Instagram / TikTok / X", "Google", "AI chat", "Friend or player"], r: 1 }, { id: "ref", l: "Who sent you?", when: ["heard", "Friend"] },
  { id: "more", l: "Anything else we should know?", a: 1 },
  { id: "ok", l: "", c: "You may use my answers to decide on my application. I can have them deleted at any time.", r: 1 } ] } ];
var A = {}, F = [], n = 0, $ = function (x) { return document.querySelector(x); }, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
try { A = JSON.parse(sessionStorage.getItem("apply") || "{}"); } catch (e) {}
function vis(q) { return !q.when || String(A[q.when[0]] || "").indexOf(q.when[1]) === 0; }
function field(q) {
  var v = A[q.id], lab = q.l ? '<span class="l" id="l-' + q.id + '">' + esc(q.l) + (q.r ? "" : ' <em>optional</em>') + "</span>" + (q.h ? '<span class="h">' + esc(q.h) + "</span>" : "") : "", b;
  if (q.o) b = '<div class="opts" role="group" aria-labelledby="l-' + q.id + '">' + q.o.map(function (o) { var on = q.m ? (v || []).indexOf(o) >= 0 : v === o; return '<label class="opt"><input type="' + (q.m ? "checkbox" : "radio") + '" name="' + q.id + '" value="' + esc(o) + '"' + (on ? " checked" : "") + "><span>" + esc(o) + "</span></label>"; }).join("") + "</div>";
  else if (q.c) b = '<label class="ok"><input type="checkbox" name="' + q.id + '"' + (v ? " checked" : "") + "><span>" + esc(q.c) + "</span></label>";
  else if (q.f) b = '<label class="drop"><input type="file" accept="image/png,image/jpeg,image/webp" multiple name="files"><span>Choose pictures</span></label><div class="pics"></div>';
  else if (q.a) b = '<textarea name="' + q.id + '" rows="3" maxlength="2000" aria-labelledby="l-' + q.id + '">' + esc(v || "") + "</textarea>";
  else b = '<input type="' + (q.k || "text") + '" name="' + q.id + '" value="' + esc(v || "") + '" maxlength="200"' + (q.min ? ' min="' + q.min + '" max="' + q.max + '"' : "") + ' aria-labelledby="l-' + q.id + '">';
  return '<div class="q' + (q.half ? " half" : "") + '" data-id="' + q.id + '"' + (vis(q) ? "" : " hidden") + ">" + lab + b + '<span class="err" role="alert"></span></div>';
}
function pics() { var p = $(".pics"); if (!p) return; p.innerHTML = ""; F.forEach(function (f, i) { var d = document.createElement("button"); d.type = "button"; d.title = "Remove"; d.setAttribute("aria-label", "Remove " + f.name); var im = new Image(); im.src = URL.createObjectURL(f); im.alt = ""; d.append(im, "\u00d7"); d.onclick = function () { F.splice(i, 1); pics(); }; p.append(d); }); }
function draw(top) {
  $("#steps").innerHTML = S.map(function (s, i) { return '<li class="' + (i < n ? "done" : i === n ? "on" : "") + '"><i></i><span>' + s.t + "</span></li>"; }).join("");
  $("#count").textContent = "Step " + (n + 1) + " of " + S.length; $("h2").textContent = S[n].t;
  $("#fields").innerHTML = S[n].q.map(field).join(""); pics(); $("#back").hidden = !n; $("#next").textContent = n === S.length - 1 ? "Send application" : "Next";
  if (top) { $("#card").scrollIntoView({ block: "start" }); $("h2").focus({ preventScroll: true }); }
}
function read(e) {
  var t = e.target, q = S[n].q.filter(function (x) { return x.id === t.name; })[0]; if (!q) return;
  if (q.f) { if (e.type !== "change") return; var bad = ""; [].forEach.call(t.files, function (f) { if (!/^image\/(png|jpeg|webp)$/.test(f.type)) bad = "Only PNG, JPG or WebP pictures."; else if (f.size > 8e6) bad = f.name + " is bigger than 8 MB."; else if (F.length >= 3) bad = "3 pictures at most."; else F.push(f); }); t.value = ""; pics(); err(q, bad); return; }
  if (q.m) A[q.id] = [].map.call(document.querySelectorAll('[name="' + q.id + '"]:checked'), function (x) { return x.value; }); else A[q.id] = q.c ? t.checked : t.value.trim();
  try { sessionStorage.setItem("apply", JSON.stringify(A)); } catch (x) {}
  err(q, ""); S[n].q.forEach(function (x) { if (x.when) $('[data-id="' + x.id + '"]').hidden = !vis(x); });
}
function err(q, m) { var d = $('[data-id="' + q.id + '"]'); d.classList.toggle("bad", !!m); d.querySelector(".err").textContent = m; }
function check() {
  var first; S[n].q.forEach(function (q) { var v = A[q.id], m = ""; if (!vis(q) || q.f) return; if (q.r && (!v || (q.m && !v.length))) m = q.c ? "Please tick this." : q.o ? "Please choose one." : "Please fill this in.";
    else if (v && q.k === "email" && !/^\S+@\S+\.\S+$/.test(v)) m = "This email doesn't look right."; else if (v && q.k === "number" && (+v < q.min || +v > q.max)) m = +v < q.min ? "You need to be at least " + q.min + "." : "Please check your age."; err(q, m); if (m && !first) first = q; });
  if (first) { var d = $('[data-id="' + first.id + '"]'); d.scrollIntoView({ block: "center" }); (d.querySelector("input,textarea") || d).focus({ preventScroll: true }); } return !first;
}
function answers() { var r = []; S.forEach(function (s) { s.q.forEach(function (q) { if (q.f || q.c || !vis(q)) return; var v = A[q.id]; if (v && v.length) r.push([q.l, q.m ? v.join(", ") : v]); }); }); return r; }
function done(test) { try { sessionStorage.removeItem("apply"); } catch (e) {} $("#form").hidden = true; $("#steps").hidden = true; $("#end").hidden = false; if (test) { $("#test").hidden = false; $("#test").innerHTML = "<p>Test version: nothing was sent. This is what would arrive:</p><dl>" + answers().map(function (a) { return "<dt>" + esc(a[0]) + "</dt><dd>" + esc(a[1]) + "</dd>"; }).join("") + "<dt>Pictures</dt><dd>" + F.length + "</dd></dl>"; } $("#card").scrollIntoView({ block: "start" }); }
$("#fields").addEventListener("input", read); $("#fields").addEventListener("change", read);
$("#back").onclick = function () { n--; draw(1); };
$("#form").onsubmit = function (e) { e.preventDefault(); if (!check()) return; if (n < S.length - 1) { n++; draw(1); return; } if (!ENDPOINT) { done(1); return; }
  var b = $("#next"); b.disabled = true; b.textContent = "Sending..."; $("#fail").hidden = true;
  Promise.all(F.map(small)).then(function (pics) { return fetch(ENDPOINT, { method: "POST", body: JSON.stringify({ name: A.name, email: A.email, website: $("#website").value, answers: answers(), files: pics }) }); })
  .then(function (r) { return r.json(); }).then(function (r) { if (!r.ok) throw 0; done(0); }).catch(function () { b.disabled = false; b.textContent = "Send application"; $("#fail").hidden = false; }); };
// pictures: at most 2000 px, as JPEG, base64
function small(f) { return new Promise(function (ok, no) { var im = new Image(); im.onerror = no; im.onload = function () { var k = Math.min(1, 2000 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", 0.88).split(",")[1]); }; im.src = URL.createObjectURL(f); }); }
draw();
