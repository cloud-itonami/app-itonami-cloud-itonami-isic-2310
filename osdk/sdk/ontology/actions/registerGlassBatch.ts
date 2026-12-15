import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGlassBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineType: {
      displayName: 'LineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nominalThicknessMm: {
      displayName: 'NominalThicknessMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    panelCount: {
      displayName: 'PanelCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    productClass: {
      displayName: 'ProductClass';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Create a new GlassPanelBatch record at float-line or tempering-line intake.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineType: ActionParam.PrimitiveType<'string'>;

    readonly nominalThicknessMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly panelCount: ActionParam.PrimitiveType<'integer'>;

    readonly productClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new GlassPanelBatch record at float-line or tempering-line intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGlassBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGlassBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new GlassPanelBatch record at float-line or tempering-line intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} lineType
 * @param {ActionParam.PrimitiveType<"double">} [nominalThicknessMm]
 * @param {ActionParam.PrimitiveType<"integer">} panelCount
 * @param {ActionParam.PrimitiveType<"string">} [productClass]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGlassBatch extends ActionDefinition<registerGlassBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGlassBatch';
    description: 'Create a new GlassPanelBatch record at float-line or tempering-line intake.';
    displayName: 'Register Glass Batch';
    modifiedEntities: {
      GlassPanelBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGlassBatch.ParamsDefinition;
    rid: 'ri.action.register-glass-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-glass-batch';

    signatures: registerGlassBatch.Signatures;
  };
  apiName: 'registerGlassBatch';
  type: 'action';
  unsanitizedApiName: 'register-glass-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGlassBatch: registerGlassBatch = {
  apiName: 'registerGlassBatch',
  type: 'action',
  unsanitizedApiName: 'register-glass-batch',
  osdkMetadata: $osdkMetadata,
};
