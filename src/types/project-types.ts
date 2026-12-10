export interface ProjectTechnologyGroup {
  readonly label: string;
  readonly technologies: readonly string[];
}

export interface PortfolioProject {
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly overview: string;
  readonly architecture?: readonly string[];
  readonly details: readonly string[];
  readonly technologies: readonly string[];
  readonly technologyGroups?: readonly ProjectTechnologyGroup[];
}
