import React, { useState, useEffect } from 'react';
import { Key, ExternalLink, ShieldCheck, AlertCircle, X, CheckCircle2, Trash2 } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const saved = localStorage.getItem('user_gemini_key') || '';
      setApiKey(saved);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('user_gemini_key', apiKey.trim());
      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
        onClose();
        window.location.reload(); // Tải lại để các service nhận key mới
      }, 1000);
    } else {
      alert("Vui lòng nhập API Key!");
    }
  };

  const handleClear = () => {
    if (window.confirm("Bạn có chắc muốn xóa API Key hiện tại?")) {
      localStorage.removeItem('user_gemini_key');
      setApiKey('');
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 bg-[#2d1f18]/80 backdrop-blur-md z-[1000] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden animate-fadeIn relative border border-slate-200">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors z-20"
        >
          <X size={24} />
        </button>

        <div className="bg-[#4A3728] p-8 text-white text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Key size={32} />
          </div>
          <h2 className="text-2xl font-black italic tracking-tighter uppercase mb-1">Thiết lập AI</h2>
          <p className="text-[#D6C2B0] text-xs font-medium">
            Nhập API Key để bắt đầu học tập cùng AI trợ lý
          </p>
        </div>

        <div className="p-8 space-y-6">
          <div className="bg-[#fff9e6] border border-[#f0e6cc] rounded-2xl p-4 flex gap-3">
            <AlertCircle className="text-[#856404] shrink-0" size={18} />
            <p className="text-[#7a5901] text-[11px] font-semibold leading-relaxed">
              API Key của bạn sẽ được lưu trực tiếp trên trình duyệt (localStorage) và không được gửi đi bất cứ đâu ngoại trừ Google Gemini API.
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              GEMINI API KEY
            </label>
            <div className="relative">
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Dán mã API của bạn vào đây..."
                className="w-full px-5 py-4 bg-slate-50 border-2 border-[#a38e7a]/30 rounded-2xl outline-none focus:border-[#4A3728] transition-all font-mono text-sm"
              />
            </div>
          </div>

          <a 
            href="https://aistudio.google.com/api-keys" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-[#4A3728] font-black text-[10px] uppercase tracking-widest hover:underline"
          >
            <ExternalLink size={14} />
            <span>Lấy API Key tại Google AI Studio</span>
          </a>

          <div className="flex gap-3 pt-2">
            <button 
              onClick={handleClear}
              className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={14} /> Xóa
            </button>
            <button 
              onClick={handleSave}
              className="flex-[2] py-4 bg-[#4A3728] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2 border-b-4 border-black"
            >
              {isSaved ? <><CheckCircle2 size={16} /> Đã lưu</> : 'Lưu cấu hình'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;