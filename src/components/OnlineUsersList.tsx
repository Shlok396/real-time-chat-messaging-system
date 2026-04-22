import type { User } from "../types/chat";

interface OnlineUsersListProps {
  users: User[];
  activeUserId: string | null;
  onlineUserIds: string[];
  onSelect: (user: User) => void;
}

export default function OnlineUsersList({
  users,
  activeUserId,
  onlineUserIds,
  onSelect,
}: OnlineUsersListProps) {
  return (
    <aside className="w-full border-r border-slate-800 bg-slate-950/80 md:w-72">
      <div className="border-b border-slate-800 px-4 py-4">
        <h2 className="text-base font-semibold text-white">Contacts</h2>
        <p className="text-xs text-slate-400">Select a user to start chatting</p>
      </div>

      <div className="max-h-[calc(100vh-145px)] overflow-y-auto">
        {users.map((user) => {
          const isOnline = onlineUserIds.includes(user._id);
          const isActive = activeUserId === user._id;

          return (
            <button
              key={user._id}
              type="button"
              onClick={() => onSelect(user)}
              className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${
                isActive ? "bg-violet-600/20" : "hover:bg-slate-800/70"
              }`}
            >
              <div>
                <p className="text-sm font-medium text-slate-100">{user.username}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
              <span
                className={`h-2.5 w-2.5 rounded-full ${isOnline ? "bg-emerald-400" : "bg-slate-600"}`}
                aria-label={isOnline ? "online" : "offline"}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
