
import React, { useState, useRef, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { ChatMessage } from '../types';
import { Icons } from '../constants';

const AgentInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      content: 'System Initialized. I am AERA. Standing by for operational commands.',
      timestamp: new Date()
    }
  ]);
  const [logs, setLogs] = useState<{ id: string; msg: string; type: 'info' | 'tool'; timestamp: Date }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, logs, isTyping]);

  const addLog = (msg: string, type: 'info' | 'tool' = 'info') => {
    setLogs(prev => [...prev, { id: Math.random().toString(), msg, type, timestamp: new Date() }]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    addLog(`User Input: "${input}"`);

    const result = await apiService.sendMessage(input, (toolCall) => {
      addLog(`AGENT_ACTION: Invoking ${toolCall.name} with params ${JSON.stringify(toolCall.args)}`, 'tool');
    });

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      content: result.text,
      timestamp: new Date()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMsg]);
    addLog(`Agent Response Delivered.`);
  };

  return (
    <div className="flex h-full bg-slate-950 overflow-hidden">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 border-r border-slate-800">
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar" ref={scrollRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-5 py-3 ${msg.role === 'user'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                : 'bg-slate-900 text-slate-200 border border-slate-800'
                }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] opacity-40 font-mono">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 flex gap-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-900/50 backdrop-blur-md border-t border-slate-800">
          <div className="max-w-3xl mx-auto flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query maintenance manuals or check telemetry..."
              className="flex-1 bg-slate-950 border border-slate-800 text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all placeholder:text-slate-600"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-8 py-3.5 rounded-xl transition-all font-bold flex items-center gap-2"
            >
              <span>EXECUTE</span>
              <Icons.Chat />
            </button>
          </div>
        </div>
      </div>

      {/* Side Log Panel (The "Backend" View) */}
      <div className="w-96 bg-slate-900 flex flex-col border-l border-slate-800">
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">System Reasoning Logs</h3>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-[11px] custom-scrollbar bg-slate-950" ref={logRef}>
          {logs.length === 0 && <p className="text-slate-700 italic">Awaiting telemetry triggers...</p>}
          {logs.map(log => (
            <div key={log.id} className={`${log.type === 'tool' ? 'text-blue-400' : 'text-slate-500'} leading-snug`}>
              <span className="opacity-40">[{log.timestamp.toLocaleTimeString([], { hour12: false })}]</span> {log.msg}
            </div>
          ))}
          {isTyping && (
            <div className="text-emerald-500 animate-pulse">
              _ PROCESSING NEURAL CONTEXT...
            </div>
          )}
        </div>
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <div className="bg-slate-950 rounded p-3 border border-slate-800">
            <p className="text-[10px] text-slate-500 mb-1 uppercase font-bold tracking-tighter">Memory Allocation</p>
            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 w-3/4 animate-pulse" />
            </div>
            <p className="text-[10px] text-slate-400 mt-2">Scalable RAG Index: 14.2M Tokens</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentInterface;
