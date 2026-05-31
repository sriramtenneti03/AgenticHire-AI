"use client";

import "@xyflow/react/dist/style.css";
import { Background, Controls, ReactFlow } from "@xyflow/react";

const colorMap = {
  running: "#2563eb",
  success: "#16a34a",
  failed: "#dc2626",
  waiting_approval: "#ca8a04",
  skipped: "#64748b",
  pending: "#94a3b8"
};

export function WorkflowGraph({ nodes = [] }) {
  const graphNodes = nodes.map((node, index) => ({
    id: node.name,
    data: { label: `${index + 1}. ${node.name.replaceAll("_", " ")}` },
    position: { x: index * 190, y: 80 },
    style: {
      border: `2px solid ${colorMap[node.status] || colorMap.pending}`,
      borderRadius: 8,
      padding: 10,
      width: 160,
      fontSize: 12
    }
  }));

  const edges = nodes.slice(1).map((node, index) => ({
    id: `${nodes[index].name}-${node.name}`,
    source: nodes[index].name,
    target: node.name,
    animated: node.status === "running"
  }));

  return (
    <div className="h-72 w-full rounded-lg border border-slate-200 bg-white">
      <ReactFlow nodes={graphNodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
