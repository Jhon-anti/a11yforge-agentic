// Registers A11yForge Compliance Desk operations with the Open Agentic Web browser runtime.
import { App } from "./app.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.inspectHtmlAction());
    actions.register(SiteActions.solveContrastAction());
    actions.register(SiteActions.queryBenchmarkAction());
    actions.register(SiteActions.loadPresetAction());
    actions.register(SiteActions.sealDossierAction());
  }

  static readStateAction() {
    return {
      name: "get_desk_state",
      description:
        "Read the workbench version, loaded preset IDs, latest audit summary, contrast result, benchmark cohort, sealed count, and page URLs (Deadline Desk partner link, CLI repo, Commercial packs). Changes nothing. Call again in any turn needing expectedVersion or page links.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => App.page.getState()
    };
  }

  static inspectHtmlAction() {
    return {
      name: "inspect_html_snippet",
      description:
        "Audit a provided HTML snippet for WCAG 2.2 AA and EN 301 549 defects and return deterministic HTML/CSS patches. Changes nothing on the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["html"],
        properties: {
          html: {
            type: "string",
            minLength: 1,
            maxLength: 25000,
            description: "Raw HTML markup pasted by the visitor to audit."
          }
        }
      },
      execute: (args) => App.page.inspectMarkup(args.html)
    };
  }

  static solveContrastAction() {
    return {
      name: "solve_color_contrast",
      description:
        "Compute exact WCAG contrast ratio between foregroundHex and backgroundHex and return nearest hue-preserving AA (4.5:1) or AAA (7.0:1) hex patch. Changes nothing on the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["foregroundHex", "backgroundHex"],
        properties: {
          foregroundHex: {
            type: "string",
            minLength: 4,
            maxLength: 12,
            description: "Foreground text hex color, e.g. #8a94a6."
          },
          backgroundHex: {
            type: "string",
            minLength: 4,
            maxLength: 12,
            description: "Background hex color, e.g. #ffffff."
          },
          targetRatio: {
            type: "number",
            minimum: 3.0,
            maximum: 21.0,
            description: "Target WCAG contrast ratio: 4.5 for AA normal text, 7.0 for AAA."
          }
        }
      },
      execute: (args) => App.page.checkContrast(args.foregroundHex, args.backgroundHex, args.targetRatio ?? 4.5)
    };
  }

  static queryBenchmarkAction() {
    return {
      name: "query_benchmark_2026",
      description:
        "Read anonymized 2026 empirical WCAG 2.2 AA & EN 301 549 failure metrics from the 103-site study filtered by cohort. Changes nothing on the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["cohort"],
        properties: {
          cohort: {
            type: "string",
            enum: App.page.cohortIds(),
            description: "Cohort filter ID: all, agencies, ecommerce, saas, or overlays."
          }
        }
      },
      execute: (args) => App.page.queryBenchmark(args.cohort)
    };
  }

  static loadPresetAction() {
    return {
      name: "load_workbench_preset",
      description:
        "Call it only when the visitor asks to load or switch one of the built-in HTML workbench presets on the visible page. Returns the updated stateVersion and audit findings, or ok false.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["presetId"],
        properties: {
          presetId: {
            type: "string",
            enum: App.page.presetIds(),
            description: "Preset ID from website_get_desk_state."
          }
        }
      },
      execute: (args) => App.page.loadPreset(args.presetId)
    };
  }

  static sealDossierAction() {
    return {
      name: "seal_compliance_dossier",
      description:
        "Seal a tamper-evident SHA-256 VPAT 2.5 / EN 301 549 compliance dossier receipt for the current workbench audit. First ask the visitor for organizationName and targetStandard. In the turn you call it, call website_get_desk_state first and wait for its result to pass current expectedVersion. The browser asks the visitor to confirm.",
      effect: "irreversible",
      slyData: {
        writes: ["sealedReceiptToken"]
      },
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["organizationName", "targetStandard", "expectedVersion"],
        properties: {
          organizationName: {
            type: "string",
            maxLength: 120,
            description: "Organization or website name provided by the visitor (1-80 chars)."
          },
          targetStandard: {
            type: "string",
            enum: App.page.standardIds(),
            description: "Standard ID: EN_301_549_EAA, WCAG_22_AA, ONTARIO_AODA, or SECTION_508_VPAT25."
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "Latest stateVersion read in this turn via website_get_desk_state."
          }
        }
      },
      execute: (args) => App.page.sealComplianceDossier(args)
    };
  }
}

export const registerActions = SiteActions.registerActions;
