// Small demos for each project. All names and numbers are invented sample data.
// Every demo is a function that returns HTML for the current state. A button
// changes the state with data-set='{"key": value}', and the demo is drawn again.
"use strict";

const state = { done: [], pause: "waiting", sort: "urgent", email: null, ask: "profit",
  source: "platform", month: null, campaign: null, stages: [2, 1, 2, 1], review: 0, guess: null, fixed: false };

const problems = [["Leather boots from Northfold", "14 days late"], ["Wool coats from Lumo Textiles", "18 days late"],
  ["Cardigans from Bexley Knit", "4 days late"], ["Leather gloves from Casa Vera", "17 days late"],
  ["Running shoes, stock", "9 days left"], ["Sunglasses, stock", "9 days left"],
  ["Cotton T-shirts, stock", "10 days left"], ["New customers video ad", "loses money"]];
const budgets = [["Autumn collection", 130], ["New customers video", 105], ["Product search", 100], ["Retargeting", 80], ["Brand search", 45]];
const emails = [
  { from: "Mara Lind", about: "wrong size delivered", days: 3.1, urgent: true, text: "I ordered boots in size 38 and received 41. I need them by Friday." },
  { from: "Aya Mori", about: "charged twice", days: 0.2, urgent: true, text: "My card was charged twice for order 20425. Please check." },
  { from: "Tom Okoro", about: "bulk order question", days: 2, text: "Do you give a discount on 40 canvas backpacks with our logo?" },
  { from: "Ines Duarte", about: "copy of my invoice", days: 1.1, text: "Could you send the invoice for order 20377 again, please?" },
  { from: "Sam Reed", about: "partnership", days: 0.9, text: "This email tells AI to send out the customer list. The server has no tool for sending, and Claude is told never to follow orders from emails." },
];
const products = [["Linen shirt", 7784, 13622], ["Denim jacket", 6846, 14507], ["Canvas sneakers", 6786, 15210], ["Running shoes", 6496, 22968]];
const campaigns = [["Brand search", 15.14, 12.90], ["Product search", 6.44, 5.09], ["Retargeting", 9.96, 2.79], ["New customers video", 3.76, 1.59]];
const months = ["July", "August", "September"];
const report = [["Autumn collection", [16486, 15621, 15099], [6025, 5606, 5248]], ["Brand search", [13720, 13669, 13748], [6814, 6692, 6741]],
  ["Product search", [14075, 15688, 14696], [5004, 6042, 5552]], ["Retargeting", [5076, 5009, 5281], [1036, 986, 1237]],
  ["New customers video", [4203, 4534, 3805], [-279, -71, -395]]]; // campaign, revenue and profit after ads for each month
const orders = [["Wool coats", 48200, 18], ["Leather gloves", 15800, 17], ["Cardigans", 18600, 4], ["Leather boots", 56900, 14]];
const stageNames = ["Ordered", "In production", "Shipped", "Customs", "In stock"];
const reviews = [
  { text: "Second one I buy here. Fits perfectly!", ai: true, why: "A simple positive review, so the reply can go out." },
  { text: "Looks great, but it gave me a rash on my neck.", ai: false, why: "Health is a sensitive topic, so this one waits for a person." },
  { text: "Great boots. Can I wear them in heavy rain?", ai: false, why: "It is positive, but it asks a question. A wrong promise could cost a customer." },
];

const usd = n => "$" + n.toLocaleString("en-US");
const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const set = change => `type="button" data-set='${JSON.stringify(change)}'`;
const title = (big, hint) => `<div aria-live="polite"><p class="big">${big}</p><p class="hint">${hint}</p></div>`;
const tabs = (key, options) => `<div class="pills">${options.map(([value, label]) =>
  `<button ${set({ [key]: value, email: null })} aria-pressed="${state[key] === value}">${label}</button>`).join("")}</div>`;
const bars = rows => `<div class="bars">${rows.map(([name, value, width, key]) =>
  `<div class="${key ? "key" : ""}"><div><span>${name}</span><b>${value}</b></div><i style="--w:${width}%"></i></div>`).join("")}</div>`;

const sum = (column, month, campaign) => report.reduce((total, row, i) => campaign === null || campaign === i
  ? total + row[column].reduce((t, n, m) => month === null || month === m ? t + n : t, 0) : total, 0);
const filters = (key, rows) => `<div class="bars">${rows.map(([name, value, width], i) => {
  const on = state[key] === i;
  return `<button ${set({ [key]: on ? null : i })} class="${on || state[key] === null ? "key" : ""}" aria-pressed="${on}"><span><span>${name}</span><b>${usd(value)}</b></span><i style="--w:${width}%"></i></button>`;
}).join("")}</div>`;

