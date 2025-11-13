import React from 'react';
import {Form, Select} from 'antd';
import {SmileOutlined} from "@ant-design/icons";

const CustomizeRenderEmpty = ({showText}) => (
    <div style={{textAlign: 'center'}}>
        <SmileOutlined style={{fontSize: 20}}/>
        <p>{showText}</p>
    </div>
);

const CustomSelect = ({
                          name,
                          placeholder = "Selecciona una opción",
                          value,
                          onChange,
                          rules = [],
                          options = [],
                          mode,
                          loading = false,
                          disabled = false,
                          notFoundContent = "No hay datos",
                          showSearch = false,
                          filterOption,
                          style = {width: '100%'},
                      }) => {
    console.log("rules", rules)
    return (
        <Form.Item
            name={[name, "rules"]}
            noStyle={true}
            rules={[
                ...rules
            ]}
        >
            <Select
                mode={mode}
                allowClear
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                options={options}
                loading={loading}
                disabled={disabled}
                notFoundContent={<CustomizeRenderEmpty showText={notFoundContent}/>}
                showSearch={showSearch}
                filterOption={filterOption}
                optionFilterProp="label"
                style={style}
                className="nodrag nopan"
            />
        </Form.Item>
    );
};

export default CustomSelect;
