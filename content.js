// Chrome extension content script to replace "2025" with "2015" on YouTube pages
// Only affects display text, not input fields or actual data

(function() {
    'use strict';

    // Function to check if an element should be excluded from text replacement
    function shouldExcludeElement(element) {
        if (!element || !element.tagName) return true;
        
        const tagName = element.tagName.toLowerCase();
        const excludedTags = ['input', 'textarea', 'script', 'style', 'noscript'];
        
        // Exclude form elements and elements with contenteditable
        if (excludedTags.includes(tagName) || 
            element.contentEditable === 'true' || 
            element.isContentEditable) {
            return true;
        }
        
        // Exclude elements that might contain user input or metadata
        if (element.classList && (
            element.classList.contains('input') ||
            element.classList.contains('textarea') ||
            element.classList.contains('editable')
        )) {
            return true;
        }
        
        return false;
    }

    // Function to replace text in a single text node
    function replaceTextInNode(textNode) {
        if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;
        
        const originalText = textNode.textContent;
        if (originalText.includes('2025')) {
            const newText = originalText.replace(/2025/g, '2015');
            textNode.textContent = newText;
        }
    }

    // Function to process all text nodes in an element
    function processTextNodes(element) {
        if (shouldExcludeElement(element)) return;
        
        // Create a TreeWalker to find all text nodes
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    // Skip text nodes inside excluded elements
                    if (shouldExcludeElement(node.parentElement)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        const textNodes = [];
        let node;
        
        // Collect all text nodes first to avoid modifying while iterating
        while (node = walker.nextNode()) {
            textNodes.push(node);
        }
        
        // Replace text in collected nodes
        textNodes.forEach(replaceTextInNode);
    }

    // Function to handle initial page load and process all existing content
    function processPage() {
        console.log('Time Shift: Processing YouTube page for 2025 → 2015 replacements');
        processTextNodes(document.body);
    }

    // Set up MutationObserver to watch for dynamically loaded content
    function setupMutationObserver() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                // Process newly added nodes
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        processTextNodes(node);
                    } else if (node.nodeType === Node.TEXT_NODE) {
                        replaceTextInNode(node);
                    }
                });
                
                // Process modified text content
                if (mutation.type === 'characterData' && 
                    mutation.target.nodeType === Node.TEXT_NODE) {
                    replaceTextInNode(mutation.target);
                }
            });
        });

        // Start observing the document with the configured parameters
        observer.observe(document.body, {
            childList: true,        // Watch for added/removed nodes
            subtree: true,          // Watch all descendants
            characterData: true     // Watch for text changes
        });

        console.log('Time Shift: MutationObserver started for dynamic content');
    }

    // Initialize the extension
    function initialize() {
        // Only run on YouTube domains
        if (!window.location.hostname.includes('youtube.com')) {
            return;
        }

        // Process existing content
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', processPage);
        } else {
            processPage();
        }

        // Set up observer for dynamic content
        setupMutationObserver();

        // Also process content when YouTube's SPA navigation occurs
        let lastUrl = location.href;
        new MutationObserver(function() {
            const url = location.href;
            if (url !== lastUrl) {
                lastUrl = url;
                // Small delay to let YouTube load the new content
                setTimeout(processPage, 500);
            }
        }).observe(document, { subtree: true, childList: true });
    }

    // Start the extension
    initialize();
})();