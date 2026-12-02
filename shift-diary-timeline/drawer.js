/**
 * drawer.js — Diary Drawer component
 */
const DiaryDrawer = {
  props: {
    open: Boolean,
    section: Object,
    settings: Object,
  },
  emits: ['update:open', 'entry-added', 'entry-updated', 'entry-deleted', 'open-action'],
  template: `
    <div class="drawer-container">
      <!-- Header -->
      <div class="drawer-header">
        <button class="drawer-close-x" @click="$emit('update:open', false)">
          <v-icon size="24" color="#616161">mdi-close</v-icon>
        </button>
        <div class="drawer-header-text">
          <span class="drawer-title">Shift diary</span>
        </div>
        <label class="log-toggle" title="Show changeover and checklist logs in the diary">
          <span>Logs</span>
          <button class="log-switch" :class="{ on: settings.showLogs }" role="switch" :aria-checked="settings.showLogs"
                  @click="settings.showLogs = !settings.showLogs"></button>
        </label>
      </div>

      <!-- Scrollable content -->
      <div class="drawer-content" ref="scrollContainer" :style="{ background: settings.diaryBgWhite ? '#fff' : '#f5f5f5' }">
        <div class="entries-area">
          <!-- Empty state -->
          <div v-if="visibleEntries.length === 0 && !modalOpen" class="empty-state">
            <img src="img/empty-diary.svg" class="empty-state-img" />
            <div class="empty-state-caption">
              <span class="empty-state-title">Nothing to display</span>
              <span class="empty-state-desc">Add a diary entry to get started.</span>
              <button v-if="canAdd" class="add-entry-btn" @click="onAddEntry">
                <img src="img/plus.svg" class="add-entry-icon" />
                <span>Entry</span>
              </button>
            </div>
          </div>

          <template v-for="(entry, i) in visibleEntries" :key="i">
            <!-- Log row: a system message with the same structure as an entry -->
            <div v-if="entry.type === 'log'" class="log-card"
                 :class="{ clickable: logTargetExists(entry) }"
                 @click="openLogTarget(entry)">
              <div class="log-card-title">
                <v-icon size="16">{{ entry.event === 'changeover' ? 'mdi-autorenew' : 'mdi-playlist-check' }}</v-icon>
                <span>{{ entry.event === 'changeover' ? 'Changeover' : 'Checklist' }} · {{ entry.action }}</span>
                <span v-if="entry.event === 'checklist'" class="log-card-subject">{{ entry.subject }}</span>
              </div>
              <div v-if="entry.lines.length" class="log-card-lines">
                <div v-for="(l, li) in entry.lines" :key="li" class="log-line" :class="{ deleted: entry.action === 'Deleted' }">
                  <span class="log-label">{{ l.label }}:</span>
                  <template v-if="'old' in l">
                    <span class="log-old">{{ l.old }}</span>
                    <v-icon size="14" class="log-arrow">mdi-arrow-right</v-icon>
                    <span class="log-new">{{ l.new }}</span>
                  </template>
                  <span v-else>{{ l.value }}</span>
                </div>
              </div>
              <div class="entry-card-meta">
                <div class="entry-card-time">
                  <v-icon size="16">mdi-clock-outline</v-icon>
                  <span>{{ formatEntryDate(entry.date) }} - {{ entry.time }}</span>
                </div>
                <div class="entry-card-author" :title="entry.username + ' · ' + entry.role + ' · ' + entry.actionAt">
                  <v-icon size="16">mdi-account-outline</v-icon>
                  <span>{{ entry.user }}</span>
                </div>
              </div>
            </div>
            <!-- Show form in place of edited entry -->
            <div v-else-if="modalOpen && editingIndex === i" class="inline-form" @click.stop>
              <div class="inline-form-header">
                <span>Edit</span>
              </div>
              <div class="modal-body">
                <div v-if="isSVU" class="modal-select-wrapper">
                  <div class="modal-select"
                       :class="{ error: operatorError }"
                       @click.stop="operatorDropdownOpen = !operatorDropdownOpen">
                    <v-icon size="24" class="leading">mdi-account-hard-hat</v-icon>
                    <span class="modal-select-value" :class="{ placeholder: !selectedOperator }">{{ selectedOperator || ' ' }}</span>
                    <v-icon size="24" class="trailing">mdi-menu-down</v-icon>
                    <div v-if="operatorDropdownOpen" class="modal-dropdown" @click.stop>
                      <div class="modal-dropdown-search">
                        <v-icon size="20" color="#707070">mdi-magnify</v-icon>
                        <input type="text" v-model="operatorSearch" placeholder="" class="modal-dropdown-search-input" @click.stop />
                      </div>
                      <div v-for="op in filteredOperators" :key="op"
                           class="modal-dropdown-item"
                           :class="{ selected: selectedOperator === op }"
                           @click.stop="selectedOperator = op; operatorDropdownOpen = false; operatorError = false; operatorSearch = ''">
                        <v-icon v-if="selectedOperator === op" size="20" color="#2ecc71">mdi-check-circle</v-icon>
                        <span>{{ op }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="modal-select-label" :class="{ error: operatorError }">
                    {{ 'Operator' }}
                  </div>
                </div>
                <div class="modal-field">
                  <div class="modal-textarea-wrapper">
                    <textarea class="modal-textarea"
                              ref="modalTextarea"
                              v-model="newEntryText"
                              maxlength="500"
                              placeholder=""></textarea>
                    <div v-if="settings.enableImages" class="modal-attachments">
                      <button class="attach-btn" @click.stop="triggerFileInput">
                        <v-icon size="16" color="#707070">mdi-paperclip</v-icon>
                      </button>
                      <span v-for="(img, ii) in formImages" :key="ii" class="image-chip">
                        <v-icon size="18" color="#2ecc71">mdi-image-outline</v-icon>
                        <span>{{ img.name }}</span>
                        <v-icon size="18" color="#707070" class="chip-close" @click.stop="removeFormImage(ii)">mdi-close-circle</v-icon>
                      </span>
                    </div>
                  </div>
                  <div class="modal-bottom-labels">
                    <span>Message (optional)</span>
                    <span>{{ newEntryText.length }} / 500</span>
                  </div>
                </div>
              </div>
              <div class="modal-footer">
                <div class="modal-footer-left">
                  <button v-if="canDeleteEntry(editingEntry)" class="modal-icon-btn" @click="deleteEntry">
                    <img src="img/trash.svg" class="modal-icon-img" />
                  </button>
                </div>
                <div class="modal-footer-right">
                  <button class="modal-btn-text" @click="closeModal">Cancel</button>
                  <button class="modal-btn-primary" @click="saveEntry">Save</button>
                </div>
              </div>
            </div>
            <!-- Normal card (hidden when editing this entry) -->
            <div v-else class="entry-card"
                 :class="{ editable: canEditEntry(entry) }"
                 @click="canEditEntry(entry) ? editEntry(entry) : null">
              <div class="entry-card-text">{{ entry.text }}</div>
              <div v-if="settings.enableImages && entry.images && entry.images.length" class="entry-card-images">
                <span v-for="(img, ii) in entry.images" :key="ii" class="image-chip" @click.stop="openImageOverlay(img)">
                  <v-icon size="18" color="#2ecc71">mdi-image-outline</v-icon>
                  <span>{{ img.name }}</span>
                </span>
              </div>
              <div class="entry-card-meta">
                <div class="entry-card-time">
                  <v-icon size="16">mdi-clock-outline</v-icon>
                  <span>{{ formatEntryDate(entry.date) }} - {{ entry.time }}</span>
                </div>
                <div v-if="entry.author" class="entry-card-author">
                  <v-icon size="16">{{ entry.authorType === 'user' ? 'mdi-account-outline' : 'mdi-account-hard-hat' }}</v-icon>
                  <span>{{ entry.author }}</span>
                </div>
              </div>
            </div>
          </template>

          <!-- Time restriction message -->
          <div v-if="settings.writeAccess && settings.maxEditDays > 0" class="entry-card" style="background:#fff3e0;border-left:3px solid #ff9800;">
            <div class="entry-card-text" style="color:#e65100;font-size:12px;">
              Entries older than {{ settings.maxEditDays }} day{{ settings.maxEditDays !== 1 ? 's' : '' }} are locked.
            </div>
          </div>

          <!-- No write access message -->
          <div v-if="!settings.writeAccess" class="view-only-msg">
            <v-icon size="18">mdi-information-outline</v-icon>
            <span>You have view-only access to this shift diary</span>
          </div>

          <!-- New entry form (at bottom, only for new entries) -->
          <div v-if="modalOpen && !editingEntry" class="inline-form" @click.stop>
            <div class="inline-form-header">
              <span>New</span>
            </div>
            <div class="modal-body">
              <div v-if="isSVU" class="modal-select-wrapper">
                <div class="modal-select"
                     :class="{ error: operatorError }"
                     @click.stop="operatorDropdownOpen = !operatorDropdownOpen">
                  <v-icon size="24" class="leading">mdi-account-hard-hat</v-icon>
                  <span class="modal-select-value" :class="{ placeholder: !selectedOperator }">{{ selectedOperator || ' ' }}</span>
                  <v-icon size="24" class="trailing">mdi-menu-down</v-icon>
                  <div v-if="operatorDropdownOpen" class="modal-dropdown" @click.stop>
                    <div class="modal-dropdown-search">
                      <v-icon size="20" color="#707070">mdi-magnify</v-icon>
                      <input type="text" v-model="operatorSearch" placeholder="" class="modal-dropdown-search-input" @click.stop />
                    </div>
                    <div v-for="op in filteredOperators" :key="op"
                         class="modal-dropdown-item"
                         :class="{ selected: selectedOperator === op }"
                         @click.stop="selectedOperator = op; operatorDropdownOpen = false; operatorError = false; operatorSearch = ''">
                      <v-icon v-if="selectedOperator === op" size="20" color="#2ecc71">mdi-check-circle</v-icon>
                      <span>{{ op }}</span>
                    </div>
                  </div>
                </div>
                <div class="modal-select-label">
                  {{ 'Operator' }}
                </div>
              </div>
              <div class="modal-field">
                <div class="modal-textarea-wrapper">
                  <textarea class="modal-textarea"
                            ref="modalTextarea"
                            v-model="newEntryText"
                            maxlength="500"
                            placeholder=""></textarea>
                  <div v-if="settings.enableImages" class="modal-attachments">
                    <button class="attach-btn" @click.stop="triggerFileInput">
                      <v-icon size="16" color="#707070">mdi-paperclip</v-icon>
                    </button>
                    <span v-for="(img, ii) in formImages" :key="ii" class="image-chip">
                      <v-icon size="18" color="#2ecc71">mdi-image-outline</v-icon>
                      <span>{{ img.name }}</span>
                      <v-icon size="18" color="#707070" class="chip-close" @click.stop="removeFormImage(ii)">mdi-close-circle</v-icon>
                    </span>
                  </div>
                </div>
                <div class="modal-bottom-labels">
                  <span>Message (optional)</span>
                  <span>{{ newEntryText.length }} / 500</span>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <div class="modal-footer-left"></div>
              <div class="modal-footer-right">
                <button class="modal-btn-text" @click="closeModal">Cancel</button>
                <button class="modal-btn-primary" @click="saveEntry">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Image overlay -->
      <div v-if="overlayImage" class="image-overlay" @click="overlayImage = null">
        <div class="image-overlay-content" @click.stop>
          <button class="image-overlay-close" @click="overlayImage = null">
            <v-icon size="24" color="white">mdi-close</v-icon>
          </button>
          <img :src="overlayImage.url" :alt="overlayImage.name" />
          <div class="image-overlay-name">{{ overlayImage.name }}</div>
        </div>
      </div>
      <!-- Hidden file input -->
      <input type="file" ref="fileInput" accept="image/*" multiple style="display:none" @change="onFilesSelected" />
      <!-- Footer CTA -->
      <div v-if="canAdd && (visibleEntries.length > 0 || modalOpen)" class="drawer-footer">
        <button class="add-entry-btn" :class="{ disabled: modalOpen }" :disabled="modalOpen" @click="onAddEntry">
          <img src="img/plus.svg" class="add-entry-icon" />
          <span>Entry</span>
        </button>
      </div>
    </div>
  `,
  setup(props, { emit }) {
    const { ref, computed, nextTick, watch, toRaw } = Vue;

    const scrollContainer = ref(null);
    const modalTextarea = ref(null);
    const modalOpen = ref(false);
    const newEntryText = ref('');
    const editingEntry = ref(null);
    const editingIndex = ref(-1);
    const selectedOperator = ref('');
    const operatorDropdownOpen = ref(false);
    const operatorError = ref(false);
    const operatorSearch = ref('');
    const formImages = ref([]);
    const overlayImage = ref(null);
    const fileInput = ref(null);

    // Current user from USERS lookup
    const currentUser = computed(() => USERS[props.settings.username] || {});
    const userRole = computed(() => currentUser.value.role || '');

    // Operators list: from user's assigned operators (SVU only)
    const operators = computed(() => currentUser.value.operators || []);

    const filteredOperators = computed(() => {
      if (!operatorSearch.value) return operators.value;
      const q = operatorSearch.value.toLowerCase();
      return operators.value.filter(op => op.toLowerCase().includes(q));
    });

    const diaryEntries = computed(() => {
      if (!props.section) return [];
      return props.section.entries.filter(e => e.type === 'diary');
    });

    // Diary entries, plus log rows when the Logs switch is on (both in time order)
    const visibleEntries = computed(() => {
      if (!props.section) return [];
      return props.section.entries.filter(e => e.type === 'diary' || (e.type === 'log' && props.settings.showLogs));
    });

    function logTargetExists(log) {
      const list = log.event === 'changeover' ? STORE.changeovers : STORE.checklists;
      return list.some(x => x.id === log.refId);
    }
    function openLogTarget(log) {
      if (!logTargetExists(log)) return;
      emit('open-action', { kind: log.event === 'changeover' ? 'changeovers' : 'checklists', id: log.refId });
    }

    // ── Permission helpers ──

    const isAdmin = computed(() =>
      userRole.value === 'factory-admin' || userRole.value === 'company-admin'
    );

    const isOfficeUser = computed(() => userRole.value === 'office-user');
    const isSVU = computed(() => userRole.value === 'shift-view-user');

    function isEntryExpired(entry) {
      if (isAdmin.value) return false;  // FA/CA bypass time restriction
      const days = props.settings.maxEditDays;
      if (!days || days <= 0) return false;
      const entryDate = new Date(entry.date + 'T00:00:00');
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      cutoff.setHours(0, 0, 0, 0);
      return entryDate < cutoff;
    }

    const canAdd = computed(() => {
      if (!props.settings.writeAccess) return false;
      return true;
    });

    function canEditEntry(entry) {
      if (!props.settings.writeAccess) return false;
      if (isEntryExpired(entry)) return false;
      return true;
    }

    function canDeleteEntry(entry) {
      if (!props.settings.writeAccess) return false;
      if (isEntryExpired(entry)) return false;
      return true;
    }

    // When editing a SVU entry as office/admin user, operator dropdown is locked
    const operatorLocked = computed(() => {
      if (!editingEntry.value) return false;
      const entry = editingEntry.value;
      const entrIsSVU = !entry.authorType || entry.authorType !== 'user';
      return entrIsSVU && (isOfficeUser.value || isAdmin.value);
    });

    // Show operator select only for SVU
    const showOperatorSelect = computed(() => {
      return isSVU.value;
    });

    // ── Helpers ──

    function currentUserName() {
      const u = currentUser.value;
      return (u.firstName || '') + ' ' + (u.lastName || '');
    }

    function nowTimestamp() {
      const now = new Date();
      return pad2(now.getDate()) + '.' + pad2(now.getMonth() + 1) + '.' +
             String(now.getFullYear()).slice(-2) + ' ' +
             pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    }

    function scrollToBottom() {
      nextTick(() => {
        if (scrollContainer.value) {
          scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight;
        }
      });
    }

    function formatEntryDate(dateStr) {
      const d = new Date(dateStr + 'T00:00:00');
      return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + String(d.getFullYear()).slice(-2);
    }

    function onAddEntry() {
      editingEntry.value = null;
      editingIndex.value = -1;
      newEntryText.value = '';
      selectedOperator.value = '';
      operatorDropdownOpen.value = false;
      operatorError.value = false;
      modalOpen.value = true;
      nextTick(() => {
        scrollToBottom();
        if (modalTextarea.value) modalTextarea.value.focus();
      });
    }

    function editEntry(entry) {
      const idx = visibleEntries.value.indexOf(entry);
      editingEntry.value = entry;
      editingIndex.value = idx;
      newEntryText.value = entry.text;
      selectedOperator.value = entry.author || '';
      operatorDropdownOpen.value = false;
      operatorError.value = false;
      formImages.value = entry.images ? [...entry.images] : [];
      modalOpen.value = true;
      nextTick(() => {
        if (modalTextarea.value) modalTextarea.value.focus();
      });
    }

    function closeModal() {
      modalOpen.value = false;
      editingEntry.value = null;
      editingIndex.value = -1;
      operatorDropdownOpen.value = false;
      operatorError.value = false;
      operatorSearch.value = '';
      newEntryText.value = '';
      formImages.value = [];
    }

    function deleteEntry() {
      if (!editingEntry.value) return;
      const raw = toRaw(editingEntry.value);
      const idx = SHIFT_DIARY_DATA.indexOf(raw);
      if (idx >= 0) {
        SHIFT_DIARY_DATA.splice(idx, 1);
      }
      closeModal();
      emit('entry-deleted');
    }

    function saveEntry() {
      const isSvuRole = isSVU.value;

      // Text is always required
      if (!newEntryText.value.trim()) {
        return;
      }

      // Operator is required for SVU
      if (isSvuRole && !operatorLocked.value && !selectedOperator.value) {
        operatorError.value = true;
        return;
      }

      const userName = currentUserName();

      if (editingEntry.value) {
        // Edit existing
        editingEntry.value.text = newEntryText.value.trim();
        if (isSvuRole && !operatorLocked.value && selectedOperator.value) {
          // SVU changed operator → keep hard-hat, update operator name
          editingEntry.value.author = selectedOperator.value;
          editingEntry.value.authorType = undefined;
          editingEntry.value.username = props.settings.username;
        } else if (!isSvuRole) {
          // FA/CA/Office user → their name replaces the author, switch to user icon
          editingEntry.value.author = userName;
          editingEntry.value.authorType = 'user';
          editingEntry.value.username = props.settings.username;
        }
        editingEntry.value.images = formImages.value.length ? [...formImages.value] : undefined;
        emit('entry-updated');
      } else if (newEntryText.value.trim()) {
        // New entry
        const section = props.section;
        let time;
        if (section && section.entries.length > 0) {
          const latest = section.entries[section.entries.length - 1].time;
          const [h, m] = latest.split(':').map(Number);
          const total = h * 60 + m + 5;
          time = pad2(Math.floor(total / 60) % 24) + ':' + pad2(total % 60);
        } else {
          const now = new Date();
          time = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
        }

        SHIFT_DIARY_DATA.push({
          date: section ? section.dateKey : new Date().toISOString().slice(0, 10),
          shift: section ? section.shift : 'Day',
          time: time,
          type: 'diary',
          text: newEntryText.value.trim(),
          author: isSvuRole ? (selectedOperator.value || null) : userName,
          authorType: isSvuRole ? undefined : 'user',
          username: props.settings.username,
          images: formImages.value.length ? [...formImages.value] : undefined,
        });
        emit('entry-added');
      }
      closeModal();
      scrollToBottom();
    }

    function triggerFileInput() {
      if (fileInput.value) fileInput.value.click();
    }

    function onFilesSelected(e) {
      const files = e.target.files;
      if (!files) return;
      for (let i = 0; i < files.length; i++) {
        formImages.value.push({
          name: files[i].name,
          url: URL.createObjectURL(files[i]),
        });
      }
      e.target.value = '';
    }

    function removeFormImage(index) {
      formImages.value.splice(index, 1);
    }

    function openImageOverlay(img) {
      overlayImage.value = img;
    }

    // Scroll to bottom when drawer opens
    watch(() => props.open, (val) => {
      if (val) scrollToBottom();
    });

    // The edit form is tied to a position in the list: close it when logs are shown or hidden
    watch(() => props.settings.showLogs, () => closeModal());

    // Close form and scroll when section changes
    watch(() => props.section, () => {
      closeModal();
      nextTick(() => scrollToBottom());
    });

    return {
      scrollContainer, modalTextarea, modalOpen, newEntryText,
      editingEntry, editingIndex, selectedOperator, operatorDropdownOpen, operatorError, operators,
      operatorLocked, showOperatorSelect, isSVU, operatorSearch, filteredOperators,
      diaryEntries, visibleEntries, logTargetExists, openLogTarget, formatEntryDate, onAddEntry, editEntry,
      closeModal, deleteEntry, saveEntry,
      canAdd, canEditEntry, canDeleteEntry,
      formImages, overlayImage, fileInput,
      triggerFileInput, onFilesSelected, removeFormImage, openImageOverlay,
    };
  }
};
