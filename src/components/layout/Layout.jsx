import {Layout} from "antd";
import SiderComponent from "@/components/Sider";

const {Content} = Layout;

const LayoutComponent = ({addNode, children}) => {

    return (
        <Layout style={{height: "96vh"}}>
            <SiderComponent addNode={addNode}/>
            <Content style={{padding: 0}}>
                {children}
            </Content>
        </Layout>
    );
}

export default LayoutComponent;
