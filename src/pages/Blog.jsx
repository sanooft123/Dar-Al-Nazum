import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Search } from "lucide-react";

import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import FooterMain from "../components/FooterMain";

const API_URL = "http://127.0.0.1:8000/api/blog/posts/";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch blogs
  const fetchPosts = async (query = "") => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}?search=${query}`);
      const data = await res.json();
      setPosts(data.results || []);
    } catch (err) {
      console.error("Error fetching blogs", err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchPosts();
  }, []);

  // Search submit
  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(search);
  };

  return (
    <div className="font-bahn">
      {/* ===== HERO ===== */}
      <div className="relative bg-[#78081C] text-white">
        <TopBar />
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Blog & News
          </h1>
          <p className="opacity-90">Insights • Updates • Knowledge</p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* BLOG LIST */}
        <div className="lg:col-span-2 space-y-10">
                    {/* SEARCH */}
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              placeholder="Search blog..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none"
            />
            <button className="bg-red-900 text-white px-4 rounded-r-lg">
              <Search size={18} />
            </button>
          </form>
          {loading && <p>Loading blogs...</p>}

          {!loading && posts.length === 0 && (
            <p>No blog posts found.</p>
          )}

          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow rounded-xl overflow-hidden"
            >
              {post.cover_image && (
                <img
                  src={post.cover_image}
                  alt={post.title}
                  className="w-full h-64 object-cover"
                />
              )}

              <div className="p-6">
                <div className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <Calendar size={14} />
                  {post.published_at
                    ? new Date(post.published_at).toDateString()
                    : ""}
                </div>

                <h2 className="text-2xl font-bold text-red-900 mb-3">
                  {post.title}
                </h2>

                <p className="text-gray-700 mb-4">
                  {post.excerpt ||
                    (post.content
                      ? post.content.slice(0, 150) + "..."
                      : "")}
                </p>

                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center text-red-900 font-semibold"
                >
                  Read More <ArrowRight size={18} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-8">


          {/* RECENT POSTS */}
          <div>
            <h3 className="font-bold mb-5 text-lg text-slate-900">
              Recent Posts
            </h3>

            <ul className="space-y-4">
              {posts.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="flex items-center gap-4 group"
                  >
                    {/* COVER IMAGE */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                      <img
                        src={p.cover_image || "https://www.blogtyrant.com/wp-content/uploads/2020/02/how-long-should-a-blog-post-be.png"}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* TITLE */}
                    <div>
                      <p className="text-sm font-semibold text-slate-800 leading-snug group-hover:text-red-800 transition">
                        {p.title}
                      </p>
                      <span className="text-xs text-slate-500">
                        Read More →
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* CONTACT BOX */}
          <div className="bg-red-900 text-white p-6 rounded-xl">
            <h4 className="font-bold mb-2">Have Any Question?</h4>
            <p className="text-sm opacity-90 mb-4">
              Contact us for professional assistance.
            </p>
            <p className="text-sm">📞 +971 4 3964900</p>
            <p className="text-sm">✉ info@darlnuzum.com</p>
          </div>
        </aside>
      </div>
      <FooterMain/>
    </div>
  );
};

export default Blog;
