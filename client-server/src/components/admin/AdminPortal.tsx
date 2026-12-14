"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { User, onAuthStateChanged, signOut } from "firebase/auth";
import {
  getFirebaseAuth,
  isFirebaseConfigured,
  isAuthorizedAdminEmail,
} from "@/src/lib/firebase";
import {
  ConsultationRecord,
  ManagedArticle,
  ManagedEnquiry,
  fetchAdminConsultations,
  fetchAdminEnquiries,
  fetchAdminArticles,
  subscribeToAdminConsultations,
  subscribeToAdminEnquiries,
  subscribeToAdminArticles,
} from "@/src/lib/chambersData";
import { siteConfig } from "@/src/data/siteConfig";
import { BrandCrest } from "@/src/components/BrandCrest";
import { AdminLogin } from "@/src/components/admin/AdminLogin";
import { ConsultationsTab } from "@/src/components/admin/ConsultationsTab";
import { EnquiriesTab } from "@/src/components/admin/EnquiriesTab";
import { ArticlesTab } from "@/src/components/admin/ArticlesTab";
import { ConfirmModal } from "@/src/components/admin/ConfirmModal";
import { toast } from "sonner";
import {
  LayoutDashboard,
  MessageSquareText,
  FolderSearch,
  BookOpen,
  LogOut,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Loader2,
  ArrowRight,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

type AdminTab = "overview" | "consultations" | "enquiries" | "articles";

export const AdminPortal: React.FC = () => {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(() => !isFirebaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [enquiries, setEnquiries] = useState<ManagedEnquiry[]>([]);
  const [articles, setArticles] = useState<ManagedArticle[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const loadAllData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const [cList, eList, aList] = await Promise.all([
        fetchAdminConsultations(),
        fetchAdminEnquiries(),
        fetchAdminArticles(),
      ]);
      setConsultations(cList);
      setEnquiries(eList);
      setArticles(aList);
    } catch (err: unknown) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to load chamber records. Please verify portal permissions."
      );
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const auth = getFirebaseAuth();
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        if (!isAuthorizedAdminEmail(user.email)) {
          await signOut(auth);
          setAuthUser(null);
          setAuthError(
            `Account "${user.email}" is not listed in NEXT_PUBLIC_ADMIN_EMAILS.`
          );
        } else {
          setAuthError(null);
          setAuthUser(user);
        }
      } else {
        setAuthUser(null);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authUser) return;
    const handleErr = (err: Error) => {
      toast.error(
        err.message ||
          "Unable to sync chamber records in real time. Please verify portal permissions."
      );
    };

    const unsubConsultations = subscribeToAdminConsultations(
      setConsultations,
      handleErr
    );
    const unsubEnquiries = subscribeToAdminEnquiries(setEnquiries, handleErr);
    const unsubArticles = subscribeToAdminArticles(setArticles, handleErr);

    return () => {
      unsubConsultations();
      unsubEnquiries();
      unsubArticles();
    };
  }, [authUser]);

  const executeSignOut = async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    setIsSigningOut(true);
    try {
      await signOut(auth);
      setConfirmSignOutOpen(false);
      toast.info("Signed out of Admin Console");
    } finally {
      setIsSigningOut(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#B08D57]" />
        <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
          Verifying Chambers Session...
        </p>
      </div>
    );
  }

  if (!authUser) {
    return <AdminLogin authError={authError} />;
  }

  const newConsultationsCount = consultations.filter((c) => c.status === "New").length;
  const activeEnquiriesCount = enquiries.filter(
    (e) => e.statusBadge !== "Completed"
  ).length;

  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }> = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    {
      id: "consultations",
      label: "Consultations Inbox",
      icon: MessageSquareText,
      badge: newConsultationsCount > 0 ? newConsultationsCount : undefined,
    },
    { id: "enquiries", label: "Case Enquiries & Dockets", icon: FolderSearch },
    { id: "articles", label: "Legal Articles", icon: BookOpen },
  ];

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col lg:flex-row overflow-x-clip">
      {/* Desktop Sticky Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex lg:sticky lg:top-0 lg:h-screen overflow-y-auto bg-black text-white flex-col justify-between border-r border-neutral-800 shrink-0 transition-all duration-200 ${
          sidebarCollapsed ? "lg:w-20" : "lg:w-72"
        }`}
      >
        <div>
          {/* Brand Lockup & Collapse Toggle */}
          <div
            className={`border-b border-neutral-800 flex items-center ${
              sidebarCollapsed ? "p-4 flex-col gap-3" : "p-5 justify-between gap-2.5"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-black shrink-0">
                <BrandCrest className="w-full h-full" />
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <p className="font-serif-heading text-base font-bold text-white truncate">
                    {siteConfig.firmName}
                  </p>
                  <span className="text-[10px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                    Chambers Admin Panel
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              className="p-1.5 rounded bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-[#C5A880] border border-neutral-800 transition-colors shrink-0"
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Nav Links */}
          <nav className="p-3 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => selectTab(item.id)}
                  title={item.label}
                  className={`w-full rounded-md text-xs font-semibold uppercase tracking-wider flex items-center transition-all relative ${
                    sidebarCollapsed
                      ? "px-2 py-3 justify-center"
                      : "px-4 py-3 justify-between"
                  } ${
                    isActive
                      ? "bg-neutral-900 text-white border border-[#B08D57]"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900/60 border border-transparent"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[#B08D57]" : "text-neutral-500"
                      }`}
                    />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`${
                        sidebarCollapsed
                          ? "absolute top-1.5 right-1.5 px-1.5 py-0 text-[9px]"
                          : "px-2 py-0.5 text-[10px]"
                      } rounded-full bg-[#B08D57] text-black font-bold`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Public Portal Shortcuts */}
          <div className="px-3 pt-4 mt-2 border-t border-neutral-800/80 space-y-1.5">
            {!sidebarCollapsed && (
              <span className="px-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 block mb-2">
                Live Website Pages
              </span>
            )}
            <Link
              href="/"
              target="_blank"
              title="Public Homepage"
              className={`py-2 rounded text-xs text-neutral-400 hover:text-white hover:bg-neutral-900 flex items-center ${
                sidebarCollapsed ? "px-2 justify-center" : "px-3 justify-between"
              }`}
            >
              {!sidebarCollapsed && <span>Public Homepage</span>}
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <Link
              href="/articles"
              target="_blank"
              title="Public Articles"
              className={`py-2 rounded text-xs text-neutral-400 hover:text-white hover:bg-neutral-900 flex items-center ${
                sidebarCollapsed ? "px-2 justify-center" : "px-3 justify-between"
              }`}
            >
              {!sidebarCollapsed && <span>Public Articles</span>}
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <Link
              href="/track-enquiry"
              target="_blank"
              title="Public Enquiry Tracking"
              className={`py-2 rounded text-xs text-neutral-400 hover:text-white hover:bg-neutral-900 flex items-center ${
                sidebarCollapsed ? "px-2 justify-center" : "px-3 justify-between"
              }`}
            >
              {!sidebarCollapsed && <span>Public Enquiry Tracking</span>}
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Bottom Logged-in User & Sign Out */}
        <div className="p-3 border-t border-neutral-800 space-y-3">
          {!sidebarCollapsed ? (
            <div className="px-3 py-2.5 bg-neutral-950 rounded border border-neutral-800">
              <div className="flex items-center gap-2 text-[11px] text-[#B08D57] font-semibold uppercase tracking-wider mb-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Authenticated Admin</span>
              </div>
              <p className="text-xs text-neutral-300 truncate">{authUser.email}</p>
            </div>
          ) : (
            <div
              className="py-2 bg-neutral-950 rounded border border-neutral-800 flex justify-center"
              title={`Authenticated: ${authUser.email || "Admin"}`}
            >
              <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
            </div>
          )}

          <button
            onClick={() => setConfirmSignOutOpen(true)}
            title="Sign Out"
            className={`w-full py-2.5 rounded bg-neutral-900 hover:bg-red-950/60 text-neutral-300 hover:text-red-200 border border-neutral-800 hover:border-red-800 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
              sidebarCollapsed ? "px-2" : "px-4"
            }`}
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="bg-white border-b border-neutral-200 px-4 sm:px-8 py-4 sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded border border-neutral-300 text-neutral-900"
              aria-label="Toggle admin menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="min-w-0">
              <h1 className="font-serif-heading text-xl sm:text-2xl font-bold text-neutral-950 truncate">
                {navItems.find((i) => i.id === activeTab)?.label}
              </h1>
              <p className="text-[11px] text-neutral-500 hidden sm:block">
                {siteConfig.name} &bull; {siteConfig.firmName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => void loadAllData()}
              disabled={isSyncing}
              className="px-3.5 py-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#B08D57] ${
                  isSyncing ? "animate-spin" : ""
                }`}
              />
              <span className="hidden sm:inline">{isSyncing ? "Syncing..." : "Refresh Data"}</span>
            </button>

            <button
              onClick={() => setConfirmSignOutOpen(true)}
              className="lg:hidden px-3 py-2 rounded bg-black text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <div className="lg:hidden bg-black text-white border-b border-neutral-800 px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => selectTab(item.id)}
                  className={`w-full px-4 py-2.5 rounded text-xs font-semibold uppercase tracking-wider flex items-center justify-between ${
                    isActive
                      ? "bg-neutral-900 text-white border border-[#B08D57]"
                      : "text-neutral-300"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#B08D57]" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 rounded-full bg-[#B08D57] text-black text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-neutral-800 space-y-2">
              <p className="px-2 text-[11px] text-neutral-400 truncate">
                Signed in: <span className="text-neutral-200">{authUser.email}</span>
              </p>
              <div className="flex flex-wrap gap-2 px-1">
                <Link
                  href="/"
                  target="_blank"
                  className="px-2.5 py-1.5 rounded bg-neutral-900 text-neutral-300 text-[11px] inline-flex items-center gap-1"
                >
                  <span>Website</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <Link
                  href="/articles"
                  target="_blank"
                  className="px-2.5 py-1.5 rounded bg-neutral-900 text-neutral-300 text-[11px] inline-flex items-center gap-1"
                >
                  <span>Articles</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <Link
                  href="/track-enquiry"
                  target="_blank"
                  className="px-2.5 py-1.5 rounded bg-neutral-900 text-neutral-300 text-[11px] inline-flex items-center gap-1"
                >
                  <span>Tracking</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Active View Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full min-w-0">
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-white p-6 rounded-lg border border-neutral-200 border-t-2 border-t-[#B08D57] shadow-2xs">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    New Consultations
                  </span>
                  <p className="font-serif-heading text-4xl font-bold text-neutral-950 mt-2">
                    {newConsultationsCount}
                  </p>
                  <span className="text-xs text-neutral-500 mt-1 block">
                    Of {consultations.length} total inquiries
                  </span>
                </div>

                <div className="bg-white p-6 rounded-lg border border-neutral-200 border-t-2 border-t-[#B08D57] shadow-2xs">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Active Case Dockets
                  </span>
                  <p className="font-serif-heading text-4xl font-bold text-neutral-950 mt-2">
                    {activeEnquiriesCount}
                  </p>
                  <span className="text-xs text-neutral-500 mt-1 block">
                    Live on /track-enquiry
                  </span>
                </div>

                <div className="bg-white p-6 rounded-lg border border-neutral-200 border-t-2 border-t-[#B08D57] shadow-2xs">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Published Articles
                  </span>
                  <p className="font-serif-heading text-4xl font-bold text-neutral-950 mt-2">
                    {articles.length}
                  </p>
                  <span className="text-xs text-neutral-500 mt-1 block">
                    Published legal briefings
                  </span>
                </div>

                <div className="bg-black text-white p-6 rounded-lg border border-[#B08D57] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B08D57]">
                      Chambers Status
                    </span>
                    <p className="font-serif-heading text-2xl font-bold mt-2">
                      System Live
                    </p>
                  </div>
                  <span className="text-[11px] text-neutral-400 mt-2">
                    Real-Time Portal Synchronized
                  </span>
                </div>
              </div>

              {/* Quick Management Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                  onClick={() => selectTab("consultations")}
                  className="text-left bg-white hover:border-[#B08D57] p-6 rounded-lg border border-neutral-200 shadow-2xs transition-all group"
                >
                  <MessageSquareText className="w-7 h-7 text-[#B08D57] mb-4" />
                  <h3 className="font-serif-heading text-xl font-bold text-neutral-950 mb-1.5">
                    Review Consultation Bookings
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    Inspect incoming client requests, add private chamber notes, and promote matters into trackable dockets.
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-wider text-black inline-flex items-center gap-1 group-hover:text-[#B08D57]">
                    Open Inbox <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  onClick={() => selectTab("enquiries")}
                  className="text-left bg-white hover:border-[#B08D57] p-6 rounded-lg border border-neutral-200 shadow-2xs transition-all group"
                >
                  <FolderSearch className="w-7 h-7 text-[#B08D57] mb-4" />
                  <h3 className="font-serif-heading text-xl font-bold text-neutral-950 mb-1.5">
                    Update Case Enquiry Tracking
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    Manage procedural stages (1–5), next hearing dates, verified documents, and timeline milestones.
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-wider text-black inline-flex items-center gap-1 group-hover:text-[#B08D57]">
                    Manage Dockets <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  onClick={() => selectTab("articles")}
                  className="text-left bg-white hover:border-[#B08D57] p-6 rounded-lg border border-neutral-200 shadow-2xs transition-all group"
                >
                  <BookOpen className="w-7 h-7 text-[#B08D57] mb-4" />
                  <h3 className="font-serif-heading text-xl font-bold text-neutral-950 mb-1.5">
                    Publish Legal Articles
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    Write new statutory briefings, GST/Tax or High Court procedural updates directly to /articles.
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-wider text-black inline-flex items-center gap-1 group-hover:text-[#B08D57]">
                    Open Publisher <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "consultations" && (
            <ConsultationsTab
              consultations={consultations}
              onRefresh={loadAllData}
              onOpenEnquiryTab={() => selectTab("enquiries")}
            />
          )}

          {activeTab === "enquiries" && (
            <EnquiriesTab enquiries={enquiries} onRefresh={loadAllData} />
          )}

          {activeTab === "articles" && (
            <ArticlesTab articles={articles} onRefresh={loadAllData} />
          )}
        </main>
      </div>

      <ConfirmModal
        open={confirmSignOutOpen}
        variant="signout"
        title="Sign Out of Admin Console"
        description={`Are you sure you want to end your authenticated session for ${authUser.email || "Chambers Admin"}?`}
        confirmLabel="Sign Out"
        isLoading={isSigningOut}
        onConfirm={executeSignOut}
        onCancel={() => setConfirmSignOutOpen(false)}
      />
    </div>
  );
};
