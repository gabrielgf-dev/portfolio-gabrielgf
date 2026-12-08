export type MediaItem = {
  id: string;
  title: string;
  description: string;
  kind: "image" | "video";
  fileUrl: string;
  coverUrl: string;
  altText: string | null;
  captionsUrl: string | null;
  projectId: string | null;
};

type MediaRow = {
  id: string;
  title: string;
  description: string;
  kind: MediaItem["kind"];
  object_path: string;
  cover_path: string | null;
  alt_text: string | null;
  captions_path: string | null;
  project_id: string | null;
};

type MediaResult =
  | { status: "ready"; items: MediaItem[] }
  | { status: "unconfigured" | "unavailable"; items: [] };

const bucketPath = "/storage/v1/object/public/portfolio-gabrielgf-midias/";
const columns =
  "id,title,description,kind,object_path,cover_path,alt_text,captions_path,project_id";

function publicFileUrl(origin: string, path: string) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return origin + bucketPath + encodedPath;
}

type MediaView = "gallery" | "featured" | "video-covers";

export async function getMedia(
  view: MediaView = "gallery"
): Promise<MediaResult> {
  const projectUrl = process.env.SUPABASE_URL;
  const apiKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!projectUrl || !apiKey) {
    return { status: "unconfigured", items: [] };
  }

  try {
    const origin = new URL(projectUrl).origin;
    const catalog = new URL("/rest/v1/media_items", origin);
    catalog.searchParams.set("select", columns);
    catalog.searchParams.set("order", "published_at.desc,id.asc");
    if (view === "featured") {
      catalog.searchParams.set("featured", "eq.true");
    }
    if (view === "video-covers") {
      catalog.searchParams.set("kind", "eq.video");
      catalog.searchParams.set("order", "featured.desc,published_at.desc,id.asc");
    }
    if (view !== "gallery") {
      catalog.searchParams.set("limit", "3");
    }

    const response = await fetch(catalog, {
      headers: { apikey: apiKey },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) {
      throw new Error(`Supabase returned HTTP ${response.status}`);
    }

    const rows: MediaRow[] = await response.json();
    return {
      status: "ready",
      items: rows.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        kind: row.kind,
        fileUrl: publicFileUrl(origin, row.object_path),
        coverUrl: publicFileUrl(origin, row.cover_path ?? row.object_path),
        altText: row.alt_text,
        captionsUrl: row.captions_path
          ? publicFileUrl(origin, row.captions_path)
          : null,
        projectId: row.project_id
      }))
    };
  } catch (error) {
    console.error("Não foi possível carregar o catálogo de mídias.", error);
    return { status: "unavailable", items: [] };
  }
}
