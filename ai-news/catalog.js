/**
 * AI/SI News month registry
 *
 * Add each new month here after creating ai-news/YYYY-MM/data.js.
 * The archive reads these month files on demand, 50 visible articles at a time.
 */
window.AI_NEWS_CATALOG = {
  weeklyAnalyses: [
    {id: "2026-11-23-to-2026-11-29", label: "November 23–29, 2026", data: "ai-news/weekly/2026-11-23-to-2026-11-29.json", reviewSlug: "weekly-ai-november-23-29", cover: "ai-news/2026-11/images/nvidia-weekly-nov23-official.jpg"},

    {id: "2026-11-09-to-2026-11-15", label: "November 9–15, 2026", data: "ai-news/weekly/2026-11-09-to-2026-11-15.json", reviewSlug: "weekly-ai-november-9-15", cover: "ai-news/2026-11/images/anthropic-fable-mythos-52-official.jpg"},

    {id: "2026-11-02-to-2026-11-08", label: "November 2–8, 2026", data: "ai-news/weekly/2026-11-02-to-2026-11-08.json", reviewSlug: "weekly-ai-november-2-8", cover: "ai-news/2026-11/images/inkling-2-small-official-release.png"},

    {id: "2026-10-26-to-2026-11-01", label: "October 26–November 1, 2026", data: "ai-news/weekly/2026-10-26-to-2026-11-01.json", reviewSlug: "weekly-ai-october-26-november-1", cover: "ai-news/2026-11/images/apple-intelligence-china-official-announcement.jpg"},

    {id: "2026-10-19-to-2026-10-25", label: "October 19–25, 2026", data: "ai-news/weekly/2026-10-19-to-2026-10-25.json", reviewSlug: "weekly-ai-october-19-25", cover: "ai-news/2026-10/images/openai-google-cloud-official-hero.png"},

    {
      id: "2026-10-12-to-2026-10-18",
      label: "October 12–18, 2026",
      data: "ai-news/weekly/2026-10-12-to-2026-10-18.json",
      reviewSlug: "weekly-ai-october-12-18",
      cover: "ai-news/2026-10/images/meta-muse-wonder-official.webp"
    },
    {
      id: "2026-10-05-to-2026-10-11",
      label: "October 5–11, 2026",
      data: "ai-news/weekly/2026-10-05-to-2026-10-11.json",
      reviewSlug: "weekly-ai-october-5-11",
      cover: "ai-news/2026-10/images/openai-intelligent-ui-official.png"
    },
    {
      id: "2026-09-28-to-2026-10-04",
      label: "September 28–October 4, 2026",
      data: "ai-news/weekly/2026-09-28-to-2026-10-04.json",
      reviewSlug: "weekly-ai-september-28-october-4",
      cover: "ai-news/2026-10/images/openai-dots-official-release-20260929.png"
    },
    {
      id: "2026-09-21-to-2026-09-27",
      label: "September 21–27, 2026",
      data: "ai-news/weekly/2026-09-21-to-2026-09-27.json",
      reviewSlug: "weekly-ai-september-21-27",
      cover: "https://news.stanford.edu/__data/assets/image/0025/192733/20250409_Eric_Appel-7.jpg"
    },
    {
      id: "2026-09-14-to-2026-09-20",
      label: "September 14–20, 2026",
      data: "ai-news/weekly/2026-09-14-to-2026-09-20.json",
      reviewSlug: "weekly-ai-september-14-20",
      cover: "ai-news/2026-09/images/figure-helix-2-5-og.jpg"
    }
  ],
  months: [
    {id: "2026-12", label: "December 2026", data: "ai-news/2026-12/data.js"},
    {
      id: "2026-11",
      label: "November 2026",
      data: "ai-news/2026-11/data.js"
    },
    {
      id: "2026-10",
      label: "October 2026",
      data: "ai-news/2026-10/data.js"
    },
    {
      id: "2026-09",
      label: "September 2026",
      data: "ai-news/2026-09/data.js"
    }
  ]
};
