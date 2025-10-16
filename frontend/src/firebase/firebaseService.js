import {
  doc,
  setDoc,
  updateDoc,
  deleteField as fbDeleteField,
  deleteDoc,
  getDocs,
  getDoc,
  collection as fbCollection,
} from "firebase/firestore";
import {
  ref,
  deleteObject,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { db, storage } from ".";

// ---- Collection ----
// GET
export const getCollection = async ({ collection }) => {
  const snapshot = await getDocs(fbCollection(db, collection));
  const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  return data;
};

// ---- Document ----
// GET
export const getDocument = async ({ collection, docId }) => {
  const snapshot = await getDoc(doc(db, collection, docId));
  const data = snapshot.exists()
    ? { id: snapshot.id, ...snapshot.data() }
    : null;

  return data;
};

// SET
export const setDocument = async ({ collection, docId, fields }) => {
  const collectionRef = fbCollection(db, collection);
  const finalDocId = docId || doc(collectionRef).id;

  await setDoc(doc(db, collection, finalDocId), fields, { merge: true });

  return finalDocId; // optionally return the ID used
};

// UPDATE
export const updateDocument = async ({ collection, docId, fields }) => {
  await updateDoc(doc(db, collection, docId), fields);
};

// DELETE
export const deleteDocument = async ({ collection, docId }) => {
  await deleteDoc(doc(db, collection, docId));
};

// ---- Field ----
// DELETE
export const deleteField = async ({ collection, docId, field }) => {
  await updateDoc(doc(db, collection, docId), {
    [field]: fbDeleteField(),
  });
};

// ---- File ----
// UPLOAD
export const uploadFile = async ({ file, path, onProgress }) => {
  const storageRef = ref(storage, path);
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => reject(error),
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
};

// DELETE
export const deleteFile = async ({ fileRef }) => {
  const storageRef = ref(storage, fileRef);
  await deleteObject(storageRef);
};
