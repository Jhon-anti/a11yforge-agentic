// Public read-only actions shared with any peer Open Agentic Web site via the hidden action bridge frame.
import {
  auditHtmlSnippet,
  BENCHMARK_COHORTS,
  filterBenchmark2026,
  PRESET_DEFINITIONS,
  solveContrastPair
} from "../js/compliance-core.js";
import { trustedHtml } from "../runtime/trusted-types.js";

class BridgeActions {
  static EVERY_SITE = ["*"];
  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(BridgeActions.readStateAction());
    actions.register(BridgeActions.inspectHtmlAction());
    actions.register(BridgeActions.solveContrastAction());
    actions.register(BridgeActions.queryBenchmarkAction());
  }

  static readStateAction() {
    return {
      name: "get_desk_state",
      description:
        "Read public A11yForge workbench presets, supported benchmark cohorts, and published page URLs (CLI repo, commercial packs, and 2026 benchmark). Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: BridgeActions.readState
    };
  }

  static async readState() {
    const page = await BridgeActions.readPage(BridgeActions.PAGE);
    const partnerUrl = page.querySelector("#partner-deadline-link")?.getAttribute("href") || "https://deadline-desk-agent.pages.dev/";
    const cliRepoUrl = page.querySelector("#cli-repo-link")?.getAttribute("href") || "https://github.com/Jhon-anti/a11yforge";
    const commercialPacksUrl =
      page.querySelector("#commercial-packs-link")?.getAttribute("href") ||
      "https://jhon-anti.github.io/a11yforge/#order-builder";
    const mcpRegistryRef = page.querySelector("#mcp-registry-ref")?.textContent.trim() || "io.github.Jhon-anti/a11yforge (v1.1.0)";

    return {
      presets: Object.values(PRESET_DEFINITIONS).map((p) => ({
        id: p.id,
        label: p.label,
        domainContext: p.domainContext
      })),
      benchmarkView: BENCHMARK_COHORTS.all,
      pageFacts: {
        partnerDeadlineDeskUrl: partnerUrl,
        cliRepoUrl,
        commercialPacksUrl,
        mcpRegistryRef
      }
    };
  }

  static inspectHtmlAction() {
    return {
      name: "inspect_html_snippet",
      description:
        "Audit a provided HTML snippet for WCAG 2.2 AA and EN 301 549 defects and return deterministic HTML/CSS patches. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["html"],
        properties: {
          html: {
            type: "string",
            minLength: 1,
            maxLength: 25000,
            description: "Raw HTML markup to audit."
          }
        }
      },
      execute: (args) => auditHtmlSnippet(args.html)
    };
  }

  static solveContrastAction() {
    return {
      name: "solve_color_contrast",
      description:
        "Compute exact WCAG contrast ratio between foregroundHex and backgroundHex and return nearest hue-preserving AA (4.5:1) or AAA (7.0:1) hex patch. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["foregroundHex", "backgroundHex"],
        properties: {
          foregroundHex: {
            type: "string",
            minLength: 4,
            maxLength: 12,
            description: "Foreground hex color."
          },
          backgroundHex: {
            type: "string",
            minLength: 4,
            maxLength: 12,
            description: "Background hex color."
          },
          targetRatio: {
            type: "number",
            minimum: 3.0,
            maximum: 21.0,
            description: "Target contrast ratio (4.5 AA or 7.0 AAA)."
          }
        }
      },
      execute: (args) => solveContrastPair(args.foregroundHex, args.backgroundHex, args.targetRatio ?? 4.5)
    };
  }

  static queryBenchmarkAction() {
    return {
      name: "query_benchmark_2026",
      description:
        "Read anonymized 2026 empirical WCAG 2.2 AA & EN 301 549 failure metrics from the 103-site study filtered by cohort. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["cohort"],
        properties: {
          cohort: {
            type: "string",
            enum: Object.keys(BENCHMARK_COHORTS),
            description: "Cohort filter ID: all, agencies, ecommerce, saas, or overlays."
          }
        }
      },
      execute: (args) => filterBenchmark2026(args.cohort)
    };
  }

  static async readPage(url) {
    if (typeof DOMParser === "undefined") {
      throw new Error("Reading the site's page needs a browser.");
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`The site's page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = BridgeActions.registerActions;
