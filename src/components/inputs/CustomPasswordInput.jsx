import {Form, Input} from 'antd'
import {EyeInvisibleOutlined, EyeTwoTone} from '@ant-design/icons';

export default function CustomPasswordInput({
                                                showNoStyle = false,
                                                label,
                                                name,
                                                rules = [],
                                                placeholder = '',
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
            <Input.Password placeholder={placeholder}
                            iconRender={passwordVisible => (passwordVisible ? <EyeTwoTone/> : <EyeInvisibleOutlined/>)}
            />
        </Form.Item>
    )


}
