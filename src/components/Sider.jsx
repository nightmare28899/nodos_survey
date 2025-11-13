import {Layout, Button} from "antd";
import {nodesConfig } from "@/dictionary/nodeTypesDict";

const {Sider} = Layout;

const SiderComponent = ({addNode}) => {
    return (
        <Sider
            width={400}
            theme="light"
            style={{padding: "16px", borderRight: "1px solid #eee"}}
        >
            <h4 style={{marginBottom: 16}}>Lista de componentes:</h4>

            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                {Object.entries(nodesConfig).map(([key, config]) => {

                    if (!key) return null;

                    return (
                        <Button
                            key={key}
                            draggable
                            onClick={() =>
                                addNode(key)
                            }
                            onDragEnd={() =>
                                addNode(key)
                            }
                        >
                            {config.label}
                        </Button>
                    );
                })}
            </div>
        </Sider>
    );
};

export default SiderComponent;
