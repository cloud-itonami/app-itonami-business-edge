import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdgeComponent = defineObject({
  apiName: "EdgeComponent",
  displayName: "Edge Component",
  pluralDisplayName: "Edge Components",
  description: "A versioned WASM component record that exists in the edge registry but is not executed here.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentId: str(),
    version: int(),
    status: str(),
    cidDigest: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomDomainBinding = defineObject({
  apiName: "CustomDomainBinding",
  displayName: "Custom Domain Binding",
  pluralDisplayName: "Custom Domain Bindings",
  description: "A record linking a custom domain to an edge component for routing purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    tlsVerified: bool(),
    boundAt: ts(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiKeyMetadata = defineObject({
  apiName: "ApiKeyMetadata",
  displayName: "API Key Metadata",
  pluralDisplayName: "API Key Metadatas",
  description: "Metadata record for an issued API key — key material is never stored here.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyPrefix: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    revoked: bool(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenantRecord = defineObject({
  apiName: "TenantRecord",
  displayName: "Tenant Record",
  pluralDisplayName: "Tenant Records",
  description: "A record representing a tenant in the edge platform with associated quotas and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantId: str(),
    displayName: str(),
    quotaTier: str(),
    activeComponents: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeteringTotal = defineObject({
  apiName: "MeteringTotal",
  displayName: "Metering Total",
  pluralDisplayName: "Metering Totals",
  description: "A sealed daily usage total per tenant that cannot be read back by the substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meteringDate: ts(),
    invocationCount: int(),
    egressBytes: dbl(),
    sealed: bool(),
    sealedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenantOwnsComponent = defineLink({
  apiName: "tenantOwnsComponent",
  one: {
    object: objTenantRecord,
    metadata: {
      apiName: "ownedComponents",
      displayName: "ownedComponents",
      pluralDisplayName: "ownedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeComponent,
    metadata: {
      apiName: "owningTenant",
      displayName: "owningTenant",
      pluralDisplayName: "owningTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentBoundToDomain = defineLink({
  apiName: "componentBoundToDomain",
  one: {
    object: objEdgeComponent,
    metadata: {
      apiName: "domainBindings",
      displayName: "domainBindings",
      pluralDisplayName: "domainBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomDomainBinding,
    metadata: {
      apiName: "boundComponent",
      displayName: "boundComponent",
      pluralDisplayName: "boundComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantHasApiKey = defineLink({
  apiName: "tenantHasApiKey",
  one: {
    object: objTenantRecord,
    metadata: {
      apiName: "apiKeys",
      displayName: "apiKeys",
      pluralDisplayName: "apiKeys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiKeyMetadata,
    metadata: {
      apiName: "issuingTenant",
      displayName: "issuingTenant",
      pluralDisplayName: "issuingTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantMeteringTotal = defineLink({
  apiName: "tenantMeteringTotal",
  one: {
    object: objTenantRecord,
    metadata: {
      apiName: "meteringTotals",
      displayName: "meteringTotals",
      pluralDisplayName: "meteringTotals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeteringTotal,
    metadata: {
      apiName: "meteredTenant",
      displayName: "meteredTenant",
      pluralDisplayName: "meteredTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApiKeyAuthorizesComponent = defineLink({
  apiName: "apiKeyAuthorizesComponent",
  one: {
    object: objApiKeyMetadata,
    metadata: {
      apiName: "authorizedComponents",
      displayName: "authorizedComponents",
      pluralDisplayName: "authorizedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeComponent,
    metadata: {
      apiName: "authorizingKey",
      displayName: "authorizingKey",
      pluralDisplayName: "authorizingKey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "businessEdgeRecordsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "businessEdgeRecordsGovernedRecords",
      displayName: "businessEdgeRecordsGovernedRecords",
      pluralDisplayName: "businessEdgeRecordsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeComponent,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "businessEdgeRecordsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "businessEdgeRecordsDomainItems",
      displayName: "businessEdgeRecordsDomainItems",
      pluralDisplayName: "businessEdgeRecordsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeComponent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEdgeComponent = defineCreateObjectAction({
  objectType: objEdgeComponent,
  apiName: "register-edge-component",
  displayName: "Register Edge Component",
  description: "Creates a new EdgeComponent record with initial status of draft and computes the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentId: reqStr(),
    version: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComponentVersion = defineCreateObjectAction({
  objectType: objEdgeComponent,
  apiName: "activate-component-version",
  displayName: "Activate Component Version",
  description: "Transitions an EdgeComponent from draft to active status, requiring VALIDATE_AND_EXECUTE admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentId: reqStr(),
    version: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBindCustomDomain = defineCreateObjectAction({
  objectType: objCustomDomainBinding,
  apiName: "bind-custom-domain",
  displayName: "Bind Custom Domain",
  description: "Creates a CustomDomainBinding linking a domain to an edge component and initiates TLS verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    tlsVerified: reqBool(),
    boundAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeApiKey = defineCreateObjectAction({
  objectType: objApiKeyMetadata,
  apiName: "revoke-api-key",
  displayName: "Revoke API Key",
  description: "Marks an ApiKeyMetadata record as revoked and records the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyPrefix: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealMeteringTotal = defineCreateObjectAction({
  objectType: objMeteringTotal,
  apiName: "seal-metering-total",
  displayName: "Seal Metering Total",
  description: "Seals a MeteringTotal record making it immutable and unreadable by the substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meteringDate: reqTs(),
    invocationCount: reqInt(),
    egressBytes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
