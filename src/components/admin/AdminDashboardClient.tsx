"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  CheckCircle2,
  Download,
  Inbox,
  LogOut,
  Package,
  Plus,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import type {
  AchievementFilterGroup,
  AchievementMilestone,
  CmsStoreData,
  EnquiryStatus,
  VerificationStatus,
} from "@/types/cms";

type TabId = "enquiries" | "achievements" | "site" | "products";

export function AdminDashboardClient({
  initialData,
  username,
}: {
  initialData: CmsStoreData;
  username: string;
}) {
  const router = useRouter();
  const [data, setData] = useState<CmsStoreData>(initialData);
  const [activeTab, setActiveTab] = useState<TabId>("enquiries");
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Config local form state
  const [configState, setConfigState] = useState(initialData.config);

  // New milestone draft
  const [newMilestone, setNewMilestone] = useState<{
    year: 2023 | 2024 | 2025 | 2026;
    title: string;
    category: string;
    filterGroup: AchievementFilterGroup;
    verificationStatus: VerificationStatus;
    verificationNote: string;
  }>({
    year: 2026,
    title: "",
    category: "Recognition",
    filterGroup: "Recognition & Awards",
    verificationStatus: "pending_verification",
    verificationNote: "Verify before publishing: supporting certificate",
  });

  // GloveCom product draft
  const glovecom = data.products[0];
  const [productDraft, setProductDraft] = useState({
    id: glovecom?.id ?? "prod-glovecom",
    developmentStage: glovecom?.developmentStage ?? "",
    shortSummary: glovecom?.shortSummary ?? "",
    specsStatusNote: glovecom?.technologyOverview.specsStatusNote ?? "",
  });

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 4000);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleEnquiryStatus = async (id: string, nextStatus: EnquiryStatus) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    });
    if (res.ok) {
      setData((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status: nextStatus } : e)),
      }));
      notify("Enquiry status updated.");
    }
  };

  const handleToggleMilestoneVerification = async (item: AchievementMilestone) => {
    const nextStatus: VerificationStatus =
      item.verificationStatus === "verified" ? "pending_verification" : "verified";
    const updated: AchievementMilestone = { ...item, verificationStatus: nextStatus };

    const res = await fetch("/api/admin/achievements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    if (res.ok) {
      setData((prev) => ({
        ...prev,
        achievements: prev.achievements.map((m) => (m.id === item.id ? updated : m)),
      }));
      notify(`Milestone "${item.title}" updated.`);
    }
  };

  const handleAddMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestone.title.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/achievements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMilestone),
      });
      const json = (await res.json()) as { ok?: boolean; milestone?: AchievementMilestone };
      if (res.ok && json.milestone) {
        setData((prev) => ({
          ...prev,
          achievements: [...prev.achievements, json.milestone!],
        }));
        setNewMilestone((prev) => ({ ...prev, title: "" }));
        notify("Milestone added to chronological timeline.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMilestone = async (id: string) => {
    const res = await fetch(`/api/admin/achievements?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setData((prev) => ({
        ...prev,
        achievements: prev.achievements.filter((m) => m.id !== id),
      }));
      notify("Milestone removed.");
    }
  };

  const handleSaveSiteConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/config", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          legalEntityName: configState.legalEntityName,
          confirmedLocation: configState.confirmedLocation,
          officialEmail: configState.officialEmail,
          officialPhone: configState.officialPhone,
          whatsappNumber: configState.whatsappNumber,
          heroHeadline: configState.heroHeadline,
          heroSubheadline: configState.heroSubheadline,
          heroPrimaryCtaLabel: configState.heroPrimaryCtaLabel,
          heroSecondaryCtaLabel: configState.heroSecondaryCtaLabel,
          finalCtaHeading: configState.finalCtaHeading,
          finalCtaBody: configState.finalCtaBody,
          verifiedTestimonialsEnabled: configState.verifiedTestimonialsEnabled,
          socialLinks: configState.socialLinks,
          founder: configState.founder,
        }),
      });
      if (res.ok) {
        notify("Site configuration & confirmed founder/contact channels saved.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "product",
          payload: productDraft,
        }),
      });
      if (res.ok) {
        notify("Product details updated.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const visibleEnquiries =
    statusFilter === "all"
      ? data.enquiries
      : data.enquiries.filter((e) => e.status === statusFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C084FC]">
            Helping Hands CMS • Signed in as {username}
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-[#F8FAFC]">
            Admin Content &amp; Enquiry Console
          </h1>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-white/15 bg-[#13131A] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#EF4444]/50"
        >
          <LogOut className="h-4 w-4 stroke-[1.6]" />
          <span>Sign Out</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-4 py-3 text-sm text-[#10B981]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: "enquiries" as const, label: `Enquiries (${data.enquiries.length})`, icon: Inbox },
          {
            id: "achievements" as const,
            label: `2023–2026 Milestones (${data.achievements.length})`,
            icon: Award,
          },
          { id: "site" as const, label: "Homepage, Founder & Contact Channels", icon: Settings },
          { id: "products" as const, label: "GloveCom & Products", icon: Package },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "bg-[#7C3AED] text-white"
                  : "border border-white/10 bg-[#13131A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
              }`}
            >
              <Icon className="h-4 w-4 stroke-[1.6]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ENQUIRIES */}
      {activeTab === "enquiries" && (
        <div className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(["all", "new", "in_review", "contacted", "archived"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs uppercase ${
                    statusFilter === status
                      ? "bg-[#7C3AED] text-white"
                      : "border border-white/10 bg-[#13131A] text-[#A1A1AA]"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <a
              href="/api/admin/enquiries?format=csv"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#A855F7]/35 bg-[#13131A] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#A855F7]"
            >
              <Download className="h-4 w-4 stroke-[1.6] text-[#C084FC]" />
              <span>Export Enquiries (CSV)</span>
            </a>
          </div>

          {visibleEnquiries.length === 0 ? (
            <div className="glass-card-subtle p-10 text-center text-sm text-[#A1A1AA]">
              No enquiries recorded in this filter view yet. Submissions from /contact appear here
              immediately.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleEnquiries.map((enq) => (
                <article key={enq.id} className="glass-card-subtle p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#7C3AED]/20 px-2.5 py-0.5 font-mono text-[11px] text-[#C084FC]">
                          {enq.enquiryType}
                        </span>
                        <span className="font-mono text-[11px] text-[#A1A1AA]">
                          {new Date(enq.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <h3 className="mt-2 font-heading text-lg font-bold text-[#F8FAFC]">
                        {enq.name}
                        {enq.organisation ? ` — ${enq.organisation}` : ""}
                      </h3>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        {enq.email} • {enq.phone}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]">{enq.message}</p>
                    </div>

                    <div className="shrink-0">
                      <label className="sr-only" htmlFor={`status-${enq.id}`}>
                        Status
                      </label>
                      <select
                        id={`status-${enq.id}`}
                        value={enq.status}
                        onChange={(e) =>
                          handleEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                        }
                        className="min-h-[40px] rounded-lg border border-white/15 bg-[#0B0B0F] px-3 text-xs font-medium text-[#F8FAFC]"
                      >
                        <option value="new">New</option>
                        <option value="in_review">In Review</option>
                        <option value="contacted">Contacted</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ACHIEVEMENTS */}
      {activeTab === "achievements" && (
        <div className="mt-8 space-y-6">
          <form onSubmit={handleAddMilestone} className="glass-card p-6">
            <h2 className="font-heading text-lg font-bold text-[#F8FAFC]">
              Add Milestone / Recognition
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs text-[#A1A1AA]">Year</label>
                <select
                  value={newMilestone.year}
                  onChange={(e) =>
                    setNewMilestone((p) => ({
                      ...p,
                      year: Number(e.target.value) as 2023 | 2024 | 2025 | 2026,
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
                >
                  <option value={2026}>2026</option>
                  <option value={2025}>2025</option>
                  <option value={2024}>2024</option>
                  <option value={2023}>2023</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-xs text-[#A1A1AA]">Milestone Title</label>
                <input
                  type="text"
                  required
                  value={newMilestone.title}
                  onChange={(e) => setNewMilestone((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Exact verified event or recognition title"
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A1A1AA]">Filter Group</label>
                <select
                  value={newMilestone.filterGroup}
                  onChange={(e) =>
                    setNewMilestone((p) => ({
                      ...p,
                      filterGroup: e.target.value as AchievementFilterGroup,
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
                >
                  <option value="Wins">Wins</option>
                  <option value="Finalists">Finalists</option>
                  <option value="Incubation">Incubation</option>
                  <option value="Clinical Validation">Clinical Validation</option>
                  <option value="Showcases & Events">Showcases &amp; Events</option>
                  <option value="Recognition & Awards">Recognition &amp; Awards</option>
                  <option value="Product Milestones">Product Milestones</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 py-2 text-xs font-semibold text-white hover:bg-[#A855F7]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Milestone</span>
            </button>
          </form>

          <div className="space-y-3">
            {data.achievements.map((item) => (
              <div
                key={item.id}
                className="glass-card-subtle flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#C084FC]">{item.year}</span>
                    <span className="text-xs text-[#A1A1AA]">{item.category}</span>
                  </div>
                  <p className="mt-1 font-medium text-[#F8FAFC]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">{item.verificationNote}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleMilestoneVerification(item)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium ${
                      item.verificationStatus === "verified"
                        ? "border border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]"
                        : "border border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#F59E0B]"
                    }`}
                  >
                    {item.verificationStatus === "verified" ? "Verified" : "Mark Verified"}
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.title}`}
                    onClick={() => handleDeleteMilestone(item.id)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#A1A1AA] hover:border-[#EF4444]/40 hover:text-[#EF4444]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SITE HIGHLIGHTS, FOUNDER & CONTACT CHANNELS */}
      {activeTab === "site" && (
        <form onSubmit={handleSaveSiteConfig} className="glass-card mt-8 space-y-6 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
            Operational Channels, Founder Bio &amp; Homepage Content
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-[#A1A1AA]">Registered Legal Entity Name</label>
              <input
                type="text"
                value={configState.legalEntityName}
                onChange={(e) =>
                  setConfigState((p) => ({ ...p, legalEntityName: e.target.value }))
                }
                className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA]">Confirmed Office / Lab Location</label>
              <input
                type="text"
                value={configState.confirmedLocation}
                onChange={(e) =>
                  setConfigState((p) => ({ ...p, confirmedLocation: e.target.value }))
                }
                className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA]">Official Email</label>
              <input
                type="email"
                value={configState.officialEmail}
                onChange={(e) => setConfigState((p) => ({ ...p, officialEmail: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA]">Official Phone</label>
              <input
                type="text"
                value={configState.officialPhone}
                onChange={(e) => setConfigState((p) => ({ ...p, officialPhone: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA]">
                WhatsApp Number (with country code, e.g. 9198XXXXXXXX)
              </label>
              <input
                type="text"
                value={configState.whatsappNumber}
                onChange={(e) => setConfigState((p) => ({ ...p, whatsappNumber: e.target.value }))}
                className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA]">LinkedIn URL</label>
              <input
                type="text"
                value={configState.socialLinks.linkedin}
                onChange={(e) =>
                  setConfigState((p) => ({
                    ...p,
                    socialLinks: { ...p.socialLinks, linkedin: e.target.value },
                  }))
                }
                className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
              />
            </div>
          </div>

          <div className="border-t border-white/10 pt-5">
            <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">
              Founder Introduction
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-[#A1A1AA]">Founder Full Name</label>
                <input
                  type="text"
                  value={configState.founder.name}
                  onChange={(e) =>
                    setConfigState((p) => ({
                      ...p,
                      founder: { ...p.founder, name: e.target.value },
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
                />
              </div>
              <div className="flex items-end">
                <label className="flex min-h-[42px] items-center gap-2 text-sm text-[#F8FAFC]">
                  <input
                    type="checkbox"
                    checked={configState.founder.isConfirmed}
                    onChange={(e) =>
                      setConfigState((p) => ({
                        ...p,
                        founder: { ...p.founder, isConfirmed: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-[#7C3AED]"
                  />
                  <span>Founder Biography Confirmed for Public Display</span>
                </label>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-[#A1A1AA]">Founder Biography</label>
                <textarea
                  rows={3}
                  value={configState.founder.bio}
                  onChange={(e) =>
                    setConfigState((p) => ({
                      ...p,
                      founder: { ...p.founder, bio: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-white/15 bg-[#13131A] p-3 text-sm text-[#F8FAFC]"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5">
            <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">
              Homepage Hero &amp; Conditional Testimonials
            </h3>
            <div className="mt-3 grid gap-4">
              <div>
                <label className="block text-xs text-[#A1A1AA]">Hero Headline</label>
                <input
                  type="text"
                  value={configState.heroHeadline}
                  onChange={(e) => setConfigState((p) => ({ ...p, heroHeadline: e.target.value }))}
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-[#F8FAFC]">
                <input
                  type="checkbox"
                  checked={configState.verifiedTestimonialsEnabled}
                  onChange={(e) =>
                    setConfigState((p) => ({
                      ...p,
                      verifiedTestimonialsEnabled: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#7C3AED]"
                />
                <span>Show Verified Testimonials Section (only when approved quotes exist)</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A855F7]"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Save Site Configuration"}</span>
          </button>
        </form>
      )}

      {/* TAB 4: GLOVECOM & PRODUCTS */}
      {activeTab === "products" && (
        <form onSubmit={handleSaveProduct} className="glass-card mt-8 space-y-5 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
            GloveCom Stage &amp; Engineering Sign-Off Controls
          </h2>
          <div>
            <label className="block text-xs text-[#A1A1AA]">Current Development Stage Label</label>
            <input
              type="text"
              value={productDraft.developmentStage}
              onChange={(e) =>
                setProductDraft((p) => ({ ...p, developmentStage: e.target.value }))
              }
              className="mt-1 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#13131A] px-3 text-sm text-[#F8FAFC]"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A1A1AA]">Product Summary</label>
            <textarea
              rows={3}
              value={productDraft.shortSummary}
              onChange={(e) => setProductDraft((p) => ({ ...p, shortSummary: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-white/15 bg-[#13131A] p-3 text-sm text-[#F8FAFC]"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A1A1AA]">
              Sensor &amp; Technical Specification Status Note
            </label>
            <textarea
              rows={2}
              value={productDraft.specsStatusNote}
              onChange={(e) => setProductDraft((p) => ({ ...p, specsStatusNote: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-white/15 bg-[#13131A] p-3 text-sm text-[#F8FAFC]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A855F7]"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Update Product Record"}</span>
          </button>
        </form>
      )}
    </div>
  );
}
