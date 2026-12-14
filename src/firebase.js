import { initializeApp, getApps } from "firebase/app";
import {
  getDatabase,
  ref,
  onValue,
  push,
  set,
  runTransaction,
} from "firebase/database";

export const firebaseConfig = {
  apiKey: "AIzaSyBJpW1y9zYDIFdQ2EjeV6HA__68x-RAxfM",
  authDomain: "garuda-osc.firebaseapp.com",
  databaseURL: "https://garuda-osc-default-rtdb.firebaseio.com",
  projectId: "garuda-osc",
  storageBucket: "garuda-osc.firebasestorage.app",
  messagingSenderId: "190913739951",
  appId: "1:190913739951:web:231bbd664e11722332a85a",
  measurementId: "G-WDWC780LKT",
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getDatabase(app);

const VOTER_STORAGE_KEY = "garuda-voter-uid-v1";
const OWNED_SHIPS_KEY = "garuda-owned-ships-v1";
const OWNED_MEMBERS_KEY = "garuda-owned-members-v1";

function readOwnedIds(storageKey) {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function addOwnedId(storageKey, id) {
  if (!id) return [];
  try {
    const prev = readOwnedIds(storageKey);
    if (!prev.includes(id)) {
      const next = [...prev, id];
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    }
    return prev;
  } catch {
    return [id];
  }
}

export function getOwnedShipIds() {
  return readOwnedIds(OWNED_SHIPS_KEY);
}

export function rememberOwnedShipId(id) {
  return addOwnedId(OWNED_SHIPS_KEY, id);
}

export function getOwnedMemberIds() {
  return readOwnedIds(OWNED_MEMBERS_KEY);
}

export function rememberOwnedMemberId(id) {
  return addOwnedId(OWNED_MEMBERS_KEY, id);
}

export function canUserEditRecord(record, voterId, ownedIds = []) {
  if (!record || !record.id) return false;
  if (record.ownerId && voterId && record.ownerId === voterId) {
    return true;
  }
  if (!record.ownerId && Array.isArray(ownedIds) && ownedIds.includes(record.id)) {
    return true;
  }
  return false;
}

export function getVoterId() {
  try {
    let existing = window.localStorage.getItem(VOTER_STORAGE_KEY);
    if (!existing || !/^[a-zA-Z0-9_-]{6,64}$/.test(existing)) {
      const rand = Math.random().toString(36).slice(2, 10);
      const ts = Date.now().toString(36);
      existing = `stu_${ts}_${rand}`;
      window.localStorage.setItem(VOTER_STORAGE_KEY, existing);
    }
    return existing;
  } catch {
    return "stu_session_guest";
  }
}

export function normalizeShipRecord(id, raw, shipIndex = 1) {
  if (!raw || typeof raw !== "object") return null;
  const stacks = Array.isArray(raw.techStacks)
    ? raw.techStacks.filter(Boolean)
    : typeof raw.techStacks === "string"
      ? raw.techStacks
          .split(",")
          .map(s => s.trim())
          .filter(Boolean)
      : [];
  const upvotedBy = raw.upvotedBy && typeof raw.upvotedBy === "object" ? raw.upvotedBy : {};
  const numericUpvotes =
    typeof raw.upvotes === "number" && !Number.isNaN(raw.upvotes)
      ? Math.max(0, raw.upvotes)
      : Object.keys(upvotedBy).length;

  return {
    id,
    shipNo: raw.shipNo || `SHIP #${String(shipIndex).padStart(3, "0")}`,
    name: String(raw.name || "Untitled Build"),
    icon: String(raw.icon || "🚀"),
    iconBg: String(raw.iconBg || "#261c28"),
    hullTheme: String(raw.hullTheme || "crimson"),
    details: String(raw.details || ""),
    techStacks: stacks,
    githubRepo: String(raw.githubRepo || ""),
    authorName: String(raw.authorName || "Student Builder"),
    ownerId: raw.ownerId ? String(raw.ownerId) : "",
    upvotes: numericUpvotes,
    upvotedBy,
    createdAt: Number(raw.createdAt) || 0,
    updatedAt: Number(raw.updatedAt) || 0,
  };
}

export function subscribeShipyard(onUpdate, onError) {
  const projectsRef = ref(db, "projects");
  return onValue(
    projectsRef,
    snapshot => {
      const val = snapshot.val();
      if (!val) {
        onUpdate([]);
        return;
      }
      const entries = Object.entries(val).sort(
        (a, b) => (Number(a[1]?.createdAt) || 0) - (Number(b[1]?.createdAt) || 0)
      );
      const list = entries
        .map(([id, record], index) => normalizeShipRecord(id, record, index + 1))
        .filter(Boolean);
      onUpdate(list);
    },
    err => {
      if (onError) onError(err);
    }
  );
}

export async function submitShipToRTDB({
  name,
  icon,
  iconBg,
  hullTheme,
  details,
  techStacks,
  githubRepo,
  authorName,
}) {
  const ownerId = getVoterId();
  const projectsRef = ref(db, "projects");
  const newRef = push(projectsRef);
  const payload = {
    name: name.trim(),
    icon: (icon || "🚀").trim(),
    iconBg: iconBg || "#2b1c26",
    hullTheme: hullTheme || "crimson",
    details: details.trim(),
    techStacks: techStacks.map(t => t.trim()).filter(Boolean),
    githubRepo: githubRepo.trim(),
    authorName: (authorName || "").trim() || "Student Builder",
    ownerId,
    upvotes: 0,
    upvotedBy: {},
    createdAt: Date.now(),
  };
  await set(newRef, payload);
  rememberOwnedShipId(newRef.key);
  return { id: newRef.key, ...payload };
}

export async function updateShipInRTDB(
  projectId,
  { name, icon, iconBg, hullTheme, details, techStacks, githubRepo, authorName },
  voterId = getVoterId()
) {
  if (!projectId) throw new Error("Missing project ID");
  const projectRef = ref(db, `projects/${projectId}`);
  let updatedRecord = null;
  const result = await runTransaction(projectRef, current => {
    if (!current) return current;
    if (current.ownerId && current.ownerId !== voterId) {
      return; // Abort if owned by another user
    }
    const next = {
      ...current,
      name: name.trim(),
      icon: (icon || "🚀").trim(),
      iconBg: iconBg || current.iconBg || "#2b1c26",
      hullTheme: hullTheme || current.hullTheme || "crimson",
      details: details.trim(),
      techStacks: techStacks.map(t => t.trim()).filter(Boolean),
      githubRepo: githubRepo.trim(),
      authorName: (authorName || "").trim() || "Student Builder",
      ownerId: current.ownerId || voterId,
      updatedAt: Date.now(),
    };
    updatedRecord = next;
    return next;
  });
  if (!result.committed) {
    throw new Error("You can only edit a project card that you submitted.");
  }
  rememberOwnedShipId(projectId);
  return { id: projectId, ...(updatedRecord || result.snapshot.val() || {}) };
}

export async function toggleShipUpvote(projectId, voterId) {
  if (!projectId || !voterId) return;
  const projectRef = ref(db, `projects/${projectId}`);
  await runTransaction(projectRef, current => {
    if (!current) return current;
    const upvotedBy =
      current.upvotedBy && typeof current.upvotedBy === "object" ? { ...current.upvotedBy } : {};
    const currentCount =
      typeof current.upvotes === "number" && !Number.isNaN(current.upvotes) ? current.upvotes : 0;

    if (upvotedBy[voterId]) {
      delete upvotedBy[voterId];
      current.upvotes = Math.max(0, currentCount - 1);
    } else {
      upvotedBy[voterId] = true;
      current.upvotes = currentCount + 1;
    }
    current.upvotedBy = upvotedBy;
    return current;
  });
}

/* Members RTDB — 100% Real Submissions Only */
export function subscribeMembers(onUpdate, onError) {
  const membersRef = ref(db, "members");
  return onValue(
    membersRef,
    snapshot => {
      const val = snapshot.val();
      if (!val) {
        onUpdate([]);
        return;
      }
      const entries = Object.entries(val).sort(
        (a, b) => (Number(a[1]?.createdAt) || 0) - (Number(b[1]?.createdAt) || 0)
      );
      const list = entries
        .map(([id, raw], idx) => {
          if (!raw || typeof raw !== "object") return null;
          const cheeredBy =
            raw.cheeredBy && typeof raw.cheeredBy === "object" ? raw.cheeredBy : {};
          const cheers =
            typeof raw.cheers === "number" && !Number.isNaN(raw.cheers)
              ? Math.max(0, raw.cheers)
              : Object.keys(cheeredBy).length;
          return {
            id,
            flockNo: raw.flockNo || `PASS #${String(idx + 1).padStart(3, "0")}`,
            name: String(raw.name || "Community Member"),
            role: String(raw.role || "Student Builder"),
            wing: String(raw.wing || "Open Source"),
            cardTheme: String(raw.cardTheme || "crimson"),
            course: String(raw.course || ""),
            college: String(raw.college || ""),
            profileBio: String(raw.profileBio || ""),
            avatar: String(raw.avatar || "/images/stickers/dev-duck.webp"),
            avatarBg: String(raw.avatarBg || "#261c28"),
            techSticker: String(raw.techSticker || "/images/stickers/git.webp"),
            linkedin: String(raw.linkedin || ""),
            github: String(raw.github || ""),
            ownerId: raw.ownerId ? String(raw.ownerId) : "",
            cheers,
            cheeredBy,
            createdAt: Number(raw.createdAt) || 0,
            updatedAt: Number(raw.updatedAt) || 0,
          };
        })
        .filter(Boolean)
        .reverse();
      onUpdate(list);
    },
    err => {
      if (onError) onError(err);
    }
  );
}

export async function submitMemberToRTDB(memberPayload) {
  const ownerId = getVoterId();
  const membersRef = ref(db, "members");
  const newRef = push(membersRef);
  const record = {
    ...memberPayload,
    ownerId,
    cheers: 0,
    cheeredBy: {},
    createdAt: Date.now(),
  };
  await set(newRef, record);
  rememberOwnedMemberId(newRef.key);
  return { id: newRef.key, ...record };
}

export async function updateMemberInRTDB(memberId, memberUpdates, voterId = getVoterId()) {
  if (!memberId) throw new Error("Missing member ID");
  const memberRef = ref(db, `members/${memberId}`);
  let updatedRecord = null;
  const result = await runTransaction(memberRef, current => {
    if (!current) return current;
    if (current.ownerId && current.ownerId !== voterId) {
      return; // Abort if owned by another user
    }
    const next = {
      ...current,
      name: memberUpdates.name,
      role: memberUpdates.role,
      wing: memberUpdates.wing,
      cardTheme: memberUpdates.cardTheme,
      course: memberUpdates.course,
      college: memberUpdates.college,
      profileBio: memberUpdates.profileBio,
      avatar: memberUpdates.avatar,
      avatarBg: memberUpdates.avatarBg,
      techSticker: memberUpdates.techSticker,
      linkedin: memberUpdates.linkedin,
      github: memberUpdates.github,
      ownerId: current.ownerId || voterId,
      updatedAt: Date.now(),
    };
    updatedRecord = next;
    return next;
  });
  if (!result.committed) {
    throw new Error("You can only edit a member card that you submitted.");
  }
  rememberOwnedMemberId(memberId);
  return { id: memberId, ...(updatedRecord || result.snapshot.val() || {}) };
}

export async function toggleMemberCheer(memberId, voterId) {
  if (!memberId || !voterId) return;
  const memberRef = ref(db, `members/${memberId}`);
  await runTransaction(memberRef, current => {
    if (!current) return current;
    const cheeredBy =
      current.cheeredBy && typeof current.cheeredBy === "object" ? { ...current.cheeredBy } : {};
    const currentCount =
      typeof current.cheers === "number" && !Number.isNaN(current.cheers) ? current.cheers : 0;

    if (cheeredBy[voterId]) {
      delete cheeredBy[voterId];
      current.cheers = Math.max(0, currentCount - 1);
    } else {
      cheeredBy[voterId] = true;
      current.cheers = currentCount + 1;
    }
    current.cheeredBy = cheeredBy;
    return current;
  });
}
