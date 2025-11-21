import { useState, useEffect, ReactNode, ChangeEvent } from 'react';

// --- 1. 定義 TypeScript 介面 (Interfaces) ---

interface IconBaseProps {
  size?: number | string;
  color?: string;
  className?: string;
  children?: ReactNode;
  fill?: string; // 為了兼容某些 icon 可能傳入 fill
}

// 為了讓其他 Icon 組件繼承屬性，我們定義一個通用的 IconProps
type IconProps = Omit<IconBaseProps, 'children'>;

interface CatState {
  isInitialized: boolean;
  level: number;
  xp: number;
  maxXp: number;
  hunger: number;
  happiness: number;
  name: string;
  breed: string;
}

interface Transaction {
  id: number;
  amount: number;
  category: string;
  note: string;
  type: 'expense' | 'income';
  date: string;
}

interface NewTransactionState {
  amount: string; // 輸入框使用字串以處理空值
  category: string;
  note: string;
  type: 'expense' | 'income';
}

interface Breed {
  id: string;
  name: string;
  emoji: string;
  desc: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

// --- 2. 內建圖示組件 (加上型別定義) ---

const IconBase = ({ size = 24, color = "currentColor", className = "", children }: IconBaseProps) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {children}
  </svg>
);

const Fish = (props: IconProps) => <IconBase {...props}><path d="M6.5 12c.94-3.46 4.96-6 8.5-6 3.54 0 6.06 2.54 7 6-3.46.94-6 4.96-6 8.5 0-3.54-2.54-6.06-6-7Z"/><path d="M18 12v.5"/></IconBase>;
const Utensils = (props: IconProps) => <IconBase {...props}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></IconBase>;
const Smile = (props: IconProps) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></IconBase>;
const Gamepad2 = (props: IconProps) => <IconBase {...props}><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></IconBase>;
const History = (props: IconProps) => <IconBase {...props}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/><path d="M3 3v9h9"/><path d="M12 7v5l4 2"/></IconBase>;
const Wallet = (props: IconProps) => <IconBase {...props}><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></IconBase>;
const Home = (props: IconProps) => <IconBase {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></IconBase>;
const Plus = (props: IconProps) => <IconBase {...props}><path d="M5 12h14"/><path d="M12 5v14"/></IconBase>;
const Sparkles = (props: IconProps) => <IconBase {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 3v4"/><path d="M3 5h4"/><path d="M3 9h4"/></IconBase>;
const Check = (props: IconProps) => <IconBase {...props}><path d="M20 6 9 17l-5-5"/></IconBase>;

// --- 3. 常數資料 ---

const CAT_BREEDS: Breed[] = [
  { id: 'classic', name: '經典橘', emoji: '🐱', desc: '表情豐富，最愛撒嬌' },
  { id: 'black', name: '幸運黑', emoji: '🐈‍⬛', desc: '神秘優雅，帶財體質' },
  { id: 'tiger', name: '小老虎', emoji: '🐯', desc: '霸氣外露，很有精神' },
  { id: 'lion', name: '小獅子', emoji: '🦁', desc: '蓬鬆可愛，萬獸之王' },
  { id: 'full', name: '走路貓', emoji: '🐈', desc: '喜歡散步，優雅自信' },
];

const INITIAL_CAT_STATE: CatState = {
  isInitialized: false,
  level: 1,
  xp: 0,
  maxXp: 100,
  hunger: 50, 
  happiness: 50, 
  name: "",
  breed: "classic"
};

const CATEGORIES: Category[] = [
  { id: 'food', name: '餐飲', icon: '🍔' },
  { id: 'transport', name: '交通', icon: '🚌' },
  { id: 'shopping', name: '購物', icon: '🛍️' },
  { id: 'entertainment', name: '娛樂', icon: '🎮' },
  { id: 'bills', name: '帳單', icon: '🧾' },
  { id: 'income', name: '收入', icon: '💰' },
];

export default function App() {
  // --- State Management ---
  const [activeTab, setActiveTab] = useState<'home' | 'ledger'>('home'); 
  
  const [cat, setCat] = useState<CatState>(() => {
    // 加入 try-catch 避免 JSON 解析錯誤
    try {
      const saved = localStorage.getItem('meow_cat');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.isInitialized === undefined) {
          return { ...parsed, isInitialized: true, breed: 'classic' };
        }
        return parsed;
      }
    } catch (e) {
      console.error("Failed to parse cat data", e);
    }
    return INITIAL_CAT_STATE;
  });

  const [coins, setCoins] = useState<number>(() => {
    const saved = localStorage.getItem('meow_coins');
    return saved ? parseInt(saved, 10) : 100;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem('meow_transactions');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);
  
  // Setup States
  const [setupName, setSetupName] = useState<string>('');
  const [setupBreed, setSetupBreed] = useState<string>('classic');
  
  const [newTx, setNewTx] = useState<NewTransactionState>({
    amount: '',
    category: 'food',
    note: '',
    type: 'expense'
  });

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('meow_cat', JSON.stringify(cat));
  }, [cat]);

  useEffect(() => {
    localStorage.setItem('meow_coins', coins.toString());
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('meow_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // 模擬時間流逝
  useEffect(() => {
    if (!cat.isInitialized) return;

    const timer = setInterval(() => {
      setCat((prev: CatState) => ({
        ...prev,
        hunger: Math.max(0, prev.hunger - 1),
        happiness: Math.max(0, prev.happiness - 0.5)
      }));
    }, 30000); 
    return () => clearInterval(timer);
  }, [cat.isInitialized]);

  // --- Helpers ---
  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2000);
  };

  const levelUp = (currentCat: CatState): CatState => {
    if (currentCat.xp >= currentCat.maxXp) {
      showToast(`升級了！ ${currentCat.name} 達到了 Lv.${currentCat.level + 1}!`);
      return {
        ...currentCat,
        level: currentCat.level + 1,
        xp: currentCat.xp - currentCat.maxXp,
        maxXp: Math.floor(currentCat.maxXp * 1.2),
        happiness: 100,
        hunger: 100
      };
    }
    return currentCat;
  };

  // --- Actions ---
  const handleSetupComplete = () => {
    if (!setupName.trim()) {
      showToast("請幫貓貓取個名字！");
      return;
    }
    setCat({
      ...cat,
      name: setupName,
      breed: setupBreed,
      isInitialized: true,
      hunger: 80,
      happiness: 80
    });
    showToast(`歡迎 ${setupName} 加入這個家！`);
  };

  const handleAddTransaction = () => {
    if (!newTx.amount) return;

    const amount = parseFloat(newTx.amount);
    const transaction: Transaction = {
      id: Date.now(),
      amount: newTx.type === 'expense' ? -amount : amount,
      category: newTx.category,
      note: newTx.note,
      type: newTx.type,
      date: new Date().toISOString()
    };

    setTransactions([transaction, ...transactions]);
    setShowAddModal(false);
    setNewTx({ amount: '', category: 'food', note: '', type: 'expense' });
    
    const earnedCoins = 20;
    setCoins((prev: number) => prev + earnedCoins);
    showToast(`記帳成功！獲得 ${earnedCoins} 魚乾幣`);
  };

  const handleFeed = () => {
    const cost = 15;
    if (coins < cost) {
      showToast("魚乾幣不足！快去記帳賺錢！");
      return;
    }
    if (cat.hunger >= 100) {
      showToast("貓咪已經很飽了！");
      return;
    }

    setCoins((prev: number) => prev - cost);
    setCat((prev: CatState) => {
      const newStats = {
        ...prev,
        hunger: Math.min(100, prev.hunger + 30),
        xp: prev.xp + 15
      };
      return levelUp(newStats);
    });
    showToast("餵食成功！親密度上升");
  };

  const handlePlay = () => {
    const cost = 10;
    if (coins < cost) {
      showToast("魚乾幣不足！快去記帳賺錢！");
      return;
    }

    setCoins((prev: number) => prev - cost);
    setCat((prev: CatState) => {
      const newStats = {
        ...prev,
        happiness: Math.min(100, prev.happiness + 20),
        hunger: Math.max(0, prev.hunger - 5),
        xp: prev.xp + 10
      };
      return levelUp(newStats);
    });
    showToast("玩得好開心！經驗值增加");
  };

  // --- Render Helpers ---
  const getCatMood = () => {
    const isHungry = cat.hunger < 30;
    const isUnhappy = cat.happiness < 30;
    const isSuperHappy = cat.hunger > 80 && cat.happiness > 80;

    let statusText = "普普通通";
    let moodEmoji = "";

    if (isHungry) {
      statusText = "肚子好餓...";
      moodEmoji = "😿";
    } else if (isUnhappy) {
      statusText = "心情不好";
      moodEmoji = "😾";
    } else if (isSuperHappy) {
      statusText = "超級開心！";
      moodEmoji = "😸";
    }

    const baseEmoji = CAT_BREEDS.find(b => b.id === cat.breed)?.emoji || '🐱';
    
    if (cat.breed === 'classic') {
      if (isHungry) return { main: "😿", bubble: null, status: statusText };
      if (isUnhappy) return { main: "😾", bubble: null, status: statusText };
      if (isSuperHappy) return { main: "😸", bubble: null, status: statusText };
      return { main: "🐱", bubble: null, status: statusText };
    } else {
      return { main: baseEmoji, bubble: moodEmoji, status: statusText };
    }
  };

  const totalBalance = transactions.reduce((acc: number, curr: Transaction) => acc + curr.amount, 0);
  const catState = getCatMood();

  // --- Inline Styles for Animations ---
  const animationStyles = `
    @keyframes fadeInDown {
      from { opacity: 0; transform: translate3d(-50%, -20px, 0); }
      to { opacity: 1; transform: translate3d(-50%, 0, 0); }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translate3d(0, 20px, 0); }
      to { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes slideUp {
      from { transform: translate3d(0, 100%, 0); }
      to { transform: translate3d(0, 0, 0); }
    }
    .animate-fade-in-down { animation: fadeInDown 0.5s ease-out; }
    .animate-fade-in-up { animation: fadeInUp 0.5s ease-out; }
    .animate-slide-up { animation: slideUp 0.3s ease-out; }
  `;

  // --- SETUP SCREEN ---
  if (!cat.isInitialized) {
    return (
      <div className="min-h-screen bg-orange-50 text-gray-800 font-sans max-w-md mx-auto border-x border-gray-200 flex flex-col p-6">
        <style>{animationStyles}</style>
        <div className="flex-1 flex flex-col items-center justify-center animate-fade-in-up">
          <div className="bg-white p-4 rounded-full shadow-lg mb-6">
            <Sparkles size={48} className="text-orange-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">歡迎來到 UL MeowLedger</h1>
          <p className="text-gray-500 mb-8 text-center">開始你的記帳養貓之旅吧！<br/>首先，來領養你的貓咪。</p>

          <div className="w-full space-y-6">
            {/* 名字輸入 */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">幫貓貓取個名字</label>
              <input 
                type="text"
                value={setupName}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSetupName(e.target.value)}
                placeholder="例如：豆漿"
                className="w-full p-4 rounded-2xl border border-orange-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all text-lg"
              />
            </div>

            {/* 品種選擇 */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">選擇品種</label>
              <div className="grid grid-cols-2 gap-3">
                {CAT_BREEDS.map(breed => (
                  <button
                    key={breed.id}
                    onClick={() => setSetupBreed(breed.id)}
                    className={`relative p-3 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${setupBreed === breed.id ? 'border-orange-500 bg-orange-50' : 'border-gray-100 bg-white hover:border-orange-200'}`}
                  >
                    <span className="text-3xl">{breed.emoji}</span>
                    <div>
                      <p className="font-bold text-sm text-gray-800">{breed.name}</p>
                      <p className="text-[10px] text-gray-400">{breed.desc}</p>
                    </div>
                    {setupBreed === breed.id && (
                      <div className="absolute top-2 right-2 text-orange-500">
                        <Check size={16} className="text-orange-500" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={handleSetupComplete}
          className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl shadow-lg shadow-gray-300 active:scale-95 transition-all mt-6"
        >
          帶{setupName || '牠'}回家！
        </button>
      </div>
    );
  }

  // --- MAIN APP ---
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans max-w-md mx-auto border-x border-gray-200 relative overflow-hidden shadow-2xl">
      <style>{animationStyles}</style>
      
      {notification && (
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 z-50 bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg text-sm animate-fade-in-down whitespace-nowrap">
          {notification}
        </div>
      )}

      <header className="bg-white p-4 pt-8 pb-2 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full border border-yellow-200">
          <Fish size={16} className="text-orange-500" />
          <span className="font-bold text-orange-700">{coins}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">Lv.{cat.level}</span>
          <div className="w-24 h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 transition-all duration-500" 
              style={{ width: `${(cat.xp / cat.maxXp) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <main className="pb-24">
        {activeTab === 'home' ? (
          <div className="p-4 space-y-6">
            
            {/* 貓咪互動區 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-orange-100 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-orange-200"></div>
              
              <h2 className="text-lg font-bold text-gray-700 mb-2">{cat.name}</h2>
              <p className="text-xs text-gray-400 mb-6">{catState.status}</p>

              {/* 貓咪本體 & 氣泡 */}
              <div className="h-40 flex items-center justify-center my-4 relative">
                {/* 心情氣泡 (如果是特殊品種且有情緒時顯示) */}
                {catState.bubble && (
                  <div className="absolute top-0 right-1/4 animate-bounce">
                    <div className="bg-white border border-gray-200 rounded-full p-2 shadow-sm text-2xl relative">
                      {catState.bubble}
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white border-b border-l border-gray-200 transform rotate-45"></div>
                    </div>
                  </div>
                )}
                
                <div className={`text-9xl filter drop-shadow-lg transition-transform duration-300 cursor-pointer select-none transform hover:scale-110 active:scale-95 ${cat.happiness > 80 ? 'animate-bounce' : ''}`}>
                  {catState.main}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs mb-1 text-gray-500">
                    <span className="flex items-center gap-1"><Utensils size={10}/> 飽食度</span>
                    <span>{Math.round(cat.hunger)}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${cat.hunger < 30 ? 'bg-red-400' : 'bg-green-400'}`} 
                      style={{ width: `${cat.hunger}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1 text-gray-500">
                    <span className="flex items-center gap-1"><Smile size={10}/> 心情</span>
                    <span>{Math.round(cat.happiness)}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${cat.happiness < 30 ? 'bg-purple-400' : 'bg-pink-400'}`} 
                      style={{ width: `${cat.happiness}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button 
                  onClick={handleFeed}
                  className="flex-1 bg-orange-100 hover:bg-orange-200 text-orange-700 py-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                >
                  <Utensils size={20} />
                  <span className="text-xs font-bold">餵食 (-15幣)</span>
                </button>
                <button 
                  onClick={handlePlay}
                  className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 py-3 rounded-xl flex flex-col items-center gap-1 transition-colors"
                >
                  <Gamepad2 size={20} />
                  <span className="text-xs font-bold">玩耍 (-10幣)</span>
                </button>
              </div>
            </div>

            {/* 快速統計 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                <p className="text-xs text-green-600 mb-1">本月結餘</p>
                <p className="text-xl font-bold text-green-800">${totalBalance}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-purple-600 mb-1">記帳筆數</p>
                  <p className="text-xl font-bold text-purple-800">{transactions.length}</p>
                </div>
                <History className="text-purple-200" size={32} />
              </div>
            </div>

          </div>
        ) : (
          // 記帳列表頁面
          <div className="p-4">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-xl font-bold text-gray-800">收支明細</h2>
              <span className="text-sm text-gray-500">共 {transactions.length} 筆</span>
            </div>

            {transactions.length === 0 ? (
              <div className="text-center py-12 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-300">
                <p className="mb-2">📭 還沒有記錄</p>
                <p className="text-sm">快去記帳賺取魚乾幣吧！</p>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((tx) => {
                  const catInfo = CATEGORIES.find(c => c.id === tx.category) || CATEGORIES[0];
                  return (
                    <div key={tx.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-lg">
                          {catInfo.icon}
                        </div>
                        <div>
                          <p className="font-bold text-gray-700">{catInfo.name}</p>
                          <p className="text-xs text-gray-400">{new Date(tx.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className={`font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-gray-800'}`}>
                        {tx.amount > 0 ? '+' : ''}{tx.amount}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      <button 
        onClick={() => setShowAddModal(true)}
        className="absolute bottom-24 right-6 w-14 h-14 bg-gray-900 text-white rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-20"
      >
        <Plus size={28} />
      </button>

      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 flex justify-around py-3 pb-6 text-xs font-medium text-gray-400 z-30">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-orange-500' : 'hover:text-gray-600'}`}
        >
          <Home size={24} fill={activeTab === 'home' ? "currentColor" : "none"} />
          <span>貓窩</span>
        </button>
        <div className="w-12"></div>
        <button 
          onClick={() => setActiveTab('ledger')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'ledger' ? 'text-orange-500' : 'hover:text-gray-600'}`}
        >
          <Wallet size={24} fill={activeTab === 'ledger' ? "currentColor" : "none"} />
          <span>帳本</span>
        </button>
      </nav>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 animate-slide-up shadow-2xl">
            <h3 className="text-xl font-bold text-center mb-6">記一筆</h3>
            
            <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl">
              <button 
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${newTx.type === 'expense' ? 'bg-white shadow text-red-500' : 'text-gray-400'}`}
                onClick={() => setNewTx({...newTx, type: 'expense'})}
              >
                支出
              </button>
              <button 
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${newTx.type === 'income' ? 'bg-white shadow text-green-500' : 'text-gray-400'}`}
                onClick={() => setNewTx({...newTx, type: 'income'})}
              >
                收入
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1 ml-1">金額</label>
                <input 
                  type="number" 
                  value={newTx.amount}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setNewTx({...newTx, amount: e.target.value})}
                  placeholder="0"
                  className="w-full text-3xl font-bold text-gray-800 border-b-2 border-gray-200 focus:border-orange-500 outline-none py-2 bg-transparent"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-2 ml-1">分類</label>
                <div className="grid grid-cols-4 gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setNewTx({...newTx, category: cat.id})}
                      className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${newTx.category === cat.id ? 'bg-orange-50 border-orange-400 text-orange-700' : 'border-transparent hover:bg-gray-50'}`}
                    >
                      <span className="text-xl mb-1">{cat.icon}</span>
                      <span className="text-[10px]">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button 
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 text-gray-500 font-bold bg-gray-100 rounded-xl hover:bg-gray-200"
              >
                取消
              </button>
              <button 
                onClick={handleAddTransaction}
                disabled={!newTx.amount}
                className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-200"
              >
                完成 (+20幣)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}