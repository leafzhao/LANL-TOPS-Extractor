document.addEventListener('DOMContentLoaded', function() {
  const extractBtn = document.getElementById('extractBtn');
  const status = document.getElementById('status');

  // Update status display
  function updateStatus(message, type = 'info') {
    status.textContent = message;
    status.className = `status ${type}`;
    
    // Auto clear success message after 3 seconds
    if (type === 'success') {
      setTimeout(() => {
        if (status.className.includes('success')) {
          updateStatus('Ready', 'info');
        }
      }, 3000);
    }
  }

  // Extract data button click event
  extractBtn.addEventListener('click', async function() {
    let retryCount = 0;
    const maxRetries = 3;
    
    async function attemptExtraction() {
      try {
        extractBtn.disabled = true;
        updateStatus(`Extracting data...${retryCount > 0 ? ` (Retry ${retryCount}/${maxRetries})` : ''}`, 'info');

        // Get current active tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        // Check if on correct website
        if (!tab.url.includes('aphysics2.lanl.gov')) {
          updateStatus('⚠️ Please open LANL website (aphysics2.lanl.gov)', 'error');
          extractBtn.disabled = false;
          return;
        }

        // Check if tab is accessible
        if (!tab.id) {
          throw new Error('Cannot access current tab');
        }

        // Send message to content script with timeout
        const response = await Promise.race([
          chrome.tabs.sendMessage(tab.id, { action: 'extractData' }),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Request timeout')), 10000)
          )
        ]);
      
      if (response.success) {
        // Get last saved directory preference
        const storage = await chrome.storage.local.get(['lastDownloadSubdir', 'suggestedFilename']);
        const lastSubdir = storage.lastDownloadSubdir || '';
        const suggestedName = storage.suggestedFilename || 'untitled.tops';
        
        // Generate suggested filename 
        let suggestedFilename = suggestedName;
        if (lastSubdir) {
          // 确保路径格式正确
          const cleanSubdir = lastSubdir.replace(/[\\\/]+$/, ''); // 移除末尾的斜杠
          suggestedFilename = `${cleanSubdir}/${suggestedName}`;
        }
        
        // Download data with explicit MIME type
        const blob = new Blob([response.data], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        
        const downloadId = await chrome.downloads.download({
          url: url,
          filename: suggestedFilename,
          saveAs: true,  // 总是显示保存对话框让用户选择位置
          conflictAction: 'uniquify'  // 如果文件名冲突则自动重命名
        });
        
        // Listen for download completion to save path
        chrome.downloads.onChanged.addListener(function onChanged(downloadDelta) {
          if (downloadDelta.id === downloadId) {
            // 获取下载完成状态
            if (downloadDelta.state && downloadDelta.state.current === 'complete') {
              // 获取完整的下载信息
              chrome.downloads.search({id: downloadId}, (downloads) => {
                if (downloads && downloads.length > 0) {
                  const download = downloads[0];
                  const fullPath = download.filename;
                  
                  if (fullPath) {
                    // 提取目录路径
                    const pathSeparator = fullPath.includes('\\') ? '\\' : '/';
                    const pathParts = fullPath.split(pathSeparator);
                    const fileName = pathParts.pop(); // 移除并获取文件名
                    
                    // 保存文件名作为下次的建议名称
                    chrome.storage.local.set({ suggestedFilename: fileName });
                    
                    if (pathParts.length > 0) {
                      const subdirPath = pathParts.join('/'); // 统一使用 / 作为内部存储格式
                      // 保存子目录路径
                      chrome.storage.local.set({ lastDownloadSubdir: subdirPath });
                      console.log('保存下载子目录:', subdirPath);
                      console.log('保存文件名建议:', fileName);
                    } else {
                      // 如果直接保存在Downloads根目录，清除记录的路径
                      chrome.storage.local.remove(['lastDownloadSubdir']);
                      console.log('文件保存在Downloads根目录，清除子目录记录');
                    }
                  }
                }
              });
            }
            
            // 如果下载完成或失败，移除监听器
            if (downloadDelta.state && 
                (downloadDelta.state.current === 'complete' || downloadDelta.state.current === 'interrupted')) {
              chrome.downloads.onChanged.removeListener(onChanged);
            }
          }
        });
        
        // Show data preview and save success message
        const preview = response.data.substring(0, 50).replace(/\s+/g, ' ').trim();
        updateStatus(`✅ Data saved! (${response.dataLength} characters)\n📄 ${preview}...`, 'success');
        
        // Clean up URL object
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        throw new Error(response.error || 'Data extraction failed');
      }
    } catch (error) {
      console.error('Error extracting data:', error);
      
      // Determine if should retry
      const shouldRetry = retryCount < maxRetries && 
        (error.message.includes('timeout') || 
         error.message.includes('access') ||
         error.message.includes('network') ||
         error.message.includes('connection'));
      
      if (shouldRetry) {
        retryCount++;
        updateStatus(`🔄 Network issue, retrying (${retryCount}/${maxRetries})...`, 'error');
        // Wait 1 second before retry
        setTimeout(() => attemptExtraction(), 1000);
        return;
      }
      
      // Final failure - provide more specific error message
      let errorMessage = '❌ Extraction failed';
      if (error.message.includes('found')) {
        errorMessage = '❌ No data found in page, please ensure page is fully loaded';
      } else if (error.message.includes('timeout')) {
        errorMessage = '❌ Request timeout, please check network connection';
      } else if (error.message.includes('connection')) {
        errorMessage = '❌ Network connection error, please retry';
      }
      
      updateStatus(errorMessage, 'error');
    } finally {
      extractBtn.disabled = false;
    }
  }
  
  // Start first attempt
  attemptExtraction();
  });


  // Check current page status
  async function checkPageStatus() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab.url.includes('aphysics2.lanl.gov')) {
        updateStatus('✅ Connected to LANL website', 'success');
      } else {
        updateStatus('💡 Please open LANL website to start extraction', 'info');
      }
    } catch (error) {
      updateStatus('Ready', 'info');
    }
  }

  // Check page status on initialization
  checkPageStatus();
});