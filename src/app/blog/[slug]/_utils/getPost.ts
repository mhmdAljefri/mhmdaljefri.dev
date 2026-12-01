import fs from "fs";
import path from "path";
import fm from "gray-matter";
import snarkdown from "snarkdown";
import { excerpt } from "@/lib/posts";

const directoryPath = path.join(process.cwd(), "content", "blog");

export default async function getPost(slug: string) {
  // Only allow plain slugs so a crafted URL can't read files outside content/blog.
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;

  const filePath = path.join(directoryPath, slug + ".md");
  if (!fs.existsSync(filePath)) return null;

  const { data, content } = fm(fs.readFileSync(filePath, "utf8"));
  return {
    data,
    description: (data.description as string | undefined) ?? excerpt(content),
    content: snarkdown(content),
  };
}
