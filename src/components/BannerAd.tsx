import { BannerAd as BannerAdType } from '@/lib/types';

export default function BannerAd({ ad, variant = 'inline' }: { ad: BannerAdType; variant?: 'hero'|'sidebar'|'inline'|'footer' }) {
  if (variant === 'hero') {
    return (
      <a href={ad.linkUrl} className="block relative overflow-hidden rounded-2xl group">
        <div className="bg-gradient-to-br from-[#1a0a10] via-[#2a0a18] to-[#0a0a0a] p-6 md:p-10">
          <span className="ad-badge !bg-white/10 !border-white/20 !text-white/50">AD</span>
          <h2 className="text-lg md:text-2xl font-serif font-bold text-white mt-3 mb-1.5 group-hover:opacity-80 transition">{ad.title}</h2>
          <p className="text-white/60 text-xs md:text-sm max-w-md">{ad.description}</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="px-4 py-1.5 border border-pink-500/40 text-pink-200 text-xs rounded-full group-hover:bg-pink-500/10 transition-all">자세히 보기</span>
            <span className="text-[10px] text-white/40">{ad.sponsor}</span>
          </div>
        </div>
      </a>
    );
  }

  if (variant === 'sidebar') {
    return (
      <a href={ad.linkUrl} className="block card-luxury p-4 group">
        <span className="ad-badge">AD</span>
        <h3 className="text-sm font-semibold text-point mt-2 mb-1 group-hover:opacity-70 transition">{ad.title}</h3>
        <p className="text-[11px] text-point-faint leading-relaxed">{ad.description}</p>
        <span className="text-[10px] text-point-faint/50 mt-2 block">{ad.sponsor}</span>
      </a>
    );
  }

  if (variant === 'footer') {
    return (
      <a href={ad.linkUrl} className="block card-luxury p-3 group">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-bg-muted flex items-center justify-center text-lg shrink-0">AD</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5"><span className="ad-badge">AD</span><h3 className="text-xs font-medium text-point truncate group-hover:opacity-70 transition">{ad.title}</h3></div>
            <p className="text-[10px] text-point-faint truncate">{ad.description}</p>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a href={ad.linkUrl} className="block my-4">
      <div className="card-luxury p-4 group">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-bg-muted flex items-center justify-center text-xl shrink-0">AD</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5"><span className="ad-badge">AD</span><span className="text-[10px] text-point-faint/50">{ad.sponsor}</span></div>
            <h3 className="text-sm font-semibold text-point group-hover:opacity-70 transition">{ad.title}</h3>
            <p className="text-[11px] text-point-faint mt-0.5 line-clamp-1">{ad.description}</p>
          </div>
        </div>
      </div>
    </a>
  );
}
