import { Innertube } from "youtubei.js";

const CACHE_TIME = 10 * 60 * 1000;
const cache = new Map<string, { id: string; time: number }>();

export async function getLatestVideoId(channelId: string) {
  const cached = cache.get(channelId);

  if (cached && Date.now() - cached.time < CACHE_TIME) {
    return cached.id;
  }

  try {
    const youtube = await Innertube.create({ retrieve_player: false });
    const channel = await youtube.getChannel(channelId);
    const { videos } = await channel.getVideos();
    const id = videos
      .map((video) =>
        "content_id" in video
          ? video.content_id
          : "video_id" in video
            ? video.video_id
            : null,
      )
      .find(Boolean);

    if (!id) {
      return cached?.id ?? null;
    }

    cache.set(channelId, { id, time: Date.now() });
    return id;
  } catch (error) {
    console.error(error);
    return cached?.id ?? null;
  }
}
