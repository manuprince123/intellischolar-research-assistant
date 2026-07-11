import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { 
  GitBranch, RefreshCw, ZoomIn, ZoomOut, RotateCcw, 
  HelpCircle, Eye, EyeOff, Loader2, Award, Database, Cpu, BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KnowledgeGraphScreenProps {
  project: Project;
}

interface Node {
  id: string;
  label: string;
  type: string;
  val: number;
  x: number;
  y: number;
}

interface Edge {
  source: string;
  target: string;
  type: string;
}

export default function KnowledgeGraphScreen({ project }: KnowledgeGraphScreenProps) {
  const [zoomScale, setZoomScale] = useState(1);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState(false);

  const fetchGraphData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/knowledge-graph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ papers: project.papers, idea: project.idea })
      });

      if (!res.ok) {
        throw new Error('Graph generation failed on server.');
      }

      const data = await res.json();
      setIsFallback(data.isFallback || false);
      layoutGraph(data.nodes || [], data.edges || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to extract semantic taxonomy graph.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraphData();
  }, [project.papers, project.idea]);

  const layoutGraph = (rawNodes: any[], rawEdges: Edge[]) => {
    const width = 680;
    const height = 440;
    const cx = width / 2;
    const cy = height / 2;

    const mappedNodes: Node[] = rawNodes.map(n => ({
      id: n.id,
      label: n.label,
      type: n.type || 'topic',
      val: n.val || 3,
      x: 0,
      y: 0
    }));

    // Find center node
    const centralNode = mappedNodes.find(n => n.id === 'central_idea' || (n.type === 'topic' && n.id === 'central_idea')) || mappedNodes[0];
    
    if (centralNode) {
      centralNode.x = cx;
      centralNode.y = cy;
    }

    const otherNodes = mappedNodes.filter(n => n.id !== centralNode?.id);
    
    // Distribute into concentric circles based on semantic type
    const ring1 = otherNodes.filter(n => n.type === 'topic' || n.type === 'method');
    const ring2 = otherNodes.filter(n => n.type !== 'topic' && n.type !== 'method');

    ring1.forEach((n, idx) => {
      const angle = (idx * 2 * Math.PI) / (ring1.length || 1);
      const radius = 105;
      n.x = cx + Math.cos(angle) * radius;
      n.y = cy + Math.sin(angle) * radius;
    });

    ring2.forEach((n, idx) => {
      const angle = (idx * 2 * Math.PI) / (ring2.length || 1) + Math.PI / 6;
      const radius = 185;
      n.x = cx + Math.cos(angle) * radius;
      n.y = cy + Math.sin(angle) * radius;
    });

    setNodes(mappedNodes);
    setEdges(rawEdges);
    
    // Auto-update selection if selected node properties modified
    if (selectedNode) {
      const found = mappedNodes.find(n => n.id === selectedNode.id);
      if (found) setSelectedNode(found);
      else setSelectedNode(null);
    }
  };

  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.15, 2));
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.15, 0.5));
  const handleZoomReset = () => setZoomScale(1);

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'topic': return '#7C3AED'; // Purple
      case 'method': return '#4F46E5'; // Indigo
      case 'dataset': return '#06B6D4'; // Cyan
      case 'author': return '#22C55E'; // Success
      case 'institution': return '#F59E0B'; // Warning
      case 'paper': return '#EC4899'; // Pink (Aesthetic literature)
      default: return '#94A3B8';
    }
  };

  return (
    <div className="flex-1 overflow-hidden h-full flex flex-col md:flex-row text-left" id="knowledge-graph-screen">
      
      {/* Left panel: Interactive SVG stage */}
      <div className="flex-1 p-6 flex flex-col justify-between overflow-hidden relative min-h-[400px]">
        
        {/* Header and Floating Controls */}
        <div className="flex justify-between items-start shrink-0 z-10">
          <div>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
              Semantic Ontology Map
            </span>
            <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight flex items-center gap-2">
              Knowledge Graph
              {isFallback && (
                <span className="text-[8px] tracking-normal px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 font-mono normal-case">
                  Local Mode
                </span>
              )}
            </h1>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Visualize semantic intersections of methods, datasets, and institutional pipelines.
            </p>
          </div>

          {/* Zoom controls */}
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 gap-1 shadow-sm shrink-0">
            <button 
              onClick={handleZoomIn}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-all"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button 
              onClick={handleZoomOut}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-all"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button 
              onClick={handleZoomReset}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-all"
              title="Reset Zoom"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button 
              onClick={fetchGraphData}
              disabled={loading}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-all disabled:opacity-50"
              title="Recalculate Relations"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin text-purple-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Fallback Banner Explanation if enabled */}
        {isFallback && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-[10px] text-amber-800 flex items-start gap-2 shrink-0">
            <HelpCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider text-[8px] text-amber-700 block mb-0.5">Offline Caching Mode Active</span>
              Live Gemini model demand has queued your cloud synthesis request. Seamlessly reading high-fidelity cached local relationship structures.
            </div>
          </div>
        )}

        {/* SVG Canvas stage with responsive bounds */}
        <div className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-2xl relative overflow-hidden my-4 min-h-[300px]">
          
          {loading && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 space-y-4 z-10">
              <Loader2 className="h-8 w-8 text-purple-600 animate-spin" />
              <div>
                <p className="text-xs font-bold text-slate-800">Constructing Semantic Ontology Map...</p>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">Delineating citation vectors & entities</p>
              </div>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 space-y-4 z-10">
              <div className="p-5 max-w-md bg-rose-50 border border-rose-200 rounded-2xl text-left space-y-2">
                <h4 className="text-xs font-bold text-rose-700">Ontology Extraction Error</h4>
                <p className="text-[11px] text-rose-600/80 leading-relaxed">{error}</p>
                <button 
                  onClick={fetchGraphData}
                  className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider transition-all"
                >
                  Retry Extraction
                </button>
              </div>
            </div>
          )}

          {!loading && !error && nodes.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-3 z-10">
              <HelpCircle className="h-8 w-8 text-slate-400" />
              <div>
                <p className="text-xs font-bold text-slate-500">Workspace ontology is currently empty</p>
                <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                  Add some scholarly papers to your library, or input your central research idea to seed the semantic mapping graph.
                </p>
              </div>
            </div>
          )}

          {!loading && !error && nodes.length > 0 && (
            <svg 
              className="w-full h-full min-h-[300px]" 
              viewBox="0 0 680 440"
              style={{ transform: `scale(${zoomScale})`, transformOrigin: 'center center', transition: 'transform 0.2s ease-out' }}
            >
              
              {/* Animated Edge Trails */}
              <g>
                {edges.map((edge, i) => {
                  const sourceNode = nodes.find(n => n.id === edge.source);
                  const targetNode = nodes.find(n => n.id === edge.target);
                  if (!sourceNode || !targetNode) return null;

                  return (
                    <g key={i}>
                      {/* Background path line */}
                      <line 
                        x1={sourceNode.x} 
                        y1={sourceNode.y} 
                        x2={targetNode.x} 
                        y2={targetNode.y} 
                        stroke="rgba(0,0,0,0.08)" 
                        strokeWidth="1.5" 
                      />
                      {/* Animated glowing moving dashed line */}
                      <line 
                        x1={sourceNode.x} 
                        y1={sourceNode.y} 
                        x2={targetNode.x} 
                        y2={targetNode.y} 
                        stroke="rgba(124, 58, 237, 0.4)" 
                        strokeWidth="1.2" 
                        strokeDasharray="4, 4"
                        className="animate-pulse-glow"
                      />
                    </g>
                  );
                })}
              </g>

              {/* Nodes */}
              <g>
                {nodes.map((node) => {
                  const color = getNodeColor(node.type);
                  const isSelected = selectedNode?.id === node.id;
                  const radius = 7 + node.val * 2.5;

                  return (
                    <g 
                      key={node.id} 
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer group"
                    >
                      {/* Outer glow ring */}
                      <circle 
                        r={radius + 4} 
                        fill="none" 
                        stroke={color} 
                        strokeWidth={isSelected ? "2" : "0"} 
                        className="opacity-40 animate-pulse"
                      />
                      {/* Inner core circle */}
                      <circle 
                        r={radius} 
                        fill={color} 
                        className="opacity-80 hover:opacity-100 transition-opacity" 
                      />
                      {/* Inner core overlay icon dot */}
                      <circle 
                        r="2.5" 
                        fill="#000" 
                        opacity="0.25"
                      />
                      {/* Text display tag */}
                      <text 
                        y={radius + 12} 
                        textAnchor="middle" 
                        fill="#0F172A" 
                        fontSize="8" 
                        fontWeight="700"
                        className="font-mono tracking-tight pointer-events-none drop-shadow-xs"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 text-[9px] font-mono text-slate-500 shrink-0">
          <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-purple-500"></span><span>Topic</span></div>
          <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-indigo-500"></span><span>Method</span></div>
          <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-cyan-400"></span><span>Dataset</span></div>
          <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-pink-500"></span><span>Paper</span></div>
          <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500"></span><span>Author</span></div>
          <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500"></span><span>Institution</span></div>
        </div>
      </div>

      {/* Right panel: Active Selection Sidebar */}
      <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-slate-200 bg-slate-50 p-6 overflow-y-auto space-y-6 shrink-0 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
            Ontology Metadata
          </span>

          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div 
                key={selectedNode.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase font-black tracking-wider block" style={{ color: getNodeColor(selectedNode.type) }}>
                    {selectedNode.type}
                  </span>
                  <h3 className="text-sm font-black text-slate-900 font-display tracking-tight leading-snug">
                    {selectedNode.label}
                  </h3>
                </div>

                <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-600 leading-relaxed text-left shadow-sm">
                  {selectedNode.type === 'method' && `A procedural, mathematical, or algorithmic implementation applied in these papers to optimize core learning models or training speed.`}
                  {selectedNode.type === 'topic' && `A primary research theme, conceptual taxonomy domain, or broad scientific landscape containing numerous formal components.`}
                  {selectedNode.type === 'author' && `A primary investigator, scholar, or research scientist credited with contributing to the related scientific theories and literature.`}
                  {selectedNode.type === 'dataset' && `An open-source, private, or benchmark dataset collection utilized to test accuracy or training curves across epochs.`}
                  {selectedNode.type === 'institution' && `An educational center, compute lab, or research institution backing the funding and processing infrastructure.`}
                  {selectedNode.type === 'paper' && `A scholarly academic article, preprint preprint, or published conference paper actively indexed inside your workspace.`}
                </div>

                {/* Relational details */}
                <div className="space-y-2 text-xs text-left">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-bold">Active Connections</span>
                  <div className="space-y-1.5">
                    {edges.filter(e => e.source === selectedNode.id || e.target === selectedNode.id).map((e, idx) => {
                      const otherNodeId = e.source === selectedNode.id ? e.target : e.source;
                      const otherNode = nodes.find(n => n.id === otherNodeId);
                      return (
                        <div key={idx} className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-center justify-between text-[11px] text-left shadow-xs">
                          <span className="font-semibold text-slate-700 truncate max-w-[130px]">{otherNode?.label || otherNodeId}</span>
                          <span className="text-[9px] font-mono text-purple-600 bg-purple-50 border border-purple-100 px-2 rounded-full lowercase">{e.type}</span>
                        </div>
                      );
                    })}
                    {edges.filter(e => e.source === selectedNode.id || e.target === selectedNode.id).length === 0 && (
                      <p className="text-[10px] text-slate-400 italic">No direct semantic relationships cataloged for this node.</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-500 space-y-2">
                <HelpCircle className="h-6 w-6 text-slate-400 mx-auto" />
                <p>Click any node in the Cartesian network to dissect its semantic relations.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="text-[9px] font-mono text-slate-400">
          Generated via multi-agent extraction vectors.
        </div>
      </div>
    </div>
  );
}
