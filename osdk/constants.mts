export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7110" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-711-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.designgovernorisic7110" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7110" as const;
export const ONTOLOGY_DISPLAY_NAME = "Design Governor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ISIC Rev.5 7110 community architectural and engineering practice actor — commission intake, regulatory assessment, design verification, and certification delivery governed by a Design" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/design-governor-isic-7110-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommissionIntake": "entityId",
  "RegulatoryAssessment": "entityId",
  "DesignVerification": "entityId",
  "CertificationDelivery": "entityId",
  "PracticePhase": "entityId",
  "GovernorDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-commission": {
    "objectType": "CommissionIntake",
    "primaryKey": "entityId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "execute-design-verification": {
    "objectType": "DesignVerification",
    "primaryKey": "entityId"
  },
  "issue-certification": {
    "objectType": "CertificationDelivery",
    "primaryKey": "entityId"
  },
  "emit-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "advance-practice-phase": {
    "objectType": "PracticePhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
