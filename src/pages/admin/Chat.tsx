import { useState } from "react";
import { ChatMessage } from "@/types/store";
import { CHAT_KEY } from "@/lib/constants";
import { toast } from "sonner";
import { Send, User as UserIcon, MessageCircle } from "lucide-react";

const Chat = () => {
    const [allChats] = useState<Record<string, ChatMessage[]>>(() => {
        try { return JSON.parse(localStorage.getItem(CHAT_KEY) || "{}"); } catch { return {}; }
    });
    const [selectedUser, setSelectedUser] = useState<string | null>(null);
    const [reply, setReply] = useState("");
    const users = Object.keys(allChats);

    const sendReply = () => {
        if (!reply.trim() || !selectedUser) return;
        const msg: ChatMessage = {
            id: crypto.randomUUID(),
            senderId: "admin",
            senderName: "Admin",
            message: reply,
            timestamp: new Date().toISOString(),
            isAdmin: true,
        };
        const chats = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}");
        if (!chats[selectedUser]) chats[selectedUser] = [];
        chats[selectedUser].push(msg);
        localStorage.setItem(CHAT_KEY, JSON.stringify(chats));
        setReply("");
        toast.success("Reply sent");
    };

    return (
        <div className="grid md:grid-cols-3 gap-6 h-[calc(100vh-250px)] animate-fade-in">
            {/* User List */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-border bg-accent/20">
                    <h3 className="font-display font-bold text-foreground">Active Conversations</h3>
                    <span className="text-xs text-muted-foreground">{users.length} users</span>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {users.map(uid => {
                        const lastMsg = allChats[uid]?.[allChats[uid].length - 1];
                        return (
                            <button
                                key={uid}
                                onClick={() => setSelectedUser(uid)}
                                className={`w-full text-left p-4 border-b border-border transition-colors hover:bg-accent/50 flex items-start gap-3 
                  ${selectedUser === uid ? "bg-primary/5 border-l-4 border-l-primary" : "border-l-4 border-l-transparent"}`}
                            >
                                <div className={`p-2 rounded-full ${selectedUser === uid ? "bg-primary/20 text-primary" : "bg-accent text-muted-foreground"}`}>
                                    <UserIcon className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <p className={`font-medium truncate ${selectedUser === uid ? "text-primary" : "text-foreground"}`}>
                                            {allChats[uid]?.[0]?.senderName || uid}
                                        </p>
                                        <span className="text-[10px] text-muted-foreground">
                                            {new Date(lastMsg?.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">{lastMsg?.message}</p>
                                </div>
                            </button>
                        );
                    })}
                    {users.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                            <MessageCircle className="w-12 h-12 mb-3 opacity-20" />
                            <p>No active chats.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Chat Area */}
            <div className="md:col-span-2 bg-card rounded-2xl border border-border shadow-sm flex flex-col overflow-hidden">
                {selectedUser ? (
                    <>
                        <div className="p-4 border-b border-border bg-accent/20 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-primary-foreground font-bold">
                                {allChats[selectedUser]?.[0]?.senderName.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">{allChats[selectedUser]?.[0]?.senderName}</h3>
                                <p className="text-xs text-green-600 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span> Online
                                </p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/10">
                            {allChats[selectedUser]?.map(msg => (
                                <div key={msg.id} className={`flex ${msg.isAdmin ? "justify-end" : "justify-start"}`}>
                                    <div className={`
                    max-w-[75%] p-4 rounded-2xl shadow-sm relative group
                    ${msg.isAdmin
                                            ? "brand-gradient text-primary-foreground rounded-tr-sm"
                                            : "bg-white text-foreground border border-border rounded-tl-sm"}
                  `}>
                                        <p className="text-sm leading-relaxed">{msg.message}</p>
                                        <p className={`text-[10px] mt-2 text-right opacity-70`}>
                                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-4 border-t border-border bg-background">
                            <div className="flex gap-2 items-center bg-accent/30 p-2 rounded-2xl border border-border focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                                <input
                                    value={reply}
                                    onChange={e => setReply(e.target.value)}
                                    onKeyDown={e => e.key === "Enter" && sendReply()}
                                    placeholder="Type your reply..."
                                    className="flex-1 px-4 py-2 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                                />
                                <button
                                    onClick={sendReply}
                                    className="p-3 rounded-xl brand-gradient text-primary-foreground hover:opacity-90 transition-opacity shadow-md"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 bg-muted/5">
                        <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-4">
                            <MessageCircle className="w-10 h-10 opacity-30" />
                        </div>
                        <h3 className="text-lg font-medium text-foreground mb-2">Select a Conversation</h3>
                        <p className="text-sm max-w-xs text-center">Choose a user from the list on the left to start chatting.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Chat;
