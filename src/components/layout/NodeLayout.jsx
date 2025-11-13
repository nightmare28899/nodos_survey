import {Card} from "antd";
import {CloseOutlined} from "@ant-design/icons";
import {useFormConfigNode} from "@/hooks";

const NodeLayout = ({children, title = "Formulario"}) => {

    const {handleDeleteNode} = useFormConfigNode();

    return (
        <Card
            size="small"
            title={title}
            extra={
                <CloseOutlined
                    onClick={handleDeleteNode}
                    style={{color: "#f5222d", cursor: "pointer"}}
                />
            }
            style={{width: 500}}

        >
            {children}
        </Card>
    )
}

export default NodeLayout;
