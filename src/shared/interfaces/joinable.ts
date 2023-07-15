export interface IJoinable {
  allowApplications: boolean;

  // solicitation: Solicitation;

  invited: string[];
  applied: string[];

  denied: string[];
  accepted: string[];
}
