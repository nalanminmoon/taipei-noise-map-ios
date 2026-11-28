// 臺北市12行政區噪音管制圖主程式

(function () {
  const TAIPEI_CENTER = [25.068, 121.552];
  const TAIPEI_ZOOM = 12;

  // 初始化 Leaflet 地圖（限制視野聚焦於臺北市 12 行政區）
  const map = L.map("map", {
    center: TAIPEI_CENTER,
    zoom: TAIPEI_ZOOM,
    minZoom: 11,
    zoomControl: false
  });

  // 建立專用圖層順序：遮罩層(410)蓋住外縣市，官方PNG主圖層(415)，中隊邊界層(430)置於上方
  map.createPane("maskPane");
  map.getPane("maskPane").style.zIndex = 410;
  map.getPane("maskPane").style.pointerEvents = "none";

  map.createPane("officialPngPane");
  map.getPane("officialPngPane").style.zIndex = 415;
  map.getPane("officialPngPane").style.pointerEvents = "none";

  map.createPane("squadPane");
  map.getPane("squadPane").style.zIndex = 430;
  map.getPane("squadPane").style.pointerEvents = "none";

  L.control.zoom({ position: "bottomright" }).addTo(map);

  // =========================================================================
  // 自動辨識手機／平板／桌機解析度與螢幕方向，動態對齊版面避免偏移
  // =========================================================================
  const rootEl = document.documentElement;
  const topBarEl = document.querySelector(".top-bar");
  const legendPanelEl = document.getElementById("legend-panel");
  const toggleLegendBtn = document.getElementById("toggle-legend-btn");
  const closeLegendBtn = document.getElementById("close-legend-btn");

  function detectDeviceProfile() {
    const vv = window.visualViewport;
    const width = Math.round(vv ? vv.width : window.innerWidth);
    const height = Math.round(vv ? vv.height : window.innerHeight);
    const dpr = Math.round((window.devicePixelRatio || 1) * 100) / 100;
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      (navigator.maxTouchPoints || 0) > 0;
    const isPortrait = height >= width;

    // 依視口寬度與觸控特性自動判定裝置級距
    let deviceType = "desktop";
    if (width <= 380) {
      deviceType = "phone-xs";
    } else if (width <= 768 || (isTouch && width <= 900 && isPortrait)) {
      deviceType = "phone";
    } else if (width <= 1024 || (isTouch && width <= 1180)) {
      deviceType = "tablet";
    }

    const isMobile = deviceType === "phone" || deviceType === "phone-xs";
    const isMobileLandscape = isTouch && !isPortrait && height <= 520;

    return {
      width,
      height,
      dpr,
      isTouch,
      isPortrait,
      deviceType,
      isMobile,
      isMobileLandscape
    };
  }

  let layoutRafId = null;
  function applyResponsiveLayout() {
    if (layoutRafId) cancelAnimationFrame(layoutRafId);
    layoutRafId = requestAnimationFrame(() => {
      const profile = detectDeviceProfile();

      rootEl.dataset.device = profile.deviceType;
      rootEl.dataset.orientation = profile.isPortrait ? "portrait" : "landscape";
      rootEl.dataset.dpr = String(profile.dpr);

      rootEl.classList.toggle("is-mobile", profile.isMobile);
      rootEl.classList.toggle("is-phone", profile.isMobile);
      rootEl.classList.toggle("is-phone-xs", profile.deviceType === "phone-xs");
      rootEl.classList.toggle("is-tablet", profile.deviceType === "tablet");
      rootEl.classList.toggle("is-desktop", profile.deviceType === "desktop");
      rootEl.classList.toggle("is-touch", profile.isTouch);
      rootEl.classList.toggle("is-mobile-landscape", profile.isMobileLandscape);

      rootEl.style.setProperty("--app-width", `${profile.width}px`);
      rootEl.style.setProperty("--app-height", `${profile.height}px`);
      rootEl.style.setProperty("--device-dpr", String(profile.dpr));

      // 切換為桌機版時自動關閉手機圖例抽屜狀態
      if (!profile.isMobile && legendPanelEl) {
        legendPanelEl.classList.remove("mobile-open");
        if (toggleLegendBtn) toggleLegendBtn.setAttribute("aria-expanded", "false");
      }

      // 量測實際頂部控制列高度，確保地圖控制項與面板精準貼齊不重疊
      if (topBarEl) {
        const rect = topBarEl.getBoundingClientRect();
        const topOffset = Math.ceil(rect.bottom);
        rootEl.style.setProperty("--topbar-bottom", `${topOffset}px`);
      }

      // 通知 Leaflet 重新計算容器尺寸，避免手機旋轉或解析度切換後地圖偏移
      map.invalidateSize({ pan: false });
    });
  }

  function setMobileLegendOpen(open) {
    if (!legendPanelEl) return;
    legendPanelEl.classList.toggle("mobile-open", open);
    if (toggleLegendBtn) {
      toggleLegendBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
  }

  if (toggleLegendBtn) {
    toggleLegendBtn.addEventListener("click", () => {
      const isOpen = legendPanelEl && legendPanelEl.classList.contains("mobile-open");
      setMobileLegendOpen(!isOpen);
    });
  }

  if (closeLegendBtn) {
    closeLegendBtn.addEventListener("click", () => setMobileLegendOpen(false));
  }

  applyResponsiveLayout();
  window.addEventListener("resize", applyResponsiveLayout, { passive: true });
  window.addEventListener("orientationchange", () => {
    setTimeout(applyResponsiveLayout, 120);
  }, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", applyResponsiveLayout, { passive: true });
  }

  const BASEMAPS = {
    osm: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }),
    voyager: L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      subdomains: "abcd",
      maxZoom: 19
    }),
    light: L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      subdomains: "abcd",
      maxZoom: 19
    }),
    dark: L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      subdomains: "abcd",
      maxZoom: 19
    })
  };

  let currentBasemap = BASEMAPS.osm.addTo(map);

  document.getElementById("basemap-select").addEventListener("change", (e) => {
    const next = BASEMAPS[e.target.value];
    if (!next) return;
    if (currentBasemap) map.removeLayer(currentBasemap);
    currentBasemap = next.addTo(map);
  });

  // 圖層群組
  const officialPngLayerGroup = L.layerGroup().addTo(map);
  const noiseZoneLayerGroup = L.layerGroup().addTo(map);
  const districtLayerGroup = L.layerGroup().addTo(map);
  const roadLayerGroup = L.layerGroup(); // 預設不疊加紅色幹道線條，保持地圖乾淨
  const hospitalLayerGroup = L.layerGroup().addTo(map);
  const squadLayerGroup = L.layerGroup().addTo(map);
  const searchMarkerGroup = L.layerGroup().addTo(map);

  let officialOverlay = null;
  let zoneLayer = null;
  let districtFeatures = [];
  let noiseZoneFeatures = [];
  let hoveredPriority = 0; // 用於避免底層行政區覆蓋上層細分區/道路/醫院的 hover 提示

  function isOfficialPngActive() {
    const el = document.getElementById("toggle-official-png");
    return el ? el.checked : true;
  }

  // DOM 元素
  const hoverTooltip = document.getElementById("hover-tooltip");
  const inspectorPanel = document.getElementById("inspector-panel");
  const inspectorTitle = document.getElementById("inspector-title");
  const inspectorBody = document.getElementById("inspector-body");
  const closeInspectorBtn = document.getElementById("close-inspector-btn");

  const searchBackdrop = document.getElementById("search-dialog-backdrop");
  const openSearchBtn = document.getElementById("open-search-btn");
  const closeSearchBtn = document.getElementById("close-search-btn");
  const resetViewBtn = document.getElementById("reset-view-btn");
  const addressForm = document.getElementById("address-search-form");
  const addressInput = document.getElementById("address-input");
  const searchStatus = document.getElementById("search-status");
  const quickPicksGrid = document.getElementById("quick-picks-grid");
  const searchResultsBox = document.getElementById("search-results-box");
  const searchResultsList = document.getElementById("search-results-list");

  // 產生類區與分貝標準 HTML 內容（共用於滑鼠指向即時卡與鎖定詳情面板）
  function buildNoiseCardHTML(opts) {
    const {
      title,
      subtitle = "",
      noiseClass,
      isMedical = false,
      districtName = "",
      footerNote = ""
    } = opts;

    const std = NOISE_STANDARDS[noiseClass] || NOISE_STANDARDS[2];
    const delta = isMedical ? -5 : 0;
    const squad = typeof getSquadByDistrict === "function" ? getSquadByDistrict(districtName || title) : null;
    const squadBadge = squad
      ? `<div class="squad-pill">🛡️ 環保局 ${squad.name}（${squad.districts.map((d) => d.replace("區", "")).join("、")}）</div>`
      : "";

    const renderRows = (limitObj) =>
      Object.values(limitObj)
        .map((item) => {
          const d = item.day + delta;
          const e = item.evening + delta;
          const n = item.night + delta;
          return `
            <tr>
              <td>${item.label}</td>
              <td><span class="db-val">${d}</span><span class="db-unit">dB</span></td>
              <td><span class="db-val">${e}</span><span class="db-unit">dB</span></td>
              <td><span class="db-val">${n}</span><span class="db-unit">dB</span></td>
            </tr>
          `;
        })
        .join("");

    const fullRows = renderRows(std.limits);
    const lowFreqRows = std.lowFreqLimits ? renderRows(std.lowFreqLimits) : "";

    const medicalBanner = isMedical
      ? `<div class="medical-alert">🏥 <strong>大型醫療機構周界 50 公尺內</strong>：依規定各類噪音管制標準最高容許音量<strong>降低 5 分貝</strong>（下表已自動扣除 5 dB）。</div>`
      : "";

    const lmaxNote = std.lmaxConstruction
      ? `<div class="tt-footer" style="color:#fde68a;">📌 第6條營建工程全頻最大音量（Lmax）上限：日間 ${std.lmaxConstruction.day + delta} / 晚間 ${std.lmaxConstruction.evening + delta} / 夜間 ${std.lmaxConstruction.night + delta} dB</div>`
      : "";

    let atlasLinksHtml = "";
    if (typeof OFFICIAL_PNG_ATLAS !== "undefined") {
      const targetDist = districtName || title;
      const distSheets = OFFICIAL_PNG_ATLAS.filter(
        (p) => p.group === "districts" && targetDist && targetDist.includes(p.district)
      );
      if (distSheets.length > 0) {
        const btns = distSheets
          .map((s) => `<button type="button" class="atlas-sheet-btn" data-page="${s.page}">📄 ${escapeHtml(s.title)} (1:10,000)</button>`)
          .join("");
        atlasLinksHtml = `
          <div class="atlas-inspector-box">
            <div class="atlas-inspector-title">🖼️ 查看官方 1:10,000 街區圖檔（taipei_noise_control_map_pngs）</div>
            <div class="atlas-btn-group">${btns}</div>
          </div>
        `;
      }
    }

    return `
      <div class="tt-header">
        <div class="tt-title">${escapeHtml(title)}</div>
        <span class="zone-badge ${std.badgeClass}">${std.name}</span>
      </div>
      ${squadBadge}
      ${subtitle ? `<div class="tt-subtitle">${escapeHtml(subtitle)}</div>` : ""}
      ${medicalBanner}
      <div class="db-tables-wrap">
        <div class="db-table-col">
          <div class="db-section-label">全頻噪音管制標準（20Hz ～ 20kHz）</div>
          <table class="db-table">
            <thead>
              <tr>
                <th>噪音源類別</th>
                <th>日間</th>
                <th>晚間</th>
                <th>夜間</th>
              </tr>
            </thead>
            <tbody>${fullRows}</tbody>
          </table>
        </div>
        ${
          lowFreqRows
            ? `
          <div class="db-table-col">
            <div class="db-section-label low-freq">低頻噪音管制標準（20Hz ～ 200Hz，室內）</div>
            <table class="db-table">
              <thead>
                <tr>
                  <th>噪音源類別</th>
                  <th>日間</th>
                  <th>晚間</th>
                  <th>夜間</th>
                </tr>
              </thead>
              <tbody>${lowFreqRows}</tbody>
            </table>
          </div>
        `
            : ""
        }
      </div>
      ${lmaxNote}
      ${atlasLinksHtml}
      ${footerNote ? `<div class="tt-footer">${escapeHtml(footerNote)}</div>` : ""}
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 滑鼠指向即時顯示與位置跟隨（自動避開螢幕邊緣；觸控裝置改由點擊開啟詳情面板）
  function showHoverTooltip(e, html, priority = 1) {
    if (rootEl.classList.contains("is-touch") || rootEl.classList.contains("is-mobile")) return;
    if (priority < hoveredPriority) return;
    hoveredPriority = priority;
    hoverTooltip.innerHTML = html;
    hoverTooltip.classList.remove("hidden");
    positionTooltip(e.originalEvent);
  }

  function moveHoverTooltip(e, priority = 1) {
    if (priority < hoveredPriority || hoverTooltip.classList.contains("hidden")) return;
    positionTooltip(e.originalEvent);
  }

  function hideHoverTooltip(priority = 1) {
    if (priority < hoveredPriority) return;
    hoveredPriority = 0;
    hoverTooltip.classList.add("hidden");
  }

  function positionTooltip(mouseEvent) {
    if (!mouseEvent) return;
    const pad = 16;
    const ttWidth = hoverTooltip.offsetWidth || 335;
    const ttHeight = hoverTooltip.offsetHeight || 240;

    let left = mouseEvent.clientX + pad;
    let top = mouseEvent.clientY + pad;

    if (left + ttWidth > window.innerWidth - 10) {
      left = mouseEvent.clientX - ttWidth - pad;
    }
    if (top + ttHeight > window.innerHeight - 10) {
      top = mouseEvent.clientY - ttHeight - pad;
    }
    if (left < 10) left = 10;
    if (top < 10) top = 10;

    hoverTooltip.style.left = `${left}px`;
    hoverTooltip.style.top = `${top}px`;
  }

  function buildLawHTML() {
    if (typeof NOISE_CONTROL_LAW === "undefined") return "";
    const articlesHtml = NOISE_CONTROL_LAW.articles
      .map((a) => `<div class="law-article-item"><strong>《噪音管制法》${a.article}：</strong>${escapeHtml(a.summary)}</div>`)
      .join("");
    const rowsHtml = NOISE_CONTROL_LAW.penalties
      .map(
        (p) => `
        <tr>
          <td>${escapeHtml(p.source)}</td>
          <td><span class="db-val">${escapeHtml(p.fine)}</span></td>
          <td>${escapeHtml(p.deadline)}</td>
        </tr>
      `
      )
      .join("");

    return `
      <div class="law-box">
        <div class="law-box-title">⚖️ ${escapeHtml(NOISE_CONTROL_LAW.title)}</div>
        ${articlesHtml}
        <table class="db-table">
          <thead>
            <tr>
              <th>管制對象</th>
              <th>屆期未改善罰鍰（第24條）</th>
              <th>最長限期改善</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div class="tt-footer">${escapeHtml(NOISE_CONTROL_LAW.extraNote)}</div>
      </div>
    `;
  }

  function openInspector(title, html) {
    inspectorTitle.textContent = title;
    inspectorBody.innerHTML = html + buildLawHTML();
    inspectorPanel.classList.remove("hidden");
  }

  closeInspectorBtn.addEventListener("click", () => {
    inspectorPanel.classList.add("hidden");
  });

  // 載入臺北市 12 行政區 GeoJSON
  fetch("taipei_districts.geojson")
    .then((res) => {
      if (!res.ok) throw new Error("無法載入 taipei_districts.geojson");
      return res.json();
    })
    .then((geojson) => {
      districtFeatures = geojson.features || [];

      const geoLayer = L.geoJSON(geojson, {
        style: () => ({
          fillColor: "transparent",
          fillOpacity: 0,
          color: "#1e293b",
          weight: 2,
          opacity: 0.85
        }),
        interactive: false,
        onEachFeature: (feature, layer) => {
          const name = feature.properties.TOWNNAME;
          const info = DISTRICT_INFO[name] || {
            defaultClass: 2,
            summary: "臺北市行政區",
            zoneMix: ""
          };

          const std = NOISE_STANDARDS[info.defaultClass || 2];

          // 行政區常駐標籤（含代表色塊標註）
          const labelHtml = `<span>${escapeHtml(name)}</span><span class="district-label-badge" style="background:${std.color};color:#0f172a;">${std.shortName}</span>`;
          layer.bindTooltip(labelHtml, {
            permanent: true,
            direction: "center",
            className: "district-label"
          });
        }
      });

      geoLayer.addTo(districtLayerGroup);
      const taipeiBounds = geoLayer.getBounds();
      map.fitBounds(taipeiBounds, { padding: [24, 24] });
      map.setMaxBounds(taipeiBounds.pad(0.18));

      renderTaipeiMask();
      renderOfficialPngOverlay();
      renderPdfNoiseZones();
      renderMajorRoads();
      renderMedicalFacilities();
      renderSquadBoundaries();
      updateClassCounts();
    })
    .catch((err) => {
      console.error(err);
      alert("載入臺北市行政區圖資失敗，請確認以本地伺服器開啟（例如 python -m http.server）。");
    });

  // 繪製官方全區噪音管制圖 PNG 主圖層（由 taipei_noise_control_map_page-18.png 對齊地理座標）
  function renderOfficialPngOverlay() {
    if (typeof OFFICIAL_MAP_OVERLAY === "undefined") return;
    const opacityInput = document.getElementById("official-png-opacity");
    const initOpacity = opacityInput ? Number(opacityInput.value) / 100 : 0.88;
    officialOverlay = L.imageOverlay(OFFICIAL_MAP_OVERLAY.url, OFFICIAL_MAP_OVERLAY.bounds, {
      opacity: initOpacity,
      pane: "officialPngPane",
      interactive: false
    }).addTo(officialPngLayerGroup);
  }

  // 繪製臺北市外圍遮罩（移除／隱藏其餘縣市地圖，僅保留臺北市 12 行政區）
  function renderTaipeiMask() {
    fetch("taipei_mask.geojson")
      .then((res) => {
        if (!res.ok) throw new Error("無法載入 taipei_mask.geojson");
        return res.json();
      })
      .then((geojson) => {
        L.geoJSON(geojson, {
          pane: "maskPane",
          style: () => ({
            stroke: false,
            fillColor: "#0f172a",
            fillOpacity: 1
          }),
          interactive: false
        }).addTo(map);
      })
      .catch((err) => console.error(err));
  }

  // 繪製官方 PDF 萃取之第 1～4 類噪音管制區圖層（taipei_noise_zones.geojson）
  function renderPdfNoiseZones() {
    fetch("taipei_noise_zones.geojson")
      .then((res) => {
        if (!res.ok) throw new Error("無法載入 taipei_noise_zones.geojson");
        return res.json();
      })
      .then((geojson) => {
        noiseZoneFeatures = geojson.features || [];

        const getZoneBaseStyle = (feature) => {
          const cls = feature.properties.noiseClass || 2;
          const std = NOISE_STANDARDS[cls] || NOISE_STANDARDS[2];
          const pngOn = isOfficialPngActive();
          return {
            fillColor: std.color,
            fillOpacity: pngOn ? 0.04 : 0.72,
            color: std.borderColor,
            weight: pngOn ? 0.35 : 0.5,
            opacity: pngOn ? 0.16 : 0.45
          };
        };

        zoneLayer = L.geoJSON(geojson, {
          style: getZoneBaseStyle,
          onEachFeature: (feature, layer) => {
            const cls = feature.properties.noiseClass || 2;
            const std = NOISE_STANDARDS[cls] || NOISE_STANDARDS[2];

            const buildZoneCard = (latlng) => {
              const distName = latlng ? findDistrictByLatLng(latlng.lat, latlng.lng) : null;
              const titleText = distName ? `臺北市 ${distName}｜${std.name}` : std.name;
              return buildNoiseCardHTML({
                title: titleText,
                subtitle: `${std.description}（依據官方噪音管制區圖冊）`,
                noiseClass: cls,
                districtName: distName || "",
                footerNote: `適用範圍：${std.scope}（點擊可鎖定詳情）`
              });
            };

            layer.on("mouseover", (e) => {
              layer.setStyle({
                fillOpacity: isOfficialPngActive() ? 0.38 : 0.88,
                weight: 2.2,
                opacity: 0.95,
                color: "#0f172a"
              });
              showHoverTooltip(e, buildZoneCard(e.latlng), 2);
            });
            layer.on("mousemove", (e) => {
              showHoverTooltip(e, buildZoneCard(e.latlng), 2);
            });
            layer.on("mouseout", () => {
              zoneLayer.resetStyle(layer);
              hideHoverTooltip(2);
            });
            layer.on("click", (e) => {
              const distName = findDistrictByLatLng(e.latlng.lat, e.latlng.lng);
              const header = distName ? `${distName}｜${std.name}` : std.name;
              openInspector(header, buildZoneCard(e.latlng));
            });
          }
        });

        zoneLayer.addTo(noiseZoneLayerGroup);
      })
      .catch((err) => console.error("載入 PDF 噪音管制區圖層失敗:", err));
  }

  // 繪製臺北市真實主要道路與快速道路網（第4類）
  function renderMajorRoads() {
    const highwayLabels = {
      motorway: "國道／高速公路（第4類運輸系統）",
      trunk: "快速道路／高架幹道（第4類道路用地）",
      primary: "公告主要幹道（第4類道路用地）",
      secondary: "114年公告主要道路（第4類道路用地）"
    };

    fetch("taipei_roads.geojson")
      .then((res) => {
        if (!res.ok) throw new Error("無法載入 taipei_roads.geojson");
        return res.json();
      })
      .then((geojson) => {
        L.geoJSON(geojson, {
          style: (feature) => {
            const hw = feature.properties.highway;
            const weight = hw === "motorway" ? 5.5 : hw === "trunk" ? 4.5 : 3.5;
            return {
              color: NOISE_STANDARDS[4].color,
              weight,
              opacity: 0.82
            };
          },
          onEachFeature: (feature, layer) => {
            const roadName = feature.properties.name || "主要道路";
            const hw = feature.properties.highway || "primary";
            const hwDesc = highwayLabels[hw] || highwayLabels.primary;
            const baseWeight = hw === "motorway" ? 5.5 : hw === "trunk" ? 4.5 : 3.5;

            const html = buildNoiseCardHTML({
              title: roadName,
              subtitle: `${hwDesc}｜周界外 30 公尺內相鄰區域依規定多屬第3類`,
              noiseClass: 4,
              footerNote: "交通幹道適用第4類噪音管制標準（點擊可鎖定詳情）"
            });

            layer.on("mouseover", (e) => {
              layer.setStyle({ weight: baseWeight + 3.5, opacity: 1, color: "#b91c1c" });
              showHoverTooltip(e, html, 3);
            });
            layer.on("mousemove", (e) => moveHoverTooltip(e, 3));
            layer.on("mouseout", () => {
              layer.setStyle({ weight: baseWeight, opacity: 0.82, color: NOISE_STANDARDS[4].color });
              hideHoverTooltip(3);
            });
            layer.on("click", () => {
              openInspector(roadName, html);
            });
          }
        }).addTo(roadLayerGroup);

        // 疊加 114.12.08 公告列舉之其餘主要道路（民族/民生/南京/長安/八德/仁愛/敦化/光復/辛亥/興隆路）
        if (typeof OFFICIAL_SUPPLEMENT_ROADS !== "undefined") {
          OFFICIAL_SUPPLEMENT_ROADS.forEach((road) => {
            const std = NOISE_STANDARDS[road.noiseClass];
            const line = L.polyline(road.coords, {
              color: std.color,
              weight: 3.5,
              opacity: 0.82
            });

            const html = buildNoiseCardHTML({
              title: road.name,
              subtitle: "114年公告主要道路（第4類道路用地）｜周界外 30 公尺內相鄰區域原則屬第3類",
              noiseClass: road.noiseClass,
              footerNote: "依據 114年11月28日府環空字第1143091287號公告（點擊可鎖定詳情）"
            });

            line.on("mouseover", (e) => {
              line.setStyle({ weight: 7, opacity: 1, color: "#b91c1c" });
              showHoverTooltip(e, html, 3);
            });
            line.on("mousemove", (e) => moveHoverTooltip(e, 3));
            line.on("mouseout", () => {
              line.setStyle({ weight: 3.5, opacity: 0.82, color: std.color });
              hideHoverTooltip(3);
            });
            line.on("click", () => {
              openInspector(road.name, html);
            });

            line.addTo(roadLayerGroup);
          });
        }
      })
      .catch(() => {
        // 若無法載入真實道路圖資則退回內建簡化幹道
        MAJOR_ROADS.forEach((road) => {
          const std = NOISE_STANDARDS[road.noiseClass];
          const line = L.polyline(road.coords, {
            color: std.color,
            weight: 5,
            opacity: 0.85
          });

          const html = buildNoiseCardHTML({
            title: road.name,
            subtitle: "主要道路之道路用地（周界外 30 公尺內相鄰區域多屬第3類）",
            noiseClass: road.noiseClass,
            footerNote: "交通幹道適用第4類噪音管制標準"
          });

          line.on("mouseover", (e) => {
            line.setStyle({ weight: 8, opacity: 1 });
            showHoverTooltip(e, html, 3);
          });
          line.on("mousemove", (e) => moveHoverTooltip(e, 3));
          line.on("mouseout", () => {
            line.setStyle({ weight: 5, opacity: 0.85 });
            hideHoverTooltip(3);
          });
          line.on("click", () => {
            openInspector(road.name, html);
          });

          line.addTo(roadLayerGroup);
        });
      });
  }

  // 繪製大型醫療機構（周界50m 降5dB）
  function renderMedicalFacilities() {
    MEDICAL_FACILITIES.forEach((hosp) => {
      const circle = L.circle([hosp.lat, hosp.lng], {
        radius: 160,
        color: "#f43f5e",
        fillColor: "#fb7185",
        fillOpacity: 0.4,
        weight: 2
      });

      const html = buildNoiseCardHTML({
        title: hosp.name,
        subtitle: `臺北市 ${hosp.district}｜特定噪音管制區`,
        noiseClass: hosp.baseClass,
        isMedical: true,
        footerNote: "實際法定緩衝範圍為醫療機構周界外 50 公尺內（地圖圓圈為視覺強化標示）"
      });

      circle.on("mouseover", (e) => {
        circle.setStyle({ fillOpacity: 0.65, weight: 3 });
        showHoverTooltip(e, html, 4);
      });
      circle.on("mousemove", (e) => moveHoverTooltip(e, 4));
      circle.on("mouseout", () => {
        circle.setStyle({ fillOpacity: 0.4, weight: 2 });
        hideHoverTooltip(4);
      });
      circle.on("click", () => {
        openInspector(hosp.name, html);
      });

      circle.addTo(hospitalLayerGroup);
    });
  }

  // 繪製環保局四大稽查中隊合併外圍粗框邊界（第一紅、第二藍、第三白、第四黃）
  const squadLayersById = {};
  function renderSquadBoundaries() {
    const squadListEl = document.getElementById("squad-list");

    fetch("taipei_squads.geojson")
      .then((res) => {
        if (!res.ok) throw new Error("無法載入 taipei_squads.geojson");
        return res.json();
      })
      .then((geojson) => {
        // 先繪製深色外框襯底，確保白色與黃色邊線在淺色街道圖上依然清晰銳利
        L.geoJSON(geojson, {
          pane: "squadPane",
          style: () => ({
            color: "#0f172a",
            weight: 7,
            opacity: 0.6
          }),
          interactive: false
        }).addTo(squadLayerGroup);

        L.geoJSON(geojson, {
          pane: "squadPane",
          style: (feature) => {
            const sq = SQUAD_GROUPS[feature.properties.squadId];
            return {
              color: sq ? sq.color : "#dc2626",
              weight: 4.5,
              opacity: 0.98
            };
          },
          interactive: false,
          onEachFeature: (feature, layer) => {
            const sqId = feature.properties.squadId;
            squadLayersById[sqId] = layer;
          }
        }).addTo(squadLayerGroup);
      })
      .catch((err) => console.error(err));

    if (squadListEl && typeof SQUAD_GROUPS !== "undefined") {
      Object.values(SQUAD_GROUPS).forEach((sq) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "squad-btn";
        btn.style.borderLeftColor = sq.color;
        btn.innerHTML = `
          <strong><span class="squad-dot" style="background:${sq.color}"></span>${sq.name}（${sq.colorName}）</strong>
          <small>${sq.districts.map((d) => d.replace("區", "")).join("、")}</small>
        `;
        btn.addEventListener("click", () => {
          document.querySelectorAll(".squad-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          // 確保中隊邊界圖層開啟並縮放至該中隊轄區
          const toggleSquads = document.getElementById("toggle-squads");
          if (toggleSquads && !toggleSquads.checked) {
            toggleSquads.checked = true;
            map.addLayer(squadLayerGroup);
          }

          Object.entries(squadLayersById).forEach(([id, lyr]) => {
            const itemSq = SQUAD_GROUPS[id];
            const c = itemSq ? itemSq.color : "#dc2626";
            if (Number(id) === sq.id) {
              lyr.setStyle({ color: c, weight: 6.5, opacity: 1 });
              if (lyr.getBounds) map.fitBounds(lyr.getBounds(), { padding: [45, 45] });
            } else {
              lyr.setStyle({ color: c, weight: 3.5, opacity: 0.7 });
            }
          });

          const districtSummaries = sq.districts
            .map((d) => {
              const info = DISTRICT_INFO[d];
              const std = NOISE_STANDARDS[info ? info.defaultClass : 2];
              return `<li><strong>${d}</strong>（主類區：${std.shortName}）</li>`;
            })
            .join("");

          openInspector(
            `環保局 ${sq.name} 轄區`,
            `
              <div class="squad-pill"><span class="squad-dot" style="background:${sq.color}"></span> 臺北市政府環境保護局 ${sq.name}（${sq.colorName}）</div>
              <div class="tt-subtitle">負責轄區：${sq.districts.join("、")}（地圖上已以${sq.colorName.replace("框", "色")}粗框標註合併外圍邊界）</div>
              <ul style="margin: 8px 0 10px 18px; font-size: 12.5px; line-height: 1.7; color: #e2e8f0;">
                ${districtSummaries}
              </ul>
              <div class="tt-footer">將滑鼠移至轄區內任一行政區，即可即時查看全頻與低頻分貝管制標準。</div>
            `
          );
        });
        squadListEl.appendChild(btn);
      });
    }
  }

  // 統計 12 行政區各主類區數量並更新圖例計數與顏色圖塊標註
  function updateClassCounts() {
    const grouped = { 1: [], 2: [], 3: [], 4: [] };
    Object.entries(DISTRICT_INFO).forEach(([name, info]) => {
      if (grouped[info.defaultClass]) grouped[info.defaultClass].push(name);
    });
    [1, 2, 3].forEach((c) => {
      const el = document.getElementById(`count-class-${c}`);
      if (el) el.textContent = `${grouped[c].length} 區`;
    });
    const el4 = document.getElementById("count-class-4");
    if (el4) el4.textContent = grouped[4].length > 0 ? `${grouped[4].length} 區` : "0 區（特定用地）";

    // 渲染各類區對應行政區色塊標籤（點擊可飛往該行政區）
    [1, 2, 3, 4].forEach((c) => {
      const box = document.getElementById(`chips-class-${c}`);
      if (!box) return;
      box.innerHTML = "";
      const std = NOISE_STANDARDS[c];
      grouped[c].forEach((dName) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "district-chip";
        chip.innerHTML = `<span class="district-chip-dot" style="background:${std.color}"></span>${escapeHtml(dName)}`;
        chip.addEventListener("click", () => {
          const info = DISTRICT_INFO[dName];
          if (!info) return;
          map.flyTo(info.center, 13, { duration: 0.7 });
          const html = buildNoiseCardHTML({
            title: `臺北市 ${dName}`,
            subtitle: info.summary,
            noiseClass: info.defaultClass,
            districtName: dName,
            footerNote: `分區組成：${info.zoneMix}`
          });
          openInspector(`${dName}｜噪音管制標準`, html);
        });
        box.appendChild(chip);
      });
    });
  }

  // 圖層開關綁定
  const toggleOfficialPng = document.getElementById("toggle-official-png");
  const officialOpacitySlider = document.getElementById("official-png-opacity");
  const officialOpacityVal = document.getElementById("official-png-opacity-val");

  if (toggleOfficialPng) {
    toggleOfficialPng.addEventListener("change", (e) => {
      e.target.checked ? map.addLayer(officialPngLayerGroup) : map.removeLayer(officialPngLayerGroup);
      if (zoneLayer) {
        zoneLayer.setStyle((feature) => {
          const cls = feature.properties.noiseClass || 2;
          const std = NOISE_STANDARDS[cls] || NOISE_STANDARDS[2];
          return {
            fillColor: std.color,
            fillOpacity: e.target.checked ? 0.04 : 0.72,
            color: std.borderColor,
            weight: e.target.checked ? 0.35 : 0.5,
            opacity: e.target.checked ? 0.16 : 0.45
          };
        });
      }
    });
  }

  if (officialOpacitySlider) {
    officialOpacitySlider.addEventListener("input", (e) => {
      const pct = Number(e.target.value);
      if (officialOpacityVal) officialOpacityVal.textContent = `${pct}%`;
      if (officialOverlay) officialOverlay.setOpacity(pct / 100);
    });
  }

  document.getElementById("toggle-zones").addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(noiseZoneLayerGroup) : map.removeLayer(noiseZoneLayerGroup);
  });
  document.getElementById("toggle-squads").addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(squadLayerGroup) : map.removeLayer(squadLayerGroup);
  });
  document.getElementById("toggle-districts").addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(districtLayerGroup) : map.removeLayer(districtLayerGroup);
  });
  document.getElementById("toggle-roads").addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(roadLayerGroup) : map.removeLayer(roadLayerGroup);
  });
  document.getElementById("toggle-hospitals").addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(hospitalLayerGroup) : map.removeLayer(hospitalLayerGroup);
  });

  resetViewBtn.addEventListener("click", () => {
    map.flyTo(TAIPEI_CENTER, TAIPEI_ZOOM, { duration: 0.7 });
  });

  // --- 空間判定工具（Point-in-Polygon）---
  function pointInRing(lng, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      const intersect = yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInPolygonRings(lng, lat, rings) {
    if (!rings || rings.length === 0 || !pointInRing(lng, lat, rings[0])) return false;
    for (let i = 1; i < rings.length; i++) {
      if (pointInRing(lng, lat, rings[i])) return false;
    }
    return true;
  }

  function findDistrictByLatLng(lat, lng) {
    for (const f of districtFeatures) {
      const geom = f.geometry;
      if (!geom) continue;
      if (geom.type === "Polygon") {
        if (pointInPolygonRings(lng, lat, geom.coordinates)) return f.properties.TOWNNAME;
      } else if (geom.type === "MultiPolygon") {
        for (const poly of geom.coordinates) {
          if (pointInPolygonRings(lng, lat, poly)) return f.properties.TOWNNAME;
        }
      }
    }
    return null;
  }

  function findPdfNoiseZoneByLatLng(lat, lng) {
    for (const f of noiseZoneFeatures) {
      const geom = f.geometry;
      if (!geom) continue;
      if (geom.type === "Polygon") {
        if (pointInPolygonRings(lng, lat, geom.coordinates)) return f.properties;
      } else if (geom.type === "MultiPolygon") {
        for (const poly of geom.coordinates) {
          if (pointInPolygonRings(lng, lat, poly)) return f.properties;
        }
      }
    }
    return null;
  }

  function distanceMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function determineLocationNoiseInfo(query, lat, lng, presetClass = null, presetMedical = false, presetNote = "") {
    const district = findDistrictByLatLng(lat, lng) || "臺北市";
    const pdfZone = findPdfNoiseZoneByLatLng(lat, lng);
    const kw = classifyAddressByKeywords(query);
    const nearHospital = MEDICAL_FACILITIES.find((h) => distanceMeters(lat, lng, h.lat, h.lng) <= 150);

    let noiseClass = presetClass;
    let reason = "";

    if (!noiseClass) {
      if (pdfZone && pdfZone.noiseClass) {
        noiseClass = pdfZone.noiseClass;
        reason = `依官方 PDF 噪音管制區圖層精確判定（${NOISE_STANDARDS[noiseClass].name}）`;
      } else if (kw.noiseClass) {
        noiseClass = kw.noiseClass;
        reason = kw.reason;
      } else {
        const dInfo = DISTRICT_INFO[district];
        noiseClass = dInfo ? dInfo.defaultClass : 2;
        reason = dInfo ? `依 ${district} 主類區判定（${dInfo.zoneMix}）` : "臺北市一般管制分區";
      }
    } else {
      reason = presetNote;
    }

    if (!presetClass && presetNote) {
      reason = `${presetNote}｜${reason}`;
    }

    const isMedical = Boolean(presetMedical || kw.isMedical || nearHospital);
    if (nearHospital && !reason.includes("醫療")) {
      reason += `；鄰近「${nearHospital.name}」`;
    }

    return { district, noiseClass, isMedical, reason };
  }

  // --- 搜尋地址對話框邏輯 ---
  function openSearchDialog() {
    searchBackdrop.classList.remove("hidden");
    setTimeout(() => addressInput.focus(), 50);
  }

  function closeSearchDialog() {
    searchBackdrop.classList.add("hidden");
  }

  openSearchBtn.addEventListener("click", openSearchDialog);
  closeSearchBtn.addEventListener("click", closeSearchDialog);
  searchBackdrop.addEventListener("click", (e) => {
    if (e.target === searchBackdrop) closeSearchDialog();
  });

  // 超過管制標準法條對話框
  const lawBackdrop = document.getElementById("law-dialog-backdrop");
  const openLawBtn = document.getElementById("open-law-btn");
  const closeLawBtn = document.getElementById("close-law-btn");
  const lawDialogBody = document.getElementById("law-dialog-body");

  if (openLawBtn && lawBackdrop) {
    openLawBtn.addEventListener("click", () => {
      if (lawDialogBody) lawDialogBody.innerHTML = buildLawHTML();
      lawBackdrop.classList.remove("hidden");
    });
    closeLawBtn.addEventListener("click", () => lawBackdrop.classList.add("hidden"));
    lawBackdrop.addEventListener("click", (e) => {
      if (e.target === lawBackdrop) lawBackdrop.classList.add("hidden");
    });
  }

  // 背景音量修正表查詢對話框
  const bgBackdrop = document.getElementById("bg-dialog-backdrop");
  const openBgBtn = document.getElementById("open-bg-btn");
  const closeBgBtn = document.getElementById("close-bg-btn");
  const bgL1Input = document.getElementById("bg-l1-input");
  const bgL2Input = document.getElementById("bg-l2-input");
  const bgCalcResult = document.getElementById("bg-calc-result");
  const bgTableContainer = document.getElementById("bg-table-container");

  function renderBgCorrectionTable(activeDiffStr = null) {
    if (!bgTableContainer || typeof BG_CORRECTION_TABLE === "undefined") return;
    const chunks = [];
    for (let i = 0; i < BG_CORRECTION_TABLE.length; i += 10) {
      chunks.push(BG_CORRECTION_TABLE.slice(i, i + 10));
    }

    bgTableContainer.innerHTML = chunks
      .map((row) => {
        const headers = row.map((c) => `<th>${c.diff}</th>`).join("");
        const vals = row
          .map((c) => {
            const cls = activeDiffStr === c.diff ? "bg-cell-active" : "";
            return `<td class="${cls}">${c.delta.toFixed(1)}</td>`;
          })
          .join("");
        return `
          <table class="bg-row-table">
            <thead><tr><th style="width:62px;">L1 - L2</th>${headers}</tr></thead>
            <tbody><tr><th>ΔL</th>${vals}</tr></tbody>
          </table>
        `;
      })
      .join("") +
      `<div class="tt-footer">註：L 為欲測量音源之測量值；L1 為整體音量；L2 為背景音量；ΔL 為受背景噪音影響之修正值（L = L1 - ΔL）。若無法配合測量背景音量並加以註明者，不須修正。</div>`;
  }

  function updateBgCalculation() {
    if (!bgL1Input || !bgL2Input || !bgCalcResult) return;
    const l1 = parseFloat(bgL1Input.value);
    const l2 = parseFloat(bgL2Input.value);

    if (Number.isNaN(l1) || Number.isNaN(l2)) {
      bgCalcResult.className = "bg-calc-result";
      bgCalcResult.textContent = "請輸入 L1 與 L2，或直接查閱下方《噪音管制標準》附表（L1 - L2 介於 3.0 ～ 10.0 dB）。";
      renderBgCorrectionTable(null);
      return;
    }

    const diff = l1 - l2;
    const diffRounded = Math.round(diff * 10) / 10;

    if (diff < 3.0) {
      bgCalcResult.className = "bg-calc-result warn";
      bgCalcResult.innerHTML = `<strong>L1 - L2 = ${diff.toFixed(1)} dB（小於 3.0 dB）</strong>：依《噪音管制標準》第 3 條第 4 款(四)規定，<strong>應停止測量</strong>，另尋其他適合測量地點或排除、減低其他噪音源之音量，再重新測量。`;
      renderBgCorrectionTable(null);
      return;
    }

    if (diff > 10.0) {
      bgCalcResult.className = "bg-calc-result ok";
      bgCalcResult.innerHTML = `<strong>L1 - L2 = ${diff.toFixed(1)} dB（大於 10.0 dB）</strong>：背景音量影響極微，<strong>不須修正（ΔL = 0）</strong>，欲測量音源之測量值 <strong>L = ${l1.toFixed(1)} dB</strong>。`;
      renderBgCorrectionTable(null);
      return;
    }

    const diffKey = diffRounded.toFixed(1);
    const matched = BG_CORRECTION_TABLE.find((item) => item.diff === diffKey);
    const delta = matched ? matched.delta : 0;
    const corrected = l1 - delta;
    const formulaL = 10 * Math.log10(Math.pow(10, 0.1 * l1) - Math.pow(10, 0.1 * l2));

    bgCalcResult.className = "bg-calc-result ok";
    bgCalcResult.innerHTML = `
      <strong>L1 - L2 = ${diffKey} dB</strong> → 查附表修正值 <strong>ΔL = ${delta.toFixed(1)} dB</strong><br/>
      修正後欲測量音源測量值 <strong>L = ${l1.toFixed(1)} - ${delta.toFixed(1)} = ${corrected.toFixed(1)} dB</strong>（公式精算值：${formulaL.toFixed(2)} dB）
    `;
    renderBgCorrectionTable(diffKey);
  }

  if (openBgBtn && bgBackdrop) {
    openBgBtn.addEventListener("click", () => {
      renderBgCorrectionTable(null);
      bgBackdrop.classList.remove("hidden");
      if (bgL1Input) setTimeout(() => bgL1Input.focus(), 40);
    });
    closeBgBtn.addEventListener("click", () => bgBackdrop.classList.add("hidden"));
    bgBackdrop.addEventListener("click", (e) => {
      if (e.target === bgBackdrop) bgBackdrop.classList.add("hidden");
    });
    if (bgL1Input) bgL1Input.addEventListener("input", updateBgCalculation);
    if (bgL2Input) bgL2Input.addEventListener("input", updateBgCalculation);
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchDialog();
    } else if (e.key === "Escape") {
      if (!searchBackdrop.classList.contains("hidden")) closeSearchDialog();
      if (atlasBackdrop && !atlasBackdrop.classList.contains("hidden")) closeAtlasDialog();
    } else if (atlasBackdrop && !atlasBackdrop.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") openAtlasAtPage(currentAtlasPage - 1);
      if (e.key === "ArrowRight") openAtlasAtPage(currentAtlasPage + 1);
    }
  });

  // --- 官方 48 頁 PNG 圖冊瀏覽器 ---
  const atlasBackdrop = document.getElementById("atlas-dialog-backdrop");
  const openAtlasBtn = document.getElementById("open-atlas-btn");
  const closeAtlasBtn = document.getElementById("close-atlas-btn");
  const atlasSidebar = document.getElementById("atlas-sidebar");
  const atlasViewport = document.getElementById("atlas-viewport");
  const atlasImage = document.getElementById("atlas-image");
  const atlasSubtitle = document.getElementById("atlas-page-subtitle");
  const atlasPageBadge = document.getElementById("atlas-page-badge");
  const atlasPrevBtn = document.getElementById("atlas-prev-btn");
  const atlasNextBtn = document.getElementById("atlas-next-btn");
  const atlasZoomInBtn = document.getElementById("atlas-zoom-in-btn");
  const atlasZoomOutBtn = document.getElementById("atlas-zoom-out-btn");
  const atlasZoomResetBtn = document.getElementById("atlas-zoom-reset-btn");
  const atlasZoomLabel = document.getElementById("atlas-zoom-label");

  let currentAtlasPage = 18;
  let atlasScale = 1;
  let atlasTx = 0;
  let atlasTy = 0;
  let isAtlasDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;

  function applyAtlasTransform() {
    if (!atlasImage) return;
    atlasImage.style.transform = `translate(${atlasTx}px, ${atlasTy}px) scale(${atlasScale})`;
    if (atlasZoomLabel) atlasZoomLabel.textContent = `${Math.round(atlasScale * 100)}%`;
  }

  function resetAtlasZoom() {
    atlasScale = 1;
    atlasTx = 0;
    atlasTy = 0;
    applyAtlasTransform();
  }

  function renderAtlasSidebar() {
    if (!atlasSidebar || typeof OFFICIAL_PNG_ATLAS === "undefined") return;
    const groups = [
      { key: "overview", label: "全區總覽與圖例" },
      { key: "districts", label: "12 行政區 1:10,000 分圖" },
      { key: "docs", label: "市府公告與標準原文" }
    ];
    atlasSidebar.innerHTML = groups
      .map((g) => {
        const items = OFFICIAL_PNG_ATLAS.filter((p) => p.group === g.key)
          .map((p) => {
            const active = p.page === currentAtlasPage ? "active" : "";
            return `<button type="button" class="atlas-nav-item ${active}" data-page="${p.page}"><span>${escapeHtml(p.title)}</span><small>p.${String(p.page).padStart(2, "0")}</small></button>`;
          })
          .join("");
        return `<div><div class="atlas-group-title">${g.label}</div><div class="atlas-nav-list">${items}</div></div>`;
      })
      .join("");
  }

  function openAtlasAtPage(pageNum = 18) {
    if (!atlasBackdrop || typeof OFFICIAL_PNG_ATLAS === "undefined") return;
    const clamped = Math.max(1, Math.min(OFFICIAL_PNG_ATLAS.length, Number(pageNum) || 18));
    const entry = OFFICIAL_PNG_ATLAS.find((p) => p.page === clamped) || OFFICIAL_PNG_ATLAS[17];
    currentAtlasPage = entry.page;
    if (atlasImage) atlasImage.src = entry.file;
    if (atlasSubtitle) atlasSubtitle.textContent = `${entry.title} — ${entry.subtitle}（${entry.file}）`;
    if (atlasPageBadge) atlasPageBadge.textContent = `${entry.page} / ${OFFICIAL_PNG_ATLAS.length}`;
    if (atlasPrevBtn) atlasPrevBtn.disabled = entry.page <= 1;
    if (atlasNextBtn) atlasNextBtn.disabled = entry.page >= OFFICIAL_PNG_ATLAS.length;
    resetAtlasZoom();
    renderAtlasSidebar();
    atlasBackdrop.classList.remove("hidden");
    const activeEl = atlasSidebar?.querySelector(".atlas-nav-item.active");
    if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
  }

  function closeAtlasDialog() {
    if (atlasBackdrop) atlasBackdrop.classList.add("hidden");
  }

  if (openAtlasBtn) {
    openAtlasBtn.addEventListener("click", () => openAtlasAtPage(currentAtlasPage));
  }
  if (closeAtlasBtn) {
    closeAtlasBtn.addEventListener("click", closeAtlasDialog);
  }
  if (atlasBackdrop) {
    atlasBackdrop.addEventListener("click", (e) => {
      if (e.target === atlasBackdrop) closeAtlasDialog();
    });
  }
  if (atlasSidebar) {
    atlasSidebar.addEventListener("click", (e) => {
      const btn = e.target.closest(".atlas-nav-item[data-page]");
      if (btn) openAtlasAtPage(Number(btn.dataset.page));
    });
  }
  if (atlasPrevBtn) atlasPrevBtn.addEventListener("click", () => openAtlasAtPage(currentAtlasPage - 1));
  if (atlasNextBtn) atlasNextBtn.addEventListener("click", () => openAtlasAtPage(currentAtlasPage + 1));
  if (atlasZoomInBtn) {
    atlasZoomInBtn.addEventListener("click", () => {
      atlasScale = Math.min(6, atlasScale * 1.25);
      applyAtlasTransform();
    });
  }
  if (atlasZoomOutBtn) {
    atlasZoomOutBtn.addEventListener("click", () => {
      atlasScale = Math.max(0.5, atlasScale / 1.25);
      applyAtlasTransform();
    });
  }
  if (atlasZoomResetBtn) atlasZoomResetBtn.addEventListener("click", resetAtlasZoom);

  if (atlasViewport) {
    atlasViewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      atlasScale = Math.max(0.5, Math.min(6, atlasScale * factor));
      applyAtlasTransform();
    }, { passive: false });

    atlasViewport.addEventListener("mousedown", (e) => {
      isAtlasDragging = true;
      dragStartX = e.clientX - atlasTx;
      dragStartY = e.clientY - atlasTy;
      atlasViewport.classList.add("dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isAtlasDragging) return;
      atlasTx = e.clientX - dragStartX;
      atlasTy = e.clientY - dragStartY;
      applyAtlasTransform();
    });

    window.addEventListener("mouseup", () => {
      if (!isAtlasDragging) return;
      isAtlasDragging = false;
      atlasViewport.classList.remove("dragging");
    });

    // 手機觸控單指平移與雙指捏合縮放
    let touchMode = null;
    let touchStartDist = 0;
    let touchStartScale = 1;

    function getTouchDist(t1, t2) {
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      return Math.hypot(dx, dy);
    }

    atlasViewport.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        touchMode = "pan";
        dragStartX = e.touches[0].clientX - atlasTx;
        dragStartY = e.touches[0].clientY - atlasTy;
      } else if (e.touches.length === 2) {
        touchMode = "pinch";
        touchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        touchStartScale = atlasScale;
      }
    }, { passive: true });

    atlasViewport.addEventListener("touchmove", (e) => {
      if (touchMode === "pan" && e.touches.length === 1) {
        e.preventDefault();
        atlasTx = e.touches[0].clientX - dragStartX;
        atlasTy = e.touches[0].clientY - dragStartY;
        applyAtlasTransform();
      } else if (touchMode === "pinch" && e.touches.length === 2 && touchStartDist > 0) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        atlasScale = Math.max(0.5, Math.min(6, touchStartScale * (dist / touchStartDist)));
        applyAtlasTransform();
      }
    }, { passive: false });

    atlasViewport.addEventListener("touchend", (e) => {
      if (e.touches.length === 0) {
        touchMode = null;
      } else if (e.touches.length === 1) {
        touchMode = "pan";
        dragStartX = e.touches[0].clientX - atlasTx;
        dragStartY = e.touches[0].clientY - atlasTy;
      }
    }, { passive: true });
  }

  // 右側詳情面板內點擊「查看官方 1:10,000 街區圖檔」按鈕
  inspectorBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".atlas-sheet-btn[data-page]");
    if (btn) openAtlasAtPage(Number(btn.dataset.page));
  });

  // 渲染快速範例地址按鈕
  QUICK_ADDRESSES.forEach((item) => {
    const std = NOISE_STANDARDS[item.noiseClass];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-pick-btn";
    btn.innerHTML = `
      <strong>${escapeHtml(item.label)}</strong>
      <small>${std.shortName}・${escapeHtml(item.note)}</small>
    `;
    btn.addEventListener("click", () => {
      focusSearchedLocation(item.label, item.lat, item.lng, item.noiseClass, item.isMedical, item.note);
      closeSearchDialog();
    });
    quickPicksGrid.appendChild(btn);
  });

  function focusSearchedLocation(label, lat, lng, presetClass = null, presetMedical = false, presetNote = "") {
    const info = determineLocationNoiseInfo(label, lat, lng, presetClass, presetMedical, presetNote);
    const html = buildNoiseCardHTML({
      title: label,
      subtitle: `臺北市 ${info.district}｜${info.reason}`,
      noiseClass: info.noiseClass,
      isMedical: info.isMedical,
      districtName: info.district,
      footerNote: `座標：${lat.toFixed(5)}, ${lng.toFixed(5)}`
    });

    searchMarkerGroup.clearLayers();
    const marker = L.marker([lat, lng]).addTo(searchMarkerGroup);
    marker.bindPopup(`<div style="min-width:260px;color:#0f172a;"><strong>${escapeHtml(label)}</strong><br/>行政區：${escapeHtml(info.district)}<br/>類區：<strong>${NOISE_STANDARDS[info.noiseClass].name}</strong></div>`);

    // 滑鼠指向搜尋標記也立即顯示完整分貝卡片
    marker.on("mouseover", (e) => showHoverTooltip(e, html, 5));
    marker.on("mousemove", (e) => moveHoverTooltip(e, 5));
    marker.on("mouseout", () => hideHoverTooltip(5));

    closeSearchDialog();
    openInspector(`地址查詢結果`, html);
    map.stop();
    map.flyTo([lat, lng], 16, { duration: 0.75 });
    map.once("moveend", () => {
      marker.openPopup();
    });
  }

  function showSearchStatus(msg, isError = false) {
    searchStatus.textContent = msg;
    searchStatus.classList.remove("hidden", "error");
    if (isError) searchStatus.classList.add("error");
  }

  // 將台灣地址中的「3段」轉為「三段」、「台」轉為「臺」，並產生降階查詢候選清單
  function buildAddressCandidates(raw) {
    const numMap = { "1": "一", "2": "二", "3": "三", "4": "四", "5": "五", "6": "六", "7": "七", "8": "八", "9": "九", "10": "十" };
    let norm = raw
      .trim()
      .replace(/台/g, "臺")
      .replace(/\s+/g, "")
      .replace(/(\d{1,2})段/g, (_, n) => (numMap[n] ? `${numMap[n]}段` : `${n}段`));

    const withCity = (s) => {
      const spaced = s.replace(/(臺北市|台北市)?([^\s區]+區)?/, (m, c, d) => `${c || "臺北市"} ${d ? d + " " : ""}`).trim();
      return spaced;
    };
    const candidates = [withCity(norm)];

    // 去除門牌號碼、樓層、之幾（OSM 多數僅建置到路段與段數）
    const noHouse = norm.replace(/\d+(?:之\d+)?號.*$/, "").replace(/\d+樓.*$/, "");
    if (noHouse && noHouse !== norm) candidates.push(withCity(noHouse));

    // 去除巷弄
    const noAlley = noHouse.replace(/\d+巷.*$/, "").replace(/\d+弄.*$/, "");
    if (noAlley && noAlley !== noHouse) candidates.push(withCity(noAlley));

    // 去除段數，僅留區＋路名
    const noSection = noAlley.replace(/[一二三四五六七八九十]+段.*$/, "");
    if (noSection && noSection !== noAlley) candidates.push(withCity(noSection));

    return [...new Set(candidates)];
  }

  async function geocodeNominatim(query) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=tw&viewbox=121.44,25.22,121.67,24.95&bounded=1&limit=5`;
    const res = await fetch(url, { headers: { "Accept-Language": "zh-TW" } });
    if (!res.ok) throw new Error("Geocoding failed");
    return res.json();
  }

  addressForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const raw = addressInput.value.trim();
    if (!raw) return;

    searchResultsBox.classList.add("hidden");
    searchResultsList.innerHTML = "";

    // 1. 先比對內建快速索引或行政區名稱
    const localMatch = QUICK_ADDRESSES.find((q) => q.label.includes(raw));
    if (localMatch) {
      focusSearchedLocation(localMatch.label, localMatch.lat, localMatch.lng, localMatch.noiseClass, localMatch.isMedical, localMatch.note);
      closeSearchDialog();
      return;
    }

    const districtMatch = Object.keys(DISTRICT_INFO).find((d) => raw === d || raw === `台北市${d}` || raw === `臺北市${d}`);
    if (districtMatch) {
      const dInfo = DISTRICT_INFO[districtMatch];
      focusSearchedLocation(`臺北市 ${districtMatch}`, dInfo.center[0], dInfo.center[1], dInfo.defaultClass, false, dInfo.summary);
      closeSearchDialog();
      return;
    }

    // 2. 依序嘗試完整門牌 → 路段（含中文段數轉換）→ 路名進行地理編碼
    showSearchStatus("正在搜尋臺北市地址座標...");
    const candidates = buildAddressCandidates(raw);

    try {
      let results = [];
      let matchedQuery = candidates[0];
      for (const cand of candidates) {
        results = await geocodeNominatim(cand);
        if (results && results.length > 0) {
          matchedQuery = cand;
          break;
        }
      }

      if (!results || results.length === 0) {
        showSearchStatus("找不到符合的臺北市地址，請確認行政區與路名是否正確（例如：北投區中央北路三段）。", true);
        return;
      }

      searchStatus.classList.add("hidden");

      const fallbackNote = matchedQuery !== candidates[0] ? `已定位至鄰近路段（${matchedQuery}）` : "";
      const best = results[0];
      focusSearchedLocation(raw, parseFloat(best.lat), parseFloat(best.lon), null, false, fallbackNote);
      return;
    } catch (err) {
      console.error(err);
      showSearchStatus("線上地理編碼服務暫時無法連線，請改用下方範例地標或直接輸入行政區名稱。", true);
    }
  });
})();