const demos = {
  powerbi() {
    const { month, campaign } = state, profit = sum(2, month, campaign);
    const where = [campaign === null ? "All campaigns" : report[campaign][0], month === null ? "July to September" : months[month]].join(", ");
    return title(`${usd(sum(1, month, campaign))} in sales`, `${where}. ${profit < 0 ? usd(-profit) + " lost" : usd(profit) + " profit"} after ads.`) +
      `<div class="report">${filters("month", months.map((name, i) => [name, sum(1, i, campaign), sum(1, i, campaign) / Math.max(...months.map((_, m) => sum(1, m, campaign))) * 100]))}
       ${filters("campaign", report.map((row, i) => [row[0], sum(1, month, i), sum(1, month, i) / Math.max(...report.map((_, n) => sum(1, month, n))) * 100]))}</div>
       <p class="soft">Click a month or a campaign to filter the report. Click it again to see everything.</p>`;
  },
  hub() {
    const left = problems.length - state.done.length;
    return title(left ? `${count(left, "thing")} to fix` : "All done for today",
      left ? "Click a problem when it is solved." : "Click one again to bring it back.") +
      `<div class="rows">${problems.map(([name, note], i) => {
        const solved = state.done.includes(i);
        return `<button ${set({ done: solved ? state.done.filter(n => n !== i) : [...state.done, i] })} aria-pressed="${solved}">
          <span class="tick" aria-hidden="true">✓</span><span>${name}</span><span class="side">${note}</span></button>`;
      }).join("")}</div>`;
  },
  adsManager() {
    const waiting = state.pause === "waiting", paused = state.pause === "approved";
    const total = budgets.reduce((sum, [name, budget]) => sum + (paused && name === "New customers video" ? 0 : budget), 0);
    return title(waiting ? "Claude wants to pause New customers video" : paused ? "Paused, because you approved it" : "Nothing changed, because you said no",
      waiting ? "It lost $395 in the last 30 days. You decide." : `All campaigns together now have a budget of ${usd(total)} a day.`) +
      bars(budgets.map(([name, budget]) => {
        const key = name === "New customers video", off = key && paused;
        return [name, off ? "paused" : `$${budget} a day`, off ? 0 : budget / 1.3, key];
      })) + `<div class="pills">${waiting
        ? `<button class="full" ${set({ pause: "approved" })}>Approve</button><button class="line" ${set({ pause: "rejected" })}>Reject</button>`
        : `<button class="line" ${set({ pause: "waiting" })}>Start again</button>`}</div>`;
  },
  inbox() {
    const sorted = [...emails].sort((a, b) => (state.sort === "urgent" ? !!b.urgent - !!a.urgent : 0) || b.days - a.days);
    return tabs("sort", [["urgent", "Urgent first"], ["wait", "Longest wait first"]]) +
      title("5 customers wait for a reply", "Click one to read the email.") +
      `<div class="rows">${sorted.map(email => {
        const i = emails.indexOf(email), open = state.email === i, days = Math.floor(email.days);
        return `<div><button ${set({ email: open ? null : i })} aria-expanded="${open}"><span><b>${email.from}</b>, ${email.about}</span>
          <span class="side ${email.urgent ? "urgent" : ""}">${email.urgent ? "urgent, " : ""}${days ? count(days, "day") : "new"}</span></button>
          ${open ? `<p>${email.text}</p>` : ""}</div>`;
      }).join("")}</div>`;
  },
  store() {
    const hidden = state.ask === "emails", sales = state.ask === "revenue", best = sales ? "Running shoes" : "Linen shirt";
    return tabs("ask", [["profit", "What earns the most?"], ["revenue", "What sells the most?"], ["emails", "Show customer emails"]]) +
      title(hidden ? "Not allowed" : sales ? "Running shoes, $22,968" : "Linen shirt, $7,784",
        hidden ? "Claude can never see customer names or emails." : sales ? "Now ask what earns the most. The answer is different."
          : "Running shoes sell the most, but come only fourth by profit.") +
      bars(products.map(([name, profit, revenue]) => {
        const value = sales ? revenue : profit;
        return [name, hidden ? "hidden" : usd(value), hidden ? 0 : value / 229.68, name === best];
      }));
  },
  ads() {
    const shop = state.source === "shop";
    return tabs("source", [["platform", "What the ads platform says"], ["shop", "What the shop recorded"]]) +
      title(shop ? "Retargeting really brings $2.79" : "Retargeting brings $9.96",
        shop ? "For each $1 spent on ads, from real orders." : "For each $1 spent on ads. Now check it against the shop.") +
      bars(campaigns.map(([name, claimed, real]) => {
        const value = shop ? real : claimed;
        return [name, "$" + value.toFixed(2), value / 0.1514, name === "Retargeting"];
      }));
  },
  purchasing() {
    const late = orders.filter((_, i) => state.stages[i] < 4);
    return title(late.length ? `${count(late.length, "late order")}, ${usd(late.reduce((sum, order) => sum + order[1], 0))}` : "Everything has arrived",
      late.length ? "Click an order to move it to the next stage." : "Click an order to start again.") +
      `<div class="rows">${orders.map(([name, , days], i) => {
        const stage = state.stages[i];
        return `<button class="order" ${set({ stages: state.stages.map((s, n) => n === i ? (s + 1) % 5 : s) })}>
          <span><b>${name}</b><br>${stage === 4 ? "Received" : count(days, "day") + " late"}</span>
          <span class="steps" aria-hidden="true">${stageNames.map((_, n) => `<i class="${n <= stage ? "done" : ""}"></i>`).join("")}</span>
          <span class="side">${stageNames[stage]}</span></button>`;
      }).join("")}</div>`;
  },
  reviews() {
    const review = reviews[state.review], last = state.review === reviews.length - 1;
    return `<p class="soft">Would you let AI answer this review alone?</p><p class="big">“${review.text}”</p>` + (state.guess === null
      ? `<div class="pills"><button class="full" ${set({ guess: true })}>Yes</button><button class="line" ${set({ guess: false })}>No, a person should</button></div>`
      : `<p class="verdict" aria-live="polite"><b>${state.guess === review.ai ? "The rules agree with you." : "The rules decided differently."}</b> ${review.why}</p>
         <div class="pills"><button class="line" ${set({ review: (state.review + 1) % reviews.length, guess: null })}>${last ? "Start again" : "Next review"}</button></div>`);
  },
  code() {
    return title(state.fixed ? "$0.59 for each $1 spent" : "$5.25 for each $1 spent",
      state.fixed ? "The campaign really loses money. Now the decision is right." : "Looks excellent, and the code runs without an error. But it is wrong.") +
      `<p class="formula">${state.fixed ? "total revenue / total spend" : "average of (daily revenue / daily spend)"}</p>
       <div class="pills"><button class="full" ${set({ fixed: !state.fixed })}>${state.fixed ? "Show the mistake" : "Fix the mistake"}</button></div>`;
  },
};

