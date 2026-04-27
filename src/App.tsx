
import { Terminal, Cpu, Globe, Code, Layers, ExternalLink, Mail } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className="text-xl font-bold tracking-tight text-blue-600 underline"></span>
          <div className="space-x-6 hidden md:flex font-medium">
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
            <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
          </div>
          <a href="mailto:saraswathibattagiri2006@gmail.com" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
            <Mail size={18} /> 
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Battagiri Saraswathi
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Highly analytical third-year BTech student specializing in <strong>high-concurrency architectures</strong> and <strong>AI-driven automation</strong>. [cite: 4, 5]
            Currently maintaining a <strong>9.07/10.0 GPA</strong> at VNRVJIET. 
          </p>
          <div className="flex justify-center gap-4">
            <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm">
              <Code size={18} className="text-blue-600" /> 
              <span>Python (Advanced) & C++ </span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm">
              <Terminal size={18} className="text-indigo-600" /> 
              <span>FastAPI & AI Agents </span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-100 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <Layers className="text-blue-600" /> Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <h3 className="text-2xl font-bold mb-2">Nano-Latency-Research-Agent </h3>
              <p className="text-slate-600 mb-4">Autonomous agent designed to synthesize complex data points using LLM APIs with optimized backend logic for latency reduction. [cite: 15, 16]</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-sm font-medium">Python</span>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-sm font-medium">LLM APIs</span>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-sm font-medium">Parsing</span> [cite: 15, 17]
              </div>
              <a href="#" className="text-blue-600 font-semibold flex items-center gap-1 hover:underline">
                View Project <ExternalLink size={16} /> 
              </a>
            </div>

            {/* Project 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <h3 className="text-2xl font-bold mb-2">Sentinel FlowAI [cite: 18]</h3>
              <p className="text-slate-600 mb-4">Modular AI pipeline for workflow orchestration using FastAPI. Integrated webhooks for intelligent actions based on live data. [cite: 19, 20]</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-md text-sm font-medium">FastAPI</span>
                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-md text-sm font-medium">Webhooks</span>
                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-md text-sm font-medium">System Arch</span> 
              </div>
              <a href="#" className="text-blue-600 font-semibold flex items-center gap-1 hover:underline">
                View Project <ExternalLink size={16} /> 
              </a>
            </div>

            {/* Project 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <h3 className="text-2xl font-bold mb-2">P2P Chat App [cite: 22]</h3>
              <p className="text-slate-600 mb-4">Decentralized application using Socket Programming and multithreading for secure, serverless communication. [cite: 23, 24, 26]</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-slate-50 text-slate-700 px-3 py-1 rounded-md text-sm font-medium">Sockets</span>
                <span className="bg-slate-50 text-slate-700 px-3 py-1 rounded-md text-sm font-medium">Multithreading</span>
                <span className="bg-slate-50 text-slate-700 px-3 py-1 rounded-md text-sm font-medium">Encryption</span> 
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <h3 className="text-2xl font-bold mb-2">Stock Price Predictor </h3>
              <p className="text-slate-600 mb-4">ML model using Scikit-learn to forecast price movements with 82% accuracy through feature engineering and k-fold validation. [cite: 28, 29, 30]</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-green-50 text-green-700 px-3 py-1 rounded-md text-sm font-medium">Scikit-learn</span>
                <span className="bg-green-50 text-green-700 px-3 py-1 rounded-md text-sm font-medium">Pandas</span>
                <span className="bg-green-50 text-green-700 px-3 py-1 rounded-md text-sm font-medium">Time-Series</span> 
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Technical Expertise</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <Cpu className="mx-auto mb-4 text-blue-600" size={32} />
              <h4 className="font-bold mb-2">AI & LLM</h4>
              <p className="text-xs text-slate-500">RAG, Prompt Eng, Agents </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <Globe className="mx-auto mb-4 text-indigo-600" size={32} />
              <h4 className="font-bold mb-2">Backend</h4>
              <p className="text-xs text-slate-500">FastAPI, Django, SQL </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <Terminal className="mx-auto mb-4 text-slate-700" size={32} />
              <h4 className="font-bold mb-2">Programming</h4>
              <p className="text-xs text-slate-500">Python, C++, MLOps </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
              <Code className="mx-auto mb-4 text-green-600" size={32} />
              <h4 className="font-bold mb-2">Core</h4>
              <p className="text-xs text-slate-500">Data Structures, Algorithmic Complexity [cite: 12]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">Battagiri Saraswathi </h2>
            <p className="text-slate-400">Electronics and Instrumentation Engineer | 2027 </p>
          </div>
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/19347722588" className="hover:text-blue-400 transition flex items-center gap-2">
               LinkedIn 
            </a>
            
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;