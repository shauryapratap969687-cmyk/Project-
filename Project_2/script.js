(function () {
  var beans = [
    { name: "Baba Budan Washed", origin: "Chikmagalur, Karnataka · 1,300 m", notes: "Jaggery, orange peel, cocoa", roast: 3, price: 640 },
    { name: "Araku Natural", origin: "Araku Valley, Andhra Pradesh · 1,000 m", notes: "Red berries, tamarind, honey", roast: 2, price: 720 },
    { name: "Monsooned Malabar", origin: "Kodagu, Karnataka · 900 m", notes: "Dark chocolate, cedar, low acidity", roast: 5, price: 580 }
  ];
  var list = document.getElementById("beanList");
  beans.forEach(function (b) {
    var row = document.createElement("div");
    row.className = "bean";
    var bars = "";
    for (var i = 1; i <= 5; i++) bars += '<i class="' + (i <= b.roast ? "on" : "") + '"></i>';
    row.innerHTML =
      '<div><h3></h3><p class="o"></p><p class="n"></p></div>' +
      '<div class="roast-wrap"><span class="label">Roast ' + b.roast + ' of 5</span><div class="roast" role="img" aria-label="Roast level ' + b.roast + ' of 5">' + bars + '</div></div>' +
      '<div class="price">₹' + b.price + '</div>';
    row.querySelector("h3").textContent = b.name;
    row.querySelector(".o").textContent = b.origin;
    row.querySelector(".n").textContent = b.notes;
    list.appendChild(row);
  });

  var methods = {
    pourover: { label: "Pour-over (V60)", ratio: 16, temp: 94, time: 180, note: "Bloom with twice the coffee weight in water for 40 seconds, then pour in slow circles." },
    french:   { label: "French press",    ratio: 15, temp: 93, time: 240, note: "Stir the crust after 4 minutes, wait 1 more minute, then press gently." },
    aero:     { label: "AeroPress",       ratio: 14, temp: 88, time: 120, note: "Inverted method: steep 90 seconds, then press for 30." },
    moka:     { label: "Moka pot",        ratio: 10, temp: 96, time: 300, note: "Fill the base with hot water, medium-fine grind, and take it off the heat at the first sputter." }
  };
  var $ = function (id) { return document.getElementById(id); };
  var method = $("method"), cups = $("cups"), strength = $("strength");
  Object.keys(methods).forEach(function (k) {
    var o = document.createElement("option");
    o.value = k; o.textContent = methods[k].label; method.appendChild(o);
  });

  function calc() {
    var m = methods[method.value];
    var n = +cups.value;
    var water = n * 200;
    var ratio = m.ratio - (+strength.value) * 1.5;
    var coffee = Math.round(water / ratio);
    var secs = m.time + (n - 1) * 10;
    $("cupsVal").textContent = n;
    $("oCoffee").textContent = coffee + " g";
    $("oWater").textContent = water + " ml";
    $("oTemp").textContent = m.temp + "°C";
    $("oTime").textContent = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
    $("oNote").textContent = "Ratio 1:" + ratio.toFixed(1).replace(".0", "") + ". " + m.note;
  }
  [method, cups, strength].forEach(function (el) { el.addEventListener("input", calc); });
  calc();

  var btn = $("theme"), root = document.documentElement;
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function label() { btn.textContent = isDark() ? "Light" : "Dark"; }
  btn.addEventListener("click", function () {
    root.setAttribute("data-theme", isDark() ? "light" : "dark");
    label();
  });
  label();
})();
