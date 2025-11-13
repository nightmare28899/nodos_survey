import {Form, DatePicker} from 'antd'

export default function CustomDatePicker({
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
            <DatePicker placeholder={placeholder} disabled={disabled} style={style}/>
        </Form.Item>
    )
}
