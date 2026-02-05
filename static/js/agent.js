document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('input');
  const sendBtn = document.getElementById('sendBtn');
  const messages = document.getElementById('messages');
  const logs = document.getElementById('logs');

  function appendMessage(text, role = 'model'){
    const container = document.createElement('div');
    container.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;
    const bubble = document.createElement('div');
    bubble.className = `max-w-[85%] rounded-2xl px-5 py-3 ${role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-200 border border-slate-800'}`;
    bubble.innerText = text;
    container.appendChild(bubble);
    messages.appendChild(container);
    messages.scrollTop = messages.scrollHeight;
  }

  function addLog(msg){
    const d = document.createElement('div');
    d.className = 'text-slate-500 leading-snug';
    const t = document.createElement('span');
    t.className = 'opacity-40';
    t.innerText = `[${new Date().toLocaleTimeString([], { hour12: false })}] `;
    d.appendChild(t);
    d.appendChild(document.createTextNode(msg));
    logs.appendChild(d);
    logs.scrollTop = logs.scrollHeight;
  }

  async function send(){
    const v = input.value.trim();
    if(!v) return;
    appendMessage(v, 'user');
    addLog(`User Input: "${v}"`);
    input.value = '';

    try{
      const res = await fetch('/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: v }) });
      const j = await res.json();
      if(j.toolCalls && j.toolCalls.length){
        addLog(`AGENT_ACTION: Invoked ${j.toolCalls.join(', ')}`, 'tool');
      }
      appendMessage(j.text || j.response || 'No response');
      addLog('Agent Response Delivered.');
    }catch(e){
      appendMessage('Critical system failure. AI Core offline.');
      addLog('Error communicating with backend.');
    }
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', (e)=>{ if(e.key==='Enter') send(); });
  // initial system message
  appendMessage('System Initialized. I am AERA. Standing by for operational commands.');
});
