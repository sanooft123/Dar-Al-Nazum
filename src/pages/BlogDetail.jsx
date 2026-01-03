import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, User, MessageCircle } from "lucide-react";
import FooterMain from "../components/FooterMain";

import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Error404 from "./Error404";

const BlogDetail = () => {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });

  useEffect(() => {
    setLoading(true);

    fetch(`http://127.0.0.1:8000/api/blog/posts/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch(`http://127.0.0.1:8000/api/blog/posts/`)
      .then((res) => res.json())
      .then((data) => setRecent(data.results || []));
  }, [slug]);

  const submitComment = (e) => {
    e.preventDefault();

    fetch(`http://127.0.0.1:8000/api/blog/posts/${slug}/comments/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        post: post.id,
      }),
    }).then(() => {
      setForm({ name: "", email: "", website: "", message: "" });
      window.location.reload();
    });
  };

  if (loading) return <p className="p-10">Loading...</p>;
  if (!post) return <p className=""><Error404/></p>;

  return (
    <div className="font-bahn">
      {/* HERO */}
      <div className="bg-[#78081C] text-white">
        <TopBar />
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-32 pb-16">
          <h1 className="text-4xl font-bold">{post.title}</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* MAIN */}
        <article className="lg:col-span-2">
          <div className="text-sm text-gray-500 flex gap-6 mb-6">
            <span className="flex items-center gap-2">
              <User size={14} /> {post.author?.name}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={14} />
              {new Date(post.created_at).toDateString()}
            </span>
          </div>

          <div className="prose max-w-none">{post.content}</div>

          {/* COMMENT FORM */}
          <div className="mt-14">
            <h3 className="text-xl font-bold mb-4">Leave a Comment</h3>

            <form onSubmit={submitComment} className="space-y-4">
              <input
                required
                placeholder="Your Name"
                className="w-full border px-4 py-2 rounded"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                className="w-full border px-4 py-2 rounded"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                placeholder="Website (optional)"
                className="w-full border px-4 py-2 rounded"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
              <textarea
                required
                placeholder="Your Comment"
                rows="4"
                className="w-full border px-4 py-2 rounded"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button className="bg-red-900 text-white px-6 py-2 rounded">
                Submit Comment
              </button>
            </form>
          </div>
        </article>

        {/* SIDEBAR */}
        <aside className="space-y-10">
          {/* COMMENTS */}
          <div className="bg-white rounded-2xl border-2 p-6">
            <h3 className="font-bold mb-6 flex items-center gap-2 text-slate-900">
              <MessageCircle size={18} className="text-[#78081C]" />
              Comments
            </h3>

            {post.comments.length === 0 && (
              <div className="text-center text-sm text-gray-500 py-6">
                No comments yet. Be the first to share your thoughts.
              </div>
            )}

            <div className="space-y-5">
              {post.comments.map((c) => (
                <div
                  key={c.id}
                  className="flex gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition"
                >
                  {/* AVATAR */}
                  <div className="w-10 h-10 rounded-full bg-[#78081C] text-white flex items-center justify-center font-bold flex-shrink-0">
                    {c.name?.charAt(0).toUpperCase()}
                  </div>

                  {/* COMMENT BODY */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm text-slate-900">
                        {c.name}
                      </p>
                      {c.created_at && (
                        <span className="text-xs text-slate-400">
                          {new Date(c.created_at).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {c.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* RECENT POSTS */}
          <div className="bg-white rounded-2xl border-2 p-6">
            <h3 className="font-bold mb-5 text-lg text-slate-900">
              Recent Posts
            </h3>

            <ul className="space-y-4">
              {recent.slice(0, 5).map((p) => (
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
        </aside>
      </div>
      <FooterMain/>
    </div>
  );
};

export default BlogDetail;