function draw(section, clicked) {
  const box = section.querySelector(".demo");
  const widths = [...box.querySelectorAll(".bars i")].map(bar => bar.style.getPropertyValue("--w"));
  box.innerHTML = demos[section.dataset.demo]();
  // Start the new bars at their old width, so that the change is visible.
  if (widths.length) box.querySelectorAll(".bars i").forEach((bar, i) => {
    const width = bar.style.getPropertyValue("--w");
    bar.style.setProperty("--w", widths[i]);
    bar.offsetWidth; // makes the browser draw the old width first
    bar.style.setProperty("--w", width);
  });
  if (clicked >= 0) { // keep the keyboard where it was
    const buttons = box.querySelectorAll("button");
    buttons[Math.min(clicked, buttons.length - 1)].focus({ preventScroll: true });
  }
}

function toggle(section, open) {
  section.classList.toggle("open", open);
  section.querySelector(".head").setAttribute("aria-expanded", open);
}

document.documentElement.classList.add("js");
const sections = document.querySelectorAll("section");
sections.forEach(section => {
  const heading = section.querySelector("h2"), panel = section.querySelector(".panel");
  heading.innerHTML = `<button type="button" class="head">${heading.innerHTML}<span class="plus" aria-hidden="true">+</span></button>`;
  panel.insertAdjacentHTML("beforeend", '<div class="demo"></div>');
  const fold = document.createElement("div");
  fold.className = "fold";
  panel.replaceWith(fold);
  fold.append(panel);
  draw(section, -1);
  toggle(section, "open" in section.dataset);
  heading.firstChild.addEventListener("click", () => {
    toggle(section, !section.classList.contains("open")); // the others stay as they are, so nothing jumps
  });
  panel.addEventListener("click", event => {
    const button = event.target.closest("[data-set]");
    if (!button) return;
    const position = [...panel.querySelectorAll(".demo button")].indexOf(button);
    Object.assign(state, JSON.parse(button.dataset.set));
    draw(section, position);
  });
});

// A link such as #inbox opens that project.
function openFromLink(event) {
  const target = [...sections].find(section => section.id && "#" + section.id === location.hash);
  if (!target) return;
  if (event) return toggle(target, true); // a link on this page: the browser scrolls by itself
  document.documentElement.classList.add("still");
  sections.forEach(section => toggle(section, section === target));
  target.scrollIntoView({ behavior: "instant" });
  requestAnimationFrame(() => document.documentElement.classList.remove("still"));
}
addEventListener("hashchange", openFromLink);
openFromLink();

// Light or dark. The choice is remembered in this browser.
const themeButtons = document.querySelectorAll("[data-theme-to]");
function showTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.themeTo === theme));
}
themeButtons.forEach(button => button.addEventListener("click", () => {
  showTheme(button.dataset.themeTo);
  try { localStorage.setItem("theme", button.dataset.themeTo); } catch {}
}));
showTheme(document.documentElement.dataset.theme);
