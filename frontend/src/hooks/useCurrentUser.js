import { useState, useEffect, useCallback } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const useCurrentUser = () => {
  const [userData, setUserData] = useState(null);
  const [userLoading, setUserLoading] = useState(true);

  // Fetch user document from Firestore
  const fetchUserData = useCallback(async (user) => {
    if (!user) {
      setUserData(null);
      return;
    }

    try {
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        setUserData({ id: user.uid, ...userDocSnap.data() });
      } else {
        setUserData({ id: user.uid, email: user.email });
      }
    } catch (err) {
      console.error("Error fetching user document:", err);
      setUserData(null);
    }
  }, []);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      setUserLoading(true);
      await fetchUserData(user);
      setUserLoading(false);
    });

    return () => unsubscribe();
  }, [fetchUserData]);

  const updateUser = async (fields) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, fields);

      setUserData((prev) => ({
        ...prev,
        ...fields,
      }));
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const reloadUser = async () => {
    const user = auth.currentUser;
    if (user) {
      setUserLoading(true);
      await fetchUserData(user);
      setUserLoading(false);
    }
  };

  return [userData, userLoading, updateUser, reloadUser];
};

export default useCurrentUser;
