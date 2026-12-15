
export const supportKnowledge = [
  {
    id: "ai-wallet",
    title: "What is AI Wallet?",
    keywords: ["wallet", "ai wallet", "purpose", "account", "credentials"],
    content: `
AI Wallet lets visitors connect AI accounts they already use to websites that use TensorPass AI Connect.

Supported options include ChatGPT, Claude, Gemini, Grok, Muse, GLM, Qwen, MiniMax, Kimi, OpenRouter, CodeBuddy, MiMo, Nous Portal, TensorPass plans and supported provider API keys.

The wallet keeps provider credentials in its encrypted vault. Websites do not receive the visitor's provider passwords, sign-in tokens or API keys.

The visitor chooses which account answers their questions.
    `
  },
  {
    id: "ai-wallet-installation",
    title: "Installing AI Wallet",
    keywords: ["install", "installation", "browser", "chrome", "firefox", "extension", "mobile"],
    content: `
AI Wallet is available through different installation options depending on the device and browser.

Desktop:
- Chrome, Edge, Brave and Opera use the Chrome Web Store version.
- Desktop Firefox uses the Firefox Add-ons version.

Apple devices:
- On iPhone and iPad, the TensorPass app provides AI Wallet support for Safari and includes its own browser.

Android:
- The TensorPass app is available on Google Play.
- Chrome and other Chromium browsers can reach its wallet through a local connection.

For desktop Chromium browsers, install AI Wallet from the Chrome Web Store. For Firefox, use Firefox Add-ons.

On mobile, use the relevant TensorPass app.

After installation, open the wallet and connect an available AI account.

Never ask a visitor to share their wallet password, recovery words or provider API key with a support agent.
    `
  },
  {
    id: "connect-ai",
    title: "Connecting an AI account",
    keywords: ["connect", "connecting", "chatgpt", "claude", "gemini", "account", "sign in"],
    content: `
To use AI Connect:

1. Install or open AI Wallet using a supported browser or device.
2. Connect an available AI account in the wallet.
3. Visit a website that uses TensorPass AI Connect.
4. On the first connection, approve the website when the wallet requests permission.
5. Select an available AI account to answer questions.

A website approved during an earlier visit can reconnect without requiring another approval click.

The visitor's chosen account handles the AI request. Provider credentials remain in the wallet.
    `
  },
  {
    id: "supported-providers",
    title: "Supported AI accounts and providers",
    keywords: ["supported", "providers", "accounts", "chatgpt", "claude", "gemini", "grok", "openrouter", "api key"],
    content: `
AI Wallet supports these account options:

- ChatGPT
- Claude
- Gemini
- Grok
- Muse (Meta)
- GLM (Z.ai)
- Qwen
- MiniMax
- Kimi
- OpenRouter
- CodeBuddy
- MiMo (Xiaomi)
- Nous Portal
- TensorPass monthly plan

Supported API key providers include DeepSeek, OpenAI, Gemini, Anthropic, Mistral, Perplexity and NVIDIA.

The way an account is connected and billed depends on the provider.

ChatGPT, Claude, Gemini and several other accounts use their respective plans. OpenRouter and Nous Portal use credits. TensorPass accounts use a TensorPass monthly plan. API key usage is charged to the account associated with that key.

The available models and connection methods can differ by provider.
    `
  },
  {
    id: "ai-connect",
    title: "How TensorPass AI Connect works",
    keywords: ["ai connect", "website", "chat", "sdk", "wallet", "architecture"],
    content: `
TensorPass AI Connect is an open-source SDK that lets websites provide AI features using the visitor's own AI account.

The basic request flow is:

1. The website's AI Connect SDK communicates with AI Wallet.
2. The wallet sends the request to the visitor's selected AI provider.
3. The provider generates a response.
4. The response is streamed back to the website.

The visitor's own account handles the AI inference. The website does not need to store the visitor's provider credentials or pay for each AI answer.

The visitor's usage counts against their own provider plan, credits or API key limits.

The website remains responsible for providing its own data and tools.
    `
  },
  {
    id: "mcp-functionality",
    title: "Understanding MCP and website tools",
    keywords: ["mcp", "tools", "server", "website data", "tool calls", "endpoint"],
    content: `
MCP stands for Model Context Protocol.

A website can expose its own data and functions through an MCP server. AI Connect makes the available tools accessible to the visitor's selected AI model.

When the model needs website information, it can request a tool. The website's SDK calls the relevant MCP tool, receives the result and sends that result back to the model.

An MCP server is needed when the AI feature needs to access the website's own data or tools.

A website does not necessarily need an MCP server if its AI feature does not need website-specific tools or data.

If website tools are not responding, possible areas to investigate include the website's MCP endpoint, tool registration and server availability. These are investigation areas, not confirmed diagnoses.
    `
  },
  {
    id: "website-without-wallet",
    title: "Using an AI Connect website without AI Wallet",
    keywords: ["without wallet", "no wallet", "install prompt", "visitor", "openrouter", "sign in"],
    content: `
When a visitor opens an AI Connect website without AI Wallet, the interface can show an installation step with a button appropriate to the visitor's browser or device.

Depending on the website configuration, it can also show web account sign-in options such as TensorPass and OpenRouter.

A question typed before installation or sign-in can remain on the screen and be submitted after the visitor connects.

Visitors without an existing AI account can be offered available account options in the wallet, including a TensorPass monthly plan and free ChatGPT and Muse accounts created during sign-in.

The exact sign-in options depend on the website configuration.
    `
  },
  {
    id: "privacy-and-security",
    title: "AI Wallet privacy and credential security",
    keywords: ["privacy", "security", "password", "api key", "credentials", "vault", "data"],
    content: `
AI Wallet keeps provider credentials in its encrypted wallet vault.

The wallet does not return provider passwords, sign-in tokens or API keys to the website through its methods.

The wallet's background sends each credential only to the provider it belongs to.

The website can provide its own tools and receive the results needed for its AI feature, but it does not receive the visitor's provider credentials.

Support agents should never request a visitor's wallet password, recovery words, provider password or API key.

If a visitor is concerned about credential exposure, explain the documented separation between the wallet and the website. Do not make unsupported guarantees about unrelated website data or third-party services.
    `
  },
  {
    id: "billing-and-usage",
    title: "Who pays for AI Connect usage?",
    keywords: ["billing", "payment", "cost", "credits", "plan", "usage", "inference", "subscription"],
    content: `
With TensorPass AI Connect, the visitor's selected AI account pays for each answer through its own plan, credits or API key.

The website is not billed for the visitor's AI answers through this arrangement.

Examples:
- ChatGPT plan usage counts against the visitor's ChatGPT plan.
- Claude plan usage counts against the visitor's Claude plan.
- OpenRouter usage counts against the visitor's OpenRouter credits.
- TensorPass account usage counts against the visitor's TensorPass monthly plan.
- API key usage is charged to the account associated with that key.

Each provider has its own usage limits and billing arrangements.

Do not invent subscription prices, refund policies, credit balances or account-specific billing details. Direct visitors to the relevant provider or TensorPass account information for details that are not available in the documentation.
    `
  },
  {
    id: "wallet-errors",
    title: "AI Wallet and AI Connect error handling",
    keywords: ["error", "failure", "plan inactive", "account signed out", "account limit", "site daily limit", "wallet locked", "wallet stopped"],
    content: `
The TensorPass documentation identifies these AI Connect and wallet failure codes:

- plan_inactive
- account_signed_out
- account_limit
- site_daily_limit
- wallet_locked
- wallet_stopped

The error code identifies a failure category. Do not assume a specific cause or invent a resolution when the available documentation does not explain it.

When a visitor reports an error:

1. Ask for the exact error code or message displayed.
2. Ask which AI provider or account they selected.
3. Establish whether the problem happens on one website or multiple websites.
4. Use the available documented troubleshooting information.
5. If the cause remains unclear, recommend escalation to TensorPass support.

A failure without a recognised code may also be reported through its status. The documentation describes HTTP 429 as an account limit, HTTP 5xx as a provider outage, and other statuses as a general failure.

Do not request passwords, recovery words or API keys during troubleshooting.
    `
  },
  {
    id: "wallet-not-responding",
    title: "AI Wallet or website tools are not responding",
    keywords: ["not responding", "not working", "tools unavailable", "mcp error", "wallet error", "failed"],
    content: `
These are preliminary troubleshooting checks. They are not a confirmed official diagnosis for every failure.

1. Confirm that AI Wallet is installed and enabled in the browser or app being used.
2. Confirm that an AI account is connected and available.
3. Check whether the website has been approved in AI Wallet.
4. Confirm that the visitor has selected an available AI account.
5. Refresh the website and try again.
6. If website tools are failing, investigate whether the website's MCP endpoint is accessible and its tools are responding.

If the issue continues, collect the exact error message, selected provider and whether the issue affects one website or multiple websites.

Do not claim that these checks have fixed the problem unless the visitor confirms it.
    `
  }
];
