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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2310 under ADR-2608130100 and ADR-0093.",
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

export const objGlassPanelBatch = defineObject({
  apiName: "GlassPanelBatch",
  displayName: "Glass Panel Batch",
  pluralDisplayName: "Glass Panel Batchs",
  description: "A float-line or tempering-line batch of flat glass panels entering the production pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchId: str(),
    lineType: str(),
    panelCount: int(),
    intakeTimestamp: ts(),
    nominalThicknessMm: dbl(),
    productClass: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGlazingStandardRule = defineObject({
  apiName: "GlazingStandardRule",
  displayName: "Glazing Standard Rule",
  pluralDisplayName: "Glazing Standard Rules",
  description: "A jurisdiction- or product-class-specific glazing conformance rule used to verify batch compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleId: str(),
    jurisdictionCode: str(),
    productClassScope: str(),
    minFlexuralStrengthMpa: dbl(),
    maxEdgeDefectDepthMm: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefectScreeningRecord = defineObject({
  apiName: "DefectScreeningRecord",
  displayName: "Defect Screening Record",
  pluralDisplayName: "Defect Screening Records",
  description: "End-of-line optical and edge-defect screening result for a glass panel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningId: str(),
    panelSerial: str(),
    defectType: str(),
    defectDepthMm: dbl(),
    screeningTimestamp: ts(),
    passFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlexuralStrengthTest = defineObject({
  apiName: "FlexuralStrengthTest",
  displayName: "Flexural Strength Test",
  pluralDisplayName: "Flexural Strength Tests",
  description: "ASTM C158 robot-driven flexural-strength test result for a glass batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testId: str(),
    batchId: str(),
    measuredStrengthMpa: dbl(),
    testTimestamp: ts(),
    robotStationId: str(),
    passFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBatchShipment = defineObject({
  apiName: "BatchShipment",
  displayName: "Batch Shipment",
  pluralDisplayName: "Batch Shipments",
  description: "A dispatched shipment of one or more glass panel batches to a downstream destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    destinationCode: str(),
    dispatchTimestamp: ts(),
    totalPanelCount: int(),
    certificateIssued: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTemperingGovernorPhase = defineObject({
  apiName: "TemperingGovernorPhase",
  displayName: "Tempering Governor Phase",
  pluralDisplayName: "Tempering Governor Phases",
  description: "A supervised superstep phase in the tempering governor state machine governing batch progression.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isTerminal: bool(),
    checkpointRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsPanel = defineLink({
  apiName: "batchContainsPanel",
  one: {
    object: objGlassPanelBatch,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefectScreeningRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchSubjectToRule = defineLink({
  apiName: "batchSubjectToRule",
  one: {
    object: objGlassPanelBatch,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGlazingStandardRule,
    metadata: {
      apiName: "governedBatch",
      displayName: "governedBatch",
      pluralDisplayName: "governedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasStrengthTest = defineLink({
  apiName: "batchHasStrengthTest",
  one: {
    object: objGlassPanelBatch,
    metadata: {
      apiName: "strengthTests",
      displayName: "strengthTests",
      pluralDisplayName: "strengthTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlexuralStrengthTest,
    metadata: {
      apiName: "testedBatch",
      displayName: "testedBatch",
      pluralDisplayName: "testedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentIncludesBatch = defineLink({
  apiName: "shipmentIncludesBatch",
  one: {
    object: objBatchShipment,
    metadata: {
      apiName: "includedBatches",
      displayName: "includedBatches",
      pluralDisplayName: "includedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGlassPanelBatch,
    metadata: {
      apiName: "shippingShipment",
      displayName: "shippingShipment",
      pluralDisplayName: "shippingShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernsBatch = defineLink({
  apiName: "phaseGovernsBatch",
  one: {
    object: objTemperingGovernorPhase,
    metadata: {
      apiName: "governedBatches",
      displayName: "governedBatches",
      pluralDisplayName: "governedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGlassPanelBatch,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGlassBatch = defineCreateObjectAction({
  objectType: objGlassPanelBatch,
  apiName: "register-glass-batch",
  displayName: "Register Glass Batch",
  description: "Create a new GlassPanelBatch record at float-line or tempering-line intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchId: reqStr(),
    lineType: reqStr(),
    panelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDefectScreening = defineCreateObjectAction({
  objectType: objDefectScreeningRecord,
  apiName: "record-defect-screening",
  displayName: "Record Defect Screening",
  description: "Log an end-of-line optical or edge-defect screening result for a panel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningId: reqStr(),
    panelSerial: reqStr(),
    defectType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteFlexuralTest = defineCreateObjectAction({
  objectType: objFlexuralStrengthTest,
  apiName: "execute-flexural-test",
  displayName: "Execute Flexural Strength Test",
  description: "Run an ASTM C158 robot-driven flexural-strength test and record the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testId: reqStr(),
    batchId: reqStr(),
    measuredStrengthMpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchBatchShipment = defineCreateObjectAction({
  objectType: objBatchShipment,
  apiName: "dispatch-batch-shipment",
  displayName: "Dispatch Batch Shipment",
  description: "Create and dispatch a shipment containing one or more verified batches.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentId: reqStr(),
    destinationCode: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorPhase = defineCreateObjectAction({
  objectType: objTemperingGovernorPhase,
  apiName: "advance-governor-phase",
  displayName: "Advance Governor Phase",
  description: "Transition the tempering governor state machine to the next superstep phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
