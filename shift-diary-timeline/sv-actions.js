/**
 * sv-actions.js — Opens the item behind a diary log row: a product changeover or a checklist.
 * The dialog shows the item as it is now. Users with write access can edit or delete it,
 * and the log row in the diary follows.
 */
const SvActions = {
  props: {
    request: Object,   // { kind: 'changeover'|'checklist', id } or null
    settings: Object,
  },
  emits: ['close', 'done'],
  template: `
    <div v-if="request && (co || cl)" class="sva-overlay" @click="close">
      <div class="sva-dialog" @click.stop>

        <!-- ═════ CHANGEOVER ═════ -->
        <template v-if="co">
          <div class="sva-header">
            <span>Product changeover · {{ co.time }}</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body sva-form">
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
            <button v-if="canWrite" class="modal-icon-btn" title="Delete" @click="deleteCo">
              <img src="img/trash.svg" class="modal-icon-img" />
            </button>
            <span v-else></span>
            <div class="modal-footer-right">
              <button class="modal-btn-text" @click="close">{{ canWrite ? 'Cancel' : 'Close' }}</button>
              <button v-if="canWrite" class="modal-btn-primary" @click="saveCo">Save</button>
            </div>
          </div>
        </template>

        <!-- ═════ CHECKLIST ═════ -->
        <template v-if="cl">
          <div class="sva-header">
            <span>{{ cl.name }} · {{ cl.time }}</span>
            <button class="sva-x" @click="close"><v-icon size="22">mdi-close</v-icon></button>
          </div>
          <div class="sva-body sva-form">
            <div class="sva-status-line">
              <span class="sva-status" :class="cl.status">{{ statusLabel[cl.status] }}</span>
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
              <button class="modal-btn-text" @click="close">{{ canWrite ? 'Cancel' : 'Close' }}</button>
              <button v-if="canWrite" class="modal-btn-primary" @click="saveCl">Save</button>
            </div>
          </div>
        </template>

      </div>
    </div>
  `,
  setup(props, { emit }) {
    const { ref, computed, watch, reactive } = Vue;

    const coForm = reactive({ product: '', target: null, lot: '', note: '' });
    const clResults = ref([]);

    const products = PRODUCTS;
    const statusLabel = STATUS_LABEL;
    const yesNo = [{ v: 'yes', l: 'Yes' }, { v: 'no', l: 'No' }, { v: 'na', l: 'N/A' }];

    const role = computed(() => (USERS[props.settings.username] || {}).role);
    const isAdmin = computed(() => role.value === 'factory-admin' || role.value === 'company-admin');
    const canWrite = computed(() => !!props.settings.writeAccess);

    const co = computed(() => props.request && props.request.kind === 'changeover'
      ? STORE.changeovers.find(c => c.id === props.request.id) || null : null);
    const cl = computed(() => props.request && props.request.kind === 'checklist'
      ? STORE.checklists.find(c => c.id === props.request.id) || null : null);
    const clTemplate = computed(() => cl.value ? templateById(cl.value.templateId) : null);

    // Load the item's current values each time a row is opened
    watch(() => props.request, () => {
      if (co.value) Object.assign(coForm, { product: co.value.product, target: co.value.target || null, lot: co.value.lot || '', note: co.value.note || '' });
      if (cl.value) clResults.value = [...cl.value.results];
    }, { immediate: true });

    function close() { emit('close'); }

    function saveCo() {
      const fields = { product: coForm.product, target: coForm.target || null, lot: coForm.lot.trim(), note: coForm.note.trim() };
      if (ShiftActions.editChangeover(co.value.id, fields, props.settings.username)) emit('done', 'Changeover edited');
      close();
    }
    function deleteCo() {
      ShiftActions.deleteChangeover(co.value.id);
      emit('done', 'Changeover deleted');
      close();
    }
    function saveCl() {
      if (ShiftActions.saveChecklist(cl.value.id, clResults.value, props.settings.username)) emit('done', 'Checklist edited');
      close();
    }
    function deleteCl() {
      ShiftActions.deleteChecklist(cl.value.id);
      emit('done', 'Checklist deleted');
      close();
    }
    function outOfRange(task, v) {
      return v !== null && v !== '' && v !== 'na' && v !== undefined && (Number(v) < task.min || Number(v) > task.max);
    }

    return {
      coForm, clResults, products, statusLabel, yesNo, isAdmin, canWrite, co, cl, clTemplate,
      close, saveCo, deleteCo, saveCl, deleteCl, outOfRange, fmtQty,
    };
  }
};
