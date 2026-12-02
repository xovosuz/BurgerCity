import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowUpDown,
  BadgeCheck,
  Film,
  Send,
  Star,
  ThumbsUp,
  Upload,
  X,
} from 'lucide-react';
import type { Language, Review } from '../types/restaurant';
import type { Translations } from '../data/i18n';
import { getPresetGifs, isValidGifSource } from '../utils/gifGenerator';
import { calculateAverageRating } from '../utils/pricing';

interface ReviewsViewProps {
  t: Translations;
  language: Language;
  reviews: Review[];
  onAddReview: (payload: {
    author: string;
    rating: number;
    comment: string;
    gifUrl?: string;
    gifLabel?: string;
  }) => void;
  onToggleHelpful: (reviewId: string) => void;
}

export function ReviewsView({
  t,
  language,
  reviews,
  onAddReview,
  onToggleHelpful,
}: ReviewsViewProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [selectedGifUrl, setSelectedGifUrl] = useState<string>('');
  const [selectedGifLabel, setSelectedGifLabel] = useState<string>('');
  const [showGifPicker, setShowGifPicker] = useState(false);
  const [gifTab, setGifTab] = useState<'presets' | 'custom'>('presets');
  const [customGifInput, setCustomGifInput] = useState('');
  const [gifError, setGifError] = useState('');
  const [formError, setFormError] = useState('');
  const [sortBy, setSortBy] = useState<'best' | 'newest'>('newest');

  const presetGifs = useMemo(() => getPresetGifs(), []);
  const ratingStats = useMemo(() => calculateAverageRating(reviews), [reviews]);

  const sortedReviews = useMemo(() => {
    const copy = [...reviews];
    if (sortBy === 'best') {
      copy.sort((a, b) => b.rating - a.rating || b.helpfulCount - a.helpfulCount);
    }
    return copy;
  }, [reviews, sortBy]);

  const handleApplyCustomGif = () => {
    if (!isValidGifSource(customGifInput)) {
      setGifError(t.reviews.invalidGifError);
      return;
    }
    setGifError('');
    setSelectedGifUrl(customGifInput.trim());
    setSelectedGifLabel('GIF');
    setShowGifPicker(false);
    setCustomGifInput('');
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setGifError(t.reviews.invalidGifError);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGifError('');
        setSelectedGifUrl(reader.result);
        setSelectedGifLabel(file.name.replace(/\.[^.]+$/, ''));
        setShowGifPicker(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (rating < 1 || (!comment.trim() && !selectedGifUrl)) {
      setFormError(t.reviews.validationError);
      return;
    }
    setFormError('');
    onAddReview({
      author: author.trim() || 'Mehmon',
      rating,
      comment: comment.trim() || selectedGifLabel || '5/5!',
      gifUrl: selectedGifUrl || undefined,
      gifLabel: selectedGifLabel || undefined,
    });
    setAuthor('');
    setComment('');
    setRating(5);
    setSelectedGifUrl('');
    setSelectedGifLabel('');
    setShowGifPicker(false);
  };

  const activeStarDisplay = hoverRating || rating;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
          {t.reviews.pageTitle}
        </h1>
      </div>

      {/* Rating Summary + Review Form Grid on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">
        {/* Summary Card with Star Distribution */}
        <section className="lg:col-span-2 bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="bg-[#FEF9E6] dark:bg-[#2A2212] border border-[#F5B700]/45 dark:border-[#F5B700]/35 rounded-2xl px-4 py-3 text-center shrink-0">
              <p className="font-display text-3xl font-extrabold text-[#92400E] dark:text-[#F5B700] tabular-nums">
                {ratingStats.average.toFixed(1)}
              </p>
              <div className="flex items-center justify-center gap-0.5 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 text-[#E5A900] fill-[#F5B700]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-1">
              <h2 className="font-display text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                {t.reviews.summaryTitle}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 tabular-nums">
                {ratingStats.count} {t.reviews.basedOn}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-800">
            {[5, 4, 3, 2, 1].map((starNum) => {
              const countForStar = reviews.filter((r) => r.rating === starNum).length;
              const pct = reviews.length > 0 ? Math.round((countForStar / reviews.length) * 100) : 0;
              return (
                <div key={starNum} className="flex items-center gap-2.5 text-xs">
                  <span className="w-5 font-mono font-bold text-stone-600 dark:text-stone-300 tabular-nums">
                    {starNum}★
                  </span>
                  <div className="flex-1 h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#F5B700] rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-7 text-right font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                    {countForStar}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Leave a Review Form with GIF Attachment */}
        <section className="lg:col-span-3 bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
              {t.reviews.leaveReviewTitle}
            </h2>
            <span className="text-xs font-bold text-[#92400E] dark:text-[#FCD34D] bg-[#FEF3C7] dark:bg-[#3A2D12] px-2.5 py-1 rounded-lg">
              {t.reviews.fastBadge}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* 5-Star Rating Selector */}
            <div className="flex items-center justify-between bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200/80 dark:border-stone-700 rounded-xl px-3.5 py-2.5">
              <span className="text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-200">
                {t.reviews.yourRating}
              </span>
              <div className="flex items-center gap-1" role="radiogroup" aria-label={t.reviews.yourRating}>
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const filled = starValue <= activeStarDisplay;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`${starValue} / 5`}
                      aria-pressed={rating === starValue}
                      className="p-1.5 rounded-lg hover:bg-amber-100/70 dark:hover:bg-amber-900/40 transition-transform active:scale-95 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          filled
                            ? 'text-[#E5A900] fill-[#F5B700]'
                            : 'text-stone-300 dark:text-stone-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="review-author" className="sr-only">
                {t.reviews.authorLabel}
              </label>
              <input
                id="review-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t.reviews.authorPlaceholder}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
              />
            </div>

            <div>
              <label htmlFor="review-comment" className="sr-only">
                {t.reviews.commentPlaceholder}
              </label>
              <textarea
                id="review-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.reviews.commentPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700] resize-none"
              />
            </div>

            {/* Attached GIF Preview */}
            {selectedGifUrl && (
              <div className="relative inline-block rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-[#FAF7F0] dark:bg-[#26221E] p-2">
                <img
                  src={selectedGifUrl}
                  alt={selectedGifLabel || 'Selected GIF'}
                  referrerPolicy="no-referrer"
                  className="h-24 w-32 object-contain rounded-xl bg-white dark:bg-stone-900"
                />
                <span className="absolute bottom-3 left-3 bg-[#1C1917]/85 text-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded">
                  GIF
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGifUrl('');
                    setSelectedGifLabel('');
                  }}
                  aria-label={t.reviews.removeGifBtn}
                  className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-[#1C1917] text-white flex items-center justify-center hover:bg-rose-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setShowGifPicker((prev) => !prev)}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Film className="w-4 h-4 text-[#B45309] dark:text-[#F5B700]" aria-hidden="true" />
                {t.reviews.addGifBtn}
              </button>

              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 rounded-xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                {t.reviews.submitBtn}
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {formError && (
              <p role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl px-3 py-2">
                {formError}
              </p>
            )}

            {/* Interactive GIF Picker Drawer */}
            {showGifPicker && (
              <div className="rounded-2xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    {t.reviews.gifModalTitle}
                  </span>
                  <div className="flex items-center gap-1 bg-white dark:bg-[#1D1A17] p-0.5 rounded-lg border border-stone-200 dark:border-stone-700">
                    <button
                      type="button"
                      onClick={() => setGifTab('presets')}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer ${
                        gifTab === 'presets'
                          ? 'bg-[#F5B700] text-[#1C1917]'
                          : 'text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      {t.reviews.gifPresetsTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => setGifTab('custom')}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer ${
                        gifTab === 'custom'
                          ? 'bg-[#F5B700] text-[#1C1917]'
                          : 'text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      {t.reviews.gifUrlTab}
                    </button>
                  </div>
                </div>

                {gifTab === 'presets' ? (
                  <div className="grid grid-cols-3 gap-2">
                    {presetGifs.map((gif) => (
                      <button
                        key={gif.id}
                        type="button"
                        onClick={() => {
                          setSelectedGifUrl(gif.dataUrl);
                          setSelectedGifLabel(gif.label[language]);
                          setShowGifPicker(false);
                        }}
                        className="group bg-white dark:bg-[#1D1A17] hover:border-[#F5B700] border border-stone-200 dark:border-stone-700 rounded-xl p-2 flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <img
                          src={gif.dataUrl}
                          alt={gif.label[language]}
                          className="w-16 h-12 object-contain rounded-lg"
                        />
                        <span className="text-[11px] font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate max-w-full">
                          {gif.label[language]}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={customGifInput}
                        onChange={(e) => setCustomGifInput(e.target.value)}
                        placeholder={t.reviews.gifUrlPlaceholder}
                        className="flex-1 min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#1D1A17] border border-stone-200 dark:border-stone-700 text-xs text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCustomGif}
                        className="px-3.5 py-1.5 rounded-xl bg-[#1C1917] dark:bg-[#F5B700] text-white dark:text-[#1C1917] text-xs font-bold cursor-pointer"
                      >
                        {t.reviews.applyGifUrl}
                      </button>
                    </div>

                    <label className="flex items-center justify-center gap-2 min-h-[40px] px-3 py-2 rounded-xl bg-white dark:bg-[#1D1A17] border border-dashed border-stone-300 dark:border-stone-600 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-[#F5B700] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#B45309] dark:text-[#F5B700]" aria-hidden="true" />
                      <span>{t.reviews.gifUploadLabel}</span>
                      <input
                        type="file"
                        accept="image/gif,image/webp,image/png"
                        onChange={handleFileUpload}
                        className="sr-only"
                      />
                    </label>

                    {gifError && (
                      <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">{gifError}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </form>
        </section>
      </div>

      {/* Reviews List Header & Sort */}
      <div className="flex items-center justify-between pt-2">
        <h2 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
          {t.reviews.listTitle} ({reviews.length})
        </h2>
        <button
          type="button"
          onClick={() => setSortBy((prev) => (prev === 'best' ? 'newest' : 'best'))}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-stone-200 hover:text-[#1C1917] dark:hover:text-white bg-white dark:bg-[#1D1A17] border border-stone-200 dark:border-stone-800 px-3 py-1.5 rounded-xl cursor-pointer"
        >
          <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
          {sortBy === 'best' ? t.reviews.sortBest : t.reviews.sortNewest}
        </button>
      </div>

      {/* Reviews Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedReviews.map((review) => (
          <article
            key={review.id}
            className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#FEF3C7] dark:bg-[#3A2D12] text-[#92400E] dark:text-[#FCD34D] font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {review.initials}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">{review.author}</h3>
                      {review.verified && (
                        <BadgeCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-stone-500 dark:text-stone-400">{review.createdAt}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 bg-[#FEF3C7] dark:bg-[#3A2D12] text-[#1C1917] dark:text-[#FDE68A] text-xs font-bold px-2.5 py-1 rounded-lg tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#E5A900] fill-[#F5B700]" aria-hidden="true" />
                  {review.rating.toFixed(1)}
                </span>
              </div>

              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">{review.comment}</p>

              {review.gifUrl && (
                <div className="relative rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-[#FAF7F0] dark:bg-[#26221E] p-2.5 flex items-center gap-3">
                  <img
                    src={review.gifUrl}
                    alt={review.gifLabel || 'Review GIF'}
                    referrerPolicy="no-referrer"
                    className="w-24 h-18 object-contain rounded-xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800"
                  />
                  <div className="min-w-0">
                    <span className="inline-block bg-[#1C1917] dark:bg-[#F5B700] text-white dark:text-[#1C1917] text-[10px] font-mono font-bold px-1.5 py-0.5 rounded">
                      GIF
                    </span>
                    {review.gifLabel && (
                      <p className="text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] mt-1 truncate">
                        {review.gifLabel}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
              <button
                type="button"
                onClick={() => onToggleHelpful(review.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  review.helpfulByUser
                    ? 'bg-[#FEF3C7] dark:bg-[#3A2D12] text-[#1C1917] dark:text-[#FDE68A] font-bold'
                    : 'hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {t.reviews.helpful} ({review.helpfulCount})
                </span>
              </button>

              {review.serviceTag && (
                <span className="font-medium text-stone-500 dark:text-stone-400">{review.serviceTag[language]}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
