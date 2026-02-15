// Apply colors function
function applyColors(colors) {
  const root = document.documentElement;
  
  // Remove old style if exists
  let styleEl = document.getElementById('twitter-custom-colors');
  if (styleEl) {
    styleEl.remove();
  }
  
  // Create new style element
  styleEl = document.createElement('style');
  styleEl.id = 'twitter-custom-colors';
  styleEl.textContent = `
    /* ==================== MAIN BACKGROUND ==================== */
    body, 
    #react-root,
    [data-testid="primaryColumn"],
    [data-testid="sidebarColumn"],
    main[role="main"],
    div[aria-label="Home timeline"],
    section[role="region"] {
      background-color: ${colors.bgColor} !important;
    }
    
    /* ==================== POSTS AND CARDS ==================== */
    article[data-testid="tweet"],
    div[data-testid="cellInnerDiv"],
    [role="article"],
    article[role="article"],
    div[data-testid="UserCell"],
    [data-testid="card.wrapper"],
    [data-testid="tweetText"],
    div[aria-labelledby*="id__"],
    section[aria-labelledby*="accessible-list"],
    [data-testid="typeahead-dropdown"],
    div[data-testid="placementTracking"] > div,
    [data-testid="HoverCard"] {
      background-color: ${colors.postBg} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== SIDEBAR AND NAVIGATION ==================== */
    [data-testid="sidebarColumn"],
    nav[aria-label="Primary"],
    nav[role="navigation"],
    [data-testid="placementTracking"],
    aside[aria-label*="Timeline"],
    section[aria-labelledby*="accessible-list"],
    header[role="banner"],
    div[data-testid="SideNav_AccountSwitcher_Button"],
    [data-testid="SideNav_NewTweet_Button"],
    a[aria-label="Profile"],
    a[data-testid*="AppTabBar"] {
      background-color: ${colors.sidebarBg} !important;
    }
    
    /* ==================== TEXT ==================== */
    /* Main post text */
    [data-testid="tweetText"],
    [data-testid="tweetText"] span,
    article span,
    div[lang] span,
    div[dir="auto"],
    [data-testid="User-Name"],
    [data-testid="primaryColumn"] span,
    [role="article"] span,
    div[data-testid="UserDescription"],
    span[data-testid="Text-value"] {
      color: ${colors.textColor} !important;
    }
    
    /* Secondary text */
    time,
    [data-testid="User-Name"] > div:nth-child(2),
    a[role="link"] > time,
    span[data-testid="app-text-transition-container"] > span,
    [data-testid="UserAvatar-Container-unknown"] + div > div:nth-child(2) {
      color: ${colors.secondaryText} !important;
    }
    
    /* ==================== LINKS AND ACCENTS ==================== */
    a[role="link"],
    [data-testid="tweetText"] a,
    a[href*="/status/"],
    a[href*="/hashtag/"],
    a[href*="/@"],
    [role="link"]:hover,
    [data-testid="app-bar-back"] svg,
    button[aria-label*="Follow"] span,
    [data-testid="bookmark"],
    [data-testid="reply"],
    [data-testid="retweet"],
    [data-testid="like"],
    [data-testid="share"],
    [data-testid="caret"],
    svg[fill="currentColor"] {
      color: ${colors.linkColor} !important;
      fill: ${colors.linkColor} !important;
    }
    
    /* ==================== HOVER STATES ==================== */
    [role="button"]:hover,
    a[role="link"]:hover,
    div[role="button"]:hover,
    [data-testid="cellInnerDiv"]:hover,
    div[data-testid="TypeaheadUser"]:hover,
    [data-testid="typeaheadResult"]:hover {
      background-color: ${colors.hoverColor} !important;
    }
    
    /* ==================== BUTTONS ==================== */
    /* Primary button */
    [data-testid="tweetButtonInline"],
    [data-testid="tweetButton"],
    button[data-testid*="confirmationSheetConfirm"],
    div[role="button"][style*="rgb(29, 155, 240)"] {
      background-color: ${colors.linkColor} !important;
      border-color: ${colors.linkColor} !important;
    }
    
    /* Follow buttons */
    [data-testid*="follow"],
    button[aria-label*="Follow"] {
      background-color: ${colors.postBg} !important;
      border-color: ${colors.borderColor} !important;
      color: ${colors.textColor} !important;
    }
    
    /* ==================== MODALS ==================== */
    [role="dialog"],
    [aria-modal="true"],
    [data-testid="sheetDialog"],
    [data-testid="BottomSheet"],
    div[aria-labelledby*="modal-header"],
    div[data-testid="Dropdown"] {
      background-color: ${colors.modalBg} !important;
    }
    
    /* ==================== INPUT FIELDS ==================== */
    [contenteditable="true"],
    [data-testid="tweetTextarea_0"],
    [data-testid="tweetTextarea_0_label"],
    input[type="text"],
    input[type="search"],
    textarea,
    [data-testid="SearchBox_Search_Input"],
    input[placeholder*="Search"],
    div[data-testid="dmComposerTextInput"] {
      background-color: ${colors.inputBg} !important;
      color: ${colors.textColor} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== BORDERS AND SEPARATORS ==================== */
    [data-testid="cellInnerDiv"],
    article[data-testid="tweet"],
    div[data-testid="primaryColumn"] > div > div:first-child,
    header[role="banner"],
    [data-testid="cellInnerDiv"] > div > div,
    hr {
      border-color: ${colors.borderColor} !important;
    }
    
    /* Force border on all elements with inline styles */
    div[style*="rgb(47, 51, 54)"],
    div[style*="rgb(56, 68, 77)"],
    div[style*="rgb(239, 243, 244)"] {
      background-color: ${colors.borderColor} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== HEADER / TOP BAR ==================== */
    [data-testid="primaryColumn"] > div > div:first-child,
    header[role="banner"],
    div[data-testid="TopNavBar"] {
      background-color: ${colors.bgColor} !important;
      border-color: ${colors.borderColor} !important;
      backdrop-filter: blur(12px) !important;
    }
    
    /* ==================== TRENDING / WHO TO FOLLOW ==================== */
    [data-testid="trend"],
    [data-testid="UserCell"],
    section[aria-labelledby*="accessible-list"] > div > div {
      background-color: ${colors.postBg} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== NOTIFICATIONS ==================== */
    [data-testid="notification"],
    article[aria-label*="notification"] {
      background-color: ${colors.postBg} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== DM / MESSAGES ==================== */
    [data-testid="DMDrawer"],
    [data-testid="conversation"],
    [data-testid="messageEntry"],
    div[aria-label*="Direct Messages"] {
      background-color: ${colors.postBg} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== PROFILE ==================== */
    [data-testid="UserProfileHeader_Items"],
    [data-testid="primaryColumn"] [role="tablist"],
    div[aria-label*="profile"] {
      background-color: ${colors.bgColor} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== COMPOSE TWEET ==================== */
    [data-testid="toolBar"],
    [data-testid="tweetButtonInline"] {
      background-color: ${colors.postBg} !important;
    }
    
    /* ==================== IMAGES / MEDIA ==================== */
    [data-testid="card.layoutLarge.media"],
    [data-testid="card.layoutSmall.media"],
    div[data-testid="tweetPhoto"] {
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== DROPDOWNS / MENUS ==================== */
    [role="menu"],
    [role="menuitem"],
    [data-testid="Dropdown"] > div {
      background-color: ${colors.modalBg} !important;
      color: ${colors.textColor} !important;
    }
    
    [role="menuitem"]:hover {
      background-color: ${colors.hoverColor} !important;
    }
    
    /* ==================== TOOLTIPS ==================== */
    [role="tooltip"],
    div[data-testid="HoverCard"] {
      background-color: ${colors.modalBg} !important;
      border-color: ${colors.borderColor} !important;
    }
    
    /* ==================== TABS ==================== */
    [role="tablist"],
    [role="tab"] {
      border-color: ${colors.borderColor} !important;
    }
    
    [role="tab"][aria-selected="true"] {
      border-bottom-color: ${colors.linkColor} !important;
      color: ${colors.textColor} !important;
    }
    
    /* ==================== SCROLLBAR ==================== */
    ::-webkit-scrollbar {
      width: 12px;
      background-color: ${colors.bgColor} !important;
    }
    
    ::-webkit-scrollbar-thumb {
      background-color: ${colors.borderColor} !important;
      border-radius: 6px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background-color: ${colors.hoverColor} !important;
    }
    
    /* ==================== LOADING SPINNER ==================== */
    [role="progressbar"] {
      color: ${colors.linkColor} !important;
    }
    
    /* ==================== BADGES / COUNTERS ==================== */
    [data-testid="app-text-transition-container"],
    span[data-testid="app-text-transition-container"] span {
      color: ${colors.secondaryText} !important;
    }
    
    /* ==================== FORCE OVERRIDES ==================== */
    /* Very aggressive Twitter inline styles */
    div[style*="background"],
    div[style*="backgroundColor"] {
      background-color: ${colors.postBg} !important;
    }
    
    div[style*="border-color"],
    div[style*="borderColor"] {
      border-color: ${colors.borderColor} !important;
    }
  `;
  
  document.head.appendChild(styleEl);
}

// Load saved colors on page load
chrome.storage.sync.get(['colors'], (result) => {
  if (result.colors) {
    applyColors(result.colors);
  }
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateColors') {
    applyColors(request.colors);
  }
});

// Observer for dynamic DOM changes
const observer = new MutationObserver(() => {
  const styleEl = document.getElementById('twitter-custom-colors');
  if (!styleEl) {
    chrome.storage.sync.get(['colors'], (result) => {
      if (result.colors) {
        applyColors(result.colors);
      }
    });
  }
});

// Start observer
if (document.body) {
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
} else {
  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  });
}
