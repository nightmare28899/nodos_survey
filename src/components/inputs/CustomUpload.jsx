import {Form, Upload, Button} from 'antd'
import {UploadOutlined} from '@ant-design/icons'

export default function CustomUpload({
                                         showNoStyle = false,
                                         label,
                                         name,
                                         rules = [],
                                         placeholder = '',
                                         style = {}
                                     }) {


    return (
        <Form.Item
            noStyle={showNoStyle}
            label={label}
            name={name}
            rules={[
                ...rules,
            ]}
        >
            <Upload>
                <Button icon={<UploadOutlined/>} style={style}>{placeholder}</Button>
            </Upload>
        </Form.Item>
    )

}
