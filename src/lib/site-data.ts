import { INITIAL_CMS_DATA } from "@/data/seed";
import type { CmsStoreData, SiteConfig } from "@/types/cms";

export function getSiteConfig(): SiteConfig {
  const base = INITIAL_CMS_DATA.config;
  return {
    ...base,
    legalEntityName:
      process.env.NEXT_PUBLIC_LEGAL_ENTITY?.trim() || base.legalEntityName,
    confirmedLocation:
      process.env.NEXT_PUBLIC_CONFIRMED_LOCATION?.trim() || base.confirmedLocation,
    officialEmail:
      process.env.NEXT_PUBLIC_OFFICIAL_EMAIL?.trim() || base.officialEmail,
    officialPhone:
      process.env.NEXT_PUBLIC_OFFICIAL_PHONE?.trim() || base.officialPhone,
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || base.whatsappNumber,
  };
}

export function getSiteData(): CmsStoreData {
  return {
    ...INITIAL_CMS_DATA,
    config: getSiteConfig(),
  };
}
