import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "./config";

export async function createTeam({ name, ownerUid }) {
  const docRef = await addDoc(collection(db, "teams"), {
    name,
    ownerUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function getTeamByOwnerUid(ownerUid) {
  const teamsRef = collection(db, "teams");
  const q = query(teamsRef, where("ownerUid", "==", ownerUid));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  const firstDoc = snapshot.docs[0];

  return {
    id: firstDoc.id,
    ...firstDoc.data(),
  };
}

export async function createMatch(teamId, matchData) {
  const matchesRef = collection(db, "teams", teamId, "matches");

  const docRef = await addDoc(matchesRef, {
    ...matchData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function getMatchesByTeamId(teamId) {
  const matchesRef = collection(db, "teams", teamId, "matches");
  const q = query(matchesRef, orderBy("date", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function createPlayer(teamId, playerData) {
  const playersRef = collection(db, "teams", teamId, "players");

  const docRef = await addDoc(playersRef, {
    ...playerData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function getPlayersByTeamId(teamId) {
  const playersRef = collection(db, "teams", teamId, "players");
  const q = query(playersRef, orderBy("name", "asc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}