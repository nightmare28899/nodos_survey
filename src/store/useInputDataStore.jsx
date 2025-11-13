import {create} from "zustand";

const useInputDataStore = create((set) => ({
    fieldsData: null,
    setFieldsData: (newData) => set({fieldsData: newData}),
    showPreviewNode: "",
    setShowPreviewNode: (value) => set({showPreviewNode: value}),
}));

export default useInputDataStore;
