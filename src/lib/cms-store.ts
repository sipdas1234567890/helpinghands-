import { promises as fs } from "fs";
import path from "path";
import { INITIAL_CMS_DATA } from "@/data/seed";
import type {
  AchievementMilestone,
  CmsStoreData,
  EnquiryRecord,
  EnquiryStatus,
  ProductItem,
  ProgrammeItem,
  SiteConfig,
} from "@/types/cms";

const DATA_DIR = path.join(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "cms-store.json");

let memoryFallbackStore: CmsStoreData | null = null;
let writeQueue: Promise<unknown> = Promise.resolve();

function cloneSeed(): CmsStoreData {
  return JSON.parse(JSON.stringify(INITIAL_CMS_DATA)) as CmsStoreData;
}

function mergeWithSeed(parsed: Partial<CmsStoreData>): CmsStoreData {
  const seed = cloneSeed();
  return {
    config: {
      ...seed.config,
      ...(parsed.config ?? {}),
      socialLinks: {
        ...seed.config.socialLinks,
        ...(parsed.config?.socialLinks ?? {}),
      },
      founder: {
        ...seed.config.founder,
        ...(parsed.config?.founder ?? {}),
      },
      team: Array.isArray(parsed.config?.team) ? parsed.config.team : seed.config.team,
      institutionalPartners: Array.isArray(parsed.config?.institutionalPartners)
        ? parsed.config.institutionalPartners
        : seed.config.institutionalPartners,
      testimonials: Array.isArray(parsed.config?.testimonials)
        ? parsed.config.testimonials
        : seed.config.testimonials,
    },
    achievements: Array.isArray(parsed.achievements) ? parsed.achievements : seed.achievements,
    products: Array.isArray(parsed.products) ? parsed.products : seed.products,
    programmes: Array.isArray(parsed.programmes) ? parsed.programmes : seed.programmes,
    enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : seed.enquiries,
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : seed.faqs,
    events: Array.isArray(parsed.events) ? parsed.events : seed.events,
    blogPosts: Array.isArray(parsed.blogPosts) ? parsed.blogPosts : seed.blogPosts,
    careers: Array.isArray(parsed.careers) ? parsed.careers : seed.careers,
  };
}

export async function readCmsStore(): Promise<CmsStoreData> {
  if (memoryFallbackStore) {
    return memoryFallbackStore;
  }

  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CmsStoreData>;
    const merged = mergeWithSeed(parsed);
    return merged;
  } catch {
    const seed = cloneSeed();
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(STORE_PATH, JSON.stringify(seed, null, 2), "utf-8");
    } catch {
      memoryFallbackStore = seed;
    }
    return seed;
  }
}

export async function writeCmsStore(nextData: CmsStoreData): Promise<CmsStoreData> {
  const task = writeQueue.then(async () => {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const tempPath = `${STORE_PATH}.tmp`;
      await fs.writeFile(tempPath, JSON.stringify(nextData, null, 2), "utf-8");
      await fs.rename(tempPath, STORE_PATH);
      memoryFallbackStore = null;
    } catch {
      memoryFallbackStore = nextData;
    }
    return nextData;
  });

  writeQueue = task.catch(() => undefined);
  return task;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  const store = await readCmsStore();
  // Allow verified environment variables to supply non-empty official channels without mutating disk defaults
  const envWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";
  return {
    ...store.config,
    whatsappNumber: store.config.whatsappNumber || envWhatsapp,
  };
}

export async function updateSiteConfig(patch: Partial<SiteConfig>): Promise<SiteConfig> {
  const store = await readCmsStore();
  const updated: SiteConfig = {
    ...store.config,
    ...patch,
    socialLinks: {
      ...store.config.socialLinks,
      ...(patch.socialLinks ?? {}),
    },
    founder: {
      ...store.config.founder,
      ...(patch.founder ?? {}),
    },
  };
  await writeCmsStore({ ...store, config: updated });
  return updated;
}

export async function addEnquiry(
  input: Omit<EnquiryRecord, "id" | "createdAt" | "status">
): Promise<EnquiryRecord> {
  const store = await readCmsStore();
  const record: EnquiryRecord = {
    ...input,
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  const nextStore: CmsStoreData = {
    ...store,
    enquiries: [record, ...store.enquiries],
  };
  await writeCmsStore(nextStore);
  return record;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<EnquiryRecord | null> {
  const store = await readCmsStore();
  const index = store.enquiries.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: EnquiryRecord = { ...store.enquiries[index], status };
  const enquiries = [...store.enquiries];
  enquiries[index] = updated;
  await writeCmsStore({ ...store, enquiries });
  return updated;
}

export async function upsertMilestone(
  milestone: AchievementMilestone
): Promise<AchievementMilestone> {
  const store = await readCmsStore();
  const index = store.achievements.findIndex((m) => m.id === milestone.id);
  const achievements = [...store.achievements];
  if (index >= 0) {
    achievements[index] = milestone;
  } else {
    achievements.push(milestone);
  }
  await writeCmsStore({ ...store, achievements });
  return milestone;
}

export async function deleteMilestone(id: string): Promise<boolean> {
  const store = await readCmsStore();
  const next = store.achievements.filter((m) => m.id !== id);
  if (next.length === store.achievements.length) return false;
  await writeCmsStore({ ...store, achievements: next });
  return true;
}

export async function upsertProduct(product: ProductItem): Promise<ProductItem> {
  const store = await readCmsStore();
  const index = store.products.findIndex((p) => p.id === product.id);
  const products = [...store.products];
  if (index >= 0) {
    products[index] = product;
  } else {
    products.push(product);
  }
  await writeCmsStore({ ...store, products });
  return product;
}

export async function upsertProgramme(programme: ProgrammeItem): Promise<ProgrammeItem> {
  const store = await readCmsStore();
  const index = store.programmes.findIndex((p) => p.id === programme.id);
  const programmes = [...store.programmes];
  if (index >= 0) {
    programmes[index] = programme;
  } else {
    programmes.push(programme);
  }
  await writeCmsStore({ ...store, programmes });
  return programme;
}
