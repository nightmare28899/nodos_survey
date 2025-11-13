import {inputComponentMap} from '@/dictionary/inputGeneratorDict';

const InputsGenerator = (fieldsList = []) => {
    if (!Array.isArray(fieldsList) || fieldsList.length === 0) {
        return <p>No hay campos para visualizar.</p>;
    }
    console.log("fieldsList", fieldsList)
    return (
        <>
            {fieldsList.map(({type, name, rules, options}, index) => {
                const entry = inputComponentMap[type];

                if (!entry) return null;
                const props = entry.getProps(name, rules, options);
                const Component = entry.component;
                console.log("rules props", rules)
                return <Component key={name || index} label={name} name={name} rules={rules}
                                  options={options} {...props} />;
            })}
        </>
    );
};

export default InputsGenerator;
