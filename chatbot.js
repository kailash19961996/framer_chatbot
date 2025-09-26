// Create chatbot UI dynamically
const chatbotBox = document.createElement("div");
chatbotBox.id = "chatbot-box";

// Chatbot size configuration
const CHATBOT_CONFIG = {
  width: 350,
  defaultHeight: 600, // Start at max height
  minHeight: 450,
  maxHeight: 675,
  currentHeight: 600 // Start at max height
};

chatbotBox.style = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: ${CHATBOT_CONFIG.width}px;
  height: ${CHATBOT_CONFIG.currentHeight}px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: none;
  flex-direction: column;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1), 0 8px 25px rgba(0, 0, 0, 0.05);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  z-index: 9999;
  overflow: hidden;
  resize: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`;

chatbotBox.innerHTML = `
  <div id="resize-handle" style="
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 8px;
    cursor: ns-resize;
    background: transparent;
    z-index: 10;
    border-radius: 16px 16px 0 0;
  "></div>
  <div style="
    background: linear-gradient(135deg, rgba(139, 69, 199, 0.9) 0%, rgba(91, 134, 229, 0.9) 100%);
    backdrop-filter: blur(10px);
    color: white;
    padding: 16px 20px;
    border-radius: 16px 16px 0 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
  ">
    <div style="display: flex; align-items: center; gap: 12px;">
      <div id="chatbot-logo" style="
        width: 28px;
        height: 28px;
        background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
        border-radius: 50% 40% 60% 30%;
        border: 2px solid rgba(255, 255, 255, 0.8);
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 4px rgba(0,0,0,0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
        animation: headerFlubberBreath 3s ease-in-out infinite, headerFlubberMorph 5s ease-in-out infinite;
      ">
        <div style="width: 3px; height: 3px; background: rgba(139, 69, 199, 0.8); border-radius: 50%; animation: headerFlubberBlink 4s ease-in-out infinite;"></div>
        <div style="width: 3px; height: 3px; background: rgba(139, 69, 199, 0.8); border-radius: 50%; animation: headerFlubberBlink 4s ease-in-out infinite 0.1s;"></div>
      </div>
      <span style="font-weight: 500; font-size: 15px; letter-spacing: -0.2px; font-family: var(--chatbot-header-font);">Flubber</span>
    </div>
    <span style="
      cursor: pointer;
      padding: 8px;
      border-radius: 50%;
      transition: background-color 0.3s ease;
      font-size: 16px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      opacity: 0.8;
    " 
    onclick="closeChatbot()"
    onmouseover="this.style.backgroundColor='rgba(255,255,255,0.15)'; this.style.opacity='1'"
    onmouseout="this.style.backgroundColor='transparent'; this.style.opacity='0.8'">×</span>
  </div>
  <div style="
    height: 8px;
    background: linear-gradient(to bottom, rgba(139, 69, 199, 0.15) 0%, rgba(91, 134, 229, 0.08) 50%, transparent 100%);
    margin-bottom: -8px;
    position: relative;
    z-index: 1;
  "></div>
  <div id="chatbot-messages" style="
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    font-size: 14px;
    line-height: 1.5;
    background: linear-gradient(to bottom, rgba(139, 69, 199, 0.05) 0%, rgba(91, 134, 229, 0.02) 15%, transparent 35%);
  "></div>
  <div style="
    padding: 16px 20px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%);
    backdrop-filter: blur(10px);
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 0 0 16px 16px;
    display: flex;
    gap: 12px;
    align-items: center;
  ">
    <input id="chatbot-input" type="text" placeholder="Type your message..."
      style="
        border: 1px solid rgba(139, 69, 199, 0.2);
        border-radius: 12px;
        padding: 12px 16px;
        flex: 1;
        outline: none;
        font-size: 14px;
        font-family: inherit;
        transition: all 0.3s ease;
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(5px);
      "
      onfocus="this.style.borderColor='rgba(139, 69, 199, 0.5)'; this.style.boxShadow='0 0 0 3px rgba(139, 69, 199, 0.1)'"
      onblur="this.style.borderColor='rgba(139, 69, 199, 0.2)'; this.style.boxShadow='none'">
    <button id="send-button" style="
      background: linear-gradient(135deg, rgba(139, 69, 199, 0.9) 0%, rgba(91, 134, 229, 0.9) 100%);
      border: none;
      border-radius: 12px;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      color: white;
      font-size: 16px;
      backdrop-filter: blur(10px);
    " 
    onmouseover="this.style.transform='scale(1.05)'"
    onmouseout="this.style.transform='scale(1)'"
    onclick="if (!this.disabled) sendMessage()">→</button>
  </div>
`;

// Add CSS animations and modern styling
const style = document.createElement('style');
style.textContent = `
  
  @keyframes headerFlubberBreath {
    0%, 100% { 
      transform: scale(1); 
    }
    50% { 
      transform: scale(1.05); 
    }
  }
  
  @keyframes headerFlubberMorph {
    0%, 100% { 
      border-radius: 50% 40% 60% 30%; 
    }
    25% { 
      border-radius: 60% 30% 50% 40%; 
    }
    50% { 
      border-radius: 40% 60% 30% 50%; 
    }
    75% { 
      border-radius: 30% 50% 40% 60%; 
    }
  }
  
  @keyframes headerFlubberBlink {
    0%, 90%, 100% { 
      transform: scaleY(1); 
      opacity: 0.8; 
    }
    93% { 
      transform: scaleY(0.1); 
      opacity: 0.4; 
    }
  }
  
  @keyframes gentleFloat {
    0%, 100% { transform: translateY(0px) scale(1); }
    50% { transform: translateY(-2px) scale(1.02); }
  }
  
  @keyframes shakeAttention {
    0%, 100% { transform: translateX(0) scale(1); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-3px) scale(1.02); }
    20%, 40%, 60%, 80% { transform: translateX(3px) scale(1.02); }
  }
  
  @keyframes fadeSlideIn {
    0% { 
      transform: translateY(10px) scale(0.95);
      opacity: 0;
    }
    100% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }
  
  @keyframes fadeSlideOut {
    0% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    100% {
      transform: translateY(10px) scale(0.95);
      opacity: 0;
    }
  }
  
  @keyframes slideInFromLeft {
    0% {
      transform: translateX(-20px);
      opacity: 0;
    }
    100% {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutToLeft {
    0% {
      transform: translateX(0);
      opacity: 1;
    }
    100% {
      transform: translateX(-20px);
      opacity: 0;
    }
  }
  
  
  .professional-appear {
    animation: fadeSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }
  
  .professional-disappear {
    animation: fadeSlideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }
  
  /* Modern scrollbar styling */
  #chatbot-messages::-webkit-scrollbar {
    width: 3px;
  }
  
  #chatbot-messages::-webkit-scrollbar-track {
    background: transparent;
  }
  
  #chatbot-messages::-webkit-scrollbar-thumb {
    background: rgba(139, 69, 199, 0.2);
    border-radius: 2px;
  }
  
  #chatbot-messages::-webkit-scrollbar-thumb:hover {
    background: rgba(139, 69, 199, 0.3);
  }
  
  /* Firefox scrollbar */
  #chatbot-messages {
    scrollbar-width: thin;
    scrollbar-color: rgba(139, 69, 199, 0.2) transparent;
  }
  
  /* Text formatting styles */
  .product-name {
    color: rgba(139, 69, 199, 0.9);
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin: 8px 0 4px 0;
    display: block;
  }
  
  .benefit-item {
    display: flex;
    align-items: flex-start;
    color: rgba(91, 134, 229, 0.9);
    font-weight: 500;
    margin: 6px 0;
    padding-left: 4px;
    line-height: 1.4;
  }
  
  .benefit-item::before {
    content: "✨";
    margin-right: 8px;
    flex-shrink: 0;
  }
  
  .numbered-list-item, .bullet-list-item {
    display: flex;
    align-items: flex-start;
    margin: 8px 0;
    line-height: 1.5;
  }
  
  .list-number, .bullet {
    color: rgba(139, 69, 199, 0.8);
    font-weight: 600;
    margin-right: 10px;
    min-width: 24px;
    flex-shrink: 0;
  }
  
  .ai-message strong {
    color: rgba(139, 69, 199, 0.9);
    font-weight: 600;
  }
  
  .ai-message em {
    color: rgba(91, 134, 229, 0.9);
    font-style: italic;
  }
  
  .ai-message h3 {
    color: rgba(139, 69, 199, 0.9);
    font-weight: 600;
    font-size: 16px;
    margin: 12px 0 8px 0;
    border-bottom: 2px solid rgba(139, 69, 199, 0.2);
    padding-bottom: 4px;
  }
  
  .ai-message p {
    margin: 8px 0;
    line-height: 1.5;
  }
  
  .ai-message ul, .ai-message ol {
    margin: 8px 0;
    padding-left: 0;
  }
  
  .ai-message li {
    margin: 4px 0;
    list-style: none;
  }
  
  /* Streaming animation styles */
  .streaming-content {
    display: inline;
  }
  
  .streaming-dots {
    display: inline-flex;
    align-items: center;
  }
  
  @keyframes text-appear {
    0% { opacity: 0; transform: translateY(2px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  
  .streaming .streaming-content {
    animation: text-appear 0.3s ease-out;
  }
  
  .product-section {
    margin: 12px 0;
    padding: 8px 0;
    border-left: 3px solid rgba(139, 69, 199, 0.3);
    padding-left: 12px;
  }
  
  .usage-instruction {
    background: rgba(139, 69, 199, 0.1);
    border-radius: 8px;
    padding: 8px 12px;
    margin: 8px 0;
    font-weight: 500;
    color: rgba(139, 69, 199, 0.9);
  }
  
  /* Flubber chatbot button styles */
  .flubber-chatbot {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .flubber-body {
    position: relative;
    width: 60px;
    height: 60px;
    animation: flubber-float 3s ease-in-out infinite;
  }

  .flubber-core {
    position: relative;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #8B45C7 0%, #5B86E5 100%);
    border-radius: 50% 40% 60% 30%;
    animation: flubber-breathe 2.5s ease-in-out infinite,
               flubber-morph 6s ease-in-out infinite;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 2px solid rgba(255, 255, 255, 0.4);
    box-shadow: 0 6px 16px rgba(139, 69, 199, 0.4), 0 2px 6px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3);
  }

  .flubber-aura {
    position: absolute;
    top: -10px;
    left: -10px;
    right: -10px;
    bottom: -10px;
    background: radial-gradient(circle, rgba(139, 69, 199, 0.15) 0%, transparent 70%);
    border-radius: 50%;
    animation: flubber-aura-pulse 2s ease-in-out infinite;
  }

  .flubber-eye {
    width: 6px;
    height: 6px;
    background: #ffffff;
    border-radius: 50%;
    opacity: 0.9;
    animation: flubber-blink 4s ease-in-out infinite;
  }

  .flubber-eye.left {
    animation-delay: 0.1s;
  }

  .flubber-eye.right {
    animation-delay: 0.05s;
  }

  .flubber-stars {
    position: absolute;
    top: -15px;
    left: -15px;
    right: -15px;
    bottom: -15px;
  }

  .flubber-stars .star {
    position: absolute;
    width: 2px;
    height: 2px;
    background: rgba(139, 69, 199, 0.8);
    border-radius: 50%;
    animation: star-twinkle 2.5s ease-in-out infinite;
  }

  .flubber-stars .star:nth-child(1) {
    top: 8px;
    left: 15px;
    animation-delay: 0s;
  }

  .flubber-stars .star:nth-child(2) {
    top: 20px;
    right: 10px;
    animation-delay: 0.4s;
  }

  .flubber-stars .star:nth-child(3) {
    bottom: 15px;
    left: 10px;
    animation-delay: 0.8s;
  }

  .flubber-stars .star:nth-child(4) {
    bottom: 8px;
    right: 20px;
    animation-delay: 1.2s;
  }

  .flubber-stars .star:nth-child(5) {
    top: 3px;
    left: 50%;
    animation-delay: 1.6s;
  }

  .flubber-stars .star:nth-child(6) {
    left: 3px;
    top: 50%;
    animation-delay: 2s;
  }

  /* Flubber keyframe animations */
  @keyframes flubber-float {
    0%, 100% { 
      transform: translateY(0px) rotate(0deg); 
    }
    25% { 
      transform: translateY(-3px) rotate(1deg); 
    }
    50% { 
      transform: translateY(2px) rotate(0deg); 
    }
    75% { 
      transform: translateY(-1px) rotate(-1deg); 
    }
  }

  @keyframes flubber-breathe {
    0%, 100% { 
      transform: scale(1); 
    }
    50% { 
      transform: scale(1.06); 
    }
  }

  @keyframes flubber-morph {
    0%, 100% { 
      border-radius: 50% 40% 60% 30%; 
    }
    20% { 
      border-radius: 60% 30% 50% 40%; 
    }
    40% { 
      border-radius: 40% 60% 30% 50%; 
    }
    60% { 
      border-radius: 30% 50% 40% 60%; 
    }
    80% { 
      border-radius: 55% 35% 45% 55%; 
    }
  }

  @keyframes flubber-aura-pulse {
    0%, 100% { 
      opacity: 0.3; 
      transform: scale(1); 
    }
    50% { 
      opacity: 0.6; 
      transform: scale(1.1); 
    }
  }

  @keyframes flubber-blink {
    0%, 90%, 100% { 
      transform: scaleY(1); 
      opacity: 0.9; 
    }
    93% { 
      transform: scaleY(0.1); 
      opacity: 0.4; 
    }
  }

  @keyframes star-twinkle {
    0%, 100% { 
      opacity: 0.6; 
      transform: scale(1); 
    }
    50% { 
      opacity: 1; 
      transform: scale(1.2); 
    }
  }
  
  @keyframes star-suck {
    0% { 
      transform: scale(1) translate(0, 0); 
      opacity: 1; 
    }
    50% { 
      transform: scale(1.2) translate(-50%, -50%); 
      opacity: 0.8; 
    }
    100% { 
      transform: scale(0.1) translate(-50%, -50%); 
      opacity: 0; 
    }
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    .flubber-chatbot {
      width: 60px;
      height: 60px;
      bottom: 15px !important;
      right: 15px !important;
    }
    
    .flubber-body {
      width: 50px;
      height: 50px;
    }
    
    .flubber-core {
      border-width: 1.5px;
    }
    
    .flubber-eye {
      width: 5px;
      height: 5px;
    }
    
    .flubber-stars .star {
      width: 1.5px;
      height: 1.5px;
    }
    
    #chatbot-box {
      width: 90vw !important;
      max-width: 350px;
      height: 60vh !important; /* half-ish on tablets */
      max-height: 600px;
      right: 5vw !important;
      bottom: 5vw !important;
    }
    
    #chatbot-messages {
      padding: 15px !important;
      font-size: 13px !important;
    }
    
    .help-bubble {
      right: 20px !important;
      font-size: 8px !important;
      padding: 3px 6px !important;
      border-radius: 6px !important;
    }
    
    .help-bubble:nth-child(1) {
      bottom: 95px !important;
    }
    
    .help-bubble:nth-child(2) {
      bottom: 100px !important;
    }
    
    .help-bubble:nth-child(3) {
      bottom: 65px !important;
    }
  }

  @media (max-width: 480px) {
    .flubber-chatbot {
      width: 55px;
      height: 55px;
      bottom: 10px !important;
      right: 10px !important;
    }
    
    .flubber-body {
      width: 45px;
      height: 45px;
    }
    
    #chatbot-box {
      width: 95vw !important;
      height: 55vh !important; /* half-ish screen on phones */
      right: 2.5vw !important;
      bottom: 2.5vw !important;
      max-height: none !important;
    }
    
    #chatbot-messages {
      padding: 12px !important;
      font-size: 12px !important;
    }
    
    #chatbot-input {
      font-size: 14px !important;
      padding: 10px 14px !important;
    }
    
    #send-button {
      width: 35px !important;
      height: 35px !important;
      font-size: 14px !important;
    }
    
    .help-bubble {
      right: 15px !important;
      font-size: 7px !important;
      padding: 2px 5px !important;
      border-radius: 5px !important;
    }
    
    .help-bubble:nth-child(1) {
      bottom: 80px !important;
    }
    
    .help-bubble:nth-child(2) {
      bottom: 67px !important;
    }
    
    .help-bubble:nth-child(3) {
      bottom: 54px !important;
    }
  }
  
  @media (max-width: 320px) {
    .flubber-chatbot {
      width: 50px;
      height: 50px;
    }
    
    .flubber-body {
      width: 40px;
      height: 40px;
    }
    
    #chatbot-box {
      width: 98vw !important;
      height: 85vh !important;
      right: 1vw !important;
      bottom: 1vw !important;
    }
    
    .help-bubble {
      right: 12px !important;
      font-size: 6px !important;
      padding: 2px 4px !important;
      border-radius: 4px !important;
    }
    
    .help-bubble:nth-child(1) {
      bottom: 70px !important;
    }
    
    .help-bubble:nth-child(2) {
      bottom: 58px !important;
    }
    
    .help-bubble:nth-child(3) {
      bottom: 46px !important;
    }
  }

  /* Message bubble responsive styles */
  @media (max-width: 768px) {
    .user-message, .ai-message, .welcome-message {
      max-width: 85% !important;
      font-size: 13px !important;
      padding: 10px 14px !important;
      word-wrap: break-word !important;
      overflow-wrap: break-word !important;
      hyphens: auto !important;
    }
  }

  @media (max-width: 480px) {
    .user-message, .ai-message, .welcome-message {
      max-width: 90% !important;
      font-size: 12px !important;
      padding: 8px 12px !important;
      word-wrap: break-word !important;
      overflow-wrap: break-word !important;
      hyphens: auto !important;
      line-height: 1.3 !important;
    }
  }

  @media (max-width: 320px) {
    .user-message, .ai-message, .welcome-message {
      max-width: 95% !important;
      font-size: 11px !important;
      padding: 6px 10px !important;
    }
  }
`;

document.head.appendChild(style);

// Add root CSS variables (header font is configurable)
if (!document.getElementById('chatbot-root-vars')) {
  const rootVars = document.createElement('style');
  rootVars.id = 'chatbot-root-vars';
  rootVars.textContent = `
    :root {
      --chatbot-header-font: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
  `;
  document.head.appendChild(rootVars);
}

// Global wrapping fixes to prevent message overflow
if (!document.getElementById('chatbot-wrap-fixes')) {
  const wrapFix = document.createElement('style');
  wrapFix.id = 'chatbot-wrap-fixes';
  wrapFix.textContent = `
    .ai-message, .user-message, .welcome-message, .streaming .ai-message, .streaming-content {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      white-space: normal !important;
      hyphens: auto !important;
    }
    .ai-message *, .user-message * {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      white-space: normal !important;
      hyphens: auto !important;
    }
  `;
  document.head.appendChild(wrapFix);
}

document.body.appendChild(chatbotBox);

// Utility to change header font at runtime
function setHeaderFont(fontStack) {
  try {
    document.documentElement.style.setProperty('--chatbot-header-font', fontStack);
  } catch (_) { /* no-op */ }
}

// Global variables for chatbot state
let isChatbotOpen = false;
let helpBannerInterval;
let conversationHistory = [];
let hoverBannerTimeout;
let isHoverBannerVisible = false;
let isMouseOverFlubber = false;

// API Configuration
const API_CONFIG = {
  endpoint: 'https://lcmlqmsrml.execute-api.eu-west-2.amazonaws.com/prod/chat', // Replace with your actual API Gateway endpoint
  timeout: 30000 // 30 seconds timeout
};

// Add drag resize functionality
let isResizing = false;
let startY = 0;
let startHeight = 0;

function setupResizeHandle() {
  const resizeHandle = document.getElementById('resize-handle');
  
  resizeHandle.addEventListener('mousedown', function(e) {
    isResizing = true;
    startY = e.clientY;
    startHeight = CHATBOT_CONFIG.currentHeight;
    document.addEventListener('mousemove', handleResize);
    document.addEventListener('mouseup', stopResize);
    e.preventDefault();
  });
}

function handleResize(e) {
  if (!isResizing) return;
  
  const deltaY = startY - e.clientY; // Negative because we want to drag up to increase height
  const newHeight = Math.min(
    Math.max(startHeight + deltaY, CHATBOT_CONFIG.minHeight),
    CHATBOT_CONFIG.maxHeight
  );
  
  CHATBOT_CONFIG.currentHeight = newHeight;
  chatbotBox.style.height = newHeight + 'px';
}

function stopResize() {
  isResizing = false;
  document.removeEventListener('mousemove', handleResize);
  document.removeEventListener('mouseup', stopResize);
}

// Close chatbot function
function closeChatbot() {
  isChatbotOpen = false;
  chatbotBox.classList.add('professional-disappear');
  
  setTimeout(() => {
    chatbotBox.style.display = 'none';
    chatbotBox.classList.remove('professional-disappear');
    openButton.classList.add('professional-appear');
    openButton.style.display = 'flex';
    
    // Start help banner
    startHelpBanner();
  }, 300);
}

// Help banner functionality
function createHelpBanner(isHover = false) {
  // Don't create if one already exists
  if (document.getElementById('help-banner-container')) {
    return;
  }
  
  const helpBannerContainer = document.createElement('div');
  helpBannerContainer.id = 'help-banner-container';
  if (isHover) {
    helpBannerContainer.classList.add('hover-banner');
  }
  
  const messages = ['Need help?', 'Flubber here', 'Ask me anything'];
  const delays = [0, 300, 600]; // Staggered appearance
  
  messages.forEach((message, index) => {
    setTimeout(() => {
      const helpBubble = document.createElement('div');
      helpBubble.className = 'help-bubble';
      if (isHover) {
        helpBubble.classList.add('hover-bubble');
      }
      helpBubble.innerHTML = message;
      
      // Position all bubbles on top of Flubber with responsive positioning
      const screenWidth = window.innerWidth;
      let bottomPos, rightPos;
      
      if (screenWidth <= 320) {
        bottomPos = 70 + (index * 16);
        rightPos = 12;
      } else if (screenWidth <= 480) {
        bottomPos = 80 + (index * 19);
        rightPos = 15;
      } else if (screenWidth <= 768) {
        bottomPos = 95 + (index * 22);
        rightPos = 20;
      } else {
        bottomPos = 115 + (index * 30);
        rightPos = 25;
      }
      
      helpBubble.style = `
        position: fixed;
        bottom: ${bottomPos}px;
        right: ${rightPos}px;
        background: linear-gradient(135deg, rgba(139, 69, 199, 0.95) 0%, rgba(91, 134, 229, 0.95) 100%);
        backdrop-filter: blur(15px);
        color: white;
        padding: 4px 8px;
        border-radius: 8px;
        font-size: 9px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(139, 69, 199, 0.3), 0 2px 6px rgba(0, 0, 0, 0.1);
        z-index: ${9998 - index};
        cursor: pointer;
        animation: ${isHover ? 'fadeSlideIn' : 'slideInFromLeft'} 0.3s ease-out;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        border: 1px solid rgba(255, 255, 255, 0.2);
        letter-spacing: -0.1px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        white-space: nowrap;
      `;
      
      helpBubble.onmouseover = () => {
        helpBubble.style.transform = 'translateY(-1px) scale(1.02)';
        helpBubble.style.boxShadow = '0 6px 16px rgba(139, 69, 199, 0.4), 0 3px 8px rgba(0, 0, 0, 0.15)';
      };
      
      helpBubble.onmouseout = () => {
        helpBubble.style.transform = 'translateY(0) scale(1)';
        helpBubble.style.boxShadow = '0 4px 12px rgba(139, 69, 199, 0.3), 0 2px 6px rgba(0, 0, 0, 0.1)';
      };
      
      helpBubble.onclick = () => {
        openChatbot();
        removeAllHelpBubbles();
      };
      
      helpBannerContainer.appendChild(helpBubble);
      document.body.appendChild(helpBubble);
    }, delays[index]);
  });
  
  document.body.appendChild(helpBannerContainer);
  
  // Trigger shake animation when banner appears
  triggerShakeAttention();
  
  // Auto remove after 3 seconds (only if not hover banner)
  if (!isHover) {
    setTimeout(() => {
      if (document.getElementById('help-banner-container') && !helpBannerContainer.classList.contains('hover-banner')) {
        removeAllHelpBubbles();
      }
    }, 3000);
  }
  
  // Add resize handler to reposition bubbles
  const handleResize = () => {
    const bubbles = document.querySelectorAll('.help-bubble');
    bubbles.forEach((bubble, index) => {
      const screenWidth = window.innerWidth;
      let bottomPos, rightPos;
      
      if (screenWidth <= 320) {
        bottomPos = 70 + (index * 12);
        rightPos = 12;
      } else if (screenWidth <= 480) {
        bottomPos = 80 + (index * 13);
        rightPos = 15;
      } else if (screenWidth <= 768) {
        bottomPos = 95 + (index * 15);
        rightPos = 20;
      } else {
        bottomPos = 115 + (index * 25);
        rightPos = 25;
      }
      
      bubble.style.setProperty('bottom', `${bottomPos}px`, 'important');
      bubble.style.setProperty('right', `${rightPos}px`, 'important');
    });
  };
  
  // Remove existing listeners and add new one
  window.removeEventListener('resize', handleResize);
  window.addEventListener('resize', handleResize);
}

function startHelpBanner() {
  if (helpBannerInterval) clearInterval(helpBannerInterval);

  helpBannerInterval = setInterval(() => {
    if (!isChatbotOpen && !isMouseOverFlubber && !document.getElementById('help-banner-container')) {
      createHelpBanner();
    }
  }, 5000); // Show every 5 seconds
}

function removeAllHelpBubbles(includeHover = false) {
  const helpBubbles = document.querySelectorAll('.help-bubble');
  helpBubbles.forEach(bubble => {
    // Only remove hover bubbles if specifically requested
    if (includeHover || !bubble.classList.contains('hover-bubble')) {
      bubble.style.animation = 'slideOutToLeft 0.4s ease-in forwards';
      setTimeout(() => {
        if (document.body.contains(bubble)) {
          document.body.removeChild(bubble);
        }
      }, 400);
    }
  });
  
  const container = document.getElementById('help-banner-container');
  if (container && (includeHover || !container.classList.contains('hover-banner'))) {
    setTimeout(() => {
      if (document.body.contains(container)) {
        document.body.removeChild(container);
      }
    }, 500);
  }
  
  if (includeHover) {
    isHoverBannerVisible = false;
  }
}

function showHoverHelpBanner() {
  if (!isChatbotOpen && !isHoverBannerVisible) {
    isHoverBannerVisible = true;
    createHelpBanner(true);
  }
}

function hideHoverHelpBanner() {
  if (isHoverBannerVisible) {
    removeAllHelpBubbles(true); // Remove all bubbles including hover ones
  }
}

function stopHelpBanner() {
  if (helpBannerInterval) {
    clearInterval(helpBannerInterval);
    helpBannerInterval = null;
  }
  
  // Remove existing banners (including hover ones)
  removeAllHelpBubbles(true);
}

// Open chatbot function
function openChatbot() {
  isChatbotOpen = true;
  stopHelpBanner();
  
  openButton.classList.add('professional-disappear');
  
  setTimeout(() => {
    openButton.style.display = 'none';
    openButton.classList.remove('professional-disappear');
    chatbotBox.classList.add('professional-appear');
    chatbotBox.style.display = 'flex';
    
    // Add welcome message on first open
    const chatbox = document.getElementById("chatbot-messages");
    if (!chatbox.innerHTML.trim()) {
      chatbox.innerHTML = `
        <div class="welcome-message" style="
          background: rgba(248, 250, 252, 0.8);
          backdrop-filter: blur(5px);
          border-radius: 16px 16px 16px 4px;
          padding: 12px 16px;
          margin-bottom: 12px;
          border-left: 3px solid rgba(139, 69, 199, 0.4);
          box-shadow: 0 4px 12px rgba(139, 69, 199, 0.1), 0 2px 8px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          max-width: 75%;
          word-wrap: break-word;
          overflow-wrap: break-word;
        ">
          <div style="color: rgba(139, 69, 199, 0.9); font-weight: 600; margin-bottom: 8px;">
            ✨ Hi I am Flubber
          </div>
          <div style="color: rgba(71, 85, 105, 0.9); font-size: 14px; line-height: 1.4;">
            I'm here to help with any questions you might have related to Glow Superfoods. Feel free to ask me anything!
          </div>
        </div>
      `;
    }
    
    // Setup resize handle
    setTimeout(() => {
      setupResizeHandle();
    }, 100);
  }, 300);
}

// Floating button with flubber design
const openButton = document.createElement("div");
openButton.className = "flubber-chatbot";
openButton.innerHTML = `
  <div class="flubber-body">
    <div class="flubber-core">
      <div class="flubber-eye left"></div>
      <div class="flubber-eye right"></div>
    </div>
    <div class="flubber-aura"></div>
    <div class="flubber-stars">
      <div class="star"></div>
      <div class="star"></div>
      <div class="star"></div>
      <div class="star"></div>
      <div class="star"></div>
      <div class="star"></div>
    </div>
  </div>
`;
openButton.style = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 70px;
  height: 70px;
  cursor: pointer;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// Hover effects for visual feedback only

openButton.onmouseover = () => {
  isMouseOverFlubber = true;
  
  const flubberBody = openButton.querySelector('.flubber-body');
  if (flubberBody) {
    flubberBody.style.transform = "scale(1.1)";
    const flubberCore = openButton.querySelector('.flubber-core');
    if (flubberCore) {
      flubberCore.style.boxShadow = "0 15px 40px rgba(139, 69, 199, 0.5), 0 8px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.4)";
    }
    
    // Add suck effect to stars
    const stars = openButton.querySelectorAll('.star');
    stars.forEach((star, index) => {
      star.style.animation = `star-suck 0.6s ease-in-out forwards`;
      star.style.animationDelay = `${index * 0.05}s`;
    });
  }
  
  // Show help banner on hover and stop automatic banners
  clearInterval(helpBannerInterval);
  removeAllHelpBubbles(); // Remove any existing automatic bubbles
  showHoverHelpBanner();
};

openButton.onmouseout = () => {
  isMouseOverFlubber = false;
  
  const flubberBody = openButton.querySelector('.flubber-body');
  if (flubberBody) {
    flubberBody.style.transform = "scale(1)";
    const flubberCore = openButton.querySelector('.flubber-core');
    if (flubberCore) {
      flubberCore.style.boxShadow = "0 6px 16px rgba(139, 69, 199, 0.4), 0 2px 6px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)";
    }
    
    // Restore star animations
    const stars = openButton.querySelectorAll('.star');
    stars.forEach((star, index) => {
      star.style.animation = `star-twinkle 2.5s ease-in-out infinite`;
      star.style.animationDelay = `${index * 0.4}s`;
    });
  }
  
  // Hide hover bubbles when mouse leaves and restart automatic banners
  hideHoverHelpBanner();
  startHelpBanner();
};

// Add click functionality
openButton.onclick = () => {
  if (!isChatbotOpen) {
    openChatbot();
  }
};

// Add mobile touch support
openButton.ontouchstart = (e) => {
  // Trigger hover effect on touch start
  openButton.onmouseover();
};

openButton.ontouchend = (e) => {
  // Trigger mouse out effect
  openButton.onmouseout();
  // Open chatbot on touch end (like a click)
  setTimeout(() => {
    if (!isChatbotOpen) {
      openChatbot();
    }
  }, 100);
};

document.body.appendChild(openButton);

// Shake animation synchronized with help banner
function triggerShakeAttention() {
  if (!isChatbotOpen) {
    const flubberBody = openButton.querySelector('.flubber-body');
    if (flubberBody) {
      const currentAnimation = flubberBody.style.animation;
      flubberBody.style.animation = 'flubber-float 3s ease-in-out infinite, shakeAttention 0.6s ease-in-out';
      setTimeout(() => {
        flubberBody.style.animation = currentAnimation || 'flubber-float 3s ease-in-out infinite';
      }, 600);
    }
  }
}

// Start help banner on page load (limited to 3 times overall)
setTimeout(startHelpBanner, 3000);

// Handle input with word limit
document.getElementById("chatbot-input").addEventListener("keydown", (e) => {
  const input = e.target;
  if (input.disabled) {
    e.preventDefault();
    return;
  }
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Add word count validation
document.getElementById("chatbot-input").addEventListener("input", (e) => {
  const text = e.target.value;
  const words = text.trim().split(/\s+/).filter(word => word.length > 0);
  
  if (words.length > 150) {
    // Truncate to 150 words
    const truncated = words.slice(0, 150).join(' ');
    e.target.value = truncated;
    
    // Show warning
    showWordLimitWarning();
  }
});

function showWordLimitWarning() {
  const input = document.getElementById("chatbot-input");
  const originalBorder = input.style.borderColor;
  
  input.style.borderColor = 'rgba(220, 38, 38, 0.5)';
  input.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.1)';
  
  // Show tooltip
  const tooltip = document.createElement('div');
  tooltip.innerHTML = 'Maximum 150 words allowed';
  tooltip.style = `
    position: absolute;
    bottom: 60px;
    left: 20px;
    background: rgba(220, 38, 38, 0.9);
    color: white;
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 11px;
    z-index: 10000;
    animation: fadeSlideIn 0.3s ease-out;
  `;
  
  input.parentElement.style.position = 'relative';
  input.parentElement.appendChild(tooltip);
  
  setTimeout(() => {
    input.style.borderColor = originalBorder;
    input.style.boxShadow = 'none';
    if (tooltip.parentElement) {
      tooltip.parentElement.removeChild(tooltip);
    }
  }, 3000);
}

function sendMessage() {
  const input = document.getElementById("chatbot-input");
  const sendButton = document.getElementById("send-button");
  const msg = input.value.trim();
  if (!msg) return;
  
  // Disable input and send button during processing
  input.disabled = true;
  sendButton.disabled = true;
  input.style.opacity = '0.6';
  sendButton.style.opacity = '0.6';
  sendButton.style.cursor = 'not-allowed';

  const chatbox = document.getElementById("chatbot-messages");
  
  // User message styling
  chatbox.innerHTML += `
    <div style="
      display: flex;
      justify-content: flex-end;
      margin-bottom: 12px;
    ">
      <div class="user-message" style="
        background: linear-gradient(135deg, rgba(139, 69, 199, 0.9) 0%, rgba(91, 134, 229, 0.9) 100%);
        backdrop-filter: blur(10px);
        color: white;
        padding: 12px 16px;
        border-radius: 16px 16px 4px 16px;
        max-width: 75%;
        font-size: 14px;
        line-height: 1.4;
        box-shadow: 0 4px 12px rgba(139, 69, 199, 0.25), 0 2px 8px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.1);
        word-wrap: break-word;
        overflow-wrap: break-word;
      ">
        ${msg}
      </div>
    </div>
  `;
  input.value = "";

  // Show typing indicator with animated dots
  const typingId = 'typing-' + Date.now();
  chatbox.innerHTML += `
    <div id="${typingId}" style="
      display: flex;
      justify-content: flex-start;
      margin-bottom: 12px;
    ">
      <div style="
        background: rgba(248, 250, 252, 0.8);
        backdrop-filter: blur(5px);
        color: rgba(100, 116, 139, 0.8);
        padding: 12px 16px;
        border-radius: 16px 16px 16px 4px;
        max-width: 75%;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 8px;
        border: 1px solid rgba(255, 255, 255, 0.2);
      ">
        <div style="
          display: flex;
          gap: 4px;
          align-items: center;
        ">
          <div class="thinking-dot" style="width: 5px; height: 5px; background: rgba(139, 69, 199, 0.7); border-radius: 50%; animation: thinkingDots 1.5s infinite;"></div>
          <div class="thinking-dot" style="width: 5px; height: 5px; background: rgba(139, 69, 199, 0.7); border-radius: 50%; animation: thinkingDots 1.5s infinite 0.3s;"></div>
          <div class="thinking-dot" style="width: 5px; height: 5px; background: rgba(139, 69, 199, 0.7); border-radius: 50%; animation: thinkingDots 1.5s infinite 0.6s;"></div>
        </div>
        <span>Flubber is thinking...</span>
      </div>
    </div>
  `;

  // Add thinking dots animation
  if (!document.getElementById('thinking-dots-style')) {
    const thinkingStyle = document.createElement('style');
    thinkingStyle.id = 'thinking-dots-style';
    thinkingStyle.textContent = `
      @keyframes thinkingDots {
        0%, 80%, 100% { 
          transform: translateY(0); 
          opacity: 0.7;
        }
        40% { 
          transform: translateY(-3px); 
          opacity: 1;
        }
      }
      
      @keyframes bounce {
        0%, 60%, 100% { transform: translateY(0); }
        30% { transform: translateY(-10px); }
      }
    `;
    document.head.appendChild(thinkingStyle);
  }

  chatbox.scrollTop = chatbox.scrollHeight;

  // Remove typing indicator and create streaming container
  document.getElementById(typingId).remove();
  
  // Create streaming message container
  const streamingId = 'streaming-' + Date.now();
  chatbox.innerHTML += createStreamingContainer(streamingId);
  chatbox.scrollTop = chatbox.scrollHeight;
  
  // Add user message to conversation history
  conversationHistory.push({role: "user", content: msg});
  
  // Call Lambda function for AI response with streaming
  callLambdaFunction(msg)
    .then(response => {
      // Format the response
      const formattedResponse = formatAIResponse(response);
      
      // Add AI response to conversation history
      conversationHistory.push({role: "assistant", content: response});
      
      // Keep only last 10 messages for performance
      if (conversationHistory.length > 10) {
        conversationHistory = conversationHistory.slice(-10);
      }
      
      // Stream the response with typing effect
      streamResponse(streamingId, formattedResponse);
    })
    .catch(error => {
      const errorMessage = formatAIResponse("I apologize, but I'm having trouble connecting right now. Please try again in a moment! 🌸");
      streamResponse(streamingId, errorMessage, true);
      console.error('Error calling Lambda function:', error);
    });
}

// Function to call Lambda function via API Gateway
async function callLambdaFunction(message) {
  try {
    const response = await fetch(API_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        message: message,
        history: conversationHistory
      }),
      signal: AbortSignal.timeout(API_CONFIG.timeout)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Unknown error occurred');
    }

    return data.response;
  } catch (error) {
    console.error('Lambda function call failed:', error);
    
    // Fallback to local wellness response
    return getFallbackWellnessResponse(message);
  }
}

// Function to format AI response text with comprehensive formatting
function formatAIResponse(text) {
  if (!text) return '';
  
  let formatted = text;
  
  // Handle **PRODUCT NAME** format for product headers
  formatted = formatted.replace(/\*\*([A-Z\s\-–—]+(?:\([^)]+\))?)\*\*/g, '<div class="product-name">$1</div>');
  
  // Convert **bold** to <strong>
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Convert *italic* to <em>
  formatted = formatted.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  
  // Handle numbered lists (1. 2. 3.)
  formatted = formatted.replace(/^(\d+)\.\s(.+)$/gm, '<div class="numbered-list-item"><span class="list-number">$1.</span><span>$2</span></div>');
  
  // Handle bullet points starting with - (product benefits)
  formatted = formatted.replace(/^[-–—]\s(.+)$/gm, '<div class="benefit-item">$1</div>');
  
  // Handle usage instructions (Uso: or Use:)
  formatted = formatted.replace(/(Uso?:|Use:|Usage:)\s(.+)/gi, '<div class="usage-instruction"><strong>$1</strong> $2</div>');
  
  // Handle specifications (Especificaciones: or Specifications:)
  formatted = formatted.replace(/(Especificaciones?:|Specifications?:)\s(.+)/gi, '<div class="usage-instruction"><strong>$1</strong> $2</div>');
  
  // Convert multiple line breaks to paragraph breaks
  formatted = formatted.replace(/\n\s*\n/g, '</p><p>');
  
  // Convert single line breaks to <br> within content
  formatted = formatted.replace(/\n/g, '<br>');
  
  // Wrap content in paragraphs if not already structured
  if (!formatted.includes('<div class=') && !formatted.includes('<p>')) {
    formatted = '<p>' + formatted + '</p>';
  }
  
  // Clean up empty paragraphs
  formatted = formatted.replace(/<p>\s*<\/p>/g, '');
  
  // Handle product sections - group related content
  formatted = formatted.replace(/(<div class="product-name">.*?<\/div>)(.*?)(?=<div class="product-name">|$)/gs, 
    '<div class="product-section">$1$2</div>');
  
  return formatted;
}

// Function to create streaming container for typing animation
function createStreamingContainer(messageId) {
  return `
    <div id="${messageId}" style="
      display: flex;
      justify-content: flex-start;
      margin-bottom: 12px;
    ">
      <div class="ai-message streaming" style="
        background: rgba(248, 250, 252, 0.8);
        backdrop-filter: blur(5px);
        color: rgba(71, 85, 105, 0.9);
        padding: 12px 16px;
        border-radius: 16px 16px 16px 4px;
        max-width: 75%;
        font-size: 14px;
        line-height: 1.4;
        border-left: 3px solid rgba(139, 69, 199, 0.4);
        box-shadow: 0 4px 12px rgba(139, 69, 199, 0.1), 0 2px 8px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.2);
        word-wrap: break-word;
        overflow-wrap: break-word;
      ">
        <div class="streaming-content"></div>
        <div class="streaming-dots" style="
          display: inline-flex;
          gap: 2px;
          align-items: center;
          margin-left: 4px;
        ">
          <div class="thinking-dot" style="width: 3px; height: 3px; background: rgba(139, 69, 199, 0.7); border-radius: 50%; animation: thinkingDots 1.5s infinite;"></div>
          <div class="thinking-dot" style="width: 3px; height: 3px; background: rgba(139, 69, 199, 0.7); border-radius: 50%; animation: thinkingDots 1.5s infinite 0.3s;"></div>
          <div class="thinking-dot" style="width: 3px; height: 3px; background: rgba(139, 69, 199, 0.7); border-radius: 50%; animation: thinkingDots 1.5s infinite 0.6s;"></div>
        </div>
      </div>
    </div>
  `;
}

// Function to stream response with realistic typing effect
async function streamResponse(messageId, formattedText, isError = false) {
  const messageElement = document.getElementById(messageId);
  if (!messageElement) return;
  
  const contentElement = messageElement.querySelector('.streaming-content');
  const dotsElement = messageElement.querySelector('.streaming-dots');
  const chatbox = document.getElementById("chatbot-messages");
  
  // If error, change styling
  if (isError) {
    const messageDiv = messageElement.querySelector('.ai-message');
    messageDiv.style.borderLeft = '3px solid rgba(220, 38, 38, 0.4)';
    messageDiv.style.color = 'rgba(220, 38, 38, 0.9)';
  }
  
  // Split text into chunks for streaming - handle both plain text and HTML
  const chunks = createStreamingChunks(formattedText);
  let displayedContent = '';
  
  // Stream chunks with realistic typing speed
  for (let i = 0; i < chunks.length; i++) {
    displayedContent += chunks[i];
    contentElement.innerHTML = displayedContent;
    
    // Auto-scroll to keep the message visible
    chatbox.scrollTop = chatbox.scrollHeight;
    
    // Variable typing speed based on content type
    const delay = calculateTypingDelay(chunks[i]);
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  
  // Remove dots and streaming class
  if (dotsElement) dotsElement.remove();
  messageElement.querySelector('.ai-message').classList.remove('streaming');
  
  // Final scroll
  chatbox.scrollTop = chatbox.scrollHeight;
  
  // Re-enable input and send button after response is complete
  const inputEl = document.getElementById('chatbot-input');
  const sendButtonEl = document.getElementById('send-button');
  if (inputEl && sendButtonEl) {
    inputEl.disabled = false;
    sendButtonEl.disabled = false;
    inputEl.style.opacity = '1';
    sendButtonEl.style.opacity = '1';
    sendButtonEl.style.cursor = 'pointer';
    inputEl.focus();
  }
}

// Function to create streaming chunks from formatted text
function createStreamingChunks(formattedText) {
  const chunks = [];
  let currentChunk = '';
  let inTag = false;
  let tagStack = [];
  
  for (let i = 0; i < formattedText.length; i++) {
    const char = formattedText[i];
    
    if (char === '<') {
      inTag = true;
      currentChunk += char;
    } else if (char === '>') {
      inTag = false;
      currentChunk += char;
      
      // Check if it's a closing tag
      const tagMatch = currentChunk.match(/<\/?\w+[^>]*>$/);
      if (tagMatch) {
        const tag = tagMatch[0];
        if (tag.startsWith('</')) {
          // Closing tag - don't create chunk yet
        } else {
          // Opening tag - create chunk if we have content
          if (currentChunk.trim()) {
            chunks.push(currentChunk);
            currentChunk = '';
          }
        }
      }
    } else if (!inTag) {
      currentChunk += char;
      
      // Create chunks at word boundaries or after punctuation
      if ((char === ' ' || char === '.' || char === '!' || char === '?') && currentChunk.length > 15) {
        chunks.push(currentChunk);
        currentChunk = '';
      }
    } else {
      currentChunk += char;
    }
  }
  
  // Add remaining content
  if (currentChunk.trim()) {
    chunks.push(currentChunk);
  }
  
  // Filter out empty chunks
  return chunks.filter(chunk => chunk.trim().length > 0);
}

// Function to calculate typing delay based on content
function calculateTypingDelay(chunk) {
  // Faster for HTML tags
  if (chunk.includes('<') || chunk.includes('>')) {
    return 20;
  }
  
  // Slower for punctuation
  if (chunk.includes('.') || chunk.includes('!') || chunk.includes('?')) {
    return 100;
  }
  
  // Normal speed for regular text
  const baseDelay = 30;
  const lengthFactor = Math.min(chunk.length * 2, 50);
  return baseDelay + lengthFactor;
}

// Fallback function when API is unavailable
function getFallbackWellnessResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return "Hello there! 🌸 I'm having some connection issues, but I'm still here to help with your wellness journey!";
  }
  
  return "I'm experiencing some technical difficulties, but your wellness matters! 💚 Please try again in a moment, and remember to be kind to yourself today.";
}

// Legacy getWellnessResponse function removed - now using Lambda function API calls
