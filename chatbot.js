// chatbot.js — Bottom-right AI floating button & chat widget for all pages
(function () {
  const GEMINI_API_KEY = "AQ.Ab8RN6LyhLf4XnXKFK2fwYaYZjWXKx53MfbwhcHIhslEoITnHQ";
  const MODEL = "gemini-2.5-flash";

  const SYSTEM_PROMPT = `You are the justwanshot Trojan Defense Assistant. 
Help everyday users spot Trojan traps using simple, jargon-free intuition and perceivable signals (like .pdf.exe double extensions, mismatched SMS/Accessibility permissions, battery/data spikes, and lookalike links). 
Keep answers brief (2-4 short sentences or bullet points), calm, and practical.`;

  // Detect which page the user is currently on
  const pageTitle = document.title || "justwanshot";
  const pageLayer = pageTitle.includes("Understand")
    ? "Layer 1: Understand (4-stage Trojan lifecycle & safe teardown logs)"
    : pageTitle.includes("Prevent")
    ? "Layer 2: Prevent (If/Then decision tree, 5+3 checklist & 3-min checkup)"
    : "Layer 3: Verify (6-question intuition quiz & Safety Ambassador card)";

  // 1. Inject the Bottom-Right AI Button + Chat Box
  const container = document.createElement("div");
  container.innerHTML = `
    <!-- Bottom-Right Floating AI Button -->
    <button id="jwsAiBtn" type="button" aria-label="Open AI Assistant"
      class="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#4f8cff] hover:bg-blue-500 active:scale-95 text-white font-extrabold text-sm shadow-2xl border border-blue-300/30 transition cursor-pointer">
      <span class="text-base">✨</span>
      <span>AI Assistant</span>
    </button>

    <!-- Popup Chat Window (opens above the bottom-right button) -->
    <div id="jwsAiBox"
      class="hidden fixed bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl bg-[#161a22] border border-[#272d3a] shadow-2xl flex flex-col overflow-hidden">
      
      <!-- Header -->
      <div class="px-4 py-3 bg-[#1d222d] border-b border-[#272d3a] flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="w-7 h-7 rounded-lg bg-[#4f8cff]/20 border border-[#4f8cff]/40 flex items-center justify-center text-sm">🛡️</span>
          <div>
            <div class="text-xs font-extrabold text-white">justwanshot AI</div>
            <div class="text-[10px] text-[#22c55e] font-semibold">● Ask about links, files &amp; permissions</div>
          </div>
        </div>
        <button id="jwsAiClose" type="button" aria-label="Close AI Assistant"
          class="text-slate-400 hover:text-white text-xl leading-none px-1.5 cursor-pointer">&times;</button>
      </div>

      <!-- Messages -->
      <div id="jwsAiMessages" class="p-4 space-y-3 h-72 overflow-y-auto text-xs sm:text-sm bg-[#0f1115]/70">
        <div class="p-3 rounded-xl bg-[#1d222d] border border-[#272d3a] text-slate-200 leading-relaxed">
          Hi! Paste a suspicious message or link, ask about a file extension, or get help with anything on this page.
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" class="jws-ai-chip px-2.5 py-1 rounded-lg bg-[#161a22] hover:bg-[#1d222d] border border-[#272d3a] text-[11px] text-blue-300 cursor-pointer">What is .pdf.exe?</button>
          <button type="button" class="jws-ai-chip px-2.5 py-1 rounded-lg bg-[#161a22] hover:bg-[#1d222d] border border-[#272d3a] text-[11px] text-blue-300 cursor-pointer">Why is SMS permission risky?</button>
          <button type="button" class="jws-ai-chip px-2.5 py-1 rounded-lg bg-[#161a22] hover:bg-[#1d222d] border border-[#272d3a] text-[11px] text-blue-300 cursor-pointer">How do I spot fake links?</button>
        </div>
      </div>

      <!-- Input Bar -->
      <form id="jwsAiForm" class="p-2.5 bg-[#161a22] border-t border-[#272d3a] flex items-center gap-2">
        <input id="jwsAiInput" type="text" placeholder="Ask AI anything..."
          class="flex-1 px-3 py-2 rounded-xl bg-[#0f1115] border border-[#272d3a] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#4f8cff]" />
        <button type="submit"
          class="px-3.5 py-2 rounded-xl bg-[#4f8cff] hover:bg-blue-500 text-white font-bold text-xs transition cursor-pointer shrink-0">
          Send
        </button>
      </form>
    </div>
  `;
  document.body.appendChild(container);

  // Shift existing #toast up from bottom-5 to bottom-20 so it never overlaps the AI button
  const toast = document.getElementById("toast");
  if (toast) {
    toast.classList.remove("bottom-5");
    toast.classList.add("bottom-20");
  }

  // 2. Interactive Logic
  const aiBtn = document.getElementById("jwsAiBtn");
  const aiBox = document.getElementById("jwsAiBox");
  const aiClose = document.getElementById("jwsAiClose");
  const aiForm = document.getElementById("jwsAiForm");
  const aiInput = document.getElementById("jwsAiInput");
  const aiMessages = document.getElementById("jwsAiMessages");
  const history = [];

  aiBtn.addEventListener("click", () => {
    aiBox.classList.toggle("hidden");
    if (!aiBox.classList.contains("hidden")) aiInput.focus();
  });

  aiClose.addEventListener("click", () => aiBox.classList.add("hidden"));

  document.querySelectorAll(".jws-ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      aiInput.value = chip.textContent;
      aiForm.dispatchEvent(new Event("submit"));
    });
  });

  function addBubble(text, isUser) {
    const div = document.createElement("div");
    div.className = isUser
      ? "ml-8 p-3 rounded-xl bg-[#4f8cff] text-white leading-relaxed"
      : "mr-4 p-3 rounded-xl bg-[#1d222d] border border-[#272d3a] text-slate-200 leading-relaxed whitespace-pre-line";
    div.textContent = text;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return div;
  }

  aiForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = aiInput.value.trim();
    if (!q) return;

    aiInput.value = "";
    addBubble(q, true);
    const botBubble = addBubble("Thinking...", false);

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
      botBubble.textContent =
        "⚠️ Please paste your Google Gemini API key into chatbot.js (line 3) to activate live AI answers.";
      return;
    }

    history.push({ role: "user", parts: [{ text: q }] });

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: `${SYSTEM_PROMPT}\nCurrent page: ${pageLayer}.` }]
            },
            contents: history
          })
        }
      );

      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        data?.error?.message ||
        "Sorry, I couldn't generate a reply right now.";
      botBubble.textContent = reply;
      history.push({ role: "model", parts: [{ text: reply }] });
    } catch (err) {
      botBubble.textContent = "⚠️ Connection error. Please check your internet or API key.";
    }
  });
})();