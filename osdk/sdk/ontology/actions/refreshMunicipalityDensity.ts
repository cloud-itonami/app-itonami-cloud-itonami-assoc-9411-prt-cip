import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshMunicipalityDensity {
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
    lastUpdatedAt: {
      displayName: 'LastUpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberDensity: {
      displayName: 'MemberDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    municipalityId: {
      displayName: 'MunicipalityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    municipalityName: {
      displayName: 'MunicipalityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    populationCount: {
      displayName: 'PopulationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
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
   * Recalculates memberDensity for a MunicipalityRecord by counting active AssociationMember records linked to that municipality and updating the lastUpdatedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberDensity: ActionParam.PrimitiveType<'double'>;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly municipalityId: ActionParam.PrimitiveType<'string'>;

    readonly municipalityName: ActionParam.PrimitiveType<'string'>;

    readonly populationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates memberDensity for a MunicipalityRecord by counting active AssociationMember records linked to that municipality and updating the lastUpdatedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshMunicipalityDensity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshMunicipalityDensity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates memberDensity for a MunicipalityRecord by counting active AssociationMember records linked to that municipality and updating the lastUpdatedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedAt]
 * @param {ActionParam.PrimitiveType<"double">} memberDensity
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"string">} municipalityId
 * @param {ActionParam.PrimitiveType<"string">} municipalityName
 * @param {ActionParam.PrimitiveType<"integer">} [populationCount]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshMunicipalityDensity extends ActionDefinition<refreshMunicipalityDensity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshMunicipalityDensity';
    description: 'Recalculates memberDensity for a MunicipalityRecord by counting active AssociationMember records linked to that municipality and updating the lastUpdatedAt timestamp.';
    displayName: 'Refresh Municipality Density';
    modifiedEntities: {
      MunicipalityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshMunicipalityDensity.ParamsDefinition;
    rid: 'ri.action.refresh-municipality-density';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-municipality-density';

    signatures: refreshMunicipalityDensity.Signatures;
  };
  apiName: 'refreshMunicipalityDensity';
  type: 'action';
  unsanitizedApiName: 'refresh-municipality-density';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshMunicipalityDensity: refreshMunicipalityDensity = {
  apiName: 'refreshMunicipalityDensity',
  type: 'action',
  unsanitizedApiName: 'refresh-municipality-density',
  osdkMetadata: $osdkMetadata,
};
