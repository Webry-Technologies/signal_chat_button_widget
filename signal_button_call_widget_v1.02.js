// Wait for the document to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Create the CSS styles for the button
  // These styles mimic the Tailwind classes from the HTML example.
  const styles = `
    .signal-float-button {
      position: fixed;
      bottom: 1.5rem; /* 6 * 0.25rem = 24px */
      right: 1.5rem; /* 6 * 0.25rem = 24px */
      background-color: #2563EB; /* bg-blue-600 */
      color: white;
      font-weight: 500; /* font-medium */
      padding-top: 0.75rem; /* py-3 */
      padding-bottom: 0.75rem;
      padding-left: 1rem; /* px-4 */
      padding-right: 1rem;
      border-radius: 9999px; /* rounded-full */
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* shadow-lg */
      display: flex;
      align-items: center;
      column-gap: 0.75rem; /* space-x-3 */
      z-index: 50;
      transition: background-color 0.3s ease-in-out;
      text-decoration: none;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    }

    .signal-float-button:hover {
      background-color: #1D4ED8; /* hover:bg-blue-700 */
    }

    .signal-float-button svg {
      height: 1.5rem; /* h-6 */
      width: 1.5rem; /* w-6 */
    }
    
    .signal-float-button span {
        font-weight: 600; /* font-semibold */
    }
  `;

  // Create a <style> element and add the styles to the page's <head>
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);

  // 2. Create the button element (<a> tag)
  const floatButton = document.createElement("a");
  floatButton.href = "https://signal.me/#p/+8801904473135";
  floatButton.target = "_blank";
  floatButton.rel = "noopener noreferrer";
  floatButton.className = "signal-float-button";

  // 3. Create the SVG icon and the text
  floatButton.innerHTML = `
    <!-- Simple Signal-like SVG icon -->
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm-1 3v2h2V8h-2zm0 4v6h2v-6h-2z"/>
    </svg>
    <span class="font-semibold">Chat on Signal</span>
  `;

  // 4. Add the button to the page's <body>
  document.body.appendChild(floatButton);
});