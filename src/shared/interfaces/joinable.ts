export type JoinableSetterKey = "applied" | "invited" | "denied" | "accepted";

export interface IJoinable {
  allowApplications: boolean;

  // solicitation: Solicitation;

  invited: string[];
  applied: string[];

  denied: string[];
  accepted: string[];
}
