import React from "react";
import { Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const BlogCard = ({ post }) => {
  return (
    <div className="bg-gray-100 p-6 rounded-xl">
      <h2 className="text-2xl font-bold text-[#78081C] mb-2">
        {post.title}
      </h2>

      <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
        <Calendar size={16} />
        {post.published_at
          ? new Date(post.published_at).toDateString()
          : "—"}
      </div>

      <p className="text-gray-700 mb-4">
        {post.excerpt || post.content.slice(0, 180) + "..."}
      </p>

      <Link
        to={`/blog/${post.slug}`}
        className="text-[#78081C] font-semibold hover:underline"
      >
        Read More →
      </Link>
    </div>
  );
};

export default BlogCard;
