// Minimal mode inputs
const minimalInputs = {
  minPrimary: document.getElementById('minPrimary'),
  minAccent: document.getElementById('minAccent'),
  minText: document.getElementById('minText')
};

const minimalTextInputs = {
  minPrimary: document.getElementById('minPrimaryText'),
  minAccent: document.getElementById('minAccentText'),
  minText: document.getElementById('minTextText')
};

// Custom mode inputs
const customInputs = {
  bgColor: document.getElementById('bgColor'),
  postBg: document.getElementById('postBg'),
  textColor: document.getElementById('textColor'),
  linkColor: document.getElementById('linkColor'),
  sidebarBg: document.getElementById('sidebarBg'),
  hoverColor: document.getElementById('hoverColor'),
  borderColor: document.getElementById('borderColor'),
  secondaryText: document.getElementById('secondaryText'),
  inputBg: document.getElementById('inputBg'),
  modalBg: document.getElementById('modalBg')
};

const customTextInputs = {
  bgColor: document.getElementById('bgColorText'),
  postBg: document.getElementById('postBgText'),
  textColor: document.getElementById('textColorText'),
  linkColor: document.getElementById('linkColorText'),
  sidebarBg: document.getElementById('sidebarBgText'),
  hoverColor: document.getElementById('hoverColorText'),
  borderColor: document.getElementById('borderColorText'),
  secondaryText: document.getElementById('secondaryTextText'),
  inputBg: document.getElementById('inputBgText'),
  modalBg: document.getElementById('modalBgText')
};

// Mode switching
const minimalBtn = document.getElementById('minimalBtn');
const customBtn = document.getElementById('customBtn');
const minimalMode = document.getElementById('minimalMode');
const customMode = document.getElementById('customMode');

let currentMode = 'minimal';

minimalBtn.addEventListener('click', () => {
  currentMode = 'minimal';
  minimalBtn.classList.add('active');
  customBtn.classList.remove('active');
  minimalMode.classList.remove('hidden');
  customMode.classList.add('hidden');
});

customBtn.addEventListener('click', () => {
  currentMode = 'custom';
  customBtn.classList.add('active');
  minimalBtn.classList.remove('active');
  customMode.classList.remove('hidden');
  minimalMode.classList.add('hidden');
});

// Sync color picker with text input - Minimal
Object.keys(minimalInputs).forEach(key => {
  minimalInputs[key].addEventListener('input', (e) => {
    minimalTextInputs[key].value = e.target.value;
  });
  
  minimalTextInputs[key].addEventListener('input', (e) => {
    const value = e.target.value;
    if (/^#[0-9A-F]{6}$/i.test(value)) {
      minimalInputs[key].value = value;
    }
  });
});

// Sync color picker with text input - Custom
Object.keys(customInputs).forEach(key => {
  customInputs[key].addEventListener('input', (e) => {
    customTextInputs[key].value = e.target.value;
  });
  
  customTextInputs[key].addEventListener('input', (e) => {
    const value = e.target.value;
    if (/^#[0-9A-F]{6}$/i.test(value)) {
      customInputs[key].value = value;
    }
  });
});

// Load saved settings
chrome.storage.sync.get(['mode', 'minimalColors', 'customColors'], (result) => {
  if (result.mode) {
    currentMode = result.mode;
    if (currentMode === 'custom') {
      customBtn.click();
    }
  }
  
  if (result.minimalColors) {
    Object.keys(result.minimalColors).forEach(key => {
      if (minimalInputs[key]) {
        minimalInputs[key].value = result.minimalColors[key];
        minimalTextInputs[key].value = result.minimalColors[key];
      }
    });
  }
  
  if (result.customColors) {
    Object.keys(result.customColors).forEach(key => {
      if (customInputs[key]) {
        customInputs[key].value = result.customColors[key];
        customTextInputs[key].value = result.customColors[key];
      }
    });
  }
});

// Convert minimal colors to full palette
function minimalToFullPalette(minimal) {
  // Auto-generate shades from primary
  const primary = minimal.minPrimary;
  const accent = minimal.minAccent;
  const text = minimal.minText;
  
  // Helper to lighten/darken hex color
  const adjustColor = (hex, percent) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, Math.max(0, (num >> 16) + amt));
    const G = Math.min(255, Math.max(0, (num >> 8 & 0x00FF) + amt));
    const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + (R << 16) + (G << 8) + B).toString(16).slice(1);
  };
  
  return {
    bgColor: primary,
    postBg: adjustColor(primary, 5),
    textColor: text,
    linkColor: accent,
    sidebarBg: adjustColor(primary, 5),
    hoverColor: adjustColor(primary, 8),
    borderColor: adjustColor(primary, 12),
    secondaryText: adjustColor(text, -30),
    inputBg: adjustColor(primary, 7),
    modalBg: adjustColor(primary, 5)
  };
}

// Save settings
document.getElementById('saveBtn').addEventListener('click', () => {
  let colors;
  
  if (currentMode === 'minimal') {
    const minimalColors = {};
    Object.keys(minimalInputs).forEach(key => {
      minimalColors[key] = minimalInputs[key].value;
    });
    colors = minimalToFullPalette(minimalColors);
    
    chrome.storage.sync.set({ 
      mode: 'minimal', 
      minimalColors: minimalColors,
      colors: colors 
    });
  } else {
    colors = {};
    Object.keys(customInputs).forEach(key => {
      colors[key] = customInputs[key].value;
    });
    
    chrome.storage.sync.set({ 
      mode: 'custom',
      customColors: colors,
      colors: colors 
    });
  }
  
  // Show status
  const status = document.getElementById('status');
  status.classList.add('show');
  setTimeout(() => status.classList.remove('show'), 2000);
  
  // Update all Twitter tabs
  chrome.tabs.query({ url: ['https://twitter.com/*', 'https://x.com/*'] }, (tabs) => {
    tabs.forEach(tab => {
      chrome.tabs.sendMessage(tab.id, { action: 'updateColors', colors });
    });
  });
});

// Reset to default
document.getElementById('resetBtn').addEventListener('click', () => {
  const minDefaults = {
    minPrimary: '#000000',
    minAccent: '#1d9bf0',
    minText: '#e7e9ea'
  };
  
  const customDefaults = {
    bgColor: '#000000',
    postBg: '#16181c',
    textColor: '#e7e9ea',
    linkColor: '#1d9bf0',
    sidebarBg: '#16181c',
    hoverColor: '#181818',
    borderColor: '#2f3336',
    secondaryText: '#71767b',
    inputBg: '#202327',
    modalBg: '#16181c'
  };
  
  // Reset minimal
  Object.keys(minDefaults).forEach(key => {
    minimalInputs[key].value = minDefaults[key];
    minimalTextInputs[key].value = minDefaults[key];
  });
  
  // Reset custom
  Object.keys(customDefaults).forEach(key => {
    customInputs[key].value = customDefaults[key];
    customTextInputs[key].value = customDefaults[key];
  });
  
  const colors = currentMode === 'minimal' 
    ? minimalToFullPalette(minDefaults)
    : customDefaults;
  
  chrome.storage.sync.set({ 
    mode: currentMode,
    minimalColors: minDefaults,
    customColors: customDefaults,
    colors: colors 
  }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Reset ✓';
    status.classList.add('show');
    setTimeout(() => {
      status.classList.remove('show');
      status.textContent = 'Saved ✓';
    }, 2000);
    
    chrome.tabs.query({ url: ['https://twitter.com/*', 'https://x.com/*'] }, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, { action: 'updateColors', colors });
      });
    });
  });
});
