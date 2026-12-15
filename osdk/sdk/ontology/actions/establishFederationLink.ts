import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace establishFederationLink {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrReference: {
      displayName: 'AdrReference';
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
    federationLinkId: {
      displayName: 'FederationLinkId';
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
    linkType: {
      displayName: 'LinkType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siblingIso3166: {
      displayName: 'SiblingIso3166';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siblingRepoSlug: {
      displayName: 'SiblingRepoSlug';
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
   * Creates a new FederationLink record connecting this CIP catalog to a sibling ISIC-9411 association repository, validating the siblingIso3166 and adrReference fields.
   */
  export interface Params {
    readonly adrReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly federationLinkId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkType: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly siblingIso3166: ActionParam.PrimitiveType<'string'>;

    readonly siblingRepoSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new FederationLink record connecting this CIP catalog to a sibling ISIC-9411 association repository, validating the siblingIso3166 and adrReference fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: establishFederationLink.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<establishFederationLink.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new FederationLink record connecting this CIP catalog to a sibling ISIC-9411 association repository, validating the siblingIso3166 and adrReference fields.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adrReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} federationLinkId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} linkType
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"string">} siblingIso3166
 * @param {ActionParam.PrimitiveType<"string">} siblingRepoSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface establishFederationLink extends ActionDefinition<establishFederationLink.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'establishFederationLink';
    description: 'Creates a new FederationLink record connecting this CIP catalog to a sibling ISIC-9411 association repository, validating the siblingIso3166 and adrReference fields.';
    displayName: 'Establish Federation Link';
    modifiedEntities: {
      FederationLink: {
        created: true;
        modified: false;
      };
    };
    parameters: establishFederationLink.ParamsDefinition;
    rid: 'ri.action.establish-federation-link';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'establish-federation-link';

    signatures: establishFederationLink.Signatures;
  };
  apiName: 'establishFederationLink';
  type: 'action';
  unsanitizedApiName: 'establish-federation-link';
  osdkMetadata: typeof $osdkMetadata;
}

export const establishFederationLink: establishFederationLink = {
  apiName: 'establishFederationLink',
  type: 'action',
  unsanitizedApiName: 'establish-federation-link',
  osdkMetadata: $osdkMetadata,
};
