import { Store } from '@/lib/types';
import { categories } from '@/data/mock';

export default function StoreCard({ store }: { store: Store }) {
  const cats = categories.filter((c) => store.categories.includes(c.slug));
  return (
    <div className="card-luxury p-4">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-[15px] font-semibold text-point">{store.name}</h3>
        <div className="flex gap-px">{[1,2,3,4,5].map(s => <span key={s} className={`text-[10px] ${s<=store.rating?'text-point':'text-point-faint/30'}`}>★</span>)}</div>
      </div>
      <div className="flex flex-wrap gap-1 mb-2.5">
        {cats.map(c => <span key={c.slug} className="text-[10px] px-2 py-0.5 rounded-full bg-bg-muted text-point-muted">{c.name}</span>)}
      </div>
      <p className="text-[12px] text-point-muted leading-relaxed mb-3">{store.description}</p>
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-[11px] text-point-faint">
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>{store.address}
        </div>
        <div className="flex items-center gap-2 text-[11px] text-point-faint">
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>{store.phone}
        </div>
      </div>
    </div>
  );
}
