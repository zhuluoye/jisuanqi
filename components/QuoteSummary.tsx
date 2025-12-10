
import React, { useState, useRef, useEffect } from 'react';
import { CostBreakdown, QuoteRequest, Inventory } from '../types';
import { generateSalesCopy } from '../services/geminiService';
import { Sparkles, Copy, Loader2 } from 'lucide-react';

interface QuoteSummaryProps {
  quote: QuoteRequest;
  breakdown: CostBreakdown;
  inventory: Inventory;
}

const QuoteSummary: React.FC<QuoteSummaryProps> = ({ quote, breakdown, inventory }) => {
  const [salesCopy, setSalesCopy] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea logic
  const adjustHeight = () => {
    if (textareaRef.current) {
      // Reset height to auto to correctly calculate scrollHeight for shrinking
      textareaRef.current.style.height = 'auto'; 
      // Set height to scrollHeight to fit content
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustHeight();
    
    // Also adjust on window resize in case text wrapping changes height
    window.addEventListener('resize', adjustHeight);
    return () => window.removeEventListener('resize', adjustHeight);
  }, [salesCopy]);

  const handleGenerate = async () => {
    setLoading(true);
    const copy = await generateSalesCopy(quote, breakdown, inventory);
    setSalesCopy(copy);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(salesCopy);
    alert('文案已复制到剪贴板');
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-[32px] p-[2px] shadow-xl mt-12 mb-20">
      <div className="bg-white rounded-[30px] p-8 relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold flex items-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              <Sparkles className="mr-2 text-indigo-500" size={20} />
              AI 营销助手
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-lg">
              生成专业、极具吸引力的旅游营销话术，帮助您快速成单。
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : <Sparkles className="mr-2" size={16} />}
            {loading ? '思考中...' : '生成文案'}
          </button>
        </div>

        {salesCopy && (
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 relative group animate-fade-in-up">
            <button 
              onClick={copyToClipboard}
              className="absolute top-4 right-4 z-20 p-2 bg-white rounded-lg shadow-sm text-gray-400 hover:text-blue-600 transition-colors opacity-0 group-hover:opacity-100 border border-gray-100"
              title="复制文案"
            >
              <Copy size={16} />
            </button>
            
            <textarea
              ref={textareaRef}
              value={salesCopy}
              onChange={(e) => {
                setSalesCopy(e.target.value);
                adjustHeight();
              }}
              className="w-full bg-transparent border-0 resize-none outline-none text-gray-700 leading-relaxed text-base font-medium focus:ring-0 p-0"
              style={{ minHeight: '100px', height: 'auto', overflow: 'hidden' }}
              spellCheck={false}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default QuoteSummary;
