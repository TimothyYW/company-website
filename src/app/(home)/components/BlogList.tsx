"use client";

import BlogCard from "./BlogCard";
import { Blog } from "@/types/blog";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

const BlogList = () => {
  const { data: blogs, isPending } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await axiosInstance.get<Blog[]>(
        "/api/data/Blogs?sortBy=%60created%60%20desc",
      );
      return res.data;
    },
  });

  return (
    <section id="bloglist" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-3 text-center text-3xl font-bold">Latest Articles</h2>
        <p className="mb-12 text-center text-gray-500">
          Health tips, news, and stories from our team.
        </p>

        {isPending && (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
          </div>
        )}

        {!isPending && blogs?.length === 0 && (
          <p className="py-8 text-center text-gray-400">No articles published yet.</p>
        )}

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs?.map((blog) => (
            <BlogCard key={blog.objectId} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
