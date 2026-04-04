import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Wand2, 
  Video, 
  Sparkles, 
  Clock, 
  MessageSquare, 
  Target, 
  Globe, 
  Type, 
  Zap,
  Copy,
  CheckCircle2,
  Loader2,
  History,
  Calendar,
  Trash2
} from 'lucide-react';

interface HistoryItem {
  id: string;
  topic: string;
  platform: string;
  date: string;
  script: string;
}
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const PLATFORMS = ['Instagram Reels', 'YouTube Shorts', 'TikTok'];
const TONES = ['Funny', 'Emotional', 'Motivational', 'Storytelling', 'Shocking', 'Educational', 'Controversial', 'Inspirational'];
const LANGUAGES = ['English', 'Hindi', 'Hinglish', 'Spanish', 'French', 'German'];
const DURATIONS = ['15 sec', '30 sec', '60 sec'];
const CONTENT_TYPES = ['Story', 'Facts', 'Motivation', 'Comedy', 'Educational', 'Vlog', 'Tutorial', 'Behind the Scenes'];
const HOOK_TYPES = ['Question', 'Shock', 'Relatable', 'Bold Statement', 'Curiosity Gap', 'Negative Hook'];

export default function App() {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState(PLATFORMS[0]);
  const [tone, setTone] = useState(TONES[0]);
  const [audience, setAudience] = useState('');
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [duration, setDuration] = useState(DURATIONS[1]);
  const [contentType, setContentType] = useState(CONTENT_TYPES[0]);
  const [hookType, setHookType] = useState(HOOK_TYPES[0]);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedScript, setGeneratedScript] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'create' | 'history'>('create');
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('scriptHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter a topic');
      return;
    }

    setIsGenerating(true);
    setError('');
    setGeneratedScript('');

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        setError('API Key is missing. If you are on Vercel, please add GEMINI_API_KEY to your Environment Variables and redeploy.');
        setIsGenerating(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const prompt = `
You are a world-class viral content strategist, short-form video expert, and social media growth hacker.

Your task is to create a HIGHLY ENGAGING, SCROLL-STOPPING ${platform} script that has strong viral potential.

INPUT DETAILS:
Topic: ${topic}
Platform: ${platform}
Tone: ${tone}
Target Audience: ${audience || 'General Audience'}
Language: ${language}
Duration: ${duration}
Content Type: ${contentType}
Hook Type: ${hookType}

ADVANCED VIRAL OPTIMIZATION:
- Analyze current viral trends, high-performing content styles, and audience psychology
- Use proven attention-retention techniques used by top creators
- Optimize for maximum watch time, replays, and shares
- Include pattern interrupts every few seconds (twists, curiosity loops, emotional spikes)
- Use simple, relatable, and highly engaging language
- Avoid generic or robotic responses

INSTRUCTIONS:

1. HOOK (First 2 Lines)
- Create an extremely powerful scroll-stopping hook
- Must match the selected Hook Type
- Trigger curiosity, emotion, or surprise within 3 seconds

2. SCRIPT (Based on Duration)
- Write in short, punchy, easy-to-read lines
- Keep it conversational and natural (like real talking)
- Add storytelling or engaging flow based on Content Type
- Insert pattern interrupts (questions, twists, bold statements)
- Maintain high engagement till the end
- Make it relatable or emotionally impactful
- Include visual cues in brackets like [Zoom in], [Point to text], etc.

3. TITLES (5 Options)
- Highly clickable and curiosity-driven
- SEO optimized for ${platform}
- Short and powerful

4. CTA (Call To Action)
- Encourage comments, saves, or shares
- Make it feel natural and engaging (not forced)

5. SEO KEYWORDS
- Provide 10–15 high-ranking keyword phrases
- Format: [keyword1, keyword2, keyword3]

6. HASHTAGS
- Provide 10–15 trending and relevant hashtags

IMPORTANT RULES:
- Do NOT write long paragraphs
- Do NOT make it boring or generic
- Keep everything optimized for short attention span
- Make it feel like a viral reel, not an article
- Use the selected Language properly and naturally

OUTPUT FORMAT:

**HOOK:**
...

**SCRIPT:**
...

**TITLES:**
1.
2.
3.
4.
5.

**CTA:**
...

**KEYWORDS:**
[...]

**HASHTAGS:**
#...
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });

      if (response.text) {
        setGeneratedScript(response.text);
        const newItem: HistoryItem = {
          id: Date.now().toString(),
          topic,
          platform,
          date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          script: response.text
        };
        const updatedHistory = [newItem, ...history];
        setHistory(updatedHistory);
        localStorage.setItem('scriptHistory', JSON.stringify(updatedHistory));
        setSelectedHistoryId(newItem.id);
      } else {
        setError('Failed to generate script. Please try again.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while generating the script.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-4 text-indigo-400"
          >
            <Sparkles className="w-8 h-8" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent"
          >
            Viral Script Generator
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 max-w-2xl mx-auto text-lg"
          >
            Create highly engaging, scroll-stopping short-form video scripts for Instagram Reels, YouTube Shorts, and TikTok.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Form / History */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 bg-neutral-900/50 border border-neutral-800 rounded-3xl p-6 md:p-8 backdrop-blur-xl flex flex-col h-full lg:max-h-[800px]"
          >
            {/* Tabs */}
            <div className="flex space-x-2 mb-6 bg-neutral-950/50 p-1.5 rounded-xl border border-neutral-800 shrink-0">
              <button
                onClick={() => setActiveTab('create')}
                className={cn(
                  "flex-1 flex items-center justify-center py-2.5 px-4 rounded-lg text-sm font-medium transition-all",
                  activeTab === 'create' 
                    ? "bg-neutral-800 text-white shadow-sm" 
                    : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
                )}
              >
                <Wand2 className="w-4 h-4 mr-2" />
                Create
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={cn(
                  "flex-1 flex items-center justify-center py-2.5 px-4 rounded-lg text-sm font-medium transition-all",
                  activeTab === 'history' 
                    ? "bg-neutral-800 text-white shadow-sm" 
                    : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
                )}
              >
                <History className="w-4 h-4 mr-2" />
                History
              </button>
            </div>

            {activeTab === 'create' ? (
            <form onSubmit={handleGenerate} className="space-y-6 overflow-y-auto custom-scrollbar pr-2">
              
              {/* Topic */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-neutral-300">
                  <MessageSquare className="w-4 h-4 mr-2 text-indigo-400" />
                  Topic / Idea
                </label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., 3 psychological tricks to make anyone like you instantly..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none h-28"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Platform */}
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-neutral-300">
                    <Video className="w-4 h-4 mr-2 text-rose-400" />
                    Platform
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 appearance-none"
                  >
                    {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-neutral-300">
                    <Clock className="w-4 h-4 mr-2 text-amber-400" />
                    Duration
                  </label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 appearance-none"
                  >
                    {DURATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                {/* Tone */}
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-neutral-300">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Tone
                  </label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 appearance-none"
                  >
                    {TONES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                {/* Content Type */}
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-neutral-300">
                    <Type className="w-4 h-4 mr-2 text-emerald-400" />
                    Content Type
                  </label>
                  <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 appearance-none"
                  >
                    {CONTENT_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Hook Type */}
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-neutral-300">
                    <Zap className="w-4 h-4 mr-2 text-orange-400" />
                    Hook Type
                  </label>
                  <select
                    value={hookType}
                    onChange={(e) => setHookType(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 appearance-none"
                  >
                    {HOOK_TYPES.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>

                {/* Language */}
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-neutral-300">
                    <Globe className="w-4 h-4 mr-2 text-blue-400" />
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 appearance-none"
                  >
                    {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              {/* Target Audience */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-neutral-300">
                  <Target className="w-4 h-4 mr-2 text-pink-400" />
                  Target Audience <span className="text-neutral-600 ml-1">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="e.g., College students, Entrepreneurs, Fitness enthusiasts..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                />
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isGenerating || !topic.trim()}
                className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white rounded-xl font-semibold transition-all flex items-center justify-center group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating Magic...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Generate Viral Script
                  </>
                )}
              </button>
            </form>
            ) : (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex justify-between items-center px-1 mb-4 shrink-0">
                  <h3 className="text-sm font-medium text-neutral-400">Past Generations</h3>
                  {history.length > 0 && (
                    <button 
                      onClick={() => {
                        setHistory([]);
                        localStorage.removeItem('scriptHistory');
                        setGeneratedScript('');
                        setSelectedHistoryId(null);
                      }}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center transition-colors px-2 py-1 rounded-md hover:bg-red-400/10"
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Clear All
                    </button>
                  )}
                </div>
                
                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-3 pb-2">
                  {history.length === 0 ? (
                    <div className="text-center text-neutral-500 py-12 flex flex-col items-center">
                      <History className="w-8 h-8 mb-3 opacity-20" />
                      <p>No scripts generated yet.</p>
                    </div>
                  ) : (
                    history.map(item => (
                      <div 
                        key={item.id} 
                        onClick={() => {
                          setGeneratedScript(item.script);
                          setSelectedHistoryId(item.id);
                        }}
                        className={cn(
                          "p-4 rounded-xl border cursor-pointer transition-all hover:scale-[1.02]", 
                          selectedHistoryId === item.id 
                            ? "bg-indigo-500/10 border-indigo-500/50" 
                            : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
                        )}
                      >
                        <h4 className="font-medium text-neutral-200 line-clamp-2 mb-3 text-sm leading-relaxed">{item.topic}</h4>
                        <div className="flex items-center justify-between text-xs text-neutral-500">
                          <span className="flex items-center bg-neutral-900 px-2 py-1 rounded-md">
                            <Video className="w-3 h-3 mr-1.5 text-indigo-400"/> 
                            {item.platform}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1.5"/> 
                            {item.date}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Output Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-7 h-full"
          >
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-3xl p-6 md:p-8 backdrop-blur-xl h-full min-h-[600px] flex flex-col">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-neutral-800">
                <h2 className="text-xl font-semibold flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-indigo-400" />
                  Generated Script
                </h2>
                {generatedScript && (
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2 text-green-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Script
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                <AnimatePresence mode="wait">
                  {isGenerating ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center text-neutral-500 space-y-4"
                    >
                      <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
                      <p>Analyzing trends and crafting your viral script...</p>
                    </motion.div>
                  ) : generatedScript ? (
                    <motion.div 
                      key="content"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="prose prose-invert prose-indigo max-w-none"
                    >
                      <div className="markdown-body">
                        <ReactMarkdown>{generatedScript}</ReactMarkdown>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center text-neutral-600 space-y-4 text-center"
                    >
                      <div className="w-16 h-16 bg-neutral-800/50 rounded-full flex items-center justify-center mb-2">
                        <Video className="w-8 h-8 text-neutral-500" />
                      </div>
                      <p className="max-w-sm">
                        {activeTab === 'history' 
                          ? "Select a script from your history to view it here."
                          : "Fill out the form and hit generate to create your viral video script."}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
