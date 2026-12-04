import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readCmsStore, updateSiteConfig, upsertProduct, upsertProgramme } from "@/lib/cms-store";
import { productPatchSchema, programmePatchSchema, siteConfigUpdateSchema } from "@/lib/validation";

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = siteConfigUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid site configuration update." }, { status: 400 });
  }

  const current = await readCmsStore();
  const patch = parsed.data;
  const updated = await updateSiteConfig({
    ...patch,
    socialLinks: patch.socialLinks
      ? { ...current.config.socialLinks, ...patch.socialLinks }
      : current.config.socialLinks,
    founder: patch.founder
      ? { ...current.config.founder, ...patch.founder }
      : current.config.founder,
  });

  return NextResponse.json({ ok: true, config: updated });
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { kind?: string; payload?: unknown };
  try {
    body = (await request.json()) as { kind?: string; payload?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const store = await readCmsStore();

  if (body.kind === "product") {
    const parsed = productPatchSchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid product fields." }, { status: 400 });
    }
    const existing = store.products.find((p) => p.id === parsed.data.id);
    if (!existing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    const updatedProduct = await upsertProduct({
      ...existing,
      developmentStage: parsed.data.developmentStage ?? existing.developmentStage,
      shortSummary: parsed.data.shortSummary ?? existing.shortSummary,
      technologyOverview: {
        ...existing.technologyOverview,
        specsStatusNote:
          parsed.data.specsStatusNote ?? existing.technologyOverview.specsStatusNote,
      },
    });
    return NextResponse.json({ ok: true, product: updatedProduct });
  }

  if (body.kind === "programme") {
    const parsed = programmePatchSchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid programme fields." }, { status: 400 });
    }
    const existing = store.programmes.find((p) => p.id === parsed.data.id);
    if (!existing) {
      return NextResponse.json({ error: "Programme not found." }, { status: 404 });
    }
    const updatedProgramme = await upsertProgramme({
      ...existing,
      title: parsed.data.title,
      audience: parsed.data.audience,
      summary: parsed.data.summary,
    });
    return NextResponse.json({ ok: true, programme: updatedProgramme });
  }

  return NextResponse.json({ error: "Unsupported update kind." }, { status: 400 });
}
