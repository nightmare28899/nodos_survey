import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {BrowserRouter} from "react-router-dom";
import {ConfigProvider, App as AntdApp} from "antd";
import {ReactFlowProvider} from "@xyflow/react";
import "@ant-design/v5-patch-for-react-19";
import App from "@/App";
import theme from "@/config/antdTheme";

export const Wrapper = ({children}) => (
    <ReactFlowProvider>
        <BrowserRouter>
            <ConfigProvider locale="esEs" theme={theme || {}}>
                {children}
            </ConfigProvider>
        </BrowserRouter>
    </ReactFlowProvider>
);

createRoot(document.getElementById("root")).render(
    <Wrapper>
        <StrictMode>
            <AntdApp>
                <App/>
            </AntdApp>
        </StrictMode>
    </Wrapper>
);
