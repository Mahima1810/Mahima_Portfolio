export type ProjectLike = {
  github?: string;
  live?: string;
};

export const isValidProject = (p: ProjectLike): p is Required<ProjectLike> => {
  return Boolean(p.github) && Boolean(p.live);
};
