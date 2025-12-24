import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  ChevronLeft, 
  Search, 
  Filter, 
  ClipboardCheck, 
  MapPin,
  Loader2,
  CheckCircle2,
  ExternalLink,
  Truck,
  Activity
} from 'lucide-react';

// Interfaces for Type Safety
interface Order {
  id: string;
  poNumber: string;
  location: string;
  productName: string;
  workOrder: string;
  status: string;
  materialDate: string;
  productionDate: string;
  completionDate: string;
  inspectionDate: string;
}

interface FormData {
  poNumber: string;
  location: string;
  productName: string;
  workOrder: string;
  materialDate: string;
  productionDate: string;
  completionDate: string;
  inspectionDate: string;
}

// Initial Mock Data
const INITIAL_DATA: Order[] = Array.from({ length: 5 }).map((_, i) => ({
  id: `ORD-${2025000 + i}`,
  poNumber: `PO-2025-00${i + 1}`,
  location: i % 2 === 0 ? "台北總倉" : "台中分中心",
  productName: `[1.5" PVC樑CF8 TDBU無拉不透光蜂巢簾(19-0008)]`,
  workOrder: `WO-9876${i}`,
  status: "進行中",
  materialDate: "2025-03-01",
  productionDate: "2025-03-05",
  completionDate: "2025-03-10",
  inspectionDate: "2025-03-11",
}));

