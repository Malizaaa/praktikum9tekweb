// src/app/blog/page.jsx
import Link from 'next/link';
import { posts } from '../../data/post';

export default function BlogList() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Daftar Artikel</h1>
      <div className="grid gap-6">
        {posts.map((post) => (
          <div key={post.id} className="p-6 border rounded-2xl bg-gray-50 hover:shadow-md transition">
            <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4">{post.content}</p>
            <Link href={`/blog/${post.slug}`} className="text-blue-600 font-bold hover:underline">
              Baca Selengkapnya →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}