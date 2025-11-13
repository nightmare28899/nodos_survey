import {Form, TimePicker} from 'antd';

export default function CustomTimePicker({
                                             showNoStyle = false,
                                             label,
                                             name,
                                             rules = [],
                                             placeholder = '',
                                             disabled = false,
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
            <TimePicker placeholder={placeholder} disabled={disabled} showSecond={false} style={style}/>
        </Form.Item>
    )
}
