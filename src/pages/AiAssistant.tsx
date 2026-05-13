import { useState, useRef, useEffect } from 'react';
import { Send, Brain, User, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: 'assistant', content: 'Hello! I am your NeuroFusionX AI Research Assistant. I can help you with:\n\n- Research paper summarization\n- Gene and disease analysis\n- Biomarker suggestions\n- Experimental planning\n- Literature mining\n- Pathway explanations\n\nWhat would you like to explore today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => scrollToBottom(), [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response with neuroinformatics knowledge
    setTimeout(() => {
      const responses = [
        `Based on the literature, **${input.trim()}** is a significant area of active research. Recent studies have identified novel therapeutic targets and biomarkers. Would you like me to search our database for specific genes, pathways, or publications related to this topic?`,
        `I've analyzed the current data on **${input.trim()}**. Key findings include:\n\n1. Associated genes show enrichment in synaptic signaling pathways\n2. Several promising biomarkers have been identified with AUC > 0.85\n3. Recent clinical trials show encouraging results\n\nWould you like a detailed breakdown of any specific aspect?`,
        `Regarding **${input.trim()}**, I can provide the following insights from our knowledge graph:\n\n- Connected to 15+ genes via protein-protein interactions\n- 8 associated pathways identified\n- 3 FDA-approved drugs and 5 in clinical trials\n\nI can generate a comprehensive report or visualize the gene-drug-disease network if you'd like.`,
      ];
      const response = responses[Math.floor(Math.random() * responses.length)];
      const aiMsg: Message = { id: Date.now() + 1, role: 'assistant', content: response };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const quickPrompts = [
    'What are the latest biomarkers for Alzheimer\'s?',
    'Explain the PI3K-Akt signaling pathway',
    'Compare Donepezil and Memantine mechanisms',
    'Which genes are associated with glioblastoma?',
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#00B4D8]/20 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-[#00B4D8]" />
        </div>
        <div>
          <h1 className="font-mono text-sm font-bold text-white uppercase tracking-wider">Neuro AI Assistant</h1>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B4D8] opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00B4D8]"></span></span>
            <span className="text-[10px] text-[#00B4D8] font-mono">Online &middot; RAG-powered</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-[#00B4D8]/20 flex items-center justify-center shrink-0">
                <Brain className="w-4 h-4 text-[#00B4D8]" />
              </div>
            )}
            <div className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-[#00B4D8]/20 text-white'
                : 'bg-white/[0.03] border border-white/10 text-white/80'
            }`}>
              <div className="whitespace-pre-wrap" dangerouslySetInnerHTML={{
                __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#00B4D8]">$1</strong>')
              }} />
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-white/60" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[#00B4D8]/20 flex items-center justify-center shrink-0">
              <Brain className="w-4 h-4 text-[#00B4D8] animate-pulse" />
            </div>
            <div className="p-3 bg-white/[0.03] border border-white/10 rounded-lg">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-[#00B4D8] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-[#00B4D8] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-[#00B4D8] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <div className="text-[10px] text-white/30 font-mono uppercase mb-2">Quick Prompts</div>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map(p => (
              <button key={p} onClick={() => { setInput(p); }}
                className="px-3 py-1.5 bg-white/5 border border-white/10 rounded text-xs text-white/50 hover:border-[#00B4D8]/30 hover:text-white/80 transition-all">
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-white/10">
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about genes, diseases, pathways, biomarkers..."
            className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00B4D8]/50"
          />
          <button type="submit" disabled={!input.trim() || isTyping}
            className="px-4 py-2.5 bg-[#00B4D8] text-[#03045E] rounded hover:bg-[#00B4D8]/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
