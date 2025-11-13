import {useEffect} from "react";
import {Button, Card, Form} from "antd";
import {CloseOutlined} from "@ant-design/icons";
import {CustomInput, CustomSelect} from "@/components/inputs";
import NodeLayout from "@/components/layout/NodeLayout";
import {useFormConfigNode} from "@/hooks";

const FormNode = () => {
    const {form, options, initialValues, visualizePreviewFormNode, inputRules} =
        useFormConfigNode();

    useEffect(() => {
        const items = form.getFieldValue("items") || [];

        items.forEach((item, itemIndex) => {
            if (!item?.list) return;

            item.list.forEach((field, fieldIndex) => {
                if (field?.type === "select") {
                    const optionsPath = ["items", itemIndex, "list", fieldIndex, "options"];
                    const currentOptions = form.getFieldValue(optionsPath);

                    if (!currentOptions || currentOptions.length === 0) {
                        form.setFields([
                            {
                                name: optionsPath,
                                value: [{ value: "" }],
                            },
                        ]);
                    }
                }
            });
        });
    }, [form.getFieldValue("items")]);

    return (
        <NodeLayout title={"Configuración de Formulario"}>
            <Form
                form={form}
                initialValues={initialValues}
                autoComplete="off"
                name="dynamic_form_complex"
                labelCol={{span: 6}}
                wrapperCol={{span: 25}}
            >
                <Form.List name="items">
                    {(fields) => (
                        <div style={styles.container}>
                            {fields.map((field) => (
                                <Card
                                    key={field.key}
                                    size="small"
                                    style={styles.card || undefined}
                                >
                                    <Form.Item noStyle label={field.key}>
                                        <Form.List name={[field.name, "list"]}>
                                            {(subFields, subOpt) => (
                                                <div style={styles.subList}>
                                                    {subFields.map((subField) => (
                                                        <div key={subField.key} style={styles.inputRow}>
                                                            <div
                                                                style={{
                                                                    display: "flex",
                                                                    flexDirection: "column",
                                                                    width: "100%",
                                                                }}
                                                            >
                                                                <Form.Item shouldUpdate>
                                                                    {() => {
                                                                        const type = form.getFieldValue([
                                                                            "items",
                                                                            field.name,
                                                                            "list",
                                                                            subField.name,
                                                                            "type"
                                                                        ]);

                                                                        return (
                                                                            <>
                                                                                <div style={{
                                                                                    display: "flex",
                                                                                    gap: "8px",
                                                                                    width: "100%",
                                                                                    marginBottom: 15,
                                                                                }}>
                                                                                    <CustomInput
                                                                                        label="Nombre del campo"
                                                                                        name={[subField.name, "name"]}
                                                                                        placeholder="Nombre del campo"
                                                                                        showNoStyle
                                                                                        style={{width: "50%"}}
                                                                                    />

                                                                                    <Form.Item
                                                                                        name={[subField.name, "type"]}
                                                                                        noStyle={true}
                                                                                    >
                                                                                        <CustomSelect
                                                                                            allowClear
                                                                                            placeholder="Tipo de campo"
                                                                                            options={options}
                                                                                            style={{
                                                                                                width: "50%",
                                                                                            }}
                                                                                        />
                                                                                    </Form.Item>
                                                                                </div>

                                                                                {type === "select" && (
                                                                                    <Form.List name={[subField.name, "options"]}>
                                                                                        {(optionFields, optionOpt) => {
                                                                                            return (
                                                                                                <>
                                                                                                    {optionFields.map((optField) => (
                                                                                                        <div
                                                                                                            key={optField.key}
                                                                                                            style={{alignItems: "center", gap: "8px"}}
                                                                                                        >
                                                                                                            <CustomInput
                                                                                                                label="Opción"
                                                                                                                name={[optField.name, "value"]}
                                                                                                                placeholder={`Valor de la opción ${optField.name + 1}`}
                                                                                                                style={{ width: "70%", marginTop: 5 }}
                                                                                                                showNoStyle
                                                                                                            />

                                                                                                            {optionFields.length > 1 && optField.name !== 0 && (
                                                                                                                <Button
                                                                                                                    type="text"
                                                                                                                    icon={<CloseOutlined />}
                                                                                                                    onClick={() => optionOpt.remove(optField.name)}
                                                                                                                    style={{ color: "#f5222d" }}
                                                                                                                />
                                                                                                            )}
                                                                                                        </div>
                                                                                                    ))}

                                                                                                    <Button
                                                                                                        type="dashed"
                                                                                                        onClick={() => optionOpt.add({ value: "" })}
                                                                                                        style={{ width: "70%", marginTop: 20, marginBottom: 20 }}
                                                                                                        block
                                                                                                    >
                                                                                                        + Agregar opción
                                                                                                    </Button>
                                                                                                </>
                                                                                            );
                                                                                        }}
                                                                                    </Form.List>
                                                                                )}

                                                                                    <CustomSelect
                                                                                        allowClear
                                                                                        showSearch
                                                                                        name={[subField.name, "rules"]}
                                                                                        placeholder="Selecciona las reglas"
                                                                                        style={{width: "100%"}}
                                                                                        options={inputRules
                                                                                            .map((rule) =>
                                                                                                type === "select" && rule.value !== "required"
                                                                                                    ? null
                                                                                                    : { label: rule.label, value: rule.value }
                                                                                            )
                                                                                            .filter(Boolean)}
                                                                                        notFoundContent={
                                                                                            "No hay reglas disponibles"
                                                                                        }
                                                                                        mode="multiple"
                                                                                    />

                                                                            </>
                                                                        );
                                                                    }}
                                                                </Form.Item>
                                                            </div>

                                                            {subFields.length > 1 && subField.name !== 0 && (
                                                                <Button
                                                                    type="text"
                                                                    icon={<CloseOutlined/>}
                                                                    onClick={() => subOpt.remove(subField.name)}
                                                                    style={{color: "#f5222d"}}
                                                                />
                                                            )}
                                                        </div>
                                                    ))}

                                                    <Button
                                                        type="dashed"
                                                        onClick={() => subOpt.add({name: ""})}
                                                        style={{width: "100%"}}
                                                        block
                                                    >
                                                        + Agregar Campo
                                                    </Button>

                                                    <Button
                                                        type="primary"
                                                        onClick={visualizePreviewFormNode}
                                                    >
                                                        Visualizar Formulario
                                                    </Button>
                                                </div>
                                            )}
                                        </Form.List>
                                    </Form.Item>
                                </Card>
                            ))}
                        </div>
                    )}
                </Form.List>
            </Form>
        </NodeLayout>
    );
};

const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
        alignItems: "center",
        textAlign: "center",
    },
    card: {
        width: 440,
        textAlign: "center",
    },
    subList: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
        alignItems: "center",
    },
    inputRow: {
        display: "flex",
        gap: 8,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
};

export default FormNode;
