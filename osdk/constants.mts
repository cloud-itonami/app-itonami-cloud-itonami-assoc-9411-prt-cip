export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-prt-cip" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.prtcipindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411PrtCi" as const;
export const ONTOLOGY_DISPLAY_NAME = "CIP Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking self-regulatory industry rules, membership facts, and compliance obligations of CIP (Confederação Empresarial de Portugal) aligned to ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/prt-cip-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "AssociationMember": "memberId",
  "ComplianceObligation": "obligationId",
  "AuditLedgerEntry": "ledgerEntryId",
  "MunicipalityRecord": "municipalityId",
  "FederationLink": "federationLinkId"
} as const;
export const ACTION_BINDINGS = {
  "verify-rule-source-reachability": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "register-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "memberId"
  },
  "record-compliance-audit": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "refresh-municipality-density": {
    "objectType": "MunicipalityRecord",
    "primaryKey": "municipalityId"
  },
  "establish-federation-link": {
    "objectType": "FederationLink",
    "primaryKey": "federationLinkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
