/**
 * shift-view.js — Shift View component (dark theme, Evocon-style)
 */
const ShiftView = {
  props: {
    currentShift: Object,
    isLatest: Boolean,
    drawerOpen: Boolean,
    isNewShift: Boolean,
    previousEntryCount: Number,
    showDiaryBanner: Boolean,
  },
  emits: ['toggle-drawer', 'prev-shift', 'next-shift', 'latest-shift', 'view-previous-diary', 'dismiss-banner', 'open-action'],
  template: `
    <div class="sv-container">
      <!-- ── 3-Column Layout ── -->
      <div class="sv-main-grid">
        <!-- Column 1: Logo + Station, Quantity + Batch, Upcoming -->
        <div class="sv-col-1">
          <div class="sv-col1-header">
            <div class="sv-logo-btn">
              <img src="img/logo.png" alt="Evocon" />
            </div>
            <nav class="sv-topbar-block sv-station-block">
              <div class="sv-nav-arrows">
                <button class="sv-nav-btn" disabled><v-icon size="24" color="#616161">mdi-chevron-left</v-icon></button>
                <button class="sv-nav-btn" disabled><v-icon size="24" color="#616161">mdi-chevron-right</v-icon></button>
              </div>
              <span class="sv-block-label">FBF3</span>
            </nav>
          </div>
          <div class="sv-shift-batch-row">
            <div class="sv-quantity-box">
              <div class="sv-qty-label">SHIFT QUANTITY</div>
              <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;min-height:0;">
                <div class="sv-qty-value">{{ shiftQty }}</div>
                <div class="sv-qty-target">{{ shiftTarget }} pcs <span class="sv-qty-target-info"><v-icon size="16" color="#ccc">mdi-information-outline</v-icon></span></div>
              </div>
            </div>
            <div class="sv-batch-box">
              <div class="sv-batch-label">CURRENT BATCH</div>
              <div class="sv-batch-row"><span class="sv-batch-dim">ORDER:</span> 500ML</div>
              <div class="sv-batch-row"><span class="sv-batch-dim">PRODUCT:</span> 659541 Evocon device</div>
              <div class="sv-batch-progress">
                <span class="sv-batch-nums"><span class="green">{{ batchDone }}</span> <span class="orange">({{ batchScrap }})</span></span>
                <div class="sv-batch-bar"><div class="sv-batch-bar-fill" :style="{ width: batchFill + '%' }"></div></div>
                <span class="sv-batch-nums">{{ batchTotal }} pcs</span>
              </div>
              <div class="sv-batch-eta"><span class="sv-batch-dim">ESTIMATED TIME:</span> {{ batchEta }} <v-icon size="16" color="#ccc">mdi-information-outline</v-icon></div>
            </div>
          </div>
          <div class="sv-upcoming-box">
            <div class="sv-upcoming-header">
              <button><v-icon size="20" color="#ccc">mdi-chevron-left</v-icon></button>
              <span>UPCOMING BATCHES</span>
              <button><v-icon size="20" color="#ccc">mdi-chevron-right</v-icon></button>
              <span style="flex:1"></span>
              <button><v-icon size="20" color="#ccc">mdi-arrow-expand</v-icon></button>
            </div>
            <div class="sv-upcoming-row">
              <span>500ML 659541 Evocon device</span>
              <span style="color:#ccc">12 000 pcs</span>
            </div>
          </div>
        </div>

        <!-- Column 2: Shift picker (+ diary) + Chart (connected) -->
        <div class="sv-col-2">
          <div class="sv-col2-header">
            <nav class="sv-topbar-block sv-shift-block">
              <div class="sv-nav-arrows">
                <button class="sv-nav-btn" @click="$emit('prev-shift')"><v-icon size="24" color="white">mdi-chevron-left</v-icon></button>
                <button class="sv-nav-btn" :class="{ dimmed: isLatest }" @click="!isLatest && $emit('next-shift')"><v-icon size="24" color="white">mdi-chevron-right</v-icon></button>
                <button class="sv-nav-btn" :class="{ dimmed: isLatest }" @click="!isLatest && $emit('latest-shift')"><v-icon size="24" color="white">mdi-page-last</v-icon></button>
              </div>
              <span class="sv-block-label">{{ shiftLabel }}</span>
              <span v-if="isLatest" class="sv-live-dot"></span>
            </nav>
            <button class="sv-topbar-block sv-diary-block" @click="$emit('toggle-drawer')">
              <v-icon size="24" color="white">mdi-text-box-edit-outline</v-icon>
              <span class="sv-tooltip">View shift diary</span>
            </button>
          </div>
          <div class="sv-graph-panel">
            <div class="sv-graph-tabs-row">
              <div class="sv-graph-tabs">
                <span class="sv-graph-tab active">pcs/min ▾</span>
                <span class="sv-graph-tab">OEE</span>
                <span class="sv-graph-tab">CO2 &amp; Billes</span>
              </div>
              <button class="sv-icon-btn" style="flex-shrink:0;"><v-icon size="24" color="white">mdi-plus</v-icon></button>
            </div>
            <div class="sv-graph-area">
              <div class="sv-graph-y">
                <span>200</span><span>150</span><span>100</span><span>50</span><span>0</span>
              </div>
              <div class="sv-graph-bars"></div>
            </div>
          </div>
        </div>

        <!-- Column 3: Time + Settings, OEE -->
        <div class="sv-col-3">
          <div class="sv-col3-header">
            <div class="sv-topbar-block sv-time-block">
              <span class="sv-clock-hm">{{ clockHM }}</span><span class="sv-clock-sec">{{ clockSec }}</span>
            </div>
            <div class="sv-topbar-block sv-settings-block">
              <button class="sv-icon-btn"><v-icon size="24" color="white">mdi-cog</v-icon></button>
            </div>
          </div>
          <div class="sv-oee-panel">
            <div class="sv-oee-content">
              <div class="sv-oee-label">OEE (60%)</div>
              <div class="sv-oee-body">
                <div class="sv-oee-mascot">
                  <img src="img/mrevocon.png" alt="Mr Evocon" />
                </div>
                <div class="sv-oee-metrics">
                  <div class="sv-oee-pct">69%</div>
                  <div class="sv-oee-apq">
                    <div class="sv-oee-apq-row a-row"><span>A</span><span>76%</span></div>
                    <div class="sv-oee-apq-row p-row"><span>P</span><span>94%</span></div>
                    <div class="sv-oee-apq-row q-row"><span>Q</span><span>97%</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Timeline ── -->
      <div class="sv-timeline-wrapper" style="position:relative;">
        <!-- Diary banner for new shift -->
        <div v-if="showDiaryBanner" class="diary-banner">
          <div class="diary-banner-content">
            <div class="diary-banner-icon">
              <v-icon size="21" color="#757575">mdi-text-box-edit-outline</v-icon>
            </div>
            <span class="diary-banner-text">{{ previousEntryCount }} entries in previous shift diary</span>
          </div>
          <div class="diary-banner-actions">
            <button class="diary-banner-cta" @click="$emit('view-previous-diary')">VIEW DIARY</button>
            <button class="diary-banner-close" @click="$emit('dismiss-banner')">
              <v-icon size="24" color="#707070">mdi-close-circle</v-icon>
            </button>
          </div>
        </div>
        <div class="sv-minutes-header">
          <div class="sv-hour-col"></div>
          <div class="sv-minutes-track">
            <span class="sv-min-mark" style="left:25%">:15</span>
            <span class="sv-min-mark" style="left:50%">:30</span>
            <span class="sv-min-mark" style="left:75%">:45</span>
          </div>
          <div class="sv-prod-col" style="justify-content:center;">
            <v-icon size="20" color="#616161">mdi-information-outline</v-icon>
          </div>
        </div>
        <div class="sv-timeline-scroll" style="position:relative;">
          <div class="sv-timeline-grid">
            <div class="sv-grid-line" style="left:0%"></div>
            <div class="sv-grid-line" style="left:8.333%"></div>
            <div class="sv-grid-line" style="left:16.667%"></div>
            <div class="sv-grid-line" style="left:25%"></div>
            <div class="sv-grid-line" style="left:33.333%"></div>
            <div class="sv-grid-line" style="left:41.667%"></div>
            <div class="sv-grid-line" style="left:50%"></div>
            <div class="sv-grid-line" style="left:58.333%"></div>
            <div class="sv-grid-line" style="left:66.667%"></div>
            <div class="sv-grid-line" style="left:75%"></div>
            <div class="sv-grid-line" style="left:83.333%"></div>
            <div class="sv-grid-line" style="left:91.667%"></div>
          </div>
          <div class="sv-timeline-row" v-for="row in timelineRows" :key="row.hour">
            <div class="sv-hour-col">{{ row.hour }}</div>
            <div class="sv-segments-col">
              <div class="sv-segment" v-for="(seg, si) in row.segments" :key="si"
                   :style="{ width: seg.w + '%', background: seg.c }"></div>
              <button v-for="pin in pinsByHour[row.hour] || []" :key="pin.id"
                      class="sv-pin" :class="pin.cls" :style="{ left: pin.left + '%' }"
                      :title="pin.title"
                      @click="$emit('open-action', { kind: pin.kind, id: pin.id })">
                <v-icon size="14" color="white">{{ pin.icon }}</v-icon>
              </button>
            </div>
            <div class="sv-prod-col" :class="{ green: row.onTarget, red: !row.onTarget }">
              <span class="prod-actual">{{ row.actual }}</span><span v-if="row.target">&nbsp;/{{ row.target }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Bottom bar ── -->
      <div class="sv-bottombar">
        <div class="sv-bottombar-icon"><v-icon size="24" color="white">mdi-dots-vertical</v-icon></div>
        <div class="sv-legend-item"><v-icon size="24" color="white">mdi-account-hard-hat</v-icon><span>Operators</span></div>
        <div class="sv-legend-item" @click="$emit('open-action', { kind: 'changeovers' })"><v-icon size="24" color="white">mdi-autorenew</v-icon><span>Product changeover</span><span class="sv-counter red">2</span></div>
        <div class="sv-legend-item"><v-icon size="24" color="white">mdi-help-circle-outline</v-icon><span>Downtime</span><span class="sv-counter red">2</span></div>
        <div class="sv-legend-item"><v-icon size="24" color="white">mdi-speedometer-slow</v-icon><span>Speed loss</span><span class="sv-counter yellow">800</span></div>
        <div class="sv-legend-item"><v-icon size="24" color="white">mdi-minus-circle-outline</v-icon><span>Scrap</span></div>
        <div class="sv-legend-item" @click="$emit('open-action', { kind: 'checklists' })"><v-icon size="24" color="white">mdi-playlist-check</v-icon><span>Checklists</span><span v-if="missedCount" class="sv-counter red">{{ missedCount }}</span></div>
        <div class="sv-bottombar-icon"><v-icon size="24" color="white">mdi-email-outline</v-icon></div>
      </div>
    </div>
  `,
  setup(props) {
    const { ref, computed, onMounted, onUnmounted } = Vue;

    // ── Clock ──
    const clockHM = ref('');
    const clockSec = ref('');
    let clockInterval;
    function updateClock() {
      const now = new Date();
      clockHM.value = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
      clockSec.value = ':' + pad2(now.getSeconds());
    }
    onMounted(() => { updateClock(); clockInterval = setInterval(updateClock, 1000); });
    onUnmounted(() => clearInterval(clockInterval));

    // ── Shift label ──
    const shiftLabel = computed(() => {
      if (!props.currentShift) return '';
      return props.currentShift.label;
    });

    // ── Graph bar helpers ──
    function barHeight(i) {
      // Deterministic pseudo-random pattern
      const h = ((i * 37 + 13) % 60) + 40;
      return Math.min(h, 100);
    }
    function barColor(i) {
      const v = barHeight(i);
      if (v < 50) return '#f44336';
      if (v < 65) return '#ffc107';
      return '#4caf50';
    }

    // ── Timeline rows ──
    const FULL_PATTERN = [
      [{w:5,c:'#f44336'},{w:12,c:'#4caf50'},{w:3,c:'#ffc107'},{w:30,c:'#4caf50'},{w:8,c:'#b71c1c'},{w:25,c:'#4caf50'},{w:7,c:'#ffc107'},{w:10,c:'#4caf50'}],
      [{w:15,c:'#4caf50'},{w:2,c:'#ffc107'},{w:18,c:'#4caf50'},{w:15,c:'#b71c1c'},{w:25,c:'#4caf50'},{w:10,c:'#4caf50'},{w:5,c:'#ffc107'},{w:10,c:'#4caf50'}],
      [{w:20,c:'#4caf50'},{w:3,c:'#ffc107'},{w:35,c:'#4caf50'},{w:2,c:'#f44336'},{w:5,c:'#ffc107'},{w:20,c:'#4caf50'},{w:15,c:'#4caf50'}],
      [{w:8,c:'#4caf50'},{w:25,c:'#b71c1c'},{w:20,c:'#4caf50'},{w:5,c:'#ffc107'},{w:42,c:'#4caf50'}],
      [{w:10,c:'#4caf50'},{w:5,c:'#ffc107'},{w:40,c:'#4caf50'},{w:8,c:'#f44336'},{w:12,c:'#4caf50'},{w:10,c:'#ffc107'},{w:15,c:'#4caf50'}],
      [{w:25,c:'#4caf50'},{w:15,c:'#b71c1c'},{w:35,c:'#4caf50'},{w:5,c:'#ffc107'},{w:20,c:'#4caf50'}],
      [{w:5,c:'#ffc107'},{w:35,c:'#4caf50'},{w:3,c:'#f44336'},{w:22,c:'#4caf50'},{w:20,c:'#b71c1c'},{w:15,c:'#4caf50'}],
      [{w:40,c:'#4caf50'},{w:2,c:'#ffc107'},{w:30,c:'#4caf50'},{w:8,c:'#ffc107'},{w:20,c:'#4caf50'}],
      [{w:10,c:'#b71c1c'},{w:30,c:'#4caf50'},{w:5,c:'#ffc107'},{w:35,c:'#4caf50'},{w:10,c:'#f44336'},{w:10,c:'#4caf50'}],
      [{w:50,c:'#4caf50'},{w:8,c:'#ffc107'},{w:22,c:'#4caf50'},{w:5,c:'#b71c1c'},{w:15,c:'#4caf50'}],
      [{w:15,c:'#4caf50'},{w:10,c:'#f44336'},{w:40,c:'#4caf50'},{w:5,c:'#ffc107'},{w:30,c:'#4caf50'}],
      [{w:30,c:'#4caf50'},{w:5,c:'#b71c1c'},{w:25,c:'#4caf50'},{w:10,c:'#ffc107'},{w:30,c:'#4caf50'}],
    ];

    const TARGETS = [6000,6000,6000,6000,3000,6000,6000,5400];
    const ACTUALS_FULL = [3111.67, 2690.33, 5308, 4690, 2073.33, 2806.97, 5733.03, 4986.67];
    const ACTUALS_PARTIAL = [3111.67, 2690.33, 5308, 4690, 2073.33, 2806.97, 5733.03, 4986.67];

    const timelineRows = computed(() => {
      if (!props.currentShift) return [];
      const isDayShift = props.currentShift.shift === 'Day';
      const hours = isDayShift
        ? ['06','07','08','09','10','11','12','13']
        : ['18','19','20','21','22','23','00','01'];

      // New shift: nearly empty, just one small segment on first row
      if (props.isNewShift) {
        return hours.map((h, i) => {
          let segs, actual;
          if (i === 0) {
            segs = [{w:8, c:'#4caf50'},{w:92, c:'#2a2a2a'}];
            actual = 420;
          } else {
            segs = [{w:100, c:'#2a2a2a'}];
            actual = 0;
          }
          return {
            hour: h,
            segments: segs,
            actual: actual ? formatNum(actual) : '',
            target: actual ? formatNum(TARGETS[i]) : '',
            onTarget: actual >= TARGETS[i] * 0.8,
          };
        });
      }

      const actuals = ACTUALS_FULL;

      return hours.map((h, i) => {
        let segs = FULL_PATTERN[i % FULL_PATTERN.length];
        const actual = actuals[i];
        const target = TARGETS[i];
        return {
          hour: h,
          segments: segs,
          actual: actual ? formatNum(actual) : '',
          target: actual ? formatNum(target) : '',
          onTarget: actual >= target * 0.8,
        };
      });
    });

    // ── Changeover and checklist pins (from STORE in logs.js) ──
    const inShift = (x) => props.currentShift && x.date === props.currentShift.dateKey && x.shift === props.currentShift.shift;
    const pinsByHour = computed(() => {
      const out = {};
      const add = (x, pin) => {
        const [h, m] = x.time.split(':');
        (out[h] = out[h] || []).push({ ...pin, left: (Number(m) / 60) * 100 });
      };
      STORE.changeovers.filter(inShift).forEach(co => add(co, {
        id: co.id, kind: 'changeovers', cls: 'co', icon: 'mdi-autorenew', title: `${co.time} Product changeover: ${co.product}`,
      }));
      STORE.checklists.filter(inShift).forEach(cl => add(cl, {
        id: cl.id, kind: 'checklists', cls: cl.status, icon: 'mdi-playlist-check', title: `${cl.time} ${cl.name}: ${STATUS_LABEL[cl.status]}`,
      }));
      return out;
    });
    const missedCount = computed(() => STORE.checklists.filter(c => inShift(c) && c.status === 'missed').length);

    // ── Shift info (dynamic for new shift) ──
    const shiftQty = computed(() => props.isNewShift ? '420' : '29 700');
    const shiftTarget = computed(() => props.isNewShift ? '42 000' : '42 000');
    const batchDone = computed(() => props.isNewShift ? '420' : '10 200');
    const batchScrap = computed(() => props.isNewShift ? '3' : '100');
    const batchTotal = computed(() => props.isNewShift ? '20 000' : '20 000');
    const batchFill = computed(() => props.isNewShift ? 2 : 51);
    const batchEta = computed(() => props.isNewShift ? '7h 48m' : '4h 23m');

    return { pinsByHour, missedCount, shiftLabel, clockHM, clockSec, timelineRows, barHeight, barColor, shiftQty, shiftTarget, batchDone, batchScrap, batchTotal, batchFill, batchEta };
  }
};

function formatNum(n) {
  // Format: "3 111,67" or "6 000" (space as thousands separator, comma for decimals)
  const parts = n.toString().split('.');
  const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (parts[1]) {
    return intPart + ',' + parts[1];
  }
  return intPart;
}
