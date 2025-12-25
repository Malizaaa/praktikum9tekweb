import { posts } from '../../../data/post'; 
import Link from 'next/link';

export default async function BlogDetail({ params }) {
  const { slug } = await params; 
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <div className="text-center text-2xl font-bold mt-20">Artikel Tidak Ada!</div>;

  return (
    <article className="max-w-3xl mx-auto">
      <h1 className="text-5xl font-black text-slate-900 mb-6">{post.title}</h1>
      
      <div className="flex items-center gap-4 mb-10 pb-6 border-b-4 border-blue-50">
        <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
          Penulis: {post.author}
        </div>
        <div className="text-slate-400 font-medium">
          Diterbitkan pada: {post.date}
        </div>
      </div>

      <div className="prose prose-lg text-slate-700 leading-relaxed italic">
        "{post.content}"
      </div>

      <div className="mt-16">
        <Link href="/blog" className="inline-block bg-slate-800 text-white px-8 py-3 rounded-2xl font-bold hover:bg-black transition">
          ← Kembali ke Daftar Artikel
        </Link>
      </div>
    </article>
  );
}