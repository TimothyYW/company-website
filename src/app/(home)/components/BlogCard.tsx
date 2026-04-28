import { Blog } from "@/types/blog";
import Image from "next/image";
import { format } from "date-fns";
import Link from "next/link";

interface BlogCardProps {
  blog: Blog;
}

const normalizeThumbnail = (url: string) => {
  if (!url) return url;
  return url.replace(
    /https?:\/\/[\w.-]*backendless\.app/,
    "https://glowingthing-us.backendless.app",
  );
};

const BlogCard = ({ blog }: BlogCardProps) => {
  const thumbnailUrl = normalizeThumbnail(blog.thumbnail);

  return (
    <Link href={`/articles/${blog.objectId}`} className="group block">
      <div className="h-full rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">
        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-lg">
          <Image
            src={thumbnailUrl}
            alt={blog.title}
            fill
            className="object-cover transition group-hover:scale-105"
          />
        </div>
        <span className="mb-2 inline-block rounded-full bg-green-100 px-3 py-0.5 text-xs font-medium text-green-800">
          {blog.category}
        </span>
        <h3 className="mb-1 line-clamp-2 text-lg font-bold leading-snug">{blog.title}</h3>
        <p className="mb-3 text-xs text-gray-400">
          {format(new Date(blog.created), "dd MMM yyyy")} &middot; {blog.author}
        </p>
        <p className="line-clamp-3 text-sm text-gray-600">{blog.description}</p>
      </div>
    </Link>
  );
};

export default BlogCard;
