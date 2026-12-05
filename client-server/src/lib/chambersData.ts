import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  onSnapshot,
  Unsubscribe,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "@/src/lib/firebase";
import { LegalArticle, SampleEnquiry } from "@/src/data/siteConfig";

export type ConsultationStatus = "New" | "Scheduled" | "Converted" | "Archived";

export interface ConsultationRecord {
  id: string;
  refId: string;
  fullName: string;
  phone: string;
  email: string;
  matterType: string;
  consultationMode: string;
  timeSlot: string;
  preferredDate: string;
  message: string;
  status: ConsultationStatus;
  adminNotes?: string;
  emailDelivered?: boolean;
  createdAt: string;
}

export interface ManagedArticle extends LegalArticle {
  createdAt?: string;
  updatedAt?: string;
  published?: boolean;
}

export interface ManagedEnquiry extends SampleEnquiry {
  createdAt?: string;
  updatedAt?: string;
}

const COLLECTIONS = {
  articles: "articles",
  enquiries: "enquiries",
  consultations: "consultations",
} as const;

export function slugifyArticleId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base || `article-${Date.now()}`;
}

// ------------------------------------------------------------
// ARTICLES (Public + Admin)
// ------------------------------------------------------------

export async function fetchArticlesWithFallback(): Promise<ManagedArticle[]> {
  if (!isFirebaseConfigured) return [];
  const db = getFirebaseDb();
  if (!db) return [];

  try {
    const snap = await getDocs(
      query(collection(db, COLLECTIONS.articles), orderBy("updatedAt", "desc"))
    );

    const remote: ManagedArticle[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Partial<ManagedArticle>;
      if (data.published === false) return;
      remote.push({
        id: docSnap.id,
        title: data.title || "Untitled Briefing",
        category: data.category || "Legal Practice",
        readTime: data.readTime || "5 min read",
        date: data.date || "Dec 2026",
        summary: data.summary || "",
        keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        published: data.published ?? true,
      });
    });

    return remote;
  } catch (error) {
    console.warn("Firestore articles fetch error:", error);
    return [];
  }
}

