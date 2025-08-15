// Content Script - Runs on LANL website pages (Enhanced version)
console.log('LANL Data Extractor content script loaded (Enhanced version)');

// Text normalization function
function normalizeText(text) {
  if (!text) return '';
  
  // Convert non-breaking spaces (nbsp, U+00A0) to normal spaces (U+0020)
  text = text.replace(/\u00A0/g, ' ');
  
  // Normalize other types of whitespace characters
  text = text.replace(/[\u2000-\u200B\u2028\u2029\u202F\u205F\u3000]/g, ' ');
  
  // Ensure there's a space at the beginning (if original data needs it)
  if (text && !text.startsWith(' ') && text.startsWith('Number')) {
    text = ' ' + text;
  }
  
  return text;
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractData') {
    // Async processing to avoid blocking
    (async () => {
      try {
        console.log('Starting data extraction...');
        
        // Wait for page to fully load
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            if (document.readyState === 'complete') {
              resolve();
            } else {
              window.addEventListener('load', resolve, { once: true });
            }
          });
        }
        
        // Find elements containing data with retry mechanism
        let codeElement = document.querySelector('code.text-muted');
        let retryCount = 0;
        const maxRetries = 3;
        
        while (!codeElement && retryCount < maxRetries) {
          console.log(`Element not found, waiting for retry... (${retryCount + 1}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, 1000));
          codeElement = document.querySelector('code.text-muted');
          retryCount++;
        }
      
      if (!codeElement) {
        console.log('code.text-muted element not found, trying alternative selectors...');
        
        // Try other possible selectors
        const alternatives = [
          'pre', 
          'code',
          '.results pre',
          '.results code',
          'div[style*="font-family: monospace"]',
          'div[style*="font-family:monospace"]',
          '.text-muted',
          '#results pre',
          '#results code'
        ];
        
        let foundElement = null;
        for (const selector of alternatives) {
          foundElement = document.querySelector(selector);
          if (foundElement) {
            console.log(`Found element using selector: ${selector}`);
            break;
          }
        }
        
        if (!foundElement) {
          // If still not found, try finding elements containing specific text
          const allElements = document.querySelectorAll('*');
          for (const element of allElements) {
            const text = element.textContent || '';
            if (text.includes('Number of T') && text.includes('TOPS results')) {
              foundElement = element;
              console.log('Found element by text content');
              break;
            }
          }
        }
        
        if (!foundElement) {
          sendResponse({
            success: false,
            error: 'No data-containing element found. Please ensure the page is fully loaded and contains result data.'
          });
          return;
        }
        
        // Use found element and normalize text
        let extractedData = foundElement.innerText || foundElement.textContent;
        extractedData = normalizeText(extractedData);
        
        if (!extractedData || extractedData.trim().length === 0) {
          sendResponse({
            success: false,
            error: 'Element found but no data content extracted'
          });
          return;
        }
        
        console.log(`Successfully extracted data, length: ${extractedData.length}`);
        console.log('Data preview:', extractedData.substring(0, 100) + '...');
        
        sendResponse({
          success: true,
          data: extractedData,
          dataLength: extractedData.length,
          extractedFrom: 'Alternative selector + normalization'
        });
        return;
      }
      
      // Extract text data and normalize
      let extractedData = codeElement.innerText;
      extractedData = normalizeText(extractedData);
      
      if (!extractedData || extractedData.trim().length === 0) {
        sendResponse({
          success: false,
          error: 'Found code.text-muted element but no data content extracted'
        });
        return;
      }
      
      console.log(`Successfully extracted data, length: ${extractedData.length}`);
      console.log('Data preview:', extractedData.substring(0, 100) + '...');
      
      // Check space character types
      const normalSpaces = (extractedData.match(/\u0020/g) || []).length;
      const nbSpaces = (extractedData.match(/\u00A0/g) || []).length;
      console.log(`Space statistics: normal spaces=${normalSpaces}, non-breaking spaces=${nbSpaces}`);
      
      sendResponse({
        success: true,
        data: extractedData,
        dataLength: extractedData.length,
        extractedFrom: 'code.text-muted + normalization'
      });
      
    } catch (error) {
      console.error('Error extracting data:', error);
      sendResponse({
        success: false,
        error: `Error extracting data: ${error.message}`
      });
    }
    })().catch(error => {
      console.error('Async processing error:', error);
      sendResponse({
        success: false,
        error: `Processing error: ${error.message}`
      });
    });
  }
  
  // Important: return true to keep message channel open
  return true;
});

// Initialization after page load
function initializeExtractor() {
  console.log('LANL Data Extractor initialization complete (Enhanced version)');
  
  // Check if page contains expected data
  const hasData = document.querySelector('code.text-muted') || 
                  document.body.textContent.includes('TOPS results') ||
                  document.body.textContent.includes('Number of T');
                  
  if (hasData) {
    console.log('✅ LANL data detected on page');
    
    // Check space character types
    const pageText = document.body.textContent;
    const normalSpaces = (pageText.match(/\u0020/g) || []).length;
    const nbSpaces = (pageText.match(/\u00A0/g) || []).length;
    console.log(`Page space statistics: normal spaces=${normalSpaces}, non-breaking spaces=${nbSpaces}`);
  } else {
    console.log('⚠️ LANL data not detected, please confirm page is correct');
  }
}

// Wait for DOM to load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeExtractor);
} else {
  initializeExtractor();
}

// Add visual hint functionality
function highlightDataElement() {
  const element = document.querySelector('code.text-muted');
  if (element) {
    element.style.border = '2px solid #4CAF50';
    element.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
    setTimeout(() => {
      element.style.border = '';
      element.style.backgroundColor = '';
    }, 3000);
  }
}

// Debug function
window.testLANLExtractor = function() {
  highlightDataElement();
  console.log('LANL Data Extractor test complete (Enhanced version)');
  
  // Test text normalization
  const testElement = document.querySelector('code.text-muted');
  if (testElement) {
    const rawText = testElement.innerText;
    const normalizedText = normalizeText(rawText);
    
    console.log('Original text length:', rawText.length);
    console.log('Normalized text length:', normalizedText.length);
    console.log('Original text first 50 chars:', JSON.stringify(rawText.substring(0, 50)));
    console.log('Normalized text first 50 chars:', JSON.stringify(normalizedText.substring(0, 50)));
  }
};