/**
 * sv-actions.js — Shift View dialogs for product changeovers and checklists.
 * Every save or delete goes through ShiftActions (logs.js), which writes the log row.
 */
const SvActions = {
  props: {
    request: Object,   // { kind: 'changeovers'|'checklists', id?: string } or null
    section: Object,
    settings: Object,
  },
  emits: ['close', 'done'],
  template: `
    <div v-if="request" class="sva-overlay" @click="close">
      <div class="sva-dialog" @click.stop>

        <!-- ═════ CHANGEOVERS: list ═════ -->
        <template v-if="view === 'co-list'">
          <div class="sva-header">
            <span>Product changeovers</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body">
            <div v-if="!changeovers.length" class="sva-empty">No changeovers in this shift.</div>
            <button v-for="co in changeovers" :key="co.id" class="sva-row" @click="openCo(co)">
              <span class="sva-pin co"><v-icon size="14" color="white">mdi-autorenew</v-icon></span>
              <span class="sva-time">{{ co.time }}</span>
              <span class="sva-main">{{ co.product }}</span>
              <span class="sva-side">{{ co.target ? fmtQty(co.target) + ' pcs' : '' }}</span>
            </button>
          </div>
          <div class="sva-footer">
            <span></span>
            <button v-if="canWrite" class="modal-btn-primary" @click="newCo">+ Changeover</button>
          </div>
        </template>

        <!-- ═════ CHANGEOVERS: form ═════ -->
        <template v-if="view === 'co-form'">
          <div class="sva-header">
            <button class="sva-x" @click="backFromCo"><v-icon size="22">mdi-arrow-left</v-icon></button>
            <span>{{ coForm.id ? 'Edit changeover' : 'Add changeover' }}</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body sva-form">
            <label class="sva-field">
              <span>Time</span>
              <input v-if="!coForm.id" type="time" v-model="coForm.time" :disabled="!canWrite" />
              <div v-else class="sva-static">{{ coForm.time }}</div>
            </label>
            <label class="sva-field">
              <span>Product</span>
              <select v-model="coForm.product" :disabled="!canWrite">
                <option v-for="p in products" :key="p.code" :value="p.name">{{ p.name }} · {{ p.code }}</option>
              </select>
            </label>
            <label class="sva-field">
              <span>Target quantity (optional)</span>
              <input type="number" min="0" v-model.number="coForm.target" :disabled="!canWrite" />
            </label>
            <label class="sva-field">
              <span>LOT/Batch (optional)</span>
              <input type="text" v-model="coForm.lot" :disabled="!canWrite" />
            </label>
            <label class="sva-field">
              <span>Extra note (optional)</span>
              <textarea rows="2" maxlength="500" v-model="coForm.note" :disabled="!canWrite"></textarea>
            </label>
          </div>
          <div class="sva-footer">
            <button v-if="coForm.id && canWrite" class="modal-icon-btn" title="Delete" @click="deleteCo">
              <img src="img/trash.svg" class="modal-icon-img" />
            </button>
            <span v-else></span>
            <div class="modal-footer-right">
              <button class="modal-btn-text" @click="backFromCo">Cancel</button>
              <button v-if="canWrite" class="modal-btn-primary" @click="saveCo">Save</button>
            </div>
          </div>
        </template>

        <!-- ═════ CHECKLISTS: list ═════ -->
        <template v-if="view === 'cl-list'">
          <div class="sva-header">
            <span>Checklists</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body">
            <div v-if="!checklists.length" class="sva-empty">No checklists in this shift.</div>
            <button v-for="cl in checklists" :key="cl.id" class="sva-row" @click="openCl(cl)">
              <span class="sva-pin" :class="cl.status"><v-icon size="14" color="white">mdi-playlist-check</v-icon></span>
              <span class="sva-time">{{ cl.time }}</span>
              <span class="sva-main">{{ cl.name }}</span>
              <span class="sva-status" :class="cl.status">{{ statusLabel[cl.status] }}</span>
            </button>
          </div>
          <div class="sva-footer">
            <span></span>
            <button v-if="canWrite" class="modal-btn-primary" @click="view = 'cl-start'">+ Checklist</button>
          </div>
        </template>

        <!-- ═════ CHECKLISTS: start a manual one ═════ -->
        <template v-if="view === 'cl-start'">
          <div class="sva-header">
            <button class="sva-x" @click="view = 'cl-list'"><v-icon size="22">mdi-arrow-left</v-icon></button>
            <span>Start checklist</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body sva-form">
            <label class="sva-field">
              <span>Time</span>
              <input type="time" v-model="startTime" />
            </label>
            <div v-for="t in manualTemplates" :key="t.id" class="sva-row static">
              <span class="sva-main">{{ t.name }}</span>
              <button class="modal-btn-primary" @click="startCl(t)">Start</button>
            </div>
          </div>
        </template>

        <!-- ═════ CHECKLISTS: fill / edit ═════ -->
        <template v-if="view === 'cl-fill' && clCurrent">
          <div class="sva-header">
            <button class="sva-x" @click="view = 'cl-list'"><v-icon size="22">mdi-arrow-left</v-icon></button>
            <span>{{ clCurrent.name }} · {{ clCurrent.time }}</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body sva-form">
            <div class="sva-status-line">
              <span class="sva-status" :class="clCurrent.status">{{ statusLabel[clCurrent.status] }}</span>
              <span v-if="!canWrite" class="sva-hint">View only</span>
            </div>
            <div v-for="(task, i) in clTemplate.tasks" :key="i" class="sva-task">
              <div class="sva-task-label">{{ i + 1 }}. {{ task.label }}
                <span v-if="task.type === 'measure'" class="sva-hint">{{ fmtQty(task.min) }}–{{ fmtQty(task.max) }} {{ task.unit }}</span>
              </div>
              <div class="sva-task-input">
                <template v-if="task.type === 'yesno'">
                  <button v-for="o in yesNo" :key="o.v" class="sva-seg" :class="{ on: clResults[i] === o.v, bad: o.v === 'no' && clResults[i] === 'no' }"
                          :disabled="!canWrite" @click="clResults[i] = o.v">{{ o.l }}</button>
                </template>
                <template v-else-if="task.type === 'measure'">
                  <input type="number" step="any" class="sva-num" :class="{ bad: outOfRange(task, clResults[i]) }"
                         :value="clResults[i] === 'na' ? '' : clResults[i]" :disabled="!canWrite || clResults[i] === 'na'"
                         @input="clResults[i] = $event.target.value === '' ? null : Number($event.target.value)" />
                  <span class="sva-hint">{{ task.unit }}</span>
                  <button class="sva-seg" :class="{ on: clResults[i] === 'na' }" :disabled="!canWrite"
                          @click="clResults[i] = clResults[i] === 'na' ? null : 'na'">N/A</button>
                </template>
                <template v-else-if="task.type === 'done'">
                  <button class="sva-seg" :class="{ on: clResults[i] === true }" :disabled="!canWrite"
                          @click="clResults[i] = clResults[i] === true ? null : true">Done</button>
                  <button class="sva-seg" :class="{ on: clResults[i] === 'na' }" :disabled="!canWrite"
                          @click="clResults[i] = clResults[i] === 'na' ? null : 'na'">N/A</button>
                </template>
                <template v-else>
                  <input type="text" class="sva-text" v-model="clResults[i]" :disabled="!canWrite" />
                </template>
              </div>
            </div>
          </div>
          <div class="sva-footer">
            <button v-if="isAdmin && canWrite" class="modal-icon-btn" title="Delete" @click="deleteCl">
              <img src="img/trash.svg" class="modal-icon-img" />
            </button>
            <span v-else></span>
            <div class="modal-footer-right">
              <button class="modal-btn-text" @click="view = 'cl-list'">Cancel</button>
              <button v-if="canWrite" class="modal-btn-primary" @click="saveCl">Save</button>
            </div>
          </div>
        </template>

      </div>
    </div>
  `,
  setup(props, { emit }) {
    const { ref, computed, watch, reactive } = Vue;

    const view = ref(null);
    const coForm = reactive({ id: null, time: '', product: '', target: null, lot: '', note: '' });
    const coFromList = ref(true);
    const clId = ref(null);
    const clResults = ref([]);
    const startTime = ref('');

    const products = PRODUCTS;
    const statusLabel = STATUS_LABEL;
    const manualTemplates = CHECKLIST_TEMPLATES.filter(t => t.manual);
    const yesNo = [{ v: 'yes', l: 'Yes' }, { v: 'no', l: 'No' }, { v: 'na', l: 'N/A' }];

    const role = computed(() => (USERS[props.settings.username] || {}).role);
    const isAdmin = computed(() => role.value === 'factory-admin' || role.value === 'company-admin');
    const canWrite = computed(() => !!props.settings.writeAccess);

    const inSection = (x) => props.section && x.date === props.section.dateKey && x.shift === props.section.shift;
    const sortByTime = (a, b) => timeKey(a).localeCompare(timeKey(b));
    const changeovers = computed(() => STORE.changeovers.filter(inSection).sort(sortByTime));
    const checklists = computed(() => STORE.checklists.filter(inSection).sort(sortByTime));

    const clCurrent = computed(() => STORE.checklists.find(c => c.id === clId.value) || null);
    const clTemplate = computed(() => clCurrent.value ? templateById(clCurrent.value.templateId) : null);

    function defaultTime() {
      if (!props.section) return '06:00';
      const items = [...changeovers.value, ...checklists.value, ...props.section.entries];
      const start = props.section.shift === 'Day' ? '06:00' : '18:00';
      const last = items.map(x => x.time).sort((a, b) => timeKey({ shift: props.section.shift, time: a }).localeCompare(timeKey({ shift: props.section.shift, time: b }))).pop() || start;
      const [h, m] = last.split(':').map(Number);
      const t = h * 60 + m + 5;
      return pad2(Math.floor(t / 60) % 24) + ':' + pad2(t % 60);
    }

    // ── open on request ──
    watch(() => props.request, (r) => {
      if (!r) { view.value = null; return; }
      if (r.kind === 'changeovers') {
        const co = r.id && STORE.changeovers.find(c => c.id === r.id);
        if (co) { coFromList.value = false; openCo(co); } else { coFromList.value = true; view.value = 'co-list'; }
      } else {
        const cl = r.id && STORE.checklists.find(c => c.id === r.id);
        if (cl) openCl(cl); else view.value = 'cl-list';
      }
    }, { immediate: true });

    function close() { emit('close'); }

    // ── changeovers ──
    function openCo(co) {
      Object.assign(coForm, { id: co.id, time: co.time, product: co.product, target: co.target || null, lot: co.lot || '', note: co.note || '' });
      view.value = 'co-form';
    }
    function newCo() {
      Object.assign(coForm, { id: null, time: defaultTime(), product: PRODUCTS[0].name, target: null, lot: '', note: '' });
      coFromList.value = true;
      view.value = 'co-form';
    }
    function backFromCo() { if (coFromList.value) view.value = 'co-list'; else close(); }
    function saveCo() {
      const fields = { product: coForm.product, target: coForm.target || null, lot: coForm.lot.trim(), note: coForm.note.trim() };
      if (coForm.id) {
        const changed = ShiftActions.editChangeover(coForm.id, fields, props.settings.username);
        if (changed) emit('done', 'Changeover edited');
      } else {
        if (!coForm.time) return;
        ShiftActions.addChangeover(props.section, { time: coForm.time, ...fields }, props.settings.username);
        emit('done', 'Changeover added');
      }
      backFromCo();
    }
    function deleteCo() {
      ShiftActions.deleteChangeover(coForm.id, props.settings.username);
      emit('done', 'Changeover deleted');
      backFromCo();
    }

    // ── checklists ──
    function openCl(cl) {
      clId.value = cl.id;
      clResults.value = [...cl.results];
      view.value = 'cl-fill';
    }
    function startCl(t) {
      const cl = ShiftActions.startChecklist(props.section, t.id, startTime.value || defaultTime(), props.settings.username);
      emit('done', 'Checklist added');
      openCl(cl);
    }
    function saveCl() {
      const res = ShiftActions.saveChecklist(clId.value, clResults.value, props.settings.username);
      if (res) emit('done', res === 'First fill' ? 'Checklist saved' : 'Checklist edited');
      view.value = 'cl-list';
    }
    function deleteCl() {
      ShiftActions.deleteChecklist(clId.value, props.settings.username);
      emit('done', 'Checklist deleted');
      view.value = 'cl-list';
    }
    function outOfRange(task, v) {
      return v !== null && v !== '' && v !== 'na' && v !== undefined && (Number(v) < task.min || Number(v) > task.max);
    }

    watch(view, (v) => { if (v === 'cl-start') startTime.value = defaultTime(); });

    return {
      view, coForm, clResults, startTime, products, statusLabel, manualTemplates, yesNo,
      isAdmin, canWrite, changeovers, checklists, clCurrent, clTemplate,
      close, openCo, newCo, backFromCo, saveCo, deleteCo, openCl, startCl, saveCl, deleteCl, outOfRange, fmtQty,
    };
  }
};
