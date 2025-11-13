import {
    CustomInput,
    CustomSelect,
    CustomDatePicker,
    CustomTimePicker,
    CustomUpload,
    CustomPasswordInput,
    CustomCheckbox
} from "@/components/inputs";

export const inputComponentMap = {
    string: {
        component: CustomInput,
        getProps: (name, rules) => ({
            name,
            placeholder: `Ingrese ${name}`,
            rules
        }),
    },
    password: {
        component: CustomPasswordInput,
        getProps: (name, rules) => ({
            name,
            placeholder: `Ingrese ${name}`,
            rules,
        }),
    },
    number: {
        component: CustomInput,
        getProps: (name, rules) => ({
            name,
            placeholder: `Ingrese ${name}`,
            rules,
        }),
    },
    select: {
        component: CustomSelect,
        getProps: (name, rules, options) => ({
            name,
            options: Array.isArray(options) ? options : [],
            placeholder: `Seleccione ${name}`,
            style: {width: "100%"},
            rules,
        }),
    },
    date: {
        component: CustomDatePicker,
        getProps: (name, rules) => ({
            name,
            placeholder: `Seleccione ${name}`,
            style: {width: "100%"},
            rules,
        })
    },
    time: {
        component: CustomTimePicker,
        getProps: (name, rules) => ({
            name,
            placeholder: `Seleccione ${name}`,
            style: {width: "100%"},
            rules,
        })
    },
    file: {
        component: CustomUpload,
        getProps: (name, rules) => ({
            name,
            placeholder: `Cargar Archivo...`,
            style: {width: "100%"},
            rules,
        })
    },
    checkbox: {
        component: CustomCheckbox,
        getProps: (name, rules) => ({
            name,
            style: {width: "100%"},
            rules,
        })
    }
};
