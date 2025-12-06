const userInfo = {
  name: "Jane Doe",
  email: "janedoe@email.com",
  avatar: "/assets/demo-imgs/avatar.png",
  plan: "Pro Plan",
  joined: "Jan 2024",
  stats: {
    chats: 1028,
    prompts: 68,
    tokens: "422k",
    lastActive: "Today",
  },
};

export default function Profile() {
  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg mb-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 ring-4 ring-white/30 flex items-center justify-center overflow-hidden">
            <img
              src={userInfo.avatar}
              alt={userInfo.name}
              className="rounded-full w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-2xl font-bold">{userInfo.name}</div>
            <div className="text-gray-400">{userInfo.email}</div>
            <div className="text-xs text-gray-400 mt-1">
              Member since {userInfo.joined}
            </div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-lg text-center">
            <div className="font-semibold">{userInfo.plan}</div>
            <div className="text-xs text-gray-400">Current subscription</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-lg text-center">
            <div className="text-sm font-semibold">Stats</div>
            <div className="text-xs text-gray-400 leading-relaxed">
              Chats: {userInfo.stats.chats}
              <br />
              Prompts: {userInfo.stats.prompts}
              <br />
              Tokens: {userInfo.stats.tokens}
              <br />
              Last Active: {userInfo.stats.lastActive}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg">
        <h3 className="font-bold mb-4">Account Settings</h3>
        {/* Sample settings fields */}
        <div className="space-y-3">
          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              defaultValue={userInfo.email}
              readOnly
              className="bg-white/10 p-2 rounded-lg border-none"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">
              Change Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="bg-white/10 p-2 rounded-lg border-none"
            />
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6">
          <h4 className="text-red-400 font-bold mb-2">Danger Zone</h4>
          <button className="px-4 py-2 rounded-lg bg-red-500 font-semibold text-white hover:bg-red-600">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
