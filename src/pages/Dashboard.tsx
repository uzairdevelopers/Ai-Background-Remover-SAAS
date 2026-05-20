import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  X, 
  Download, 
  RefreshCcw, 
  Image as ImageIcon,
  AlertCircle,
  History,
  Info
} from 'lucide-react';
import { removeBackground } from '../services/api';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

interface HistoryItem {
  id: string;
  original: string;
  result: string;
  date: Date;
}

const Dashboard = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResultImage(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png'] },
    multiple: false
  });

  const handleProcess = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      const resultUrl = await removeBackground(file);
      setResultImage(resultUrl);
      
      // Add to history
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substring(7),
        original: preview!,
        result: resultUrl,
        date: new Date()
      };
      setHistory(prev => [newItem, ...prev]);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#ec4899']
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `clearcut-${file?.name || 'image'}-no-bg.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResultImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Workspace</h1>
              <p className="text-gray-400">Upload your image and let our AI do the magic.</p>
            </div>
            <div className="flex items-center space-x-4 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                    {i}
                  </div>
                ))}
              </div>
              <div className="h-8 w-px bg-white/10"></div>
              <div className="text-sm">
                <span className="text-indigo-400 font-bold">12</span>
                <span className="text-gray-500 ml-1 text-xs uppercase tracking-wider">Credits Left</span>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Upload Area */}
            <div className="lg:col-span-2 space-y-6">
              {!preview ? (
                <div
                  {...getRootProps()}
                  className={cn(
                    "relative aspect-video rounded-[2rem] border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-12 overflow-hidden",
                    isDragActive ? "border-indigo-500 bg-indigo-500/10 scale-[0.99]" : "border-white/10 bg-white/5 hover:border-white/20"
                  )}
                >
                  <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full"></div>
                  </div>
                  
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                    <Upload className="w-8 h-8 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Drop your image here</h3>
                  <p className="text-gray-400 mb-8 text-center max-w-sm">
                    Support JPG, PNG up to 10MB. For best results, use images with clear subjects.
                  </p>
                  <button className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:scale-105 transition-transform">
                    Select File
                  </button>
                  <input {...getInputProps()} />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative aspect-video rounded-[2rem] bg-zinc-900/50 border border-white/10 overflow-hidden group">
                    {!resultImage ? (
                      <img 
                        src={preview} 
                        alt="Preview" 
                        className="w-full h-full object-contain p-4"
                      />
                    ) : (
                      <div className="flex h-full">
                        <div className="w-1/2 border-r border-white/10 relative">
                          <img src={preview} alt="Original" className="w-full h-full object-contain p-4" />
                          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border border-white/10">Original</div>
                        </div>
                        <div className="w-1/2 relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                           <img src={resultImage} alt="Result" className="w-full h-full object-contain p-4" />
                           <div className="absolute top-4 left-4 bg-indigo-500/80 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border border-white/10">Processed</div>
                        </div>
                      </div>
                    )}
                    
                    {isProcessing && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-30">
                        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-indigo-400 font-bold animate-pulse">AI is working its magic...</p>
                      </div>
                    )}

                    <button 
                      onClick={reset}
                      className="absolute top-6 right-6 p-2 bg-black/50 hover:bg-black/80 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-3">
                      {!resultImage ? (
                        <button
                          disabled={isProcessing}
                          onClick={handleProcess}
                          className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-bold flex items-center space-x-2 transition-all shadow-lg shadow-indigo-600/20"
                        >
                          <RefreshCcw className={cn("w-4 h-4", isProcessing && "animate-spin")} />
                          <span>{isProcessing ? 'Processing...' : 'Remove Background'}</span>
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={handleDownload}
                            className="px-8 py-3 bg-white text-black rounded-xl font-bold flex items-center space-x-2 hover:bg-gray-200 transition-all"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download PNG</span>
                          </button>
                          <button
                            className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl font-bold flex items-center space-x-2 hover:bg-white/10 transition-all"
                          >
                            <span>Download HD</span>
                          </button>
                        </>
                      )}
                    </div>
                    
                    {error && (
                      <div className="flex items-center space-x-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-xl border border-red-400/20">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">{error}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Guide */}
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-2xl flex items-start space-x-4">
                 <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <Info className="text-indigo-400 w-5 h-5" />
                 </div>
                 <div>
                    <h4 className="font-bold text-indigo-400 mb-1">Pro Tip</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                       For best results, use images where the subject is in focus and there is a clear distinction between the foreground and background.
                    </p>
                 </div>
              </div>
            </div>

            {/* Sidebar Stats & History */}
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center space-x-2 mb-6 text-gray-400">
                  <History className="w-4 h-4" />
                  <span className="text-sm font-bold uppercase tracking-widest">Recent History</span>
                </div>
                
                <div className="space-y-4">
                  {history.length === 0 ? (
                    <div className="text-center py-10 border border-white/5 border-dashed rounded-xl">
                      <ImageIcon className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                      <p className="text-gray-500 text-xs">No recent uploads</p>
                    </div>
                  ) : (
                    history.map((item) => (
                      <div key={item.id} className="group relative aspect-square bg-zinc-900 rounded-xl overflow-hidden border border-white/5 hover:border-indigo-500/50 transition-colors">
                        <img src={item.result} alt="History" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <button 
                             onClick={() => {
                               setPreview(item.original);
                               setResultImage(item.result);
                             }}
                             className="p-2 bg-white text-black rounded-lg transform scale-90 group-hover:scale-100 transition-transform"
                           >
                             <RefreshCcw className="w-4 h-4" />
                           </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 rounded-2xl p-6">
                 <h4 className="font-bold mb-2">Upgrade to Pro</h4>
                 <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                    Get unlimited HD downloads, batch processing, and priority AI access.
                 </p>
                 <button className="w-full py-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-bold text-sm transition-colors">
                    View Pricing
                 </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
