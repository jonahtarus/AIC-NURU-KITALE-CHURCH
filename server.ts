import express from 'express';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CHANNEL_ID = 'UCadTBLcGuCkIHHFL65PfJ5g';
const PORT = Number(process.env.PORT || 3000);

interface RecentStream {
  videoId: string;
  title: string;
  published: string;
}

interface LiveStatusCache {
  fetchedAt: number;
  data: {
    isLive: boolean;
    videoId: string | null;
    title: string;
    startedText: string | null;
    channelId: string;
    recentStreams: RecentStream[];
  };
}

let liveCache: LiveStatusCache | null = null;
const CACHE_TTL_MS = 20_000;

function fetchUrl(url: string): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept-Language': 'en-US,en;q=0.9',
          Cookie: 'SOCS=CAESEwgDEgk2NTY5NjM0MTQaAmVuIAEaBgiA_LyaBg'
        },
        timeout: 8000
      },
      (res) => {
        if (
          res.statusCode &&
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location &&
          !res.headers.location.includes('consent.youtube.com')
        ) {
          fetchUrl(res.headers.location).then(resolve).catch(reject);
          return;
        }
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          resolve({ status: res.statusCode || 200, body });
        });
        res.on('error', reject);
      }
    );
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy(new Error('Request timed out'));
    });
  });
}

async function detectYouTubeLiveStatus() {
  const now = Date.now();
  if (liveCache && now - liveCache.fetchedAt < CACHE_TTL_MS) {
    return liveCache.data;
  }

  const [liveRes, rssRes] = await Promise.allSettled([
    fetchUrl(`https://www.youtube.com/channel/${CHANNEL_ID}/live`),
    fetchUrl(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`)
  ]);

  let recentStreams: RecentStream[] = [];
  if (rssRes.status === 'fulfilled' && rssRes.value.body) {
    const entries = [
      ...rssRes.value.body.matchAll(
        /<entry>[\s\S]*?<yt:videoId>([^<]+)<\/yt:videoId>[\s\S]*?<title>([^<]+)<\/title>[\s\S]*?<published>([^<]+)<\/published>[\s\S]*?<\/entry>/g
      )
    ];
    recentStreams = entries.slice(0, 6).map((m) => ({
      videoId: m[1],
      title: m[2],
      published: m[3]
    }));
  }

  let isLive = false;
  let videoId: string | null = null;
  let title = 'AIC Nuru Kitale Sunday Live Stream Broadcast';
  let startedText: string | null = null;

  if (liveRes.status === 'fulfilled' && liveRes.value.body) {
    const html = liveRes.value.body;
    const updatedMetaMatch = html.match(
      /"updatedMetadataEndpoint":\{"videoId":"([a-zA-Z0-9_-]{11})"/
    );
    const watchEndpointMatch = html.match(
      /"watchEndpoint":\{"videoId":"([a-zA-Z0-9_-]{11})"\}\};window\['ytUrl'\]/
    );
    const canonicalMatch = html.match(
      /rel="canonical"\s+href="https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})"/
    );

    const candidateId =
      updatedMetaMatch?.[1] || watchEndpointMatch?.[1] || canonicalMatch?.[1] || null;

    const hasLiveViewCount = html.includes('"isLive":true');
    const startedMatch = html.match(/"dateText":\{"simpleText":"(Started streaming[^"]*)"\}/);
    const watchingNow = html.includes('"watching now"');
    const isOfflineMarker = html.includes('LIVE_STREAM_OFFLINE');

    if (candidateId && !isOfflineMarker && (hasLiveViewCount || startedMatch || watchingNow)) {
      isLive = true;
      videoId = candidateId;
      startedText = startedMatch?.[1] || null;

      const titleMatch = html.match(
        /"videoPrimaryInfoRenderer":\{"title":\{"runs":\[\{"text":"([^"]+)"\}/
      );
      if (titleMatch?.[1]) {
        title = titleMatch[1];
      } else {
        const rssMatch = recentStreams.find((s) => s.videoId === candidateId);
        if (rssMatch?.title) {
          title = rssMatch.title;
        }
      }
    }
  }

  const data = {
    isLive,
    videoId: videoId || recentStreams[0]?.videoId || null,
    title,
    startedText,
    channelId: CHANNEL_ID,
    recentStreams
  };

  liveCache = { fetchedAt: now, data };
  return data;
}

async function startServer() {
  const app = express();

  app.get('/api/youtube-live', async (_req, res) => {
    try {
      const status = await detectYouTubeLiveStatus();
      res.setHeader('Cache-Control', 'no-store');
      res.json(status);
    } catch (err: any) {
      res.status(200).json({
        isLive: false,
        videoId: liveCache?.data.videoId || null,
        title: 'AIC Nuru Kitale Sunday Live Stream Broadcast',
        startedText: null,
        channelId: CHANNEL_ID,
        recentStreams: liveCache?.data.recentStreams || []
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AIC Nuru Kitale server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
});
