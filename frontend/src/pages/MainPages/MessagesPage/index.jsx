import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useUser } from "@/contexts/UserContext";
import {
  collection,
  doc,
  query,
  where,
  limit,
  startAfter,
  serverTimestamp,
  setDoc,
  updateDoc,
  onSnapshot,
  getDocs,
  getDoc,
} from "firebase/firestore";
import { db } from "@/firebase";
import { useCollection } from "react-firebase-hooks/firestore";
import { motion } from "framer-motion";
import { Search, Plus, Send, ArrowLeft } from "lucide-react";
import ProfileImage from "../../../components/ProfileImage";

const MESSAGES_PER_LOAD = 20;

const MessagesPage = () => {
  const { userData } = useUser();
  const [usersData, setUsersData] = useState({});
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [typingMap, setTypingMap] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [messagesByChat, setMessagesByChat] = useState({});
  const currentMessages = useMemo(
    () => [...(messagesByChat[selectedChat?.id] || [])].reverse(),
    [messagesByChat, selectedChat?.id]
  );

  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const [hasMoreMap, setHasMoreMap] = useState({});
  const [lastVisibleMap, setLastVisibleMap] = useState({});
  const [loadingMoreMap, setLoadingMoreMap] = useState({});
  const scrollAtBottom = useRef(true);
  const typingTimeout = useRef(null);

  // ✅ Fetch chats for current user
  const chatsQuery = useMemo(
    () =>
      userData?.id
        ? query(
            collection(db, "chats"),
            where("members", "array-contains", userData.id)
          )
        : null,
    [userData?.id]
  );

  const [chatsSnapshot] = useCollection(chatsQuery);
  const chats = useMemo(
    () => chatsSnapshot?.docs.map((d) => ({ id: d.id, ...d.data() })) || [],
    [chatsSnapshot]
  );

  // ✅ Fetch users only once per unique ID
  useEffect(() => {
    const fetchUsers = async () => {
      if (!chats.length) return;
      const allIds = [...new Set(chats.flatMap((chat) => chat.members))];
      const toFetch = allIds.filter((id) => !usersData[id]);
      if (!toFetch.length) return;

      const results = await Promise.all(
        toFetch.map(async (id) => {
          try {
            const snap = await getDoc(doc(db, "users", id));
            return snap.exists() ? { id, ...snap.data() } : null;
          } catch {
            return null;
          }
        })
      );

      const fetchedUsers = Object.fromEntries(
        results.filter(Boolean).map((u) => [u.id, u])
      );
      setUsersData((prev) => ({ ...prev, ...fetchedUsers }));
    };

    fetchUsers();
  }, [chats, usersData]);

  // ✅ Scroll handling
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // ✅ Real-time listener for messages
  useEffect(() => {
    if (!selectedChat?.id) return;
    const chatId = selectedChat.id;

    setHasMoreMap((prev) => ({ ...prev, [chatId]: prev[chatId] ?? true }));
    setLastVisibleMap((prev) => ({ ...prev, [chatId]: prev[chatId] ?? null }));
    setLoadingMoreMap((prev) => ({ ...prev, [chatId]: prev[chatId] ?? false }));

    const messagesRef = collection(db, "chats", chatId, "messages");
    const messagesQuery = query(messagesRef, limit(MESSAGES_PER_LOAD));

    const unsubscribe = onSnapshot(messagesQuery, (snapshot) => {
      const newMessages = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMessagesByChat((prev) => ({
        ...prev,
        [chatId]: newMessages,
      }));

      if (snapshot.docs.length > 0) {
        setLastVisibleMap((prev) => ({
          ...prev,
          [chatId]: snapshot.docs[snapshot.docs.length - 1],
        }));
      }

      setHasMoreMap((prev) => ({ ...prev, [chatId]: true }));

      scrollToBottom();
    });

    return () => unsubscribe();
  }, [selectedChat?.id, scrollToBottom]);

  useEffect(() => {
    if (scrollAtBottom.current) scrollToBottom();
  }, [selectedChat, scrollToBottom]);

  // ✅ Fetch older messages (pagination)
  const fetchMoreMessages = useCallback(async () => {
    const chatId = selectedChat?.id;
    if (!chatId) return;

    const hasMore = hasMoreMap[chatId] ?? true;
    const lastVisible = lastVisibleMap[chatId];
    const loadingMore = loadingMoreMap[chatId];

    if (!hasMore || loadingMore || !lastVisible) return;

    setLoadingMoreMap((prev) => ({ ...prev, [chatId]: true }));

    const container = messagesContainerRef.current;
    if (!container) return;

    const oldScrollHeight = container.scrollHeight;
    const oldScrollTop = container.scrollTop;

    const olderQuery = query(
      collection(db, "chats", chatId, "messages"),
      startAfter(lastVisible),
      limit(MESSAGES_PER_LOAD)
    );

    const snap = await getDocs(olderQuery);

    if (!snap.empty) {
      const older = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMessagesByChat((prev) => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), ...older],
      }));

      setLastVisibleMap((prev) => ({
        ...prev,
        [chatId]: snap.docs[snap.docs.length - 1],
      }));

      requestAnimationFrame(() => {
        const newScrollHeight = container.scrollHeight;
        container.scrollTop = newScrollHeight - oldScrollHeight + oldScrollTop;
        if (container.scrollTop < 30) {
          container.scrollTo({ top: 50, behavior: "smooth" });
        }
      });
    } else {
      setHasMoreMap((prev) => ({ ...prev, [chatId]: false }));
    }

    setLoadingMoreMap((prev) => ({ ...prev, [chatId]: false }));
  }, [selectedChat?.id, hasMoreMap, lastVisibleMap, loadingMoreMap]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const onScroll = () => {
      const nearBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight <
        100;
      scrollAtBottom.current = nearBottom;
      if (container.scrollTop === 0) fetchMoreMessages();
    };

    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, [fetchMoreMessages]);

  // ✅ Send message
  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmed = messageText.trim();
    if (!trimmed || !selectedChat) return;
    const currentTime = new Date();
    const msgId = (9999999999999 - currentTime.getTime()).toString();
    const msg = {
      text: trimmed,
      from: userData.id,
      createdAt: serverTimestamp(),
    };
    setMessageText("");
    await Promise.all([
      setDoc(doc(db, "chats", selectedChat.id, "messages", msgId), msg),
      updateDoc(doc(db, "chats", selectedChat.id), {
        lastMessage: msg.text,
        lastUpdated: serverTimestamp(),
      }),
    ]);
    scrollToBottom();
  };

  // ✅ Create a new chat manually
  const handleAddChat = async (userIds) => {
    if (!userIds?.length) return;
    try {
      const existingChat = chats.find(
        (chat) =>
          chat.members.length === userIds.length + 1 &&
          userIds.every((id) => chat.members.includes(id))
      );
      if (existingChat) {
        setSelectedChat(existingChat);
        return;
      }
      const statusMap = { [userData.id]: { typing: false } };
      userIds.forEach((id) => {
        statusMap[id] = { typing: false };
      });
      const newChatRef = doc(collection(db, "chats"));
      await setDoc(newChatRef, {
        members: [userData.id, ...userIds],
        status: statusMap,
        createdAt: serverTimestamp(),
        lastUpdated: serverTimestamp(),
      });
      setSelectedChat({
        id: newChatRef.id,
        members: [userData.id, ...userIds],
        status: statusMap,
      });
    } catch (error) {
      console.error("Error creating chat:", error);
    }
  };

  // ✅ Debounced typing indicator
  useEffect(() => {
    if (!selectedChat?.id || !userData?.id) return;
    const chatRef = doc(db, "chats", selectedChat.id);

    const updateTyping = async (isTyping) => {
      await updateDoc(chatRef, {
        [`status.${userData.id}`]: {
          typing: isTyping,
          typingLastUpdated: serverTimestamp(),
        },
      });
    };

    clearTimeout(typingTimeout.current);
    const active = Boolean(messageText.trim());
    if (active) {
      updateTyping(true);
      typingTimeout.current = setTimeout(() => updateTyping(false), 3000);
    } else {
      updateTyping(false);
    }

    return () => clearTimeout(typingTimeout.current);
  }, [messageText, selectedChat?.id, userData?.id]);

  // ✅ Typing indicator listener
  useEffect(() => {
    if (!selectedChat?.id) return;

    const unsub = onSnapshot(doc(db, "chats", selectedChat.id), (snap) => {
      const data = snap.data();
      if (data?.status) setTypingMap(data.status);
    });
    return () => unsub();
  }, [selectedChat?.id]);

  const TypingIndicator = () => {
    const now = Date.now();
    const typingUserId = Object.keys(typingMap || {}).find((uid) => {
      if (uid === userData.id) return false;
      const s = typingMap[uid];
      if (!s?.typing || !s?.typingLastUpdated) return false;
      const last = s.typingLastUpdated.toDate
        ? s.typingLastUpdated.toDate()
        : new Date(s.typingLastUpdated);
      return now - last.getTime() < 10000;
    });

    if (!typingUserId) return null;

    return (
      <div className="flex items-center gap-3 px-4 py-2">
        <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold">
          {typingUserId.charAt(0).toUpperCase()}
        </div>
        <div className="flex space-x-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-gray-400 rounded-full"
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.3 }}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-white">
      {/* LEFT: Chat list */}
      <div
        className={`
          w-full md:min-w-1/4 md:max-w-1/3 flex flex-col border-r border-gray-200
          ${selectedChat ? "hidden md:flex" : "flex"}
        `}
      >
        <div className="flex items-center space-x-2 p-4 shadow-sm border-b border-gray-200">
          <Search className="text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search chats..."
            className="flex-1 outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={() => {
              const ids = prompt("Enter user IDs (comma separated):");
              if (!ids) return;
              const list = ids.split(",").map((id) => id.trim());
              handleAddChat(list);
            }}
          >
            <Plus className="text-green-500 w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats
            .filter((chat) =>
              chat.members.some((m) =>
                m.toLowerCase().includes(searchTerm.toLowerCase())
              )
            )
            .map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`flex gap-2 items-center cursor-pointer p-4 border-b border-gray-200 hover:bg-gray-100 transition ${
                  selectedChat?.id === chat.id ? "bg-gray-200" : ""
                }`}
              >
                <ProfileImage
                  src={
                    usersData[chat.members.find((m) => m !== userData.id)]
                      ?.profileImage
                  }
                />
                <div className="flex flex-col items-start justify-center overflow-hidden">
                  <div className="font-semibold text-gray-700 truncate">
                    {usersData[chat.members.find((m) => m !== userData.id)]
                      ?.name ||
                      `User${chat.members
                        .find((m) => m !== userData.id)
                        .slice(0, 5)}`}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {chat.lastMessage || "No messages"}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* RIGHT: Chat Window */}
      {selectedChat ? (
        <div className="flex flex-col w-full md:flex-grow">
          <div className="flex items-center gap-2 p-4 shadow-sm border-b border-gray-200 bg-white">
            {/* Left arrow for mobile */}
            <button
              className="md:hidden p-2 rounded-sm hover:bg-gray-100 transition"
              onClick={() => setSelectedChat(null)}
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>

            {/* Chat title */}
            <ProfileImage
              src={
                usersData[selectedChat.members.find((m) => m !== userData.id)]
                  ?.profileImage
              }
            />
            <div className="font-semibold text-gray-700 max-w-1/2 truncate">
              {usersData[selectedChat.members.find((m) => m !== userData.id)]
                ?.name ||
                `User${selectedChat.members
                  .find((m) => m !== userData.id)
                  .slice(0, 5)}`}
            </div>

            {/* Spacer to balance flex */}
            <div className="w-5 md:hidden" />
          </div>

          {/* Messages */}
          <div
            ref={messagesContainerRef}
            className="flex-grow overflow-y-auto p-4 space-y-3 relative"
          >
            {!hasMoreMap[selectedChat?.id] && (
              <div className="text-center text-gray-400 text-sm py-2">
                No more messages
              </div>
            )}

            {loadingMoreMap[selectedChat?.id] && (
              <div className="absolute top-2 left-0 right-0 flex justify-center z-10">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-green-500 border-t-transparent"></div>
              </div>
            )}

            {currentMessages.length === 0 ? (
              <div className="w-full h-full flex justify-center items-center">
                <p className="text-gray-400 m-4">No messages yet</p>
              </div>
            ) : (
              currentMessages.map((m) => {
                const mine = m.from === userData.id;
                return (
                  <div
                    key={m.id}
                    className={`flex ${mine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`flex flex-wrap items-end gap-2 px-4 py-2 rounded-xl max-w-[70%] shadow-sm ${
                        mine
                          ? "bg-green-500 text-white"
                          : "bg-gray-50 text-gray-900"
                      } break-all`}
                    >
                      {m.text}
                      <div
                        className={`text-[10px] mt-1 text-right ${
                          mine ? "text-gray-100" : "text-gray-400"
                        }`}
                      >
                        {m.createdAt?.seconds
                          ? new Date(
                              m.createdAt.seconds * 1000
                            ).toLocaleTimeString("en-US", {
                              timeStyle: "short",
                              hour12: false,
                            })
                          : ""}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <TypingIndicator />
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="p-3 shadow-sm border-t border-gray-200 bg-white flex items-center gap-3"
          >
            <input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none"
            />
            <button
              type="submit"
              className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      ) : (
        <div className="hidden md:flex md:flex-grow md:w-full items-center justify-center text-gray-500">
          Select a chat to start messaging
        </div>
      )}
    </div>
  );
};

export default MessagesPage;
