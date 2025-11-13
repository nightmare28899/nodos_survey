import React, {useMemo} from "react";
import {Form} from "antd";
import {useNodeId, useReactFlow} from "@xyflow/react";
import useInputDataStore from "@/store/useInputDataStore";
import {inputRules} from "@/dictionary/inputRulesDict";

const useFormConfigNode = () => {
    let nodeRender = "formPreviewNode";
    const [form] = Form.useForm();
    const {setFieldsData, setShowPreviewNode} = useInputDataStore();
    const {deleteElements} = useReactFlow();
    const nodeId = useNodeId();
    const options = [
        {value: "string", label: "Texto"},
        {value: "password", label: "Contraseña"},
        {value: "number", label: "Número"},
        {value: "date", label: "Fecha"},
        {value: "select", label: "Opciones"},
        {value: "time", label: "Hora"},
        {value: "file", label: "Archivo"},
        {value: "checkbox", label: "Casilla de Verificación"},
    ];

    const initialValues = useMemo(
        () => ({
            items: [{list: [{name: ""}]}],
        }),
        []
    );

    const getRules = (ruleValue) => {
        const foundRule = inputRules.find((r) => r.value === ruleValue);
        return foundRule ? foundRule.rule : null;
    };

    const visualizePreviewFormNode = () => {
        const list = form.getFieldValue(["items", 0, "list"]) || [];

        if (list.length > 0) {
            const rulesList = list.map((item, index) => {
                const selectedRules = (item.rules || []).map(getRules);

                const result = {
                    name: item.name,
                    type: item.type,
                    rules: selectedRules,
                };

                if (item.type === "select") {
                    const options = form.getFieldValue(["items", 0, "list", index, "options"]);
                    result.options = Array.isArray(options) ? options : [];
                }

                return result;
            });

            setFieldsData(rulesList);
            setShowPreviewNode(nodeRender);
        }
    };

    const [state, setState] = React.useState({
        name: "",
        type: "string",
    });
    const handleChange = (value) => {
        console.log(value);
    };

    const handleDeleteNode = () => {
        deleteElements({nodes: [{id: nodeId}]}).then();
        setShowPreviewNode("");
    };

    return {
        form,
        nodeId,
        options,
        handleChange,
        handleDeleteNode,
        state,
        setState,
        initialValues,
        visualizePreviewFormNode,
        inputRules,
    };
};

export default useFormConfigNode;
