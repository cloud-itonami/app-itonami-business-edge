<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-business-edge — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-business-edge-v1`
- **Display Name**: Business Edge Record Layer
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `businessEdgeRecordsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `businessEdgeRecordsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `EdgeComponent` (PK: `entityId`) — A versioned WASM component record that exists in the edge registry but is not executed here.
- `CustomDomainBinding` (PK: `entityId`) — A record linking a custom domain to an edge component for routing purposes.
- `ApiKeyMetadata` (PK: `entityId`) — Metadata record for an issued API key — key material is never stored here.
- `TenantRecord` (PK: `entityId`) — A record representing a tenant in the edge platform with associated quotas and metadata.
- `MeteringTotal` (PK: `entityId`) — A sealed daily usage total per tenant that cannot be read back by the substrate.
