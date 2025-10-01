// Theme38 Custom Styles

export const styles = `
  /* Animations */
  .fade-in {
    animation: fadeIn 0.6s ease-out;
  }

  .scale-in {
    animation: scaleIn 0.5s ease-out;
  }

  .slide-in {
    animation: slideIn 0.5s ease-out;
  }

  .brand-shadow {
    box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.3),
      0 10px 10px -5px rgba(59, 130, 246, 0.1);
  }

  .form-card {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }

  /* Keyframes */
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Custom gradient background */
  .bg-brand-gradient {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  /* Brand colors */
  .text-brand-success {
    color: #10b981;
  }

  .bg-brand-success {
    background-color: #10b981;
  }

  /* Layout and Container */
  .min-h-screen {
    min-height: 100vh;
  }

  .max-w-4xl {
    max-width: 56rem;
  }

  .max-w-2xl {
    max-width: 42rem;
  }

  .mx-auto {
    margin-left: auto;
    margin-right: auto;
  }

  /* Spacing */
  .p-4 {
    padding: 1rem;
  }

  .md\\:p-8 {
    padding: 2rem;
  }

  .p-6 {
    padding: 1.5rem;
  }

  .px-4 {
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .px-6 {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  .py-2 {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }

  .py-3 {
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }

  .mb-4 {
    margin-bottom: 1rem;
  }

  .mb-8 {
    margin-bottom: 2rem;
  }

  .mt-8 {
    margin-top: 2rem;
  }

  .mt-2 {
    margin-top: 0.5rem;
  }

  .ml-2 {
    margin-left: 0.5rem;
  }

  .pt-6 {
    padding-top: 1.5rem;
  }

  .mb-3 {
    margin-bottom: 0.75rem;
  }

  .border-b {
    border-bottom-width: 1px;
  }

  .duration-200 {
    transition-duration: 200ms;
  }

  .min-h-\\[120px\\] {
    min-height: 120px;
  }

  .min-h-\\[140px\\] {
    min-height: 140px;
  }

  .min-h-\\[100px\\] {
    min-height: 100px;
  }

  /* Focus states */
  .focus\\:ring-2:focus {
    --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
    --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
    box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
  }

  .focus\\:ring-primary\\/20:focus {
    --tw-ring-color: rgba(59, 130, 246, 0.2);
  }

  /* Border colors */
  .border-gray-300 {
    border-color: #d1d5db;
  }

  .space-y-8 > * + * {
    margin-top: 2rem;
  }

  .space-y-4 > * + * {
    margin-top: 1rem;
  }

  .space-y-2 > * + * {
    margin-top: 0.5rem;
  }

  .space-x-2 > * + * {
    margin-left: 0.5rem;
  }

  .gap-6 {
    gap: 1.5rem;
  }

  .gap-4 {
    gap: 1rem;
  }

  .gap-2 {
    gap: 0.5rem;
  }

  /* Flexbox */
  .flex {
    display: flex;
  }

  .flex-col {
    flex-direction: column;
  }

  .sm\\:flex-row {
    flex-direction: row;
  }

  .items-center {
    align-items: center;
  }

  .justify-between {
    justify-content: space-between;
  }

  .justify-center {
    justify-content: center;
  }

  /* Grid */
  .grid {
    display: grid;
  }

  .grid-cols-1 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }

  .grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .md\\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* Display */
  .hidden {
    display: none;
  }

  /* Typography */
  .text-center {
    text-align: center;
  }

  .text-4xl {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }

  .md\\:text-6xl {
    font-size: 3.75rem;
    line-height: 1;
  }

  .text-2xl {
    font-size: 1.5rem;
    line-height: 2rem;
  }

  .text-lg {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }

  .text-sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  .text-xs {
    font-size: 0.75rem;
    line-height: 1rem;
  }

  .text-xl {
    font-size: 1.25rem;
    line-height: 1.75rem;
  }

  .font-bold {
    font-weight: 700;
  }

  .font-semibold {
    font-weight: 600;
  }

  .font-medium {
    font-weight: 500;
  }

  /* Colors */
  .text-white {
    color: #ffffff;
  }

  .text-foreground {
    color: #111827;
  }

  .text-muted-foreground {
    color: #6b7280;
  }

  .text-gray-600 {
    color: #4b5563;
  }

  .text-primary {
    color: #3b82f6;
  }

  .text-primary-foreground {
    color: #ffffff;
  }

  .text-white\\/80 {
    color: rgba(255, 255, 255, 0.8);
  }

  .text-white\\/90 {
    color: rgba(255, 255, 255, 0.9);
  }

  /* Background Colors */
  .bg-primary {
    background-color: #3b82f6;
  }

  .bg-muted {
    background-color: #f3f4f6;
  }

  .bg-white\\/20 {
    background-color: rgba(255, 255, 255, 0.2);
  }

  .bg-white\\/10 {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .bg-brand-success\\/10 {
    background-color: rgba(16, 185, 129, 0.1);
  }

  .bg-gradient-to-r {
    background-image: linear-gradient(to right, var(--tw-gradient-stops));
  }

  .from-blue-500 {
    --tw-gradient-from: #3b82f6;
  }

  .to-purple-600 {
    --tw-gradient-to: #9333ea;
  }

  .from-blue-400 {
    --tw-gradient-from: #60a5fa;
  }

  .to-purple-500 {
    --tw-gradient-to: #a855f7;
  }

  .hover\\:from-blue-600\\:hover {
    --tw-gradient-from: #2563eb;
  }

  .hover\\:to-purple-700\\:hover {
    --tw-gradient-to: #7c3aed;
  }

  /* Specific gradient combinations */
  .bg-gradient-blue-purple {
    background: linear-gradient(to right, #60a5fa, #a855f7);
  }

  .bg-gradient-blue-purple-hover {
    background: linear-gradient(to right, #2563eb, #7c3aed);
  }

  .bg-gradient-white-blue {
    background: linear-gradient(to right, #ffffff, #bfdbfe);
  }

  /* Borders */
  .border {
    border-width: 1px;
  }

  .border-white\\/30 {
    border-color: rgba(255, 255, 255, 0.3);
  }

  .border-white\\/20 {
    border-color: rgba(255, 255, 255, 0.2);
  }

  /* Border Radius */
  .rounded-full {
    border-radius: 9999px;
  }

  .rounded-lg {
    border-radius: 0.5rem;
  }

  .rounded-md {
    border-radius: 0.375rem;
  }

  /* Shadows */
  .shadow-lg {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }

  /* Transitions */
  .transition-all {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  .duration-300 {
    transition-duration: 300ms;
  }

  /* Hover States */
  .hover\\:bg-white\\/10:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .hover\\:bg-primary\\/90:hover {
    background-color: rgba(59, 130, 246, 0.9);
  }

  /* Disabled States */
  .disabled\\:opacity-50:disabled {
    opacity: 0.5;
  }

  .disabled\\:cursor-not-allowed:disabled {
    cursor: not-allowed;
  }

  /* Responsive Design */
  @media (min-width: 768px) {
    .md\\:p-8 {
      padding: 2rem;
    }

    .md\\:text-6xl {
      font-size: 3.75rem;
      line-height: 1;
    }

    .md\\:grid-cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .md\\:grid-cols-3 {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .md\\:flex {
      display: flex;
    }

    .md\\:block {
      display: block;
    }
  }

  @media (min-width: 640px) {
    .sm\\:flex-row {
      flex-direction: row;
    }
  }

  /* Flex Wrap */
  .flex-wrap {
    flex-wrap: wrap;
  }

  /* Width and Height */
  .w-full {
    width: 100%;
  }

  .w-4 {
    width: 1rem;
  }

  .w-8 {
    width: 2rem;
  }

  .w-3 {
    width: 0.75rem;
  }

  .h-2 {
    height: 0.5rem;
  }

  .h-4 {
    height: 1rem;
  }

  .h-8 {
    height: 2rem;
  }

  .h-3 {
    height: 0.75rem;
  }

  /* Transform */
  .scale-125 {
    transform: scale(1.25);
  }

  /* Background Clip */
  .bg-clip-text {
    background-clip: text;
  }

  .text-transparent {
    color: transparent;
  }

  .from-white {
    --tw-gradient-from: #ffffff;
    --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(255, 255, 255, 0));
  }

  .to-blue-200 {
    --tw-gradient-to: #bfdbfe;
  }

  /* Fill */
  .fill-current {
    fill: currentColor;
  }

  /* Padding for badges */
  .px-3 {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }

  .py-1 {
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
  }
`;

// Inject styles into the document
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
