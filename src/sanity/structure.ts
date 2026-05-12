import type { StructureResolver } from "sanity/structure";
import {
  Settings,
  User,
  Wrench,
  Briefcase,
  GraduationCap,
  Sparkles,
  FolderKanban,
  MessageSquareQuote,
  FileText,
  Tags,
} from "lucide-react";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .icon(Settings)
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Site Settings")
        ),
      S.listItem()
        .title("About")
        .icon(User)
        .child(
          S.document()
            .schemaType("about")
            .documentId("about")
            .title("About Page")
        ),
      S.divider(),
      S.listItem()
        .title("Skills")
        .icon(Wrench)
        .child(S.documentTypeList("skill").title("Skills")),
      S.listItem()
        .title("Services")
        .icon(Sparkles)
        .child(S.documentTypeList("service").title("Services")),
      S.listItem()
        .title("Experience")
        .icon(Briefcase)
        .child(S.documentTypeList("experience").title("Experience")),
      S.listItem()
        .title("Education")
        .icon(GraduationCap)
        .child(S.documentTypeList("education").title("Education")),
      S.listItem()
        .title("Projects")
        .icon(FolderKanban)
        .child(S.documentTypeList("project").title("Projects")),
      S.listItem()
        .title("Testimonials")
        .icon(MessageSquareQuote)
        .child(S.documentTypeList("testimonial").title("Testimonials")),
      S.divider(),
      S.listItem()
        .title("Blog Posts")
        .icon(FileText)
        .child(S.documentTypeList("post").title("Blog Posts")),
      S.listItem()
        .title("Categories")
        .icon(Tags)
        .child(S.documentTypeList("category").title("Categories")),
    ]);
