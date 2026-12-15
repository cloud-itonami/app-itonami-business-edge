import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeApiKey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    keyPrefix: {
      displayName: 'KeyPrefix';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeCount: {
      displayName: 'ScopeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Marks an ApiKeyMetadata record as revoked, preventing further authenticated access.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly keyPrefix: ActionParam.PrimitiveType<'string'>;

    readonly scopeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an ApiKeyMetadata record as revoked, preventing further authenticated access.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeApiKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeApiKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an ApiKeyMetadata record as revoked, preventing further authenticated access.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} keyPrefix
 * @param {ActionParam.PrimitiveType<"integer">} [scopeCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeApiKey extends ActionDefinition<revokeApiKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeApiKey';
    description: 'Marks an ApiKeyMetadata record as revoked, preventing further authenticated access.';
    displayName: 'Revoke API Key';
    modifiedEntities: {
      ApiKeyMetadata: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeApiKey.ParamsDefinition;
    rid: 'ri.action.revoke-api-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-api-key';

    signatures: revokeApiKey.Signatures;
  };
  apiName: 'revokeApiKey';
  type: 'action';
  unsanitizedApiName: 'revoke-api-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeApiKey: revokeApiKey = {
  apiName: 'revokeApiKey',
  type: 'action',
  unsanitizedApiName: 'revoke-api-key',
  osdkMetadata: $osdkMetadata,
};
