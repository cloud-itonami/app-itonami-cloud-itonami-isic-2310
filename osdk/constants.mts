export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2310" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-231-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.glassmanufactureisic2310" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2310" as const;
export const ONTOLOGY_DISPLAY_NAME = "Glass Panel Batch & Glazing Conformance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for flat-glass manufacturing operations covering batch intake, glazing-standard verification, defect screening, flexural-strength testing, and shipment dispatch." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/glass-manufacture-isic-2310-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GlassPanelBatch": "entityId",
  "GlazingStandardRule": "entityId",
  "DefectScreeningRecord": "entityId",
  "FlexuralStrengthTest": "entityId",
  "BatchShipment": "entityId",
  "TemperingGovernorPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-glass-batch": {
    "objectType": "GlassPanelBatch",
    "primaryKey": "entityId"
  },
  "record-defect-screening": {
    "objectType": "DefectScreeningRecord",
    "primaryKey": "entityId"
  },
  "execute-flexural-test": {
    "objectType": "FlexuralStrengthTest",
    "primaryKey": "entityId"
  },
  "dispatch-batch-shipment": {
    "objectType": "BatchShipment",
    "primaryKey": "entityId"
  },
  "advance-governor-phase": {
    "objectType": "TemperingGovernorPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
