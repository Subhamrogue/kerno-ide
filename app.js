(() => {
  'use strict';

  const STORAGE_KEY = 'Kerno_state_v3';

  const LANG_META = {
    java: { label: 'Java', ext: '.java', badge: 'J', monaco: 'java', entry: 'Main.java' },
    python: { label: 'Python 3', ext: '.py', badge: 'Py', monaco: 'python', entry: 'main.py' },
    cpp: { label: 'C++17', ext: '.cpp', badge: 'C+', monaco: 'cpp', entry: 'main.cpp' },
    c: { label: 'C17', ext: '.c', badge: 'C', monaco: 'c', entry: 'main.c' },
    javascript: { label: 'Node.js', ext: '.js', badge: 'JS', monaco: 'javascript', entry: 'main.js' },
  };

  const TEMPLATES_BY_LANG = {
    java: {
      'Hello World': {
        entry: 'Main.java',
        stdin: 'Subham',
        files: {
          'Main.java': `import java.util.Arrays;
import java.util.Scanner;

// Welcome to Kerno — Full Java + Multi-Language IDE
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.hasNextLine() ? sc.nextLine().trim() : "World";
        if (name.isEmpty()) name = "World";

        int[] nums = {42, 7, 19, 3, 88, 15};
        Arrays.sort(nums);
        int sum = Arrays.stream(nums).sum();

        System.out.println("Hello, " + name + "!");
        System.out.println("Sorted: " + Arrays.toString(nums));
        System.out.println("Sum:    " + sum);
    }
}
`,
        },
      },
      'Scanner Live': {
        entry: 'Main.java',
        stdin: 'Subham\n21',
        files: {
          'Main.java': `import java.util.Scanner;

// Try this in the "Live" tab for real-time interactive typing!
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter your name: ");
        String name = sc.nextLine();
        System.out.print("Enter your age: ");
        int age = Integer.parseInt(sc.nextLine().trim());
        System.out.println("Hi " + name + ", next year you will be " + (age + 1) + "!");
    }
}
`,
        },
      },
      'JUnit 5 Test': {
        entry: 'MathTest.java',
        stdin: '',
        files: {
          'MathUtils.java': `public class MathUtils {
    public static int add(int a, int b) {
        return a + b;
    }
    public static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
}
`,
          'MathTest.java': `import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

// Click "Tests" tab -> "Run JUnit 5"
public class MathTest {
    @Test
    void addsNumbers() {
        assertEquals(7, MathUtils.add(3, 4));
    }
    @Test
    void checksPrime() {
        assertTrue(MathUtils.isPrime(17));
        assertFalse(MathUtils.isPrime(15));
    }
}
`,
        },
      },
      'Gson JSON': {
        entry: 'Main.java',
        stdin: '',
        files: {
          'Main.java': `import com.google.gson.Gson;
import java.util.Map;

// Uses pre-installed Gson JAR on Google Colab v3!
public class Main {
    public static void main(String[] args) {
        Gson gson = new Gson();
        String json = gson.toJson(Map.of("ide", "Kerno", "status", "live", "heapGB", 6));
        System.out.println(json);
    }
}
`,
        },
      },
      'DSA Sum': {
        entry: 'Main.java',
        stdin: '5',
        files: {
          'Main.java': `import java.util.Scanner;

// Great for testing batch DSA cases in the "Tests" tab!
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        System.out.println(n * (n + 1) / 2);
    }
}
`,
        },
      },
      'OOP Classes': {
        entry: 'Main.java',
        stdin: '',
        files: {
          'Main.java': `public class Main {
    public static void main(String[] args) {
        System.out.println(new Student("Aarav", 95));
        System.out.println(new Student("Diya", 98));
    }
}
`,
          'Student.java': `public record Student(String name, int score) {
    public String grade() { return score >= 90 ? "A+" : "A"; }
    @Override public String toString() { return name + " -> " + score + "% (" + grade() + ")"; }
}
`,
        },
      },
    },
    python: {
      'Hello Python': {
        entry: 'main.py',
        stdin: 'Subham',
        files: { 'main.py': `name = input("Enter name: ").strip() or "World"\nprint(f"Hello, {name} from Python 3!")\nnums = sorted([42, 7, 19, 3, 88])\nprint("Sorted:", nums, "Sum:", sum(nums))\n` },
      },
    },
    cpp: {
      'Hello C++17': {
        entry: 'main.cpp',
        stdin: 'Subham',
        files: { 'main.cpp': `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    string name;\n    getline(cin, name);\n    if (name.empty()) name = "World";\n    vector<int> v = {42, 7, 19, 3, 88};\n    sort(v.begin(), v.end());\n    cout << "Hello, " << name << " from C++17!\\nSorted: ";\n    for (int x : v) cout << x << " ";\n    cout << "\\n";\n    return 0;\n}\n` },
      },
    },
    c: {
      'Hello C17': {
        entry: 'main.c',
        stdin: 'Subham',
        files: { 'main.c': `#include <stdio.h>\n\nint main(void) {\n    char name[64] = "World";\n    scanf("%63s", name);\n    printf("Hello, %s from C17!\\n", name);\n    return 0;\n}\n` },
      },
    },
    javascript: {
      'Hello Node.js': {
        entry: 'main.js',
        stdin: 'Subham',
        files: { 'main.js': `const fs = require('fs');\nconst name = fs.readFileSync(0, 'utf8').trim() || 'World';\nconst nums = [42, 7, 19, 3, 88].sort((a, b) => a - b);\nconsole.log(\`Hello, \${name} from Node.js!\`);\nconsole.log('Sorted:', nums);\n` },
      },
    },
  };

  function isLocalPage() {
    return (location.protocol === 'http:' || location.protocol === 'https:') &&
      (location.hostname === '127.0.0.1' || location.hostname === 'localhost');
  }

  function isLocalUrl(url) {
    return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(String(url || '').trim());
  }

  function defaultApiUrl() {
    return isLocalPage() ? location.origin : '';
  }

  function endpointLabel(url, online) {
    if (!url) return 'No Backend';
    if (!online) return isColabUrl(url) ? 'Colab Offline' : 'Offline';
    if (isColabUrl(url)) return 'Colab CPU';
    if (isLocalUrl(url)) return 'Local Runtime';
    try { return new URL(url).hostname; } catch (_) { return 'Connected'; }
  }

  function decodeShareHash() {
    try {
      const m = location.hash.match(/#share=([^&]+)/);
      if (!m) return null;
      const b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      const data = JSON.parse(json);
      if (data && data.files && Object.keys(data.files).length) return data;
    } catch (_) {}
    return null;
  }

  function encodeShareHash(payload) {
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return '#share=' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function loadState() {
    const base = {
      language: 'java',
      files: { ...TEMPLATES_BY_LANG.java['Hello World'].files },
      activeFile: 'Main.java',
      stdin: 'Subham',
      apiUrl: defaultApiUrl(),
      apiToken: '',
      timeoutSec: 30,
      theme: 'dark',
      fontSize: 13.5,
      wordWrap: false,
      minimap: false,
      sidebarWidth: 224,
      consoleWidth: 440,
      sidebarOpen: true,
      panelOpen: true,
      panelDock: 'bottom',
      panelHeight: 255,
      aiKey: '',
      aiModel: 'openai/gpt-4o-mini',
      snapshots: [],
      cases: [
        { id: '1', stdin: '5', expected: '15', result: null },
        { id: '2', stdin: '10', expected: '55', result: null },
      ],
      history: [],
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('Kerno_state_v1');
      if (raw) {
        const p = JSON.parse(raw);
        if (p && p.files && Object.keys(p.files).length) {
          const savedUrl = typeof p.apiUrl === 'string' ? p.apiUrl.trim() : '';
          const cleanSavedUrl = (!isLocalPage() && isLocalUrl(savedUrl)) ? '' : savedUrl;
          Object.assign(base, {
            language: LANG_META[p.language] ? p.language : 'java',
            files: p.files,
            activeFile: p.activeFile && p.files[p.activeFile] ? p.activeFile : Object.keys(p.files)[0],
            stdin: typeof p.stdin === 'string' ? p.stdin : base.stdin,
            apiUrl: cleanSavedUrl || base.apiUrl,
            apiToken: p.apiToken || '',
            timeoutSec: Number(p.timeoutSec) || 30,
            theme: p.theme || 'dark',
            fontSize: Number(p.fontSize) || 13.5,
            wordWrap: !!p.wordWrap,
            minimap: !!p.minimap,
            sidebarWidth: Number(p.sidebarWidth) || 224,
            consoleWidth: Number(p.consoleWidth) || 440,
            sidebarOpen: typeof p.sidebarOpen === 'boolean' ? p.sidebarOpen : true,
            panelOpen: typeof p.panelOpen === 'boolean' ? p.panelOpen : true,
            panelDock: p.panelDock === 'right' ? 'right' : 'bottom',
            panelHeight: Number(p.panelHeight) || 255,
            aiKey: p.aiKey || '',
            aiModel: p.aiModel || 'openai/gpt-4o-mini',
            snapshots: Array.isArray(p.snapshots) ? p.snapshots.slice(0, 15) : [],
            cases: Array.isArray(p.cases) && p.cases.length ? p.cases : base.cases,
            history: Array.isArray(p.history) ? p.history.slice(0, 25) : [],
          });
        }
      }
    } catch (_) {}

    const shared = decodeShareHash();
    if (shared) {
      base.language = LANG_META[shared.language] ? shared.language : 'java';
      base.files = shared.files;
      base.activeFile = shared.activeFile && shared.files[shared.activeFile] ? shared.activeFile : Object.keys(shared.files)[0];
      if (typeof shared.stdin === 'string') base.stdin = shared.stdin;
    }
    return base;
  }

  const state = loadState();
  let editor = null;
  let editor2 = null;
  let splitOpen = false;
  let secondaryFile = null;
  let paletteIdx = 0;
  let paletteFiltered = [];
  let cachedLibs = [];
  let useFallback = false;
  let fallbackEl = null;
  let models = {};
  let consoleTab = 'output';
  let lastResult = null;
  let junitResult = null;
  let errorFiles = new Set();
  let explainCache = {};
  let activeAbort = null;
  let liveWs = null;
  let liveLog = [];
  let liveRunning = false;
  let panelMaximized = false;

  const $ = (id) => document.getElementById(id);
  const el = {
    langSelect: $('lang-select'),
    crumbFile: $('crumb-file'),
    jdkBadge: $('jdk-badge'),
    statusPill: $('status-pill'),
    statusPillText: $('status-pill-text'),
    btnRun: $('btn-run'),
    btnRunLabel: $('btn-run-label'),
    btnStop: $('btn-stop'),
    btnShareLink: $('btn-share-link'),
    btnExportZip: $('btn-export-zip'),
    btnNewFile: $('btn-new-file'),
    fileImportInput: $('file-import-input'),
    btnFormat: $('btn-format'),
    btnDownload: $('btn-download'),
    btnCopyInline: $('btn-copy-inline'),
    btnReset: $('btn-reset'),
    btnClearOut: $('btn-clear-out'),
    sidebar: $('sidebar'),
    mainStack: $('main-stack'),
    resizerLeft: $('resizer-left'),
    resizerPanel: $('resizer-panel'),
    btnToggleSidebar: $('btn-toggle-sidebar'),
    btnTogglePanel: $('btn-toggle-panel'),
    btnDockPanel: $('btn-dock-panel'),
    btnMaxPanel: $('btn-max-panel'),
    btnClosePanel: $('btn-close-panel'),
    railFiles: $('rail-files'),
    consolePanel: $('console-panel'),
    fileList: $('file-list'),
    templateGrid: $('template-grid'),
    tabsLeft: $('tabs-left'),
    editorHost: $('editor-host'),
    monacoContainer: $('monaco-container'),
    dropOverlay: $('drop-overlay'),
    runSummary: $('run-summary'),
    runSummaryText: $('run-summary-text'),
    runSummaryMetrics: $('run-summary-metrics'),
    consoleContent: $('console-content'),
    stdinSection: $('stdin-section'),
    stdinInput: $('stdin-input'),
    tabProblems: $('tab-problems'),
    sbStatus: $('sb-status'),
    sbHeap: $('sb-heap'),
    sbLibs: $('sb-libs'),
    sbCursor: $('sb-cursor'),
    sbEndpoint: $('sb-endpoint'),
    runtimeCard: $('runtime-card'),
    runtimeLabel: $('runtime-label'),
    runtimeDot: $('runtime-dot'),
    runtimeSpecs: $('runtime-specs'),
    runtimeBar: $('runtime-bar'),
    runtimeRam: $('runtime-ram'),
    runtimePing: $('runtime-ping'),
    modal: $('colab-modal'),
    modalClose: $('modal-close'),
    modalCancel: $('btn-modal-cancel'),
    modalSave: $('btn-modal-save'),
    btnUseLocal: $('btn-use-local'),
    btnTestPing: $('btn-test-ping'),
    btnToggleToken: $('btn-toggle-token'),
    inputApiUrl: $('input-api-url'),
    inputApiToken: $('input-api-token'),
    selectTimeout: $('select-timeout'),
    guardMaxHeap: $('guard-max-heap'),
    modalHealthBox: $('modal-health-box'),
    modalHealthDot: $('modal-health-dot'),
    modalHealthTitle: $('modal-health-title'),
    modalHealthSub: $('modal-health-sub'),
    modalHealthPing: $('modal-health-ping'),
    settingsModal: $('settings-modal'),
    settingsClose: $('settings-close'),
    settingsDone: $('settings-done'),
    fontSlider: $('setting-font-size'),
    fontVal: $('setting-font-val'),
    wrapChk: $('setting-word-wrap'),
    minimapChk: $('setting-minimap'),
    aiKeyInput: $('setting-ai-key'),
    aiModelInput: $('setting-ai-model'),
    btnSplitEditor: $('btn-split-editor'),
    secondaryPane: $('secondary-pane'),
    secondarySelect: $('secondary-file-select'),
    btnCloseSplit: $('btn-close-split'),
    paletteModal: $('palette-modal'),
    paletteInput: $('palette-input'),
    paletteList: $('palette-list'),
    searchModal: $('search-modal'),
    searchInput: $('search-input'),
    searchResults: $('search-results'),
    snapshotsModal: $('snapshots-modal'),
    snapshotsList: $('snapshots-list'),
    jarsModal: $('jars-modal'),
    jarsList: $('jars-list'),
    jarCoordInput: $('jar-coord-input'),
    jarStatusMsg: $('jar-status-msg'),
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        language: state.language,
        files: state.files,
        activeFile: state.activeFile,
        stdin: state.stdin,
        apiUrl: state.apiUrl,
        apiToken: state.apiToken,
        timeoutSec: state.timeoutSec,
        theme: state.theme,
        fontSize: state.fontSize,
        wordWrap: state.wordWrap,
        minimap: state.minimap,
        sidebarWidth: state.sidebarWidth,
        consoleWidth: state.consoleWidth,
        sidebarOpen: state.sidebarOpen,
        panelOpen: state.panelOpen,
        panelDock: state.panelDock,
        panelHeight: state.panelHeight,
        aiKey: state.aiKey,
        aiModel: state.aiModel,
        snapshots: state.snapshots.slice(0, 15),
        cases: state.cases.map((c) => ({ id: c.id, stdin: c.stdin, expected: c.expected })),
        history: state.history.slice(0, 25),
      }));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function normalizeUrl(url) {
    let clean = String(url || '').trim().replace(/\/+$/, '');
    if (clean && !/^https?:\/\//i.test(clean)) {
      clean = (clean.startsWith('127.') || clean.startsWith('localhost')) ? `http://${clean}` : `https://${clean}`;
    }
    return clean;
  }

  function isColabUrl(url) {
    return /trycloudflare\.com|ngrok|colab/i.test(url);
  }

  function authHeaders(extra = {}, url = state.apiUrl) {
    const h = { ...extra };
    if (state.apiToken) h['X-API-Token'] = state.apiToken;
    if (/ngrok/i.test(url)) h['ngrok-skip-browser-warning'] = 'true';
    return h;
  }

  function stripJvmNoise(s) {
    return (s || '')
      .split(/\r?\n/)
      .filter((ln) => !/\[warning\]\[os,container\]|Cgroup (memory|cpu) controller path/i.test(ln))
      .join('\n')
      .replace(/^\n+|\n+$/g, '');
  }

  function fileBadgeFor(name) {
    if (name.endsWith('.py')) return 'Py';
    if (name.endsWith('.cpp') || name.endsWith('.cc')) return 'C+';
    if (name.endsWith('.c') || name.endsWith('.h')) return 'C';
    if (name.endsWith('.js')) return 'JS';
    if (name.endsWith('.txt')) return 'T';
    return 'J';
  }

  function monacoLangFor(name) {
    if (name.endsWith('.py')) return 'python';
    if (name.endsWith('.cpp') || name.endsWith('.cc')) return 'cpp';
    if (name.endsWith('.c') || name.endsWith('.h')) return 'c';
    if (name.endsWith('.js')) return 'javascript';
    if (name.endsWith('.txt')) return 'plaintext';
    return 'java';
  }

  function applyTheme(name) {
    state.theme = name;
    document.documentElement.setAttribute('data-theme', name);
    document.querySelectorAll('.theme-chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeChoice === name);
    });
    if (!useFallback && window.monaco) {
      window.monaco.editor.setTheme(`jf-${name}`);
    }
    saveState();
  }

  function applyEditorOptions() {
    el.fontSlider.value = String(state.fontSize);
    el.fontVal.textContent = `${state.fontSize}px`;
    el.wrapChk.checked = state.wordWrap;
    el.minimapChk.checked = state.minimap;
    if (editor) {
      editor.updateOptions({
        fontSize: state.fontSize,
        wordWrap: state.wordWrap ? 'on' : 'off',
        minimap: { enabled: state.minimap },
      });
    }
    if (editor2) {
      editor2.updateOptions({
        fontSize: state.fontSize,
        wordWrap: state.wordWrap ? 'on' : 'off',
      });
    }
    if (fallbackEl) {
      fallbackEl.style.fontSize = `${state.fontSize}px`;
    }
  }

  // ===== RENDERING =====
  function renderFileList() {
    el.fileList.innerHTML = '';
    const names = Object.keys(state.files);
    for (const name of names) {
      const row = document.createElement('div');
      row.className = 'file-row' + (name === state.activeFile ? ' active' : '');
      row.innerHTML = `
        <div class="file-row-left">
          <span class="file-badge">${fileBadgeFor(name)}</span>
          <span class="file-row-name" title="Double-click to rename">${escapeHtml(name)}</span>
        </div>
        <div class="file-actions">
          <button class="file-act btn-ren" title="Rename">✎</button>
          <button class="file-act btn-dup" title="Duplicate">⧉</button>
          ${names.length > 1 ? '<button class="file-del" title="Delete">×</button>' : ''}
        </div>
      `;
      row.querySelector('.file-row-name').addEventListener('dblclick', (e) => { e.stopPropagation(); renameFile(name); });
      row.querySelector('.btn-ren').addEventListener('click', (e) => { e.stopPropagation(); renameFile(name); });
      row.querySelector('.btn-dup').addEventListener('click', (e) => { e.stopPropagation(); duplicateFile(name); });
      row.addEventListener('click', (e) => {
        if (e.target.classList.contains('file-del')) {
          e.stopPropagation();
          deleteFile(name);
          return;
        }
        if (e.target.classList.contains('file-act')) return;
        switchFile(name);
      });
      el.fileList.appendChild(row);
    }
    syncSecondarySelect();
  }

  function deleteFile(name) {
    const names = Object.keys(state.files);
    if (names.length <= 1) return;
    delete state.files[name];
    if (models[name]) { models[name].dispose(); delete models[name]; }
    if (state.activeFile === name) state.activeFile = Object.keys(state.files)[0];
    if (secondaryFile === name) secondaryFile = Object.keys(state.files)[0];
    syncEditorToActiveFile();
    saveState();
    renderFileList();
    renderTabs();
  }

  function renameFile(oldName) {
    const raw = prompt(`Rename ${oldName} to:`, oldName);
    if (!raw) return;
    const next = raw.trim().replace(/[^a-zA-Z0-9_.\-]/g, '');
    if (!next || next === oldName || state.files[next]) return;
    persistActiveEditorBuffer();
    const updated = {};
    for (const [k, v] of Object.entries(state.files)) {
      updated[k === oldName ? next : k] = v;
    }
    state.files = updated;
    if (models[oldName]) { models[oldName].dispose(); delete models[oldName]; }
    if (state.activeFile === oldName) state.activeFile = next;
    if (secondaryFile === oldName) secondaryFile = next;
    syncEditorToActiveFile();
    saveState();
    renderFileList();
    renderTabs();
  }

  function duplicateFile(name) {
    const dot = name.lastIndexOf('.');
    const base = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : '';
    let idx = 2;
    let copyName = `${base}_${idx}${ext}`;
    while (state.files[copyName]) { idx++; copyName = `${base}_${idx}${ext}`; }
    state.files[copyName] = state.files[name];
    switchFile(copyName);
    renderFileList();
    renderTabs();
  }

  function renderTabs() {
    el.tabsLeft.innerHTML = '';
    el.crumbFile.textContent = state.activeFile;
    el.btnDownload.textContent = LANG_META[state.language]?.ext || '.txt';
    const names = Object.keys(state.files);
    for (const name of names) {
      const btn = document.createElement('button');
      btn.className = 'editor-tab' + (name === state.activeFile ? ' active' : '') + (errorFiles.has(name) ? ' has-error' : '');
      btn.innerHTML = `<span class="tab-j">${fileBadgeFor(name)}</span><span>${escapeHtml(name)}</span>${names.length > 1 ? '<span class="tab-close" title="Close tab">×</span>' : ''}`;
      const closeBtn = btn.querySelector('.tab-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => { e.stopPropagation(); deleteFile(name); });
      }
      btn.addEventListener('click', () => switchFile(name));
      el.tabsLeft.appendChild(btn);
    }
  }

  function renderTemplates() {
    el.templateGrid.innerHTML = '';
    const map = TEMPLATES_BY_LANG[state.language] || TEMPLATES_BY_LANG.java;
    for (const label of Object.keys(map)) {
      const chip = document.createElement('button');
      chip.className = 'tpl-chip';
      chip.textContent = label;
      chip.addEventListener('click', () => loadTemplate(map[label]));
      el.templateGrid.appendChild(chip);
    }
  }

  function loadTemplate(tpl) {
    for (const k of Object.keys(models)) { models[k].dispose(); delete models[k]; }
    state.files = { ...tpl.files };
    state.activeFile = tpl.entry;
    state.stdin = tpl.stdin;
    el.stdinInput.value = state.stdin;
    errorFiles.clear();
    explainCache = {};
    syncEditorToActiveFile();
    saveState();
    renderFileList();
    renderTabs();
  }

  function persistActiveEditorBuffer() {
    if (useFallback && fallbackEl) state.files[state.activeFile] = fallbackEl.value;
    else if (editor && editor.getModel()) state.files[state.activeFile] = editor.getValue();
  }

  function switchFile(name) {
    if (!state.files[name]) return;
    persistActiveEditorBuffer();
    state.activeFile = name;
    syncEditorToActiveFile();
    renderFileList();
    renderTabs();
    saveState();
  }

  function syncEditorToActiveFile() {
    const content = state.files[state.activeFile] || '';
    if (useFallback && fallbackEl) { fallbackEl.value = content; return; }
    if (!editor || !window.monaco) return;
    if (!models[state.activeFile]) {
      models[state.activeFile] = window.monaco.editor.createModel(content, monacoLangFor(state.activeFile));
      models[state.activeFile].onDidChangeContent(() => {
        state.files[state.activeFile] = models[state.activeFile].getValue();
        saveState();
      });
    } else if (models[state.activeFile].getValue() !== content) {
      models[state.activeFile].setValue(content);
    }
    editor.setModel(models[state.activeFile]);
  }

  function initFallbackEditor() {
    useFallback = true;
    el.monacoContainer.innerHTML = '';
    fallbackEl = document.createElement('textarea');
    fallbackEl.className = 'fallback-editor';
    fallbackEl.spellcheck = false;
    fallbackEl.value = state.files[state.activeFile] || '';
    fallbackEl.addEventListener('input', () => {
      state.files[state.activeFile] = fallbackEl.value;
      saveState();
    });
    fallbackEl.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = fallbackEl.selectionStart, end = fallbackEl.selectionEnd;
        fallbackEl.value = fallbackEl.value.slice(0, s) + '    ' + fallbackEl.value.slice(end);
        fallbackEl.selectionStart = fallbackEl.selectionEnd = s + 4;
        state.files[state.activeFile] = fallbackEl.value;
        saveState();
      }
    });
    el.monacoContainer.appendChild(fallbackEl);
    applyEditorOptions();
  }

  function defineMonacoThemes() {
    const m = window.monaco;
    m.editor.defineTheme('jf-dark', {
      base: 'vs-dark', inherit: true,
      rules: [
        { token: 'keyword', foreground: 'C084FC' },
        { token: 'type', foreground: '38BDF8' },
        { token: 'string', foreground: '86EFAC' },
        { token: 'number', foreground: 'FDBA74' },
        { token: 'comment', foreground: '5C677D', fontStyle: 'italic' },
      ],
      colors: { 'editor.background': '#0D0F14', 'editor.lineHighlightBackground': '#1A1F2D', 'editorLineNumber.foreground': '#444C62', 'editorCursor.foreground': '#F97316', 'editorGutter.background': '#0D0F14' },
    });
    m.editor.defineTheme('jf-dracula', {
      base: 'vs-dark', inherit: true,
      rules: [
        { token: 'keyword', foreground: 'FF79C6' },
        { token: 'type', foreground: '8BE9FD' },
        { token: 'string', foreground: 'F1FA8C' },
        { token: 'number', foreground: 'BD93F9' },
        { token: 'comment', foreground: '6272A4', fontStyle: 'italic' },
      ],
      colors: { 'editor.background': '#21222C', 'editor.lineHighlightBackground': '#2B2D3A', 'editorCursor.foreground': '#FFB86C', 'editorGutter.background': '#21222C' },
    });
    m.editor.defineTheme('jf-tokyo', {
      base: 'vs-dark', inherit: true,
      rules: [
        { token: 'keyword', foreground: 'BB9AF7' },
        { token: 'type', foreground: '7DCFFF' },
        { token: 'string', foreground: '9ECE6A' },
        { token: 'number', foreground: 'FF9E64' },
        { token: 'comment', foreground: '565F89', fontStyle: 'italic' },
      ],
      colors: { 'editor.background': '#16161E', 'editor.lineHighlightBackground': '#1F2335', 'editorCursor.foreground': '#7AA2F7', 'editorGutter.background': '#16161E' },
    });
    m.editor.defineTheme('jf-light', {
      base: 'vs', inherit: true,
      rules: [],
      colors: { 'editor.background': '#FFFFFF', 'editor.lineHighlightBackground': '#F1F5F9', 'editorCursor.foreground': '#EA580C', 'editorGutter.background': '#FFFFFF' },
    });
  }

  function registerJavaSnippets() {
    if (!window.monaco) return;
    window.monaco.languages.registerCompletionItemProvider('java', {
      provideCompletionItems: (model, position) => {
        const word = model.getWordUntilPosition(position);
        const range = {
          startLineNumber: position.lineNumber, endLineNumber: position.lineNumber,
          startColumn: word.startColumn, endColumn: word.endColumn,
        };
        const mk = (label, insertText, detail) => ({
          label,
          kind: window.monaco.languages.CompletionItemKind.Snippet,
          insertText,
          insertTextRules: window.monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail,
          range,
        });
        return {
          suggestions: [
            mk('sout', 'System.out.println(${1});', 'Print line'),
            mk('souf', 'System.out.printf("${1:%s}%n", ${2});', 'Formatted print'),
            mk('psvm', 'public static void main(String[] args) {\n\t${1}\n}', 'Main method'),
            mk('fori', 'for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n\t${3}\n}', 'Indexed for loop'),
            mk('foreach', 'for (${1:var} ${2:item} : ${3:collection}) {\n\t${4}\n}', 'Enhanced for loop'),
            mk('sc', 'Scanner sc = new Scanner(System.in);', 'Scanner stdin'),
            mk('tryc', 'try {\n\t${1}\n} catch (${2:Exception} e) {\n\te.printStackTrace();\n}', 'Try-catch block'),
            mk('record', 'public record ${1:Name}(${2:String field}) {}', 'Java record'),
            mk('test', '@Test\nvoid ${1:testName}() {\n\tassertEquals(${2:expected}, ${3:actual});\n}', 'JUnit 5 @Test'),
          ],
        };
      },
    });
  }

  function initMonaco() {
    if (typeof window.require !== 'function') { initFallbackEditor(); return; }
    try {
      window.require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs' } });
      window.require(['vs/editor/editor.main'], () => {
        defineMonacoThemes();
        registerJavaSnippets();
        editor = window.monaco.editor.create(el.monacoContainer, {
          value: state.files[state.activeFile] || '',
          language: monacoLangFor(state.activeFile),
          theme: `jf-${state.theme}`,
          fontFamily: "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace",
          fontSize: state.fontSize,
          lineHeight: 22,
          minimap: { enabled: state.minimap },
          wordWrap: state.wordWrap ? 'on' : 'off',
          automaticLayout: true,
          scrollBeyondLastLine: false,
          padding: { top: 14, bottom: 14 },
          tabSize: 4,
          cursorBlinking: 'smooth',
        });
        syncEditorToActiveFile();
        editor.onDidChangeCursorPosition((e) => {
          el.sbCursor.textContent = `Ln ${e.position.lineNumber}, Col ${e.position.column}`;
        });
        editor.addCommand(window.monaco.KeyMod.CtrlCmd | window.monaco.KeyCode.Enter, () => runCode());
        editor.addCommand(window.monaco.KeyMod.Shift | window.monaco.KeyMod.Alt | window.monaco.KeyCode.KeyF, () => formatActiveFile());
        editor.addCommand(window.monaco.KeyMod.CtrlCmd | window.monaco.KeyMod.Shift | window.monaco.KeyCode.KeyP, () => openPalette());
        editor.addCommand(window.monaco.KeyMod.CtrlCmd | window.monaco.KeyMod.Shift | window.monaco.KeyCode.KeyF, () => openSearch());
      }, () => initFallbackEditor());
    } catch (_) { initFallbackEditor(); }
  }

  // ===== SPLIT EDITOR =====
  function syncSecondarySelect() {
    if (!el.secondarySelect) return;
    const names = Object.keys(state.files);
    if (!secondaryFile || !state.files[secondaryFile]) {
      secondaryFile = names.find((n) => n !== state.activeFile) || names[0];
    }
    el.secondarySelect.innerHTML = names.map((n) => `<option value="${escapeHtml(n)}" ${n === secondaryFile ? 'selected' : ''}>${escapeHtml(n)}</option>`).join('');
  }

  function ensureModel(name) {
    if (!models[name] && window.monaco) {
      models[name] = window.monaco.editor.createModel(state.files[name] || '', monacoLangFor(name));
      models[name].onDidChangeContent(() => {
        state.files[name] = models[name].getValue();
        saveState();
      });
    }
    return models[name];
  }

  function toggleSplitEditor(force) {
    if (useFallback || !window.monaco) return;
    splitOpen = typeof force === 'boolean' ? force : !splitOpen;
    el.secondaryPane.classList.toggle('hidden', !splitOpen);
    if (splitOpen) {
      syncSecondarySelect();
      if (!editor2) {
        editor2 = window.monaco.editor.create($('monaco-container-2'), {
          model: ensureModel(secondaryFile),
          theme: `jf-${state.theme}`,
          fontFamily: "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace",
          fontSize: state.fontSize,
          lineHeight: 22,
          minimap: { enabled: false },
          wordWrap: state.wordWrap ? 'on' : 'off',
          automaticLayout: true,
          scrollBeyondLastLine: false,
          padding: { top: 10, bottom: 10 },
          tabSize: 4,
        });
      } else {
        editor2.setModel(ensureModel(secondaryFile));
      }
    }
    setTimeout(() => { editor?.layout(); editor2?.layout(); }, 30);
  }

  function jumpToLocation(file, line, col) {
    if (file && state.files[file] && file !== state.activeFile) switchFile(file);
    if (!useFallback && editor && line > 0) {
      editor.focus();
      editor.revealLineInCenter(line);
      editor.setPosition({ lineNumber: line, column: Math.max(1, col || 1) });
    }
  }

  function clearMarkers() {
    errorFiles.clear();
    if (!useFallback && window.monaco) {
      for (const n of Object.keys(models)) window.monaco.editor.setModelMarkers(models[n], 'jf', []);
    }
    renderTabs();
  }

  function applyMarkers(diagnostics) {
    clearMarkers();
    if (!diagnostics || !diagnostics.length) return;
    const byFile = {};
    for (const d of diagnostics) {
      errorFiles.add(d.file);
      if (!byFile[d.file]) byFile[d.file] = [];
      byFile[d.file].push({
        startLineNumber: d.line, startColumn: Math.max(1, d.column || 1),
        endLineNumber: d.line, endColumn: Math.max(2, (d.column || 1) + 6),
        message: d.message, severity: 8,
      });
    }
    if (!useFallback && window.monaco) {
      for (const [f, m] of Object.entries(byFile)) {
        if (models[f]) window.monaco.editor.setModelMarkers(models[f], 'jf', m);
      }
    }
    renderTabs();
  }

  // ===== BACKEND PING =====
  async function pingBackend(url, token) {
    const clean = normalizeUrl(url);
    if (!clean) throw new Error('Enter a backend URL');
    const headers = {};
    if (token) headers['X-API-Token'] = token;
    if (/ngrok/i.test(clean)) headers['ngrok-skip-browser-warning'] = 'true';
    const t0 = performance.now();
    const res = await fetch(`${clean}/health`, { headers, mode: 'cors' });
    const ms = Math.round(performance.now() - t0);
    if (res.status === 401) throw new Error('HTTP 401 — Wrong or missing Session API Token.');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { data: await res.json(), ms };
  }

  async function checkActiveRuntime() {
    el.statusPill.className = 'status-pill checking';
    el.statusPillText.textContent = 'Checking…';
    el.sbEndpoint.textContent = endpointLabel(state.apiUrl, false);
    el.sbEndpoint.title = isLocalUrl(state.apiUrl) ? 'Local Runtime' : (state.apiUrl || 'Click status pill to connect a backend');
    if (!state.apiUrl) {
      el.statusPill.className = 'status-pill offline';
      el.statusPillText.textContent = 'Connect Runtime';
      el.runtimeLabel.textContent = 'BACKEND NOT SET';
      el.runtimeDot.style.color = '#f43f5e';
      el.runtimeSpecs.textContent = 'Click to connect Colab CPU';
      el.runtimeBar.style.width = '0%';
      el.runtimeRam.textContent = '—';
      el.runtimePing.textContent = '—';
      el.sbStatus.textContent = '● Offline';
      el.sbStatus.className = 'sb-err';
      el.sbEndpoint.textContent = 'No Backend';
      return;
    }
    try {
      const { data, ms } = await pingBackend(state.apiUrl, state.apiToken);
      const isColab = isColabUrl(state.apiUrl);
      const shortJdk = (data.javaVersion || 'JDK').split(' ').slice(0, 2).join(' ');
      el.statusPill.className = 'status-pill';
      el.statusPillText.textContent = `${isColab ? 'Colab CPU' : 'Local'} · ${ms}ms`;
      el.jdkBadge.textContent = shortJdk;
      el.runtimeLabel.textContent = isColab ? 'COLAB CPU' : 'LOCAL RUNTIME';
      el.runtimeDot.style.color = '#10b981';
      el.runtimeSpecs.textContent = `${data.cpus || 1} vCPU · ${data.ramTotalGb || '?'} GB RAM`;
      el.runtimeBar.style.width = `${Math.min(95, Math.max(8, Math.round(data.ramPercent || 22)))}%`;
      el.runtimeRam.textContent = `RAM ${data.ramUsedGb || '?'} GB`;
      el.runtimePing.textContent = `${ms}ms`;
      el.sbStatus.textContent = `● Ready · ${shortJdk}`;
      el.sbStatus.className = 'sb-ok';
      el.sbHeap.textContent = `Heap ${data.maxHeap || '—'}`;
      cachedLibs = Array.isArray(data.libs) ? data.libs : [];
      el.sbLibs.textContent = `${cachedLibs.length} JARs`;
      el.sbEndpoint.textContent = endpointLabel(state.apiUrl, true);
      if (el.guardMaxHeap && data.maxHeap) el.guardMaxHeap.textContent = data.maxHeap;
    } catch (_) {
      el.statusPill.className = 'status-pill offline';
      el.statusPillText.textContent = 'Offline · Connect';
      el.runtimeLabel.textContent = 'BACKEND OFFLINE';
      el.runtimeDot.style.color = '#f43f5e';
      el.runtimeSpecs.textContent = 'Click to connect Colab or local';
      el.runtimeBar.style.width = '0%';
      el.runtimeRam.textContent = '—';
      el.runtimePing.textContent = 'Offline';
      el.sbStatus.textContent = '● Offline';
      el.sbStatus.className = 'sb-err';
    }
  }

  function detectEntryFile() {
    if (state.language === 'java') {
      const hasMain = /public\s+static\s+void\s+main\s*\(/.test(state.files[state.activeFile] || '');
      if (hasMain) return state.activeFile;
      if (state.files['Main.java']) return 'Main.java';
    }
    return state.activeFile;
  }

  // ===== RUN CODE =====
  async function runCode() {
    persistActiveEditorBuffer();
    const apiUrl = normalizeUrl(state.apiUrl);
    if (!apiUrl) { openModal(); return; }
    if (!state.panelOpen) { state.panelOpen = true; applyLayout(); saveState(); }
    saveSnapshot('Auto (before run)', true);

    if (activeAbort) activeAbort.abort();
    activeAbort = new AbortController();
    el.btnRun.disabled = true;
    el.btnRunLabel.textContent = 'Running…';
    el.btnStop.classList.remove('hidden');
    el.runSummary.className = 'run-summary';
    el.runSummaryText.textContent = `Compiling & running (${LANG_META[state.language]?.label || state.language})…`;
    el.runSummaryMetrics.textContent = '—';

    const entryFile = detectEntryFile();
    try {
      const res = await fetch(`${apiUrl}/run`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }, apiUrl),
        mode: 'cors',
        signal: activeAbort.signal,
        body: JSON.stringify({
          files: state.files, entryFile, language: state.language,
          stdin: el.stdinInput.value, timeoutSec: Number(state.timeoutSec) || 30,
        }),
      });
      if (res.status === 401) throw new Error('Unauthorized (401): check your Session API Token.');
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
      const data = await res.json();
      lastResult = data;
      explainCache = {};
      applyMarkers(data.diagnostics || []);

      const totalMs = (data.compileMs || 0) + (data.runMs || 0);
      const memStr = data.peakMemMb ? ` · Peak ${data.peakMemMb} MB` : '';
      if (data.ok) {
        el.runSummary.className = 'run-summary ok';
        el.runSummaryText.textContent = `Succeeded · Exit ${data.exitCode}`;
        el.runSummaryMetrics.textContent = `${data.runMs}ms run · ${data.compileMs}ms build${memStr}`;
        consoleTab = 'output';
      } else if (data.stage === 'compile') {
        const cnt = (data.diagnostics || []).length || 1;
        el.runSummary.className = 'run-summary err';
        el.runSummaryText.textContent = `Compile failed · ${cnt} error${cnt > 1 ? 's' : ''}`;
        el.runSummaryMetrics.textContent = `${data.compileMs}ms build`;
        consoleTab = (data.diagnostics && data.diagnostics.length) ? 'problems' : 'output';
      } else {
        el.runSummary.className = 'run-summary err';
        el.runSummaryText.textContent = data.stage === 'timeout' ? `Timed out (${state.timeoutSec}s)` : `Runtime error · Exit ${data.exitCode}`;
        el.runSummaryMetrics.textContent = `${totalMs}ms${memStr}`;
        consoleTab = 'output';
      }

      state.history.unshift({
        ok: data.ok, stage: data.stage, lang: state.language, entry: entryFile,
        totalMs, peakMemMb: data.peakMemMb,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      });
      state.history = state.history.slice(0, 25);
      saveState();
      renderConsole();
    } catch (err) {
      if (err.name === 'AbortError') {
        el.runSummary.className = 'run-summary';
        el.runSummaryText.textContent = 'Run cancelled';
        el.runSummaryMetrics.textContent = 'Stopped';
        return;
      }
      lastResult = { ok: false, stage: 'network', stdout: '', stderr: err.message, exitCode: -1, compileMs: 0, runMs: 0, diagnostics: [] };
      el.runSummary.className = 'run-summary err';
      el.runSummaryText.textContent = 'Connection error';
      el.runSummaryMetrics.textContent = 'Offline';
      consoleTab = 'output';
      renderConsole();
    } finally {
      activeAbort = null;
      el.btnRun.disabled = false;
      el.btnRunLabel.textContent = 'Run';
      el.btnStop.classList.add('hidden');
    }
  }

  // ===== FORMAT CODE =====
  async function formatActiveFile() {
    persistActiveEditorBuffer();
    const apiUrl = normalizeUrl(state.apiUrl);
    try {
      const res = await fetch(`${apiUrl}/format`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }, apiUrl),
        body: JSON.stringify({ code: state.files[state.activeFile] || '', language: state.language }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.ok && data.formatted) {
        state.files[state.activeFile] = data.formatted;
        syncEditorToActiveFile();
        saveState();
        el.btnFormat.textContent = 'Formatted!';
        setTimeout(() => (el.btnFormat.textContent = 'Format'), 1000);
      }
    } catch (_) {}
  }

  // ===== LIVE INTERACTIVE WEBSOCKET TERMINAL =====
  function stopLiveTerminal() {
    if (liveWs) {
      try { liveWs.send(JSON.stringify({ type: 'kill' })); liveWs.close(); } catch (_) {}
      liveWs = null;
    }
    liveRunning = false;
  }

  function startLiveTerminal() {
    persistActiveEditorBuffer();
    stopLiveTerminal();
    liveLog = [];
    const base = normalizeUrl(state.apiUrl);
    const wsUrl = base.replace(/^http/i, 'ws') + '/ws/terminal';
    liveRunning = true;
    liveLog.push({ type: 'sys', text: `Connecting to ${wsUrl} …\n` });
    renderConsole();

    try {
      const ws = new WebSocket(wsUrl);
      liveWs = ws;
      ws.onopen = () => {
        ws.send(JSON.stringify({
          token: state.apiToken,
          files: state.files,
          entryFile: detectEntryFile(),
          language: state.language,
        }));
      };
      ws.onmessage = (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'status') liveLog.push({ type: 'sys', text: `[${msg.data}]\n` });
        else if (msg.type === 'stdout') liveLog.push({ type: 'out', text: msg.data });
        else if (msg.type === 'stderr') liveLog.push({ type: 'err', text: msg.data });
        else if (msg.type === 'exit') {
          liveLog.push({ type: 'sys', text: `\n[Exited with code ${msg.code}]\n` });
          liveRunning = false;
          liveWs = null;
        }
        if (consoleTab === 'live') updateLiveScreen();
      };
      ws.onerror = () => {
        liveLog.push({ type: 'err', text: '\nWebSocket error — make sure backend v3 is running (and supports WS /ws/terminal).\n' });
        liveRunning = false;
        if (consoleTab === 'live') updateLiveScreen();
      };
      ws.onclose = () => {
        liveRunning = false;
        liveWs = null;
        if (consoleTab === 'live') updateLiveScreen();
      };
    } catch (e) {
      liveLog.push({ type: 'err', text: String(e) + '\n' });
      liveRunning = false;
      renderConsole();
    }
  }

  function updateLiveScreen() {
    const scr = $('term-screen');
    if (!scr) return;
    scr.innerHTML = liveLog.map((item) => {
      const cls = item.type === 'err' ? 'term-out-err' : (item.type === 'sys' ? 'term-out-sys' : (item.type === 'in' ? 'term-out-in' : ''));
      return `<span class="${cls}">${escapeHtml(item.text)}</span>`;
    }).join('');
    scr.scrollTop = scr.scrollHeight;
  }

  // ===== CONSOLE TABS RENDERER =====
  function renderConsole() {
    document.querySelectorAll('.console-tab').forEach((btn) => {
      const t = btn.dataset.tab;
      btn.className = 'console-tab';
      if (t === consoleTab) {
        if (t === 'problems' && lastResult?.diagnostics?.length) btn.classList.add('error-active');
        else btn.classList.add('active');
      }
    });
    const diagCount = lastResult?.diagnostics?.length || 0;
    el.tabProblems.textContent = `Problems (${diagCount})`;
    el.stdinSection.classList.toggle('hidden', consoleTab === 'live' || consoleTab === 'tests' || consoleTab === 'problems');

    // 1. Live WebSocket Terminal
    if (consoleTab === 'live') {
      el.consoleContent.innerHTML = `
        <div class="term-wrap">
          <div class="term-toolbar">
            <button class="btn-primary" id="btn-live-start">▶ Start Interactive Session</button>
            <button class="btn-stop" id="btn-live-stop">■ Stop</button>
          </div>
          <div class="term-screen" id="term-screen"></div>
          <div class="term-input-row">
            <input class="term-input" id="term-input" placeholder="Type stdin here and press Enter…" />
            <button class="btn-ghost" id="btn-term-send">Send</button>
          </div>
        </div>
      `;
      updateLiveScreen();
      $('btn-live-start').addEventListener('click', startLiveTerminal);
      $('btn-live-stop').addEventListener('click', () => { stopLiveTerminal(); liveLog.push({ type: 'sys', text: '[Stopped]\n' }); updateLiveScreen(); });
      const sendLine = () => {
        const inp = $('term-input');
        if (!inp || !liveWs || liveWs.readyState !== 1) return;
        const val = inp.value + '\n';
        liveWs.send(JSON.stringify({ type: 'stdin', data: val }));
        liveLog.push({ type: 'in', text: val });
        inp.value = '';
        updateLiveScreen();
      };
      $('btn-term-send').addEventListener('click', sendLine);
      $('term-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendLine(); });
      return;
    }

    // 2. Tests Tab (DSA Batch + JUnit 5)
    if (consoleTab === 'tests') {
      const wrap = document.createElement('div');
      wrap.className = 'tests-wrap';
      wrap.innerHTML = `
        <div class="tests-toolbar">
          <button class="btn-primary" id="btn-run-cases">▶ Run All Cases</button>
          <button class="btn-ghost" id="btn-add-case">+ Add Case</button>
          ${state.language === 'java' ? '<button class="btn-explain" id="btn-run-junit">Run JUnit 5 @Test</button>' : ''}
        </div>
      `;
      state.cases.forEach((tc, idx) => {
        const r = tc.result;
        const card = document.createElement('div');
        card.className = 'case-card' + (r ? (r.passed ? ' pass' : ' fail') : '');
        card.innerHTML = `
          <div class="case-hdr">
            <span>Case #${idx + 1}</span>
            <div style="display:flex;gap:6px;align-items:center;">
              ${r ? `<span class="case-badge ${r.passed ? 'pass' : 'fail'}">${r.passed ? 'PASS' : r.status.toUpperCase()} · ${r.runMs}ms</span>` : ''}
              <button class="link-btn" data-del="${idx}" style="color:var(--text-muted)">×</button>
            </div>
          </div>
          <div class="case-grid">
            <div>
              <div class="guard-k">STDIN</div>
              <textarea class="case-box" data-field="stdin" data-idx="${idx}">${escapeHtml(tc.stdin)}</textarea>
            </div>
            <div>
              <div class="guard-k">EXPECTED STDOUT</div>
              <textarea class="case-box" data-field="expected" data-idx="${idx}">${escapeHtml(tc.expected)}</textarea>
            </div>
          </div>
          ${r ? `<div class="guard-k">ACTUAL OUTPUT</div><div class="case-actual">${escapeHtml(r.actual || r.stderr || '(empty)')}</div>` : ''}
        `;
        wrap.appendChild(card);
      });
      if (junitResult) {
        const jc = document.createElement('div');
        jc.className = 'case-card ' + (junitResult.ok ? 'pass' : 'fail');
        jc.innerHTML = `
          <div class="case-hdr">
            <span>JUnit 5 Summary</span>
            <span class="case-badge ${junitResult.ok ? 'pass' : 'fail'}">${junitResult.passed} passed · ${junitResult.failed} failed</span>
          </div>
          <div class="case-actual">${escapeHtml(junitResult.stdout || junitResult.stderr || '')}</div>
        `;
        wrap.appendChild(jc);
      }

      el.consoleContent.innerHTML = '';
      el.consoleContent.appendChild(wrap);
      wrap.querySelectorAll('textarea').forEach((ta) => {
        ta.addEventListener('input', () => {
          state.cases[Number(ta.dataset.idx)][ta.dataset.field] = ta.value;
          saveState();
        });
      });
      wrap.querySelectorAll('[data-del]').forEach((b) => {
        b.addEventListener('click', () => {
          state.cases.splice(Number(b.dataset.del), 1);
          saveState();
          renderConsole();
        });
      });
      $('btn-add-case').addEventListener('click', () => {
        state.cases.push({ id: String(Date.now()), stdin: '', expected: '', result: null });
        saveState();
        renderConsole();
      });
      $('btn-run-cases').addEventListener('click', runBatchCases);
      const jBtn = $('btn-run-junit');
      if (jBtn) jBtn.addEventListener('click', runJUnitTests);
      return;
    }

    // 3. History Tab
    if (consoleTab === 'history') {
      if (!state.history.length) { el.consoleContent.innerHTML = `<div class="empty-hint">No runs recorded yet.</div>`; return; }
      el.consoleContent.innerHTML = state.history.map((h) => `
        <div class="history-item">
          <div>
            <strong style="color:${h.ok ? 'var(--accent-run)' : 'var(--accent-error-soft)'}">${h.ok ? '✓' : '✕'} ${escapeHtml(h.entry)}</strong>
            <span style="color:var(--text-muted);margin-left:6px;">${escapeHtml(h.lang || 'java')}</span>
          </div>
          <span style="font-family:var(--font-mono);color:var(--text-secondary)">${h.totalMs}ms${h.peakMemMb ? ` · ${h.peakMemMb}MB` : ''} · ${escapeHtml(h.time)}</span>
        </div>
      `).join('');
      return;
    }

    // 4. Problems Tab (with Explain & 1-click Apply Fix!)
    if (consoleTab === 'problems') {
      const diags = lastResult?.diagnostics || [];
      if (!diags.length) { el.consoleContent.innerHTML = `<div class="empty-hint" style="color:var(--accent-run)">No compile errors detected.</div>`; return; }
      el.consoleContent.innerHTML = '';
      diags.forEach((d, idx) => {
        const exp = explainCache[idx];
        const card = document.createElement('div');
        card.className = 'error-card';
        card.innerHTML = `
          <div class="error-card-hdr">
            <span class="error-msg">${escapeHtml(d.message)}</span>
            <span class="error-loc">${escapeHtml(d.file)}:${d.line}:${d.column || 1}</span>
          </div>
          ${d.snippet ? `<div class="error-snippet">${escapeHtml(d.snippet)}</div>` : ''}
          <div class="error-actions">
            <button class="btn-err-jump">Jump to line ${d.line}</button>
            <button class="btn-explain">${exp ? 'Explained ✓' : 'Explain & Fix'}</button>
            <button class="btn-ghost btn-copy-err">Copy</button>
          </div>
          ${exp ? `
            <div class="explain-box">
              <div><strong>Why:</strong> ${escapeHtml(exp.explanation)}</div>
              <div><strong>Tip:</strong> ${escapeHtml(exp.tip)}</div>
              ${exp.patch ? `<button class="btn-primary btn-apply-fix" style="align-self:flex-start;margin-top:4px;">Apply 1-Click Fix</button>` : ''}
            </div>` : ''}
        `;
        card.querySelector('.btn-err-jump').addEventListener('click', () => jumpToLocation(d.file, d.line, d.column));
        card.querySelector('.btn-copy-err').addEventListener('click', () => navigator.clipboard?.writeText(`${d.file}:${d.line}: ${d.message}`));
        card.querySelector('.btn-explain').addEventListener('click', async () => {
          const apiUrl = normalizeUrl(state.apiUrl);
          try {
            const r = await fetch(`${apiUrl}/explain`, {
              method: 'POST',
              headers: authHeaders({ 'Content-Type': 'application/json' }, apiUrl),
              body: JSON.stringify({
                message: d.message, file: d.file, line: d.line,
                code: state.files[d.file] || '', language: state.language,
                aiKey: state.aiKey || '', aiModel: state.aiModel || 'openai/gpt-4o-mini',
              }),
            });
            if (r.ok) { explainCache[idx] = await r.json(); renderConsole(); }
          } catch (_) {}
        });
        const fixBtn = card.querySelector('.btn-apply-fix');
        if (fixBtn && exp?.patch) {
          fixBtn.addEventListener('click', () => {
            const lines = (state.files[d.file] || '').split('\n');
            if (lines[exp.patch.line - 1] !== undefined) {
              lines[exp.patch.line - 1] = exp.patch.replacement;
              state.files[d.file] = lines.join('\n');
              switchFile(d.file);
              syncEditorToActiveFile();
              saveState();
            }
          });
        }
        el.consoleContent.appendChild(card);
      });
      return;
    }

    // 5. Output Tab
    if (!lastResult) {
      el.consoleContent.innerHTML = `<div class="empty-hint">Click <strong>Run</strong> (<code>Ctrl+Enter</code>) to execute, open <strong>Live</strong> for an interactive WebSocket terminal, or open <strong>Tests</strong> to run DSA test cases &amp; JUnit 5.</div>`;
      return;
    }
    const cleanOut = stripJvmNoise(lastResult.stdout);
    const cleanErr = stripJvmNoise(lastResult.stderr);
    const totalMs = (lastResult.compileMs || 0) + (lastResult.runMs || 0);
    const parts = [`<div class="stdout-cmd">$ ${escapeHtml(LANG_META[state.language]?.label || state.language)} · ${escapeHtml(lastResult.mainClass || state.activeFile)}</div>`];
    if (cleanOut) parts.push(`<pre class="stdout-pre">${escapeHtml(cleanOut)}</pre>`);
    if (cleanErr) parts.push(`<pre class="stderr-pre">${escapeHtml(cleanErr)}</pre>`);
    if (!cleanOut && !cleanErr) parts.push(`<div class="empty-hint">(No output)</div>`);
    const samples = Array.isArray(lastResult.memorySamples) ? lastResult.memorySamples : [];
    if (samples.length >= 2) {
      const w = 240, h = 42;
      const maxV = Math.max(...samples, 1);
      const pts = samples.map((v, i) => `${((i / (samples.length - 1)) * w).toFixed(1)},${(h - 4 - (v / maxV) * (h - 8)).toFixed(1)}`).join(' ');
      parts.push(`
        <div class="mem-chart-box">
          <div class="mem-chart-hdr"><span>RSS MEMORY TRACE</span><span>Peak ${lastResult.peakMemMb || maxV.toFixed(1)} MB</span></div>
          <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
            <polyline fill="none" stroke="var(--accent-colab)" stroke-width="2" points="${pts}"/>
          </svg>
        </div>
      `);
    }
    parts.push(`<div class="stdout-footer">[Exit ${lastResult.exitCode ?? '?'} · ${totalMs}ms${lastResult.peakMemMb ? ` · Peak ${lastResult.peakMemMb} MB` : ''}]</div>`);
    el.consoleContent.innerHTML = parts.join('');
  }

  async function runBatchCases() {
    persistActiveEditorBuffer();
    const apiUrl = normalizeUrl(state.apiUrl);
    el.runSummary.className = 'run-summary';
    el.runSummaryText.textContent = `Running ${state.cases.length} test cases…`;
    try {
      const r = await fetch(`${apiUrl}/run-cases`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }, apiUrl),
        body: JSON.stringify({
          files: state.files, entryFile: detectEntryFile(), language: state.language,
          cases: state.cases.map((c) => ({ id: c.id, stdin: c.stdin, expected: c.expected })),
          timeoutSec: 10,
        }),
      });
      const data = await r.json();
      if (data.stage === 'compile') {
        lastResult = data;
        applyMarkers(data.diagnostics || []);
        el.runSummary.className = 'run-summary err';
        el.runSummaryText.textContent = 'Compile failed';
        consoleTab = 'problems';
      } else {
        (data.results || []).forEach((res, i) => { if (state.cases[i]) state.cases[i].result = res; });
        el.runSummary.className = data.ok ? 'run-summary ok' : 'run-summary err';
        el.runSummaryText.textContent = `Cases: ${data.passedCount}/${data.totalCount} passed`;
        el.runSummaryMetrics.textContent = `${data.compileMs}ms build`;
      }
      renderConsole();
    } catch (e) {
      el.runSummary.className = 'run-summary err';
      el.runSummaryText.textContent = e.message;
    }
  }

  async function runJUnitTests() {
    persistActiveEditorBuffer();
    const apiUrl = normalizeUrl(state.apiUrl);
    el.runSummary.className = 'run-summary';
    el.runSummaryText.textContent = 'Running JUnit 5 @Test suite…';
    try {
      const r = await fetch(`${apiUrl}/run-tests`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }, apiUrl),
        body: JSON.stringify({ files: state.files, entryFile: detectEntryFile(), language: 'java', stdin: '', timeoutSec: 30 }),
      });
      junitResult = await r.json();
      el.runSummary.className = junitResult.ok ? 'run-summary ok' : 'run-summary err';
      el.runSummaryText.textContent = junitResult.stage === 'missing_jar'
        ? 'JUnit 5 JAR missing'
        : `JUnit 5: ${junitResult.passed} passed, ${junitResult.failed} failed`;
      el.runSummaryMetrics.textContent = `${junitResult.runMs || 0}ms`;
      renderConsole();
    } catch (e) {
      el.runSummary.className = 'run-summary err';
      el.runSummaryText.textContent = e.message;
    }
  }

  // ===== IMPORT / EXPORT (.zip + drag/drop) =====
  async function exportZip() {
    persistActiveEditorBuffer();
    if (window.JSZip) {
      const zip = new window.JSZip();
      for (const [k, v] of Object.entries(state.files)) zip.file(k, v);
      const blob = await zip.generateAsync({ type: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Kerno-${state.language}.zip`;
      a.click();
      URL.revokeObjectURL(a.href);
    } else {
      downloadActiveFile();
    }
  }

  function downloadActiveFile() {
    persistActiveEditorBuffer();
    const blob = new Blob([state.files[state.activeFile] || ''], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = state.activeFile;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function importFileList(fileList) {
    for (const file of fileList) {
      if (file.name.toLowerCase().endsWith('.zip') && window.JSZip) {
        const zip = await window.JSZip.loadAsync(file);
        for (const entry of Object.values(zip.files)) {
          if (!entry.dir) {
            const base = entry.name.split('/').pop();
            if (base) state.files[base] = await entry.async('string');
          }
        }
      } else {
        state.files[file.name] = await file.text();
        state.activeFile = file.name;
      }
    }
    saveState();
    syncEditorToActiveFile();
    renderFileList();
    renderTabs();
  }

  // ===== VS CODE LAYOUT (TOGGLE, DOCK, MAXIMIZE, RESIZE) =====
  function applyLayout() {
    // Explorer sidebar visibility
    el.sidebar.classList.toggle('hidden', !state.sidebarOpen);
    el.resizerLeft.classList.toggle('hidden', !state.sidebarOpen);
    el.railFiles.classList.toggle('active', state.sidebarOpen);
    el.sidebar.style.width = `${state.sidebarWidth}px`;

    // Bottom / Right panel visibility & dock mode
    const isRight = state.panelDock === 'right';
    el.mainStack.classList.toggle('dock-right', isRight);
    el.mainStack.classList.toggle('panel-maximized', panelMaximized && state.panelOpen);
    el.consolePanel.classList.toggle('hidden', !state.panelOpen);
    el.resizerPanel.classList.toggle('hidden', !state.panelOpen || panelMaximized);

    if (isRight) {
      el.consolePanel.style.width = `${state.consoleWidth}px`;
      el.consolePanel.style.height = '';
      el.btnDockPanel.textContent = '⬓';
      el.btnDockPanel.title = 'Move panel to Bottom';
    } else {
      el.consolePanel.style.height = `${state.panelHeight}px`;
      el.consolePanel.style.width = '';
      el.btnDockPanel.textContent = '◨';
      el.btnDockPanel.title = 'Move panel to Right';
    }
    el.btnMaxPanel.textContent = panelMaximized ? '⌄' : '⌃';
    el.btnMaxPanel.title = panelMaximized ? 'Restore panel size' : 'Maximize panel';

    if (editor) setTimeout(() => editor.layout(), 20);
  }

  function toggleSidebar() {
    state.sidebarOpen = !state.sidebarOpen;
    applyLayout();
    saveState();
  }

  function togglePanel(forceOpen) {
    if (typeof forceOpen === 'boolean') state.panelOpen = forceOpen;
    else state.panelOpen = !state.panelOpen;
    if (!state.panelOpen) panelMaximized = false;
    applyLayout();
    saveState();
  }

  function openPanelTab(tabName) {
    if (state.panelOpen && consoleTab === tabName) {
      togglePanel(false);
      return;
    }
    consoleTab = tabName;
    state.panelOpen = true;
    applyLayout();
    renderConsole();
    saveState();
  }

  function setupResizers() {
    // Left Sidebar resizer
    el.resizerLeft.addEventListener('mousedown', (e) => {
      e.preventDefault();
      el.resizerLeft.classList.add('dragging');
      const startX = e.clientX;
      const startW = el.sidebar.getBoundingClientRect().width;
      const onMove = (ev) => {
        const next = Math.max(150, Math.min(400, startW + (ev.clientX - startX)));
        state.sidebarWidth = next;
        el.sidebar.style.width = `${next}px`;
        if (editor) editor.layout();
      };
      const onUp = () => {
        el.resizerLeft.classList.remove('dragging');
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        saveState();
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    // Bottom / Right Panel resizer
    el.resizerPanel.addEventListener('mousedown', (e) => {
      e.preventDefault();
      el.resizerPanel.classList.add('dragging');
      const isRight = state.panelDock === 'right';
      const startPos = isRight ? e.clientX : e.clientY;
      const rect = el.consolePanel.getBoundingClientRect();
      const startSize = isRight ? rect.width : rect.height;
      const onMove = (ev) => {
        const delta = startPos - (isRight ? ev.clientX : ev.clientY);
        if (isRight) {
          const next = Math.max(280, Math.min(760, startSize + delta));
          state.consoleWidth = next;
          el.consolePanel.style.width = `${next}px`;
        } else {
          const next = Math.max(130, Math.min(window.innerHeight - 180, startSize + delta));
          state.panelHeight = next;
          el.consolePanel.style.height = `${next}px`;
        }
        if (editor) editor.layout();
      };
      const onUp = () => {
        el.resizerPanel.classList.remove('dragging');
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        saveState();
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });
  }

  // ===== SNAPSHOTS / VERSION HISTORY =====
  function saveSnapshot(label = 'Manual', silent = false) {
    const snap = {
      id: Date.now(),
      label,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      language: state.language,
      activeFile: state.activeFile,
      files: { ...state.files },
    };
    // Skip duplicate back-to-back auto snapshot
    const prev = state.snapshots[0];
    if (silent && prev && JSON.stringify(prev.files) === JSON.stringify(snap.files)) return;
    state.snapshots.unshift(snap);
    state.snapshots = state.snapshots.slice(0, 15);
    saveState();
    if (!silent) renderSnapshots();
  }

  function renderSnapshots() {
    if (!state.snapshots.length) {
      el.snapshotsList.innerHTML = `<div class="empty-hint">No snapshots yet. Run your code or click Save Snapshot Now.</div>`;
      return;
    }
    el.snapshotsList.innerHTML = '';
    for (const s of state.snapshots) {
      const row = document.createElement('div');
      row.className = 'snap-row';
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(s.label)}</strong>
          <div style="color:var(--text-muted);font-size:10.5px;">${escapeHtml(s.time)} · ${Object.keys(s.files).length} file(s) · ${escapeHtml(s.language || 'java')}</div>
        </div>
        <button class="btn-ghost btn-restore">Restore</button>
      `;
      row.querySelector('.btn-restore').addEventListener('click', () => {
        for (const k of Object.keys(models)) { models[k].dispose(); delete models[k]; }
        state.files = { ...s.files };
        state.activeFile = s.activeFile && state.files[s.activeFile] ? s.activeFile : Object.keys(state.files)[0];
        if (s.language && LANG_META[s.language]) { state.language = s.language; el.langSelect.value = s.language; }
        syncEditorToActiveFile();
        renderFileList();
        renderTabs();
        renderTemplates();
        saveState();
        el.snapshotsModal.classList.add('hidden');
      });
      el.snapshotsList.appendChild(row);
    }
  }

  // ===== MAVEN JAR MANAGER =====
  async function refreshJarsUI() {
    try {
      const { data } = await pingBackend(state.apiUrl, state.apiToken);
      cachedLibs = Array.isArray(data.libs) ? data.libs : [];
      el.sbLibs.textContent = `${cachedLibs.length} JARs`;
    } catch (_) {}
    if (!cachedLibs.length) {
      el.jarsList.innerHTML = `<div class="empty-hint">No JARs installed on this backend yet. Run on Colab v3/v4 or install any Maven coordinate above.</div>`;
      return;
    }
    el.jarsList.innerHTML = '';
    for (const jar of cachedLibs) {
      const row = document.createElement('div');
      row.className = 'snap-row';
      row.innerHTML = `<span style="font-family:var(--font-mono);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(jar)}</span><button class="btn-ghost btn-del-jar" style="color:var(--accent-error-soft);">Remove</button>`;
      row.querySelector('.btn-del-jar').addEventListener('click', async () => {
        const apiUrl = normalizeUrl(state.apiUrl);
        await fetch(`${apiUrl}/libs/${encodeURIComponent(jar)}`, { method: 'DELETE', headers: authHeaders({}, apiUrl) });
        refreshJarsUI();
      });
      el.jarsList.appendChild(row);
    }
  }

  // ===== GLOBAL SEARCH (Ctrl+Shift+F) =====
  function openSearch() {
    el.searchModal.classList.remove('hidden');
    el.searchInput.value = '';
    el.searchInput.focus();
    runGlobalSearch('');
  }

  function runGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      el.searchResults.innerHTML = `<div class="empty-hint" style="padding:12px;">Type to search across all ${Object.keys(state.files).length} open file(s)…</div>`;
      return;
    }
    const hits = [];
    for (const [fname, content] of Object.entries(state.files)) {
      const lines = content.split(/\r?\n/);
      lines.forEach((ln, i) => {
        const col = ln.toLowerCase().indexOf(q);
        if (col >= 0) hits.push({ fname, line: i + 1, col: col + 1, text: ln.trim().slice(0, 90) });
      });
    }
    if (!hits.length) {
      el.searchResults.innerHTML = `<div class="empty-hint" style="padding:12px;">No matches found.</div>`;
      return;
    }
    el.searchResults.innerHTML = '';
    for (const h of hits.slice(0, 50)) {
      const btn = document.createElement('button');
      btn.className = 'palette-item';
      btn.innerHTML = `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(h.text)}</span><span class="palette-kbd">${escapeHtml(h.fname)}:${h.line}</span>`;
      btn.addEventListener('click', () => {
        el.searchModal.classList.add('hidden');
        jumpToLocation(h.fname, h.line, h.col);
      });
      el.searchResults.appendChild(btn);
    }
  }

  // ===== COMMAND PALETTE (Ctrl+Shift+P) =====
  function getCommands() {
    return [
      { label: 'Run Code', kbd: 'Ctrl+Enter', act: () => runCode() },
      { label: 'Start Live Interactive Terminal', kbd: '', act: () => { openPanelTab('live'); startLiveTerminal(); } },
      { label: 'Format Active File', kbd: 'Shift+Alt+F', act: () => formatActiveFile() },
      { label: 'Toggle Explorer Sidebar', kbd: 'Ctrl+B', act: () => toggleSidebar() },
      { label: 'Toggle Output Panel', kbd: 'Ctrl+J', act: () => togglePanel() },
      { label: 'Toggle Split Editor (Side-by-Side)', kbd: '', act: () => toggleSplitEditor() },
      { label: 'Move Panel to Bottom / Right', kbd: '', act: () => el.btnDockPanel.click() },
      { label: 'Maximize / Restore Panel', kbd: '', act: () => el.btnMaxPanel.click() },
      { label: 'Search Across All Files', kbd: 'Ctrl+Shift+F', act: () => openSearch() },
      { label: 'Open Tests (DSA & JUnit 5)', kbd: '', act: () => openPanelTab('tests') },
      { label: 'Workspace Snapshots / History', kbd: '', act: () => { renderSnapshots(); el.snapshotsModal.classList.remove('hidden'); } },
      { label: 'Manage Maven JAR Libraries', kbd: '', act: () => { el.jarsModal.classList.remove('hidden'); refreshJarsUI(); } },
      { label: 'Connect Google Colab / Backend', kbd: '', act: () => openModal() },
      { label: 'Open Editor Settings & AI Key', kbd: '', act: () => el.settingsModal.classList.remove('hidden') },
      { label: 'Share Link (Copy URL)', kbd: '', act: () => el.btnShareLink.click() },
      { label: 'Export Project as .zip', kbd: '', act: () => exportZip() },
      { label: 'Theme: Obsidian Dark', kbd: '', act: () => applyTheme('dark') },
      { label: 'Theme: Dracula', kbd: '', act: () => applyTheme('dracula') },
      { label: 'Theme: Tokyo Night', kbd: '', act: () => applyTheme('tokyo') },
      { label: 'Theme: Crisp Light', kbd: '', act: () => applyTheme('light') },
    ];
  }

  function openPalette() {
    el.paletteModal.classList.remove('hidden');
    el.paletteInput.value = '';
    paletteIdx = 0;
    renderPalette('');
    el.paletteInput.focus();
  }

  function renderPalette(q) {
    const query = q.trim().toLowerCase();
    paletteFiltered = getCommands().filter((c) => c.label.toLowerCase().includes(query));
    paletteIdx = Math.min(paletteIdx, Math.max(0, paletteFiltered.length - 1));
    el.paletteList.innerHTML = '';
    paletteFiltered.forEach((cmd, idx) => {
      const btn = document.createElement('button');
      btn.className = 'palette-item' + (idx === paletteIdx ? ' selected' : '');
      btn.innerHTML = `<span>${escapeHtml(cmd.label)}</span>${cmd.kbd ? `<span class="palette-kbd">${cmd.kbd}</span>` : ''}`;
      btn.addEventListener('click', () => { el.paletteModal.classList.add('hidden'); cmd.act(); });
      el.paletteList.appendChild(btn);
    });
  }

  // ===== MODALS =====
  function openModal() {
    el.inputApiUrl.value = isLocalUrl(state.apiUrl) ? '' : state.apiUrl;
    el.inputApiToken.value = state.apiToken;
    el.selectTimeout.value = String(state.timeoutSec || 30);
    if (el.btnUseLocal) {
      el.btnUseLocal.classList.toggle('hidden', !isLocalPage() && location.protocol !== 'file:');
    }
    el.modal.classList.remove('hidden');
  }
  function closeModal() { el.modal.classList.add('hidden'); }

  async function testModalPing(overrideUrl) {
    const rawUrl = typeof overrideUrl === 'string' ? overrideUrl : el.inputApiUrl.value;
    const url = normalizeUrl(rawUrl) || (isLocalPage() ? defaultApiUrl() : '');
    const displayUrl = isLocalUrl(url) ? 'Local Runtime' : (url || '—');
    const token = el.inputApiToken.value.trim();
    el.modalHealthBox.className = 'health-box';
    el.modalHealthTitle.textContent = 'Pinging…';
    el.modalHealthSub.textContent = displayUrl;
    el.modalHealthPing.textContent = '…';
    try {
      const { data, ms } = await pingBackend(url, token);
      el.modalHealthDot.style.color = '#10b981';
      el.modalHealthTitle.textContent = isColabUrl(url) ? 'Connected to Colab CPU v3' : 'Connected to Local Runtime v3';
      const langs = Object.keys(data.languages || {}).join(', ');
      el.modalHealthSub.textContent = `Heap ${data.maxHeap || '?'} · ${(data.libs || []).length} JARs · ${langs || data.javaVersion}`;
      el.modalHealthPing.textContent = `${ms} ms`;
    } catch (err) {
      el.modalHealthBox.className = 'health-box err';
      el.modalHealthDot.style.color = '#fb7185';
      el.modalHealthTitle.textContent = 'Could not connect';
      el.modalHealthSub.textContent = err.message === 'Failed to fetch' ? `Unreachable: ${displayUrl}` : err.message;
      el.modalHealthPing.textContent = 'ERR';
    }
  }

  // ===== EVENT WIRING =====
  el.stdinInput.value = state.stdin;
  el.stdinInput.addEventListener('input', () => { state.stdin = el.stdinInput.value; saveState(); });

  el.langSelect.value = state.language;
  el.langSelect.addEventListener('change', () => {
    state.language = el.langSelect.value;
    const tpls = TEMPLATES_BY_LANG[state.language];
    if (tpls) loadTemplate(Object.values(tpls)[0]);
    renderTemplates();
    saveState();
    renderConsole();
  });

  el.btnRun.addEventListener('click', runCode);
  el.btnStop.addEventListener('click', () => { if (activeAbort) activeAbort.abort(); });
  el.btnFormat.addEventListener('click', formatActiveFile);
  el.btnDownload.addEventListener('click', downloadActiveFile);
  el.btnExportZip.addEventListener('click', exportZip);
  el.btnCopyInline.addEventListener('click', () => {
    persistActiveEditorBuffer();
    navigator.clipboard?.writeText(state.files[state.activeFile] || '');
    el.btnCopyInline.textContent = 'Copied';
    setTimeout(() => (el.btnCopyInline.textContent = 'Copy'), 1000);
  });
  el.btnShareLink.addEventListener('click', () => {
    persistActiveEditorBuffer();
    const hash = encodeShareHash({ language: state.language, files: state.files, activeFile: state.activeFile, stdin: state.stdin });
    const url = location.origin + location.pathname + hash;
    navigator.clipboard?.writeText(url);
    history.replaceState(null, '', hash);
    el.btnShareLink.textContent = 'Link Copied!';
    setTimeout(() => (el.btnShareLink.textContent = 'Share Link'), 1300);
  });

  el.btnReset.addEventListener('click', () => {
    const first = Object.values(TEMPLATES_BY_LANG[state.language] || TEMPLATES_BY_LANG.java)[0];
    if (first && confirm('Reset workspace to starter template?')) loadTemplate(first);
  });

  el.btnNewFile.addEventListener('click', () => {
    const ext = LANG_META[state.language]?.ext || '.java';
    let raw = prompt(`New file name (e.g. Helper${ext}):`, `Helper${ext}`);
    if (!raw) return;
    raw = raw.trim().replace(/[^a-zA-Z0-9_.\-]/g, '');
    if (!raw) return;
    if (!raw.includes('.')) raw += ext;
    if (!state.files[raw]) {
      const cls = raw.replace(/\.[^.]+$/, '');
      state.files[raw] = state.language === 'java'
        ? `public class ${cls} {\n    public static String greet() {\n        return "Hello from ${cls}!";\n    }\n}\n`
        : '';
    }
    switchFile(raw);
  });

  el.fileImportInput.addEventListener('change', (e) => {
    if (e.target.files?.length) importFileList(e.target.files);
    e.target.value = '';
  });

  // Drag & Drop import
  el.editorHost.addEventListener('dragover', (e) => { e.preventDefault(); el.dropOverlay.classList.remove('hidden'); });
  el.editorHost.addEventListener('dragleave', () => el.dropOverlay.classList.add('hidden'));
  el.editorHost.addEventListener('drop', (e) => {
    e.preventDefault();
    el.dropOverlay.classList.add('hidden');
    if (e.dataTransfer?.files?.length) importFileList(e.dataTransfer.files);
  });

  el.btnClearOut.addEventListener('click', () => {
    lastResult = null; junitResult = null; explainCache = {}; liveLog = [];
    clearMarkers();
    el.runSummary.className = 'run-summary';
    el.runSummaryText.textContent = 'Ready';
    el.runSummaryMetrics.textContent = '—';
    renderConsole();
  });

  document.querySelectorAll('.console-tab').forEach((btn) => {
    btn.addEventListener('click', () => { consoleTab = btn.dataset.tab; renderConsole(); });
  });

  // Rail shortcuts (VS Code toggle behavior!)
  el.railFiles.addEventListener('click', toggleSidebar);
  $('rail-live').addEventListener('click', () => openPanelTab('live'));
  $('rail-tests').addEventListener('click', () => openPanelTab('tests'));
  $('rail-history').addEventListener('click', () => openPanelTab('history'));
  $('rail-colab').addEventListener('click', openModal);
  $('rail-settings').addEventListener('click', () => el.settingsModal.classList.remove('hidden'));
  el.btnToggleSidebar.addEventListener('click', toggleSidebar);
  el.btnTogglePanel.addEventListener('click', () => togglePanel());
  el.btnClosePanel.addEventListener('click', () => togglePanel(false));
  el.btnDockPanel.addEventListener('click', () => {
    panelMaximized = false;
    state.panelDock = state.panelDock === 'right' ? 'bottom' : 'right';
    state.panelOpen = true;
    applyLayout();
    saveState();
  });
  el.btnMaxPanel.addEventListener('click', () => {
    panelMaximized = !panelMaximized;
    applyLayout();
  });
  el.statusPill.addEventListener('click', openModal);
  el.runtimeCard.addEventListener('click', openModal);

  // Colab modal
  el.modalClose.addEventListener('click', closeModal);
  el.modalCancel.addEventListener('click', closeModal);
  el.modal.addEventListener('click', (e) => { if (e.target === el.modal) closeModal(); });
  el.btnTestPing.addEventListener('click', testModalPing);
  el.btnToggleToken.addEventListener('click', () => {
    el.inputApiToken.type = el.inputApiToken.type === 'password' ? 'text' : 'password';
    el.btnToggleToken.textContent = el.inputApiToken.type === 'password' ? 'Show' : 'Hide';
  });
  el.btnUseLocal.addEventListener('click', async () => {
    const localUrl = defaultApiUrl() || 'http://127.0.0.1:8000';
    el.inputApiUrl.value = '';
    el.inputApiToken.value = '';
    state.apiUrl = localUrl;
    state.apiToken = '';
    saveState();
    await testModalPing(localUrl);
    checkActiveRuntime();
  });
  el.modalSave.addEventListener('click', () => {
    state.apiUrl = normalizeUrl(el.inputApiUrl.value) || defaultApiUrl();
    state.apiToken = el.inputApiToken.value.trim();
    state.timeoutSec = Number(el.selectTimeout.value) || 30;
    saveState();
    closeModal();
    checkActiveRuntime();
  });

  $('btn-cmd-palette').addEventListener('click', openPalette);
  el.btnSplitEditor.addEventListener('click', () => toggleSplitEditor());
  el.btnCloseSplit.addEventListener('click', () => toggleSplitEditor(false));
  el.secondarySelect.addEventListener('change', () => {
    secondaryFile = el.secondarySelect.value;
    if (editor2 && window.monaco) editor2.setModel(ensureModel(secondaryFile));
  });
  $('rail-search').addEventListener('click', openSearch);
  $('rail-snapshots').addEventListener('click', () => { renderSnapshots(); el.snapshotsModal.classList.remove('hidden'); });
  $('rail-jars').addEventListener('click', () => { el.jarsModal.classList.remove('hidden'); refreshJarsUI(); });

  // Palette events
  el.paletteModal.addEventListener('click', (e) => { if (e.target === el.paletteModal) el.paletteModal.classList.add('hidden'); });
  el.paletteInput.addEventListener('input', () => { paletteIdx = 0; renderPalette(el.paletteInput.value); });
  el.paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); paletteIdx = Math.min(paletteFiltered.length - 1, paletteIdx + 1); renderPalette(el.paletteInput.value); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); paletteIdx = Math.max(0, paletteIdx - 1); renderPalette(el.paletteInput.value); }
    else if (e.key === 'Enter' && paletteFiltered[paletteIdx]) { e.preventDefault(); el.paletteModal.classList.add('hidden'); paletteFiltered[paletteIdx].act(); }
    else if (e.key === 'Escape') el.paletteModal.classList.add('hidden');
  });

  // Search events
  el.searchModal.addEventListener('click', (e) => { if (e.target === el.searchModal) el.searchModal.classList.add('hidden'); });
  $('search-close').addEventListener('click', () => el.searchModal.classList.add('hidden'));
  el.searchInput.addEventListener('input', () => runGlobalSearch(el.searchInput.value));
  el.searchInput.addEventListener('keydown', (e) => { if (e.key === 'Escape') el.searchModal.classList.add('hidden'); });

  // Snapshots events
  el.snapshotsModal.addEventListener('click', (e) => { if (e.target === el.snapshotsModal) el.snapshotsModal.classList.add('hidden'); });
  $('snapshots-close').addEventListener('click', () => el.snapshotsModal.classList.add('hidden'));
  $('btn-save-snapshot').addEventListener('click', () => saveSnapshot('Manual Snapshot', false));
  $('btn-clear-snapshots').addEventListener('click', () => { state.snapshots = []; saveState(); renderSnapshots(); });

  // JAR manager events
  el.jarsModal.addEventListener('click', (e) => { if (e.target === el.jarsModal) el.jarsModal.classList.add('hidden'); });
  $('jars-close').addEventListener('click', () => el.jarsModal.classList.add('hidden'));
  $('btn-install-jar').addEventListener('click', async () => {
    const coord = el.jarCoordInput.value.trim();
    if (!coord) return;
    el.jarStatusMsg.textContent = `Downloading ${coord} from Maven Central…`;
    const apiUrl = normalizeUrl(state.apiUrl);
    try {
      const r = await fetch(`${apiUrl}/install-jar`, {
        method: 'POST', headers: authHeaders({ 'Content-Type': 'application/json' }, apiUrl),
        body: JSON.stringify({ coordinate: coord }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || `HTTP ${r.status}`);
      el.jarStatusMsg.textContent = `Installed ${d.installed} (${d.sizeKb} KB)! Ready to import.`;
      el.jarCoordInput.value = '';
      refreshJarsUI();
    } catch (e) {
      el.jarStatusMsg.textContent = `Error: ${e.message}`;
    }
  });

  // Settings modal
  el.settingsClose.addEventListener('click', () => el.settingsModal.classList.add('hidden'));
  el.settingsDone.addEventListener('click', () => el.settingsModal.classList.add('hidden'));
  el.settingsModal.addEventListener('click', (e) => { if (e.target === el.settingsModal) el.settingsModal.classList.add('hidden'); });
  document.querySelectorAll('.theme-chip').forEach((b) => {
    b.addEventListener('click', () => applyTheme(b.dataset.themeChoice));
  });
  el.fontSlider.addEventListener('input', () => { state.fontSize = Number(el.fontSlider.value); applyEditorOptions(); saveState(); });
  el.wrapChk.addEventListener('change', () => { state.wordWrap = el.wrapChk.checked; applyEditorOptions(); saveState(); });
  el.minimapChk.addEventListener('change', () => { state.minimap = el.minimapChk.checked; applyEditorOptions(); saveState(); });

  el.aiKeyInput.value = state.aiKey || '';
  el.aiModelInput.value = state.aiModel || 'openai/gpt-4o-mini';
  el.aiKeyInput.addEventListener('input', () => { state.aiKey = el.aiKeyInput.value.trim(); saveState(); });
  el.aiModelInput.addEventListener('input', () => { state.aiModel = el.aiModelInput.value.trim() || 'openai/gpt-4o-mini'; saveState(); });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p') { e.preventDefault(); openPalette(); }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'f') { e.preventDefault(); openSearch(); }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'b') { e.preventDefault(); toggleSidebar(); }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key.toLowerCase() === 'j' || e.key === '`')) { e.preventDefault(); togglePanel(); }
    if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'f') { e.preventDefault(); formatActiveFile(); }
    if (e.key === 'Escape') {
      el.paletteModal.classList.add('hidden');
      el.searchModal.classList.add('hidden');
    }
  });

  // Boot
  applyTheme(state.theme);
  applyEditorOptions();
  applyLayout();
  setupResizers();
  renderFileList();
  renderTabs();
  renderTemplates();
  renderConsole();
  initMonaco();
  checkActiveRuntime();
})();
