import fs from "fs";
import path from "path";
import fm from "gray-matter";
import readingTime from "reading-time";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  image: string;
  readingTime: string;
};

export function getPosts(): PostSummary[] {
  const directoryPath = path.join(process.cwd(), "content", "blog");

  const posts = fs
    .readdirSync(directoryPath)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const fileContent = fs.readFileSync(path.join(directoryPath, file), "utf8");
      const { data, content } = fm(fileContent);

      if (!data.date) {
        throw new Error(`${data.title} should have date`);
      }

      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        date: new Date(data.date).toISOString(),
        image: data.image,
        readingTime: readingTime(content).text,
      };
    });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
