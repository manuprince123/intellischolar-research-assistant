import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { GitBranch, RefreshCw, HelpCircle, Eye, EyeOff, Loader2 } from 'lucide-react';

interface GraphTabProps {
  project: Project;
  apiApiKey?: string;
}

interface Node {
  id: string;
  label: string;
  type: string;
  val?: number;
  x?: number;
  y?: number;
}

interface Edge {
  source: string;
  target: string;
  type: string;
}

export default function GraphTab({ project, apiApiKey }: GraphTabProps) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [showRelations, setShowRelations] = useState(true);

  const fetchGraphData = async () => {
    setLoading(true);
    setError(null);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (apiApiKey) {
        headers['x-gemini-api-key'] = apiApiKey;
      }

      const res = await fetch('/api/knowledge-graph', {
        method: 'POST',
        headers,
        body: JSON.stringify({ papers: project.papers, idea: project.idea })
      });

      if (!res.ok) {
        throw new Error('Graph generation failed on server.');
      }

      const data = await res.json();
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

  const layoutGraph = (rawNodes: Node[], rawEdges: Edge[]) => {
    const width = 760;
    const height = 480;
    const cx = width / 2;
    const cy = height / 2;

    const mappedNodes: Node[] = rawNodes.map(n => ({ ...n }));

    // Isolate central nodes, topic nodes, and paper/other nodes
    const centralNode = mappedNodes.find(n => n.id === 'central_idea' || n.type === 'topic' && n.id === 'central_idea') || mappedNodes[0];
    
    if (centralNode) {
      centralNode.x = cx;
      centralNode.y = cy;
    }

    const otherNodes = mappedNodes.filter(n => n.id !== centralNode?.id);
    
    // Sort other nodes into concentric rings based on type
    const ring1 = otherNodes.filter(n => n.type === 'topic' || n.type === 'method');
    const ring2 = otherNodes.filter(n => n.type !== 'topic' && n.type !== 'method');

    // Ring 1 distribution
    ring1.forEach((n, idx) => {
      const angle = (idx * 2 * Math.PI) / ring1.length;
      const radius = 120;
      n.x = cx + Math.cos(angle) * radius;
      n.y = cy + Math.sin(angle) * radius;
    });

    // Ring 2 distribution
    ring2.forEach((n, idx) => {
      const angle = (idx * 2 * Math.PI) / ring2.length + Math.PI / 6; // slightly rotated for visual dispersion
      const radius = 205;
      n.x = cx + Math.cos(angle) * radius;
      n.y = cy + Math.sin(angle) * radius;
    });

    setNodes(mappedNodes);
    setEdges(rawEdges);
  };

  const getConnectedEdges = (nodeId: string) => {
    return edges.filter(e => e.source === nodeId || e.target === nodeId);
  };

  const getNodeColor = (type: string, isSelected: boolean) => {
    if (isSelected) return 'fill-indigo-500 stroke-indigo-300';
    switch (type) {
      case 'topic':
        return 'fill-indigo-500/20 stroke-indigo-500';
      case 'method':
        return 'fill-cyan-500/20 stroke-cyan-400';
      case 'dataset':
        return 'fill-amber-500/20 stroke-amber-400';
      case 'paper':
        return 'fill-emerald-500/20 stroke-emerald-400';
      default:
        return 'fill-slate-700/20 stroke-slate-500';
    }
  };

  const getNodeRadius = (type: string, val?: number) => {
    const sizeFactor = val || 3;
    let base = 14 + sizeFactor * 2.5;
    if (type === 'topic' && val === 5) base = 32; // core central idea node
    return base;
  };

  const getNodeById = (id: string) => nodes.find(n => n.id === id);

  return (
    <div className="space-y-6 flex flex-col h-full overflow-hidden p-6" id="graph-tab">
      {/* Graph Toolbar */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-indigo-400" /> Semantic Ontology Mapping
          </h2>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">
            Visualizes dynamic semantic relations, structural methodologies, benchmark datasets, and literature nodes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRelations(!showRelations)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-[10px] text-slate-400 font-bold transition-all"
            title="Toggle edge descriptions"
          >
            {showRelations ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showRelations ? 'Hide Labels' : 'Show Labels'}</span>
          </button>
          <button
            onClick={fetchGraphData}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-[10px] text-slate-400 font-bold transition-all disabled:opacity-50"
            title="Recalculate dynamic relations"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
            <span>Recalculate</span>
          </button>
        </div>
      </div>

      {/* Main Interactive SVG Workspace */}
      <div className="flex-1 bg-slate-950/80 border border-slate-850 rounded-xl relative overflow-hidden flex min-h-0">
        {loading && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs flex flex-col items-center justify-center py-20 text-center space-y-4 z-10">
            <Loader2 className="h-8 w-8 text-indigo-400 animate-spin" />
            <div>
              <p className="text-xs font-bold text-slate-300">Extracting Document Semantic Embeddings...</p>
              <p className="text-[10px] text-slate-500 mt-1">Tracing taxonomy citations and entity coordinates.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
            <div className="bg-rose-500/10 border border-rose-500/20 max-w-md rounded-xl p-5 text-left space-y-2">
              <h4 className="text-xs font-bold text-rose-400">Semantic Graph Fault</h4>
              <p className="text-[11px] text-rose-300/80 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && nodes.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2">
            <HelpCircle className="h-8 w-8 text-slate-800" />
            <div>
              <p className="text-xs font-bold text-slate-500">No semantic elements found in bibliography</p>
              <p className="text-[10px] text-slate-600 mt-0.5">Add paper files or fill in your core research idea to compile the graph.</p>
            </div>
          </div>
        )}

        {!loading && !error && nodes.length > 0 && (
          <div className="flex-1 flex flex-col xl:flex-row min-h-0 overflow-hidden">
            {/* SVG Visualizer Canvas */}
            <div className="flex-1 min-h-[380px] xl:min-h-0 relative select-none">
              <svg className="w-full h-full min-h-[440px]" viewBox="0 0 760 480">
                <defs>
                  {/* Glowing neon drop shadows */}
                  <filter id="glow-indigo" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  {/* Arrow markers for edges */}
                  <marker
                    id="arrow"
                    viewBox="0 0 10 10"
                    refX="22"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" className="fill-slate-700" />
                  </marker>
                  <marker
                    id="arrow-highlight"
                    viewBox="0 0 10 10"
                    refX="22"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" className="fill-indigo-400" />
                  </marker>
                </defs>

                {/* Render Edges (lines) */}
                <g>
                  {edges.map((edge, idx) => {
                    const sourceNode = getNodeById(edge.source);
                    const targetNode = getNodeById(edge.target);
                    if (!sourceNode || !targetNode) return null;

                    const isHighlight = selectedNodeId === edge.source || selectedNodeId === edge.target;
                    
                    const x1 = sourceNode.x || 0;
                    const y1 = sourceNode.y || 0;
                    const x2 = targetNode.x || 0;
                    const y2 = targetNode.y || 0;

                    const midX = (x1 + x2) / 2;
                    const midY = (y1 + y2) / 2;

                    return (
                      <g key={idx}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          className={`transition-all duration-300 stroke-[1.5px] ${
                            isHighlight ? 'stroke-indigo-400' : 'stroke-slate-800'
                          }`}
                          markerEnd={isHighlight ? 'url(#arrow-highlight)' : 'url(#arrow)'}
                        />
                        {showRelations && (
                          <g transform={`translate(${midX}, ${midY})`}>
                            {/* Label background */}
                            <rect
                              x="-34"
                              y="-7"
                              width="68"
                              height="14"
                              rx="3"
                              className="fill-slate-950 stroke-slate-850 stroke-[0.5px]"
                            />
                            <text
                              className={`text-[8px] font-mono font-semibold text-center fill-slate-500 dominant-baseline-middle`}
                              textAnchor="middle"
                              dy="1"
                            >
                              {edge.type}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* Render Nodes (circles) */}
                <g>
                  {nodes.map(node => {
                    const isSelected = selectedNodeId === node.id;
                    const r = getNodeRadius(node.type, node.val);
                    const colorClasses = getNodeColor(node.type, isSelected);

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x || 0}, ${node.y || 0})`}
                        onClick={() => setSelectedNodeId(node.id === selectedNodeId ? null : node.id)}
                        className="cursor-pointer group"
                      >
                        {/* Outer glowing border ring */}
                        <circle
                          r={r + (isSelected ? 5 : 2)}
                          className={`fill-transparent stroke-transparent transition-all duration-300 ${
                            isSelected ? 'stroke-indigo-500/20' : 'group-hover:stroke-slate-700/20'
                          }`}
                        />
                        
                        {/* Primary Circle */}
                        <circle
                          r={r}
                          className={`stroke-[1.5px] transition-all duration-300 ${colorClasses}`}
                          filter={isSelected ? 'url(#glow-indigo)' : ''}
                        />

                        {/* Label Overlay */}
                        <text
                          dy=".31em"
                          className={`text-[9px] font-mono tracking-tight font-semibold select-none dominant-baseline-middle pointer-events-none fill-slate-200`}
                          textAnchor="middle"
                          y={r + 12}
                        >
                          {node.label}
                        </text>

                        {/* Miniature Type badge */}
                        <text
                          className="text-[6px] font-bold fill-indigo-400 select-none pointer-events-none"
                          textAnchor="middle"
                          dy=".31em"
                        >
                          {node.type === 'topic' ? 'IDEA' : node.type.toUpperCase().substring(0, 4)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Side Node Meta Panel */}
            <div className="w-full xl:w-64 border-t xl:border-t-0 xl:border-l border-slate-800 bg-slate-950 p-4 flex flex-col justify-between overflow-y-auto shrink-0">
              <div className="space-y-4 text-left">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                  Node Metadata
                </span>

                {selectedNodeId ? (
                  (() => {
                    const node = getNodeById(selectedNodeId);
                    const connEdges = getConnectedEdges(selectedNodeId);
                    if (!node) return null;

                    return (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[8px] font-mono uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold">
                            {node.type}
                          </span>
                          <h4 className="text-xs font-bold text-slate-100 mt-2">
                            {node.label}
                          </h4>
                          <p className="text-[10px] text-slate-500 font-mono">
                            Node ID: {node.id}
                          </p>
                        </div>

                        <div className="space-y-1.5 border-t border-slate-900 pt-3">
                          <span className="text-[9px] font-mono font-bold uppercase text-slate-500 tracking-wider block">
                            Direct Semantic Connections
                          </span>
                          {connEdges.length > 0 ? (
                            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                              {connEdges.map((e, eIdx) => {
                                const opposite = e.source === node.id ? getNodeById(e.target) : getNodeById(e.source);
                                const direction = e.source === node.id ? 'out' : 'in';
                                return (
                                  <div key={eIdx} className="bg-slate-900 border border-slate-850 p-2 rounded text-[10px] space-y-1">
                                    <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
                                      <span>Relation: <strong className="text-slate-300 font-bold">{e.type}</strong></span>
                                      <span className={direction === 'out' ? 'text-cyan-400' : 'text-amber-400'}>
                                        {direction === 'out' ? '→' : '←'}
                                      </span>
                                    </div>
                                    <p className="text-slate-200 font-bold truncate">
                                      {opposite?.label || e.target}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="text-[9px] text-slate-600 italic">No semantic connections cached.</p>
                          )}
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="py-12 text-center border border-dashed border-slate-900 rounded-lg p-4 space-y-2">
                    <p className="text-[10px] text-slate-500">No active concept selected</p>
                    <p className="text-[9px] text-slate-650 leading-relaxed">
                      Click any semantic hub circle inside the graph to review connections and relation tags.
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-2 border-t border-slate-900 pt-3 text-[9px] text-slate-500 font-sans leading-relaxed text-left">
                <p>💡 <strong>Tip:</strong> Topics represent key domains. Methods define algorithmic configurations. Datasets represent validation sources.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
