import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DefectScreeningRecord } from './DefectScreeningRecord.js';
import type { GlazingStandardRule } from './GlazingStandardRule.js';
import type { FlexuralStrengthTest } from './FlexuralStrengthTest.js';
import type { BatchShipment } from './BatchShipment.js';
import type { TemperingGovernorPhase } from './TemperingGovernorPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GlassPanelBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'lineType'
    | 'nominalThicknessMm'
    | 'panelCount'
    | 'productClass'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableRules: GlazingStandardRule.ObjectSet;
    readonly governingPhase: $SingleLinkAccessor<TemperingGovernorPhase>;
    readonly screeningRecords: DefectScreeningRecord.ObjectSet;
    readonly shippingShipment: $SingleLinkAccessor<BatchShipment>;
    readonly strengthTests: FlexuralStrengthTest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineType'
     */
    readonly lineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NominalThicknessMm'
     */
    readonly nominalThicknessMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PanelCount'
     */
    readonly panelCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductClass'
     */
    readonly productClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GlassPanelBatch, GlassPanelBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GlassPanelBatch.Props = keyof GlassPanelBatch.Props,
  > = $Osdk.Instance<GlassPanelBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GlassPanelBatch.Props = keyof GlassPanelBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GlassPanelBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GlassPanelBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GlassPanelBatch.ObjectSet;
    props: GlassPanelBatch.Props;
    linksType: GlassPanelBatch.Links;
    strictProps: GlassPanelBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GlassPanelBatch';
    description: 'A float-line or tempering-line batch of flat glass panels entering the production pipeline.';
    displayName: 'Glass Panel Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      applicableRules: $ObjectMetadata.Link<GlazingStandardRule, true>;
      governingPhase: $ObjectMetadata.Link<TemperingGovernorPhase, false>;
      screeningRecords: $ObjectMetadata.Link<DefectScreeningRecord, true>;
      shippingShipment: $ObjectMetadata.Link<BatchShipment, false>;
      strengthTests: $ObjectMetadata.Link<FlexuralStrengthTest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineType'
       */
      lineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NominalThicknessMm'
       */
      nominalThicknessMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PanelCount'
       */
      panelCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductClass'
       */
      productClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GlassPanelBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GlassPanelBatch = {
  type: 'object',
  apiName: 'GlassPanelBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GlassPanelBatch',
  },
} satisfies GlassPanelBatch & { internalDoNotUseMetadata: { rid: string } } as GlassPanelBatch;
