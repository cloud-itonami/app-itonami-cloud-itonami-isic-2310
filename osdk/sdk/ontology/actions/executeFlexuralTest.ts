import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeFlexuralTest {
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
    measuredStrengthMpa: {
      displayName: 'MeasuredStrengthMpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passFlag: {
      displayName: 'PassFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotStationId: {
      displayName: 'RobotStationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testId: {
      displayName: 'TestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testTimestamp: {
      displayName: 'TestTimestamp';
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
   * Run an ASTM C158 robot-driven flexural-strength test and record the result.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredStrengthMpa: ActionParam.PrimitiveType<'double'>;

    readonly passFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotStationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testId: ActionParam.PrimitiveType<'string'>;

    readonly testTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run an ASTM C158 robot-driven flexural-strength test and record the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeFlexuralTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeFlexuralTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run an ASTM C158 robot-driven flexural-strength test and record the result.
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
 * @param {ActionParam.PrimitiveType<"double">} measuredStrengthMpa
 * @param {ActionParam.PrimitiveType<"boolean">} [passFlag]
 * @param {ActionParam.PrimitiveType<"string">} [robotStationId]
 * @param {ActionParam.PrimitiveType<"string">} testId
 * @param {ActionParam.PrimitiveType<"timestamp">} [testTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeFlexuralTest extends ActionDefinition<executeFlexuralTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeFlexuralTest';
    description: 'Run an ASTM C158 robot-driven flexural-strength test and record the result.';
    displayName: 'Execute Flexural Strength Test';
    modifiedEntities: {
      FlexuralStrengthTest: {
        created: true;
        modified: false;
      };
    };
    parameters: executeFlexuralTest.ParamsDefinition;
    rid: 'ri.action.execute-flexural-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-flexural-test';

    signatures: executeFlexuralTest.Signatures;
  };
  apiName: 'executeFlexuralTest';
  type: 'action';
  unsanitizedApiName: 'execute-flexural-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeFlexuralTest: executeFlexuralTest = {
  apiName: 'executeFlexuralTest',
  type: 'action',
  unsanitizedApiName: 'execute-flexural-test',
  osdkMetadata: $osdkMetadata,
};
