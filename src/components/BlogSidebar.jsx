import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BlogSidebar = () => {
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/blog/posts/")
      .then((res) => res.json())
      .then((data) => setRecent(data.results.slice(0, 5)));
  }, []);

  return (
    <aside className="space-y-10">
      
      {/* RECENT POSTS */}
      <div>
        <h3 className="font-bold text-lg mb-4">Recent Posts</h3>
        <ul className="space-y-3">
          {recent.map((post) => (
            <li key={post.id}>
              <Link
                to={`/blog/${post.slug}`}
                className="text-sm hover:text-[#78081C]"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* CONTACT BOX */}
      <div className="bg-[#78081C] text-white p-6 rounded-xl">
        <h4 className="font-bold mb-2">Have Any Question?</h4>
        <p className="text-sm opacity-90 mb-4">
          Contact our experts for professional advice.
        </p>
        <p className="text-sm">📞 +971 4 3964900</p>
        <p className="text-sm">✉ info@darlnuzum.com</p>
      </div>
    </aside>
  );
};

export default BlogSidebar;
