export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  highlights?: ProjectMetric[];
  metrics?: ProjectMetric[];
  video?: string;
  image?: string;
  liveLink?: string;
  githubLink?: string;
  tags: string[];
  date?: string;
  tweetUrl?: string;
  isNew?: boolean;
}
