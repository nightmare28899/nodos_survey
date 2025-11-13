import React from "react";
import {ReactFlow, Background, Controls} from '@xyflow/react';
import {nodesTypes} from "@/dictionary/nodeTypesDict";
import '@xyflow/react/dist/style.css';

const FlowCanvas = ({
                        nodes = [],
                        edges = [],
                        onNodesChange,
                        onEdgesChange,
                        onConnect,
                        style = {width: "100%", height: "100%"},
                        children,
                    }) => {
    return (
        <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            style={style}
            nodeTypes={nodesTypes}
        >
            <Background bgColor="#fff" color="black"/>
            <Controls/>
            {children}
        </ReactFlow>
    );
};

export default FlowCanvas;
