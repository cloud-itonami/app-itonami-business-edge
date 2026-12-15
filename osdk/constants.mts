export const REPO_FULL_NAME = "cloud-itonami/app-itonami-business-edge" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-business-edge-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.businessedgerecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBusinessEdge" as const;
export const ONTOLOGY_DISPLAY_NAME = "Business Edge Record Layer" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the record layer of an edge platform that tracks component lifecycle, custom domain bindings, API-key metadata, and sealed per-tenant metering totals across four AT Protocol collections." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/business-edge-records-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EdgeComponent": "entityId",
  "CustomDomainBinding": "entityId",
  "ApiKeyMetadata": "entityId",
  "MeteringTotal": "entityId",
  "TenantRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-edge-component": {
    "objectType": "EdgeComponent",
    "primaryKey": "entityId"
  },
  "activate-component-version": {
    "objectType": "EdgeComponent",
    "primaryKey": "entityId"
  },
  "seal-metering-total": {
    "objectType": "MeteringTotal",
    "primaryKey": "entityId"
  },
  "revoke-api-key": {
    "objectType": "ApiKeyMetadata",
    "primaryKey": "entityId"
  },
  "bind-custom-domain": {
    "objectType": "CustomDomainBinding",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
