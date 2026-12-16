import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealMeteringTotal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressBytes: {
      displayName: 'EgressBytes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invocationCount: {
      displayName: 'InvocationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    meteringDate: {
      displayName: 'MeteringDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sealed: {
      displayName: 'Sealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Seals a MeteringTotal record making it immutable and unreadable by the substrate.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressBytes: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationCount: ActionParam.PrimitiveType<'integer'>;

    readonly meteringDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sealedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals a MeteringTotal record making it immutable and unreadable by the substrate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealMeteringTotal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealMeteringTotal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals a MeteringTotal record making it immutable and unreadable by the substrate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} egressBytes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} invocationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} meteringDate
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [sealed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sealedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealMeteringTotal extends ActionDefinition<sealMeteringTotal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealMeteringTotal';
    description: 'Seals a MeteringTotal record making it immutable and unreadable by the substrate.';
    displayName: 'Seal Metering Total';
    modifiedEntities: {
      MeteringTotal: {
        created: true;
        modified: false;
      };
    };
    parameters: sealMeteringTotal.ParamsDefinition;
    rid: 'ri.action.seal-metering-total';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-metering-total';

    signatures: sealMeteringTotal.Signatures;
  };
  apiName: 'sealMeteringTotal';
  type: 'action';
  unsanitizedApiName: 'seal-metering-total';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealMeteringTotal: sealMeteringTotal = {
  apiName: 'sealMeteringTotal',
  type: 'action',
  unsanitizedApiName: 'seal-metering-total',
  osdkMetadata: $osdkMetadata,
};
