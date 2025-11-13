import {useState} from 'react';
import {Checkbox} from 'antd'

export default function CustomCheckbox({
                                           name,
                                           disabled = false,
                                           check = false,
                                       }) {


    const [checked, setChecked] = useState(check)

    const onChange = (e) => {
        setChecked(e.target.checked);
    };

    return (
        <Checkbox checked={checked} disabled={disabled} onChange={onChange}>{name}</Checkbox>
    )
}
