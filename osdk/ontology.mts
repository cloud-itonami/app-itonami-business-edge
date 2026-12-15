import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-business-edge under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdgeComponent = defineObject({
  apiName: "EdgeComponent",
  displayName: "Edge Component",
  pluralDisplayName: "Edge Components",
  description: "A WASM component registered in the edge record layer, identified by its content-addressed CID and tracked through lifecycle states.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentCid: str(),
    version: int(),
    lifecycleState: str(),
    registeredAt: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomDomainBinding = defineObject({
  apiName: "CustomDomainBinding",
  displayName: "Custom Domain Binding",
  pluralDisplayName: "Custom Domain Bindings",
  description: "A binding record that associates a custom domain with an edge component or tenant namespace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    tlsStatus: str(),
    boundAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiKeyMetadata = defineObject({
  apiName: "ApiKeyMetadata",
  displayName: "API Key Metadata",
  pluralDisplayName: "API Key Metadatas",
  description: "Metadata record for an API key used to authenticate requests to edge components, without storing the key material itself.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyPrefix: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    scopeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeteringTotal = defineObject({
  apiName: "MeteringTotal",
  displayName: "Metering Total",
  pluralDisplayName: "Metering Totals",
  description: "A sealed daily usage total for a tenant, aggregated from edge component invocations and stored in a way the substrate cannot read.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meteringDate: ts(),
    invocationCount: int(),
    totalBytesServed: dbl(),
    isSealed: bool(),
    sealedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenantRecord = defineObject({
  apiName: "TenantRecord",
  displayName: "Tenant Record",
  pluralDisplayName: "Tenant Records",
  description: "A tenant entity that owns edge components, API keys, and metering totals within the business-edge record layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantHandle: str(),
    displayName: str(),
    provisionedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "owningTenant",
      displayName: "owningTenant",
      pluralDisplayName: "owningTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantHasMeteringTotal = defineLink({
  apiName: "tenantHasMeteringTotal",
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
      apiName: "authorizingApiKey",
      displayName: "authorizingApiKey",
      pluralDisplayName: "authorizingApiKey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEdgeComponent = defineCreateObjectAction({
  objectType: objEdgeComponent,
  apiName: "register-edge-component",
  displayName: "Register Edge Component",
  description: "Creates a new EdgeComponent record with lifecycle state set to draft and registers the component CID.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentCid: reqStr(),
    version: reqInt(),
    lifecycleState: reqStr(),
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
  description: "Transitions an EdgeComponent from draft to active lifecycle state, making it available for invocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentCid: reqStr(),
    version: reqInt(),
    lifecycleState: reqStr(),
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
  description: "Applies the E2E sealing path to a MeteringTotal record so the substrate cannot read its contents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meteringDate: reqTs(),
    invocationCount: reqInt(),
    totalBytesServed: reqDbl(),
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
  description: "Marks an ApiKeyMetadata record as revoked, preventing further authenticated access.",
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

export const actionBindCustomDomain = defineCreateObjectAction({
  objectType: objCustomDomainBinding,
  apiName: "bind-custom-domain",
  displayName: "Bind Custom Domain",
  description: "Creates a new CustomDomainBinding record linking a domain name to an edge component or tenant namespace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    tlsStatus: reqStr(),
    boundAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
