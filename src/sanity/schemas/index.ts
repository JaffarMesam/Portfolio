import type { SchemaTypeDefinition } from "sanity";

import { siteSettings } from "./siteSettings";
import { about } from "./about";
import { skill } from "./skill";
import { service } from "./service";
import { experience } from "./experience";
import { education } from "./education";
import { project } from "./project";
import { testimonial } from "./testimonial";
import { post } from "./post";
import { category } from "./category";
import { blockContent } from "./blockContent";
import { socialLink } from "./objects/socialLink";
import { seo } from "./objects/seo";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    about,
    skill,
    service,
    experience,
    education,
    project,
    testimonial,
    post,
    category,
    blockContent,
    socialLink,
    seo,
  ],
};
