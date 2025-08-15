// Background Service Worker - Simplified version to avoid compatibility issues
console.log('LANL Data Extractor background script started');

// Listen for extension install events
chrome.runtime.onInstalled.addListener((details) => {
  console.log('LANL Data Extractor installed/updated');
});

// Listen for tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && 
      tab.url && 
      tab.url.includes('aphysics2.lanl.gov')) {
    console.log('LANL website page detected');
  }
});

// Listen for keyboard shortcuts
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'extract-data') {
    console.log('Keyboard shortcut triggered data extraction');
    
    try {
      // Get current active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      // Check if on LANL website
      if (tab.url && tab.url.includes('aphysics2.lanl.gov')) {
        // Send extract data command to content script
        chrome.tabs.sendMessage(tab.id, { action: 'extractData' }, async (response) => {
          if (response && response.success) {
            // Get last saved directory preference
            const storage = await chrome.storage.local.get(['lastDownloadSubdir', 'suggestedFilename']);
            const lastSubdir = storage.lastDownloadSubdir || '';
            const suggestedName = storage.suggestedFilename || 'untitled.tops';
            
            // Generate suggested filename 
            let suggestedFilename = suggestedName;
            if (lastSubdir) {
              const cleanSubdir = lastSubdir.replace(/[\\\/]+$/, '');
              suggestedFilename = `${cleanSubdir}/${suggestedName}`;
            }
            
            // Auto download data
            const blob = new Blob([response.data], { type: 'application/octet-stream' });
            const url = URL.createObjectURL(blob);
            
            const downloadId = chrome.downloads.download({
              url: url,
              filename: suggestedFilename,
              saveAs: true,
              conflictAction: 'uniquify'
            });
            
            // Listen for download completion to save path
            chrome.downloads.onChanged.addListener(function onChanged(downloadDelta) {
              if (downloadDelta.id === downloadId) {
                if (downloadDelta.state && downloadDelta.state.current === 'complete') {
                  chrome.downloads.search({id: downloadId}, (downloads) => {
                    if (downloads && downloads.length > 0) {
                      const download = downloads[0];
                      const fullPath = download.filename;
                      
                      if (fullPath) {
                        const pathSeparator = fullPath.includes('\\') ? '\\' : '/';
                        const pathParts = fullPath.split(pathSeparator);
                        const fileName = pathParts.pop();
                        
                        chrome.storage.local.set({ suggestedFilename: fileName });
                        
                        if (pathParts.length > 0) {
                          const subdirPath = pathParts.join('/');
                          chrome.storage.local.set({ lastDownloadSubdir: subdirPath });
                          console.log('快捷键保存子目录:', subdirPath);
                        } else {
                          chrome.storage.local.remove(['lastDownloadSubdir']);
                          console.log('快捷键文件保存在Downloads根目录');
                        }
                      }
                    }
                  });
                }
                
                if (downloadDelta.state && 
                    (downloadDelta.state.current === 'complete' || downloadDelta.state.current === 'interrupted')) {
                  chrome.downloads.onChanged.removeListener(onChanged);
                }
              }
            });
            
            setTimeout(() => URL.revokeObjectURL(url), 1000);
          }
        });
      }
    } catch (error) {
      console.error('Keyboard shortcut data extraction failed:', error);
    }
  }
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received:', request);
  
  if (request.action === 'ping') {
    sendResponse({ status: 'pong' });
  }
  
  return true;
});