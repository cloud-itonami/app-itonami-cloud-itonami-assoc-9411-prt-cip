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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-prt-cip under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by CIP or its member bodies, with verbatim source-quote provenance.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    sourceQuote: str(),
    sourceUrl: str(),
    isicCode: str(),
    iso3166Code: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "An individual or entity that holds membership in CIP or one of its constituent confederações.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    memberName: str(),
    membershipTier: str(),
    joinedAt: ts(),
    municipalityCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation or duty imposed on members by an industry rule, tracked for adherence.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    severityLevel: int(),
    deadlineDays: int(),
    isEnforced: bool(),
    lastAuditAt: ts(),
    ruleId: str(),
    memberId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a compliance verification event against a specific rule or obligation.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    auditResult: str(),
    evidenceHash: str(),
    auditedAt: ts(),
    auditorId: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMunicipalityRecord = defineObject({
  apiName: "MunicipalityRecord",
  displayName: "Municipality Record",
  pluralDisplayName: "Municipality Records",
  description: "A Portuguese municipality with verified association density and industry presence data.",
  primaryKeyPropertyApiName: "municipalityId",
  titlePropertyApiName: "municipalityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    municipalityId: str(),
    municipalityName: str(),
    regionCode: str(),
    memberDensity: dbl(),
    populationCount: int(),
    lastUpdatedAt: ts(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFederationLink = defineObject({
  apiName: "FederationLink",
  displayName: "Federation Link",
  pluralDisplayName: "Federation Links",
  description: "A cross-repository link to a sibling ISIC-9411 association catalog (e.g., Poland, UK, Uruguay).",
  primaryKeyPropertyApiName: "federationLinkId",
  titlePropertyApiName: "federationLinkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    federationLinkId: str(),
    siblingRepoSlug: str(),
    siblingIso3166: str(),
    linkType: str(),
    adrReference: str(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleImposesObligation = defineLink({
  apiName: "ruleImposesObligation",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "imposedObligations",
      displayName: "imposedObligations",
      pluralDisplayName: "imposedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMemberSubjectToObligation = defineLink({
  apiName: "memberSubjectToObligation",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "subjectObligations",
      displayName: "subjectObligations",
      pluralDisplayName: "subjectObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkAuditVerifiesObligation = defineLink({
  apiName: "auditVerifiesObligation",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "verifiedObligations",
      displayName: "verifiedObligations",
      pluralDisplayName: "verifiedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkMemberLocatedInMunicipality = defineLink({
  apiName: "memberLocatedInMunicipality",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "residentMembers",
      displayName: "residentMembers",
      pluralDisplayName: "residentMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMunicipalityRecord,
    metadata: {
      apiName: "municipalityRecord",
      displayName: "municipalityRecord",
      pluralDisplayName: "municipalityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkCatalogFederatesWithSibling = defineLink({
  apiName: "catalogFederatesWithSibling",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "federationLinks",
      displayName: "federationLinks",
      pluralDisplayName: "federationLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFederationLink,
    metadata: {
      apiName: "federatedCatalog",
      displayName: "federatedCatalog",
      pluralDisplayName: "federatedCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionVerifyRuleSourceReachability = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "verify-rule-source-reachability",
  displayName: "Verify Rule Source Reachability",
  description: "Re-fetches the sourceUrl for an IndustryRule, confirms HTTP 200, and validates that the sourceQuote still appears verbatim in the response body. Updates lastVerifiedAt on success o",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    sourceQuote: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAssociationMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "register-association-member",
  displayName: "Register Association Member",
  description: "Creates a new AssociationMember record with validated membershipTier and municipalityCode, linking the member to their governing municipality record.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    joinedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Appends an immutable AuditLedgerEntry against a specific ComplianceObligation, computing the evidenceHash and setting the auditedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    auditResult: reqStr(),
    evidenceHash: reqStr(),
    auditedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshMunicipalityDensity = defineCreateObjectAction({
  objectType: objMunicipalityRecord,
  apiName: "refresh-municipality-density",
  displayName: "Refresh Municipality Density",
  description: "Recalculates memberDensity for a MunicipalityRecord by counting active AssociationMember records linked to that municipality and updating the lastUpdatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    municipalityId: reqStr(),
    municipalityName: reqStr(),
    regionCode: reqStr(),
    memberDensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishFederationLink = defineCreateObjectAction({
  objectType: objFederationLink,
  apiName: "establish-federation-link",
  displayName: "Establish Federation Link",
  description: "Creates a new FederationLink record connecting this CIP catalog to a sibling ISIC-9411 association repository, validating the siblingIso3166 and adrReference fields.",
  status: "active",
  parameterConfiguration: {
    federationLinkId: reqStr(),
    siblingRepoSlug: reqStr(),
    siblingIso3166: reqStr(),
    linkType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
