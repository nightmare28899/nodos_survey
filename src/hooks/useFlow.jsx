import {useCallback, useState} from "react";
import {addEdge, applyEdgeChanges, applyNodeChanges} from "@xyflow/react";
import {v4 as uuidv4} from "uuid";
import useAddEffect from "@/hooks/useAddEffect";

const initialEdges = [
    {id: "1-2", source: "1", target: "2", label: "Etiqueta"},
];

const useFlow = () => {
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState(initialEdges);


    const changeNodo = useCallback(
        (changes) => setNodes((node) => applyNodeChanges(changes, node)),
        []
    );

    const changeEdge = useCallback(
        (changes) => setEdges((edge) => applyEdgeChanges(changes, edge)),
        []
    );

    const onConnect = useCallback(
        (params) => setEdges((conection) => addEdge(params, conection)),
        []
    );

    const addNode = (type, color = "black") => {
        const newNode = {
            id: uuidv4(),
            type,
            position: {x: Math.random() * 600, y: Math.random() * 400},
            data: {label: `${type} Nodo`, color},
        };

        setNodes((nodes) => [...nodes, newNode]);
    };

    useAddEffect(addNode);

    return {
        nodes,
        edges,
        changeNodo,
        changeEdge,
        onConnect,
        addNode,
    };
};

export default useFlow;
