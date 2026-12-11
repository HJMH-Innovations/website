export type ServiceCategoryId =
  | "digital-printing"
  | "large-format-printing"
  | "corporate-stationery"
  | "signage"
  | "branded-merchandise"
  | "promotional-materials";

export type SheetSection =
  | { title: string; items: string[] }
  | { title: string; text: string };

export type GalleryImage = {
  file: string;
  alt: string;
};

export type ServiceDetails = {
  image: string;
  subtitle: string;
  overview: string;
  preparation: string;
  sections: SheetSection[];
  contact: string;
};

export type WorkProject = {
  staff: string;
  date: string;
  summary: string;
};

export type WorkConcept = {
  overview: string;
  sections: SheetSection[];
  project: WorkProject;
  contact: string;
};

export type ServiceOffering = {
  id: ServiceCategoryId;
  title: string;
  teaser: string;
  illustration: string;
};

export type WorkItem = {
  id: ServiceCategoryId;
  title: string;
  categoryLabel: string;
  description: string;
  image: string;
  imageClassName?: string;
};

export type SheetPayload = ServiceDetails & {
  title: string;
  gallery?: GalleryImage[];
  project?: WorkProject;
};