import Class from '../../../../java/lang/Class';
export default class CollectionInfo {
    public static class: Class<CollectionInfo>;
    public static SELECTION_MODE_NONE: number;
    public static SELECTION_MODE_MULTIPLE: number;
    public static SELECTION_MODE_SINGLE: number;
    public constructor(param0: number, param1: number, param2: boolean);
    public constructor(param0: number, param1: number, param2: boolean, param3: number);
    public isHierarchical(): boolean;
    public getColumnCount(): number;
    public getRowCount(): number;
    public getSelectionMode(): number;
    public static obtain(param0: number, param1: number, param2: boolean): CollectionInfo;
    public static obtain(param0: number, param1: number, param2: boolean, param3: number): CollectionInfo;
}
