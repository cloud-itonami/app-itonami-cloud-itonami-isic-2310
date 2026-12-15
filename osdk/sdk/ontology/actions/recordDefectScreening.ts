import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDefectScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectDepthMm: {
      displayName: 'DefectDepthMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    defectType: {
      displayName: 'DefectType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    panelSerial: {
      displayName: 'PanelSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passFlag: {
      displayName: 'PassFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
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
   * Log an end-of-line optical or edge-defect screening result for a panel.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectDepthMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly defectType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly panelSerial: ActionParam.PrimitiveType<'string'>;

    readonly passFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an end-of-line optical or edge-defect screening result for a panel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDefectScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDefectScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an end-of-line optical or edge-defect screening result for a panel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [defectDepthMm]
 * @param {ActionParam.PrimitiveType<"string">} defectType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} panelSerial
 * @param {ActionParam.PrimitiveType<"boolean">} [passFlag]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDefectScreening extends ActionDefinition<recordDefectScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDefectScreening';
    description: 'Log an end-of-line optical or edge-defect screening result for a panel.';
    displayName: 'Record Defect Screening';
    modifiedEntities: {
      DefectScreeningRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDefectScreening.ParamsDefinition;
    rid: 'ri.action.record-defect-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-defect-screening';

    signatures: recordDefectScreening.Signatures;
  };
  apiName: 'recordDefectScreening';
  type: 'action';
  unsanitizedApiName: 'record-defect-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDefectScreening: recordDefectScreening = {
  apiName: 'recordDefectScreening',
  type: 'action',
  unsanitizedApiName: 'record-defect-screening',
  osdkMetadata: $osdkMetadata,
};
