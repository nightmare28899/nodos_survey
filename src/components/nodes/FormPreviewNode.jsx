import {Form, Button} from "antd";
import NodeLayout from "@/components/layout/NodeLayout";
import InputsGenerator from "@/utils/InputsGenerator";
import useInputDataStore from "@/store/useInputDataStore";

export default function FormPreviewNode() {
    const [form] = Form.useForm();
    const {fieldsData} = useInputDataStore();

    return (
        <NodeLayout title={"Visualización de Formulario"}>
            <Form form={form} layout="vertical">
                {InputsGenerator(fieldsData)}
                <Form.Item style={{marginTop: 16}}>
                    <Button type="primary" htmlType="submit" block>
                        Guardar Nodo Visualizado
                    </Button>
                </Form.Item>
            </Form>
        </NodeLayout>
    );
}
