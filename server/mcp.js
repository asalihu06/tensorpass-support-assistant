
import { McpServer, createMcpHandler } from "@modelcontextprotocol/server";
import { toNodeHandler } from "@modelcontextprotocol/node";
import express from "express";
import * as z from "zod/v4";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { supportKnowledge } from "./knowledge.js";

// Resolve directories relative to this file.
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const publicDirectory = resolve(__dirname, "../public");

// Common words that do not help identify relevant articles.
const stopWords = new Set([
  "the", "is", "are", "am", "a", "an", "and", "or",
  "what", "how", "why", "when", "where", "who",
  "do", "does", "did", "can", "could", "would",
  "should", "my", "your", "our", "their", "i",
  "me", "we", "you", "it", "to", "for", "of",
  "in", "on", "at", "with", "about", "if",
  "using", "use", "through", "please", "tell"
]);

// Prepare search terms.
function getSearchTerms(query) {
  return query
    .toLowerCase()
    .split(/[^a-z0-9_]+/)
    .filter(term => term.length > 1 && !stopWords.has(term));
}

// Score articles based on the relevance of their content.
function searchKnowledgeBase(query) {
  const terms = getSearchTerms(query);

  if (terms.length === 0) {
    return [];
  }

  return supportKnowledge
    .map(article => {
      const title = article.title.toLowerCase();
      const keywords = article.keywords.join(" ").toLowerCase();
      const content = article.content.toLowerCase();

      let score = 0;

      for (const term of terms) {
        // Article title matches receive the highest weight.
        if (title.includes(term)) {
          score += 5;
        }

        // Explicit keywords receive more weight than body text.
        if (keywords.includes(term)) {
          score += 3;
        }

        // Content matches receive a smaller weight.
        if (content.includes(term)) {
          score += 1;
        }
      }

      // Give a small bonus for an exact phrase in the title.
      if (title.includes(query.toLowerCase().trim())) {
        score += 5;
      }

      return { ...article, score };
    })
    .filter(article => article.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

// Identify documented TensorPass error codes.
function identifyError(details) {
  const errorCodes = [
    "plan_inactive",
    "account_signed_out",
    "account_limit",
    "site_daily_limit",
    "wallet_locked",
    "wallet_stopped"
  ];

  return errorCodes.find(code => details.includes(code)) || null;
}

// Create the MCP server and register its tools.
const handler = createMcpHandler(() => {
  const server = new McpServer({
    name: "tensorpass-support-assistant",
    version: "1.1.0"
  });

  // TOOL 1: Search support documentation.
  server.registerTool(
    "search_support_docs",
    {
      description:
        "Search the TensorPass support knowledge base for information about AI Wallet, AI Connect, supported providers, billing, privacy, account connections and troubleshooting.",
      inputSchema: z.object({
        query: z.string().min(2).describe("The user's support question")
      })
    },
    async ({ query }) => {
      try {
        const results = searchKnowledgeBase(query);

        if (results.length === 0) {
          return {
            content: [{
              type: "text",
              text:
                "No relevant support documentation was found. Do not invent an answer. Ask the user to clarify their question or recommend contacting TensorPass support."
            }]
          };
        }

        return {
          content: [{
            type: "text",
            text: [
              `Found ${results.length} potentially relevant support article(s):`,
              "",
              ...results.map((article, index) =>
                `Article ${index + 1}: ${article.title}\n\n${article.content.trim()}`
              )
            ].join("\n\n---\n\n")
          }]
        };
      } catch (error) {
        console.error("Knowledge search error:", error);

        return {
          content: [{
            type: "text",
            text:
              "The support knowledge base could not be searched. Please try again or contact TensorPass support."
          }],
          isError: true
        };
      }
    }
  );

  // TOOL 2: Diagnose AI Wallet and AI Connect issues.
  server.registerTool(
    "diagnose_wallet_issue",
    {
      description:
        "Provide preliminary troubleshooting guidance for AI Wallet and TensorPass AI Connect problems. Use when a user reports connection failures, signed-out accounts, account limits, inactive plans, locked wallets, stopped wallets or unresponsive website tools.",
      inputSchema: z.object({
        issue: z.string().min(3).describe("Describe the problem"),
        errorMessage: z.string().optional().describe("The exact error message or error code"),
        provider: z.string().optional().describe("The selected AI provider"),
        httpStatus: z.number().int().optional().describe("HTTP status code, if available")
      })
    },
    async ({ issue, errorMessage, provider, httpStatus }) => {
      try {
        const details = [
          issue,
          errorMessage || ""
        ].join(" ").toLowerCase();

        const errorCode = identifyError(details);
        const checks = [];

        // Handle recognised TensorPass error codes.
        switch (errorCode) {
          case "account_signed_out":
            checks.push(
              "Open AI Wallet and check whether the selected AI account is still connected and available."
            );
            checks.push(
              "If the account is no longer connected, follow the provider's sign-in process in AI Wallet."
            );
            break;

          case "account_limit":
            checks.push(
              "Check which AI account is selected and whether its usage limits or available credits may have been reached."
            );
            checks.push(
              "The documentation identifies this as an account-limit category but does not specify the exact cause or a guaranteed fix."
            );
            break;

          case "plan_inactive":
            checks.push(
              "Check the status of the selected plan in the relevant account."
            );
            checks.push(
              "The documentation identifies this error code but does not specify a guaranteed resolution."
            );
            break;

          case "site_daily_limit":
            checks.push(
              "The reported code identifies a website daily-limit category. The available documentation does not specify the exact limit or how it resets."
            );
            break;

          case "wallet_locked":
            checks.push(
              "The reported code identifies a locked-wallet category. The available documentation does not specify the precise cause or recovery procedure."
            );
            break;

          case "wallet_stopped":
            checks.push(
              "The reported code identifies a stopped-wallet category. The available documentation does not specify the precise cause or recovery procedure."
            );
            break;

          default:
            checks.push(
              "Confirm that AI Wallet is installed and enabled in the browser or app being used."
            );
            checks.push(
              "Open AI Wallet and confirm that an AI account is connected and available."
            );
            checks.push(
              "Check whether the website has been approved in AI Wallet."
            );
            checks.push(
              "If website tools are failing, investigate whether the website's MCP endpoint is accessible and its tools are responding."
            );
        }

        // Handle HTTP status information when available.
        if (httpStatus === 429 || details.includes("429")) {
          checks.push(
            "HTTP 429 is documented as an account-limit category. Check the selected account and its applicable usage limits."
          );
        } else if (
          (httpStatus >= 500 && httpStatus <= 599) ||
          /\b5\d\d\b/.test(details)
        ) {
          checks.push(
            "The documentation associates HTTP 5xx responses with provider outages. The provider's service status may need to be checked."
          );
        }

        checks.push(
          "Refresh the website and try again."
        );

        checks.push(
          "If the issue continues, record the exact error message, selected provider and whether it affects one website or multiple websites."
        );

        return {
          content: [{
            type: "text",
            text: [
              "Initial troubleshooting guidance:",
              "",
              ...checks.map((check, index) => `${index + 1}. ${check}`),
              "",
              `Selected provider: ${provider || "Not provided"}`,
              `Recognised error code: ${errorCode || "None identified"}`,
              "",
              "These are preliminary checks. They do not confirm the root cause. If the issue remains unresolved, contact TensorPass support.",
              "",
              "Never share passwords, wallet recovery words or API keys with support agents."
            ].join("\n")
          }]
        };
      } catch (error) {
        console.error("Diagnostic tool error:", error);

        return {
          content: [{
            type: "text",
            text:
              "The diagnostic check could not be completed. Please try again or contact TensorPass support."
          }],
          isError: true
        };
      }
    }
  );

  return server;
});

// Create Express application.
const app = express();

// Serve the frontend.
app.use(express.static(publicDirectory));

// Connect the MCP handler.
const nodeHandler = toNodeHandler(handler);

app.all("/mcp", (req, res) => {
  void nodeHandler(req, res, req.body);
});

// Basic health-check endpoint.
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "TensorPass Support Assistant",
    version: "1.1.0"
  });
});

// Use the hosting provider's port when available.
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`TensorPass Support Assistant running on port ${PORT}`);
  console.log(`Website: http://localhost:${PORT}`);
  console.log(`MCP endpoint: http://localhost:${PORT}/mcp`);
});
