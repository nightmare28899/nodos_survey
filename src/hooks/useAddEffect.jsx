import {useEffect} from "react";
import useInputDataStore from "@/store/useInputDataStore";

const useAddEffect = (addNode) => {
    const {showPreviewNode} = useInputDataStore();

    useEffect(() => {
        if (showPreviewNode && showPreviewNode !== "") {
            addNode(showPreviewNode);
        }
    }, [showPreviewNode]);
}

export default useAddEffect;