export function subscribeToPublishedArticles(
  onData: (articles: ManagedArticle[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirebaseDb();
  if (!db || !isFirebaseConfigured) {
    onData([]);
    return () => {};
  }

  return onSnapshot(
    query(collection(db, COLLECTIONS.articles), orderBy("updatedAt", "desc")),
    (snap) => {
      const remote: ManagedArticle[] = [];
      snap.forEach((docSnap) => {
        const data = docSnap.data() as Partial<ManagedArticle>;
        if (data.published === false) return;
        remote.push({
          id: docSnap.id,
          title: data.title || "Untitled Briefing",
          category: data.category || "Legal Practice",
          readTime: data.readTime || "5 min read",
          date: data.date || "Dec 2026",
          summary: data.summary || "",
          keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
          published: data.published ?? true,
        });
      });
      onData(remote);
    },
    (err) => {
      onError?.(err);
    }
  );
}

export function subscribeToAdminArticles(
  onData: (articles: ManagedArticle[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirebaseDb();
  if (!db || !isFirebaseConfigured) return () => {};

  return onSnapshot(
    query(collection(db, COLLECTIONS.articles), orderBy("updatedAt", "desc")),
    (snap) => {
      onData(
        snap.docs.map((docSnap) => {
          const data = docSnap.data() as Partial<ManagedArticle>;
          return {
            id: docSnap.id,
            title: data.title || "",
            category: data.category || "Civil Law",
            readTime: data.readTime || "5 min read",
            date: data.date || "",
            summary: data.summary || "",
            keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
            published: data.published ?? true,
          };
        })
      );
    },
    (err) => onError?.(err)
  );
}

export async function fetchAdminArticles(): Promise<ManagedArticle[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const snap = await getDocs(
    query(collection(db, COLLECTIONS.articles), orderBy("updatedAt", "desc"))
  );
  return snap.docs.map((docSnap) => {
    const data = docSnap.data() as Partial<ManagedArticle>;
    return {
      id: docSnap.id,
      title: data.title || "",
      category: data.category || "Civil Law",
      readTime: data.readTime || "5 min read",
      date: data.date || "",
      summary: data.summary || "",
      keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      published: data.published ?? true,
    };
  });
}

export async function saveAdminArticle(article: ManagedArticle): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase Firestore is not configured.");

  const now = new Date().toISOString();
  const id = article.id.trim() || slugifyArticleId(article.title);

  await setDoc(
    doc(db, COLLECTIONS.articles, id),
    {
      id,
      title: article.title.trim(),
      category: article.category.trim(),
      readTime: article.readTime.trim() || "5 min read",
      date: article.date.trim() || "Dec 2026",
      summary: article.summary.trim(),
      keyPoints: article.keyPoints.map((k) => k.trim()).filter(Boolean),
      published: article.published ?? true,
      createdAt: article.createdAt || now,
      updatedAt: now,
    },
    { merge: true }
  );
}

export async function deleteAdminArticle(id: string): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase Firestore is not configured.");
  await deleteDoc(doc(db, COLLECTIONS.articles, id));
}

// ------------------------------------------------------------
// ENQUIRIES / CASE DOCKETS (Public Lookup + Admin)
// ------------------------------------------------------------

export async function findEnquiryWithFallback(
  rawRefId: string
): Promise<ManagedEnquiry | null> {
  const normalized = rawRefId.trim().toUpperCase();
  if (!normalized) return null;

  const db = getFirebaseDb();
  if (db && isFirebaseConfigured) {
    try {
      const directSnap = await getDoc(doc(db, COLLECTIONS.enquiries, normalized));
      if (directSnap.exists()) {
        return normalizeEnquiry(directSnap.id, directSnap.data());
      }

      const q = query(
        collection(db, COLLECTIONS.enquiries),
        where("refId", "==", normalized)
      );
      const querySnap = await getDocs(q);
      if (!querySnap.empty) {
        const first = querySnap.docs[0];
        return normalizeEnquiry(first.id, first.data());
      }
    } catch (error) {
      console.warn("Firestore enquiry lookup error:", error);
    }
  }

  return null;
}

function normalizeEnquiry(
  id: string,
  data: Record<string, unknown>
): ManagedEnquiry {
  return {
    refId: (data.refId as string) || id,
    clientName: (data.clientName as string) || "Client",
    matter: (data.matter as string) || "",
    category: (data.category as string) || "General Litigation",
    forum: (data.forum as string) || "High Court / Trial Court",
    filingDate: (data.filingDate as string) || "",
    stage: (data.stage as string) || "Intake & Scrutiny",
    stageNumber: Number(data.stageNumber) || 1,
    totalStages: Number(data.totalStages) || 5,
    statusBadge:
      (data.statusBadge as SampleEnquiry["statusBadge"]) || "Active",
    date: (data.date as string) || "",
    lastUpdate: (data.lastUpdate as string) || "",
    nextHearingDate: (data.nextHearingDate as string) || "",
    benchAssigned: (data.benchAssigned as string) || "",
    documentsVerified: Array.isArray(data.documentsVerified)
      ? (data.documentsVerified as string[])
      : [],
    milestones: Array.isArray(data.milestones)
      ? (data.milestones as SampleEnquiry["milestones"])
      : [],
    createdAt: data.createdAt as string | undefined,
    updatedAt: data.updatedAt as string | undefined,
  };
}

export function subscribeToEnquiry(
  rawRefId: string,
  onData: (enquiry: ManagedEnquiry | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const normalized = rawRefId.trim().toUpperCase();
  const db = getFirebaseDb();
  if (!normalized || !db || !isFirebaseConfigured) {
    return () => {};
  }

  return onSnapshot(
    doc(db, COLLECTIONS.enquiries, normalized),
    (docSnap) => {
      if (docSnap.exists()) {
        onData(normalizeEnquiry(docSnap.id, docSnap.data()));
      } else {
        onData(null);
      }
    },
    (err) => onError?.(err)
  );
}

export function subscribeToAdminEnquiries(
  onData: (enquiries: ManagedEnquiry[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirebaseDb();
  if (!db || !isFirebaseConfigured) return () => {};

  return onSnapshot(
    query(collection(db, COLLECTIONS.enquiries), orderBy("updatedAt", "desc")),
    (snap) => {
      onData(snap.docs.map((d) => normalizeEnquiry(d.id, d.data())));
    },
    (err) => onError?.(err)
  );
}

export async function fetchAdminEnquiries(): Promise<ManagedEnquiry[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const snap = await getDocs(
    query(collection(db, COLLECTIONS.enquiries), orderBy("updatedAt", "desc"))
  );
  return snap.docs.map((d) => normalizeEnquiry(d.id, d.data()));
}

export async function saveAdminEnquiry(enquiry: ManagedEnquiry): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase Firestore is not configured.");

  const now = new Date().toISOString();
  const normalizedRef = enquiry.refId.trim().toUpperCase();

  await setDoc(
    doc(db, COLLECTIONS.enquiries, normalizedRef),
    {
      refId: normalizedRef,
      clientName: enquiry.clientName.trim(),
      matter: enquiry.matter.trim(),
      category: enquiry.category.trim(),
      forum: enquiry.forum.trim(),
      filingDate: enquiry.filingDate.trim(),
      stage: enquiry.stage.trim(),
      stageNumber: Math.min(5, Math.max(1, Number(enquiry.stageNumber) || 1)),
      totalStages: Number(enquiry.totalStages) || 5,
      statusBadge: enquiry.statusBadge,
      date: enquiry.date.trim(),
      lastUpdate: enquiry.lastUpdate.trim(),
      nextHearingDate: enquiry.nextHearingDate?.trim() || "",
      benchAssigned: enquiry.benchAssigned?.trim() || "RCM LAW CHAMBERS",
      documentsVerified: enquiry.documentsVerified.map((d) => d.trim()).filter(Boolean),
      milestones: enquiry.milestones.map((m) => ({
        date: m.date.trim(),
        title: m.title.trim(),
        description: m.description.trim(),
        completed: Boolean(m.completed),
      })),
      createdAt: enquiry.createdAt || now,
      updatedAt: now,
    },
    { merge: true }
  );
}

export async function deleteAdminEnquiry(refId: string): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase Firestore is not configured.");
  await deleteDoc(doc(db, COLLECTIONS.enquiries, refId.trim().toUpperCase()));
}

// ------------------------------------------------------------
// CONSULTATIONS INBOX (Public Write via API + Admin Manage)
// ------------------------------------------------------------

export function subscribeToAdminConsultations(
  onData: (consultations: ConsultationRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const db = getFirebaseDb();
  if (!db || !isFirebaseConfigured) return () => {};

  return onSnapshot(
    query(collection(db, COLLECTIONS.consultations), orderBy("createdAt", "desc")),
    (snap) => {
      onData(
        snap.docs.map((d) => {
          const data = d.data() as Partial<ConsultationRecord>;
          return {
            id: d.id,
            refId: data.refId || d.id,
            fullName: data.fullName || "Client",
            phone: data.phone || "",
            email: data.email || "",
            matterType: data.matterType || "",
            consultationMode: data.consultationMode || "",
            timeSlot: data.timeSlot || "",
            preferredDate: data.preferredDate || "",
            message: data.message || "",
            status: data.status || "New",
            adminNotes: data.adminNotes || "",
            emailDelivered: data.emailDelivered ?? false,
            createdAt: data.createdAt || new Date().toISOString(),
          };
        })
      );
    },
    (err) => onError?.(err)
  );
}

export async function fetchAdminConsultations(): Promise<ConsultationRecord[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const snap = await getDocs(
    query(collection(db, COLLECTIONS.consultations), orderBy("createdAt", "desc"))
  );

  return snap.docs.map((docSnap) => {
    const data = docSnap.data() as Partial<ConsultationRecord>;
    return {
      id: docSnap.id,
      refId: data.refId || docSnap.id,
      fullName: data.fullName || "",
      phone: data.phone || "",
      email: data.email || "",
      matterType: data.matterType || "",
      consultationMode: data.consultationMode || "",
      timeSlot: data.timeSlot || "",
      preferredDate: data.preferredDate || "",
      message: data.message || "",
      status: data.status || "New",
      adminNotes: data.adminNotes || "",
      emailDelivered: data.emailDelivered ?? false,
      createdAt: data.createdAt || new Date().toISOString(),
    };
  });
}

export async function updateAdminConsultation(
  id: string,
  updates: Partial<Pick<ConsultationRecord, "status" | "adminNotes">>
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase Firestore is not configured.");
  await updateDoc(doc(db, COLLECTIONS.consultations, id), updates);
}

export async function deleteAdminConsultation(id: string): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firebase Firestore is not configured.");
  await deleteDoc(doc(db, COLLECTIONS.consultations, id));
}