const App: React.FC = () => {
  const [view, setView] = useState<'list' | 'create' | 'edit'>('list');
  const [loading, setLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [orders, setOrders] = useState<Order[]>(INITIAL_DATA);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<FormData>({
    poNumber: '',
    location: '',
    productName: '', 
    workOrder: '',
    materialDate: '',
    productionDate: '',
    completionDate: '',
    inspectionDate: ''
  });

  // Automatic Product Matching Logic (Simulated)
  useEffect(() => {
    if (formData.poNumber || formData.location) {
      setFormData(prev => {
        const targetName = '[1.5" PVC樑CF8 TDBU無拉不透光蜂巢簾(19-0008)]';
        if (prev.productName === targetName) return prev;
        return { ...prev, productName: targetName };
      });
    } else {
      setFormData(prev => prev.productName === '' ? prev : { ...prev, productName: '' });
    }
  }, [formData.poNumber, formData.location]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Enter Edit Mode
  const startEdit = (order: Order) => {
    setEditingId(order.id);
    setFormData({
      poNumber: order.poNumber,
      location: order.location,
      productName: order.productName,
      workOrder: order.workOrder,
      materialDate: order.materialDate,
      productionDate: order.productionDate,
      completionDate: order.completionDate,
      inspectionDate: order.inspectionDate
    });
    setView('edit');
  };

  // Enter Create Mode
  const startCreate = () => {
    setEditingId(null);
    setFormData({
      poNumber: '', location: '', productName: '', workOrder: '',
      materialDate: '', productionDate: '', completionDate: '', inspectionDate: ''
    });
    setView('create');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      if (view === 'edit' && editingId) {
        // Save Edit
        setOrders(orders.map(o => o.id === editingId ? { ...o, ...formData } : o));
      } else {
        // Save New
        const newOrder: Order = {
          ...formData,
          id: `ORD-${Date.now().toString().slice(-7)}`,
          status: "進行中"
        };
        setOrders([newOrder, ...orders]);
      }
      
      setLoading(false);
      setView('list');
      setEditingId(null);
    }, 1000);
  };

  const filteredOrders = orders.filter(o => 
    o.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.workOrder.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-black text-xl tracking-tight text-gray-800 uppercase">
              進度更新系統 <span className="text-indigo-600 text-sm font-medium">[DEMO]</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 font-medium">系統演示環境</span>
          </div>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto px-4 pt-8">
        {view === 'list' ? (
          /* --- List View --- */
          <div className="animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">生產進度總覽 (DEMO)</h1>
                <p className="text-sm text-gray-500">當前追蹤筆數：{orders.length}</p>
              </div>
              <button 
                onClick={startCreate}
                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95"
              >
                <Plus size={20} />
                <span>新增進度更新</span>
              </button>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="搜尋 PO 單號、工單或地點..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="flex items-center justify-center gap-2 px-6 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 transition-all font-medium text-sm">
                <Filter size={18} />
                <span>篩選</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[1100px]">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      <th className="sticky left-0 z-20 bg-gray-50 px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">PO 單號</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">工單 / 地點</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">產品資訊</th>
                      <th className="px-6 py-4 text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50/30">
                        相關日期 (備料 / 上線 / 完成 / 自檢)
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-indigo-50/20 transition-colors group">
                        <td className="sticky left-0 z-10 bg-white group-hover:bg-indigo-50/20 px-6 py-5 font-bold text-indigo-600 shadow-[2px_0_10px_-4px_rgba(0,0,0,0.1)]">
                          {order.poNumber}
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-col">
                            <span className="text-sm font-mono font-bold text-gray-700">{order.workOrder}</span>
                            <span className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                              <MapPin size={10} /> {order.location}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="max-w-[200px] text-sm text-gray-600 leading-snug whitespace-normal" title={order.productName}>
                            {order.productName}
                          </div>
                        </td>
                        
                        <td className="px-6 py-5">
                          <div className="flex flex-col space-y-1.5 min-w-[180px]">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-gray-400 font-medium min-w-[65px]">備料完成:</span>
                              <span className="font-mono text-gray-700">{order.materialDate || '--'}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-gray-400 font-medium min-w-[65px]">生產上線:</span>
                              <span className="font-mono text-gray-700">{order.productionDate || '--'}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-green-600 font-bold min-w-[65px]">訂單完成:</span>
                              <span className="font-mono font-bold text-green-700 underline decoration-green-200">{order.completionDate || '--'}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-gray-400 font-medium min-w-[65px]">自檢日期:</span>
                              <span className="font-mono text-gray-700">{order.inspectionDate || '--'}</span>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-right">
                          <div className="flex justify-end">
                            <button 
                              onClick={() => startEdit(order)}
                              className="p-3 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all border border-transparent hover:border-indigo-100 flex items-center gap-2 group/btn"
                              title="編輯進度"
                            >
                              <ExternalLink size={18} className="group-hover/btn:scale-110 transition-transform" />
                              <span className="text-xs font-bold hidden md:inline">編輯</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400 bg-gray-50/50 rounded-lg">
                          查無資料，請嘗試其他關鍵字。
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* --- Form View (Create & Edit) --- */
          <div className="max-w-4xl mx-auto animate-in slide-in-from-right duration-500">
            <button 
              onClick={() => setView('list')}
              className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-6 transition-colors group"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">返回列表</span>
            </button>

            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              <div className="bg-indigo-600 px-8 py-7 text-white">
                <h2 className="text-xl font-bold">{view === 'edit' ? '修改進度更新' : '建立進度更新'} (DEMO)</h2>
                <p className="text-indigo-100 text-sm mt-1 opacity-90 font-medium">
                  {view === 'edit' ? `正在修改 PO: ${formData.poNumber}` : '請填寫工單與相關作業日期'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-8">
                <div className="space-y-8">
                  <section>
                    <div className="flex items-center gap-2 mb-6 border-l-4 border-indigo-600 pl-3">
                      <h3 className="font-bold text-gray-800">1. 基本關聯資訊</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">PO 單號</label>
                        <input 
                          autoFocus
                          required
                          name="poNumber"
                          value={formData.poNumber}
                          onChange={handleInputChange}
                          placeholder="例如: PO-2025-001"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all bg-gray-50/50 focus:bg-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">收貨地點</label>
                        <input 
                          required
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          placeholder="輸入收貨地點"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all bg-gray-50/50 focus:bg-white"
                        />
                      </div>

                      {/* Product Match Display */}
                      <div className={`md:col-span-2 transition-all duration-300 ${formData.productName ? 'opacity-100 scale-100' : 'opacity-50 scale-[0.98] grayscale'}`}>
                        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-start gap-4">
                          <div className="p-2.5 bg-amber-100 rounded-xl text-amber-600">
                            <CheckCircle2 size={24} />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">產品</p>
                            <p className="text-amber-900 font-bold text-lg leading-tight">
                              {formData.productName || '等待資料輸入...'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 mb-6 border-l-4 border-indigo-600 pl-3">
                      <h3 className="font-bold text-gray-800">2. 生產作業進度</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-bold text-gray-700">工單號碼</label>
                        <input 
                          required
                          name="workOrder"
                          value={formData.workOrder}
                          onChange={handleInputChange}
                          placeholder="輸入工單編號"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                        />
                      </div>

                      <div className="p-4 bg-gray-50 rounded-2xl space-y-2 border border-transparent focus-within:border-indigo-200 focus-within:bg-white transition-all">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center"><Truck size={12} /></div>
                          備料完成日
                        </label>
                        <input type="date" name="materialDate" value={formData.materialDate} onChange={handleInputChange} className="w-full bg-transparent outline-none py-1 text-sm font-medium" />
                      </div>

                      <div className="p-4 bg-gray-50 rounded-2xl space-y-2 border border-transparent focus-within:border-orange-200 focus-within:bg-white transition-all">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-orange-100 text-orange-600 flex items-center justify-center"><Activity size={12} /></div>
                          生產上線日期
                        </label>
                        <input type="date" name="productionDate" value={formData.productionDate} onChange={handleInputChange} className="w-full bg-transparent outline-none py-1 text-sm font-medium" />
                      </div>

                      <div className="p-4 bg-gray-50 rounded-2xl space-y-2 border border-transparent focus-within:border-green-200 focus-within:bg-white transition-all">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-green-100 text-green-600 flex items-center justify-center"><CheckCircle2 size={12} /></div>
                          訂單完成日
                        </label>
                        <input type="date" name="completionDate" value={formData.completionDate} onChange={handleInputChange} className="w-full bg-transparent outline-none py-1 text-sm font-bold text-green-700" />
                      </div>

                      <div className="p-4 bg-gray-50 rounded-2xl space-y-2 border border-transparent focus-within:border-blue-200 focus-within:bg-white transition-all">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center"><ClipboardCheck size={12} /></div>
                          自檢日期
                        </label>
                        <input type="date" name="inspectionDate" value={formData.inspectionDate} onChange={handleInputChange} className="w-full bg-transparent outline-none py-1 text-sm font-medium" />
                      </div>
                    </div>
                  </section>
                </div>

                <div className="mt-10 flex gap-4">
                  <button type="button" onClick={() => setView('list')} className="flex-1 px-6 py-4 border border-gray-200 text-gray-500 rounded-2xl font-bold hover:bg-gray-50 transition-all active:scale-[0.98]">取消</button>
                  <button 
                    type="submit" 
                    disabled={loading || !formData.poNumber}
                    className="flex-[2] bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:shadow-none active:scale-[0.98]"
                  >
                    {loading ? <><Loader2 className="animate-spin" size={20} /><span>儲存中...</span></> : '確認提交存檔'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;