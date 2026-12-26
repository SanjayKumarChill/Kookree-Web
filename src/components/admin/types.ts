export type AdminTable =
  | "posts"
  | "organisations"
  | "case_studies"
  | "jobs"
  | "team_members"
  | "enquiries"
  | "site_settings";

export type Notice = { tone: "success" | "error"; text: string } | null;
