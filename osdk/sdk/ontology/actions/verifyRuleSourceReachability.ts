import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRuleSourceReachability {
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceQuote: {
      displayName: 'SourceQuote';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Re-fetches the sourceUrl for an IndustryRule, confirms HTTP 200, and validates that the sourceQuote still appears verbatim in the response body. Updates lastVerifiedAt on success o
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly iso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceQuote: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-fetches the sourceUrl for an IndustryRule, confirms HTTP 200, and validates that the sourceQuote still appears verbatim in the response body. Updates lastVerifiedAt on success o
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRuleSourceReachability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRuleSourceReachability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-fetches the sourceUrl for an IndustryRule, confirms HTTP 200, and validates that the sourceQuote still appears verbatim in the response body. Updates lastVerifiedAt on success o
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicCode]
 * @param {ActionParam.PrimitiveType<"string">} [iso3166Code]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"string">} sourceQuote
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyRuleSourceReachability extends ActionDefinition<verifyRuleSourceReachability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRuleSourceReachability';
    description: 'Re-fetches the sourceUrl for an IndustryRule, confirms HTTP 200, and validates that the sourceQuote still appears verbatim in the response body. Updates lastVerifiedAt on success o';
    displayName: 'Verify Rule Source Reachability';
    modifiedEntities: {
      IndustryRule: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRuleSourceReachability.ParamsDefinition;
    rid: 'ri.action.verify-rule-source-reachability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-rule-source-reachability';

    signatures: verifyRuleSourceReachability.Signatures;
  };
  apiName: 'verifyRuleSourceReachability';
  type: 'action';
  unsanitizedApiName: 'verify-rule-source-reachability';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRuleSourceReachability: verifyRuleSourceReachability = {
  apiName: 'verifyRuleSourceReachability',
  type: 'action',
  unsanitizedApiName: 'verify-rule-source-reachability',
  osdkMetadata: $osdkMetadata,
};
