export const REPO_FULL_NAME = "cloud-itonami/app-itonami-business-edge" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-business-edge-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.businessedgerecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBusinessEdge" as const;
export const ONTOLOGY_DISPLAY_NAME = "Business Edge Record Layer" as const;
export const ONTOLOGY_SUMMARY = "Record-layer ontology for edge platform components, custom domains, API keys, tenant records, and sealed metering totals — no runtime execution, only governed state transitions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "businessEdgeRecordsToRepositoryAnchor",
    "fromObject": "EdgeComponent",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "businessEdgeRecordsToCanonicalParent",
    "fromObject": "EdgeComponent",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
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
  "TenantRecord": "entityId",
  "MeteringTotal": "entityId"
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
  "bind-custom-domain": {
    "objectType": "CustomDomainBinding",
    "primaryKey": "entityId"
  },
  "revoke-api-key": {
    "objectType": "ApiKeyMetadata",
    "primaryKey": "entityId"
  },
  "seal-metering-total": {
    "objectType": "MeteringTotal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
