import React from 'react';
import { Sparkles, Calendar, Clock, ArrowRight } from 'lucide-react';
import { ArticleItem } from '../types';

interface InspirationProps {
  articles: ArticleItem[];
  openConsultation: () => void;
}

export const Inspiration: React.FC<InspirationProps> = ({ articles, openConsultation }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-blue-50 text-[#082D69] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-blue-100">
          Explore • Experience • Create Memories
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Travel Inspiration & Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Discover expert travel tips, destination highlights, packing guides, and preparation advice to make your next adventure unforgettable.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between group hover:shadow-2xl transition">
            <div>
              <div className="relative aspect-video overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 left-3 bg-[#EC087B] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  {article.category}
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-4 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-[#082D69] group-hover:text-[#EC087B] transition">{article.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{article.summary}</p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={openConsultation}
                className="w-full bg-[#082D69] hover:bg-[#06214d] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition flex items-center justify-center gap-2 shadow"
              >
                Plan Similar Trip <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
