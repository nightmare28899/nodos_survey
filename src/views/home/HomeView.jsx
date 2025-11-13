import Flow from "@/components/Flow";
import LayoutComponent from "@/components/layout/Layout";
import {useFlow} from "@/hooks";

const HomeView = () => {
    const {nodes, edges, addNode, changeNodo, changeEdge, onConnect} = useFlow();

    return (
        <LayoutComponent addNode={addNode}>
            <Flow
                nodes={nodes}
                edges={edges}
                onNodesChange={changeNodo}
                onEdgesChange={changeEdge}
                onConnect={onConnect}
                addNode={addNode}
                fitView
            />
        </LayoutComponent>
    );
}

export default HomeView;
