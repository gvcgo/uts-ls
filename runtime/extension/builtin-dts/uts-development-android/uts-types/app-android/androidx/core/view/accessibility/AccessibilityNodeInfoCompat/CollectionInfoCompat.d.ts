import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class CollectionInfoCompat {
    public static class: Class<CollectionInfoCompat>;
    public mInfo: Object;
    public static SELECTION_MODE_NONE: number;
    public static SELECTION_MODE_MULTIPLE: number;
    public static SELECTION_MODE_SINGLE: number;
    public constructor(param0: Object);
    public isHierarchical(): boolean;
    public getColumnCount(): number;
    public getRowCount(): number;
    public getSelectionMode(): number;
    public static obtain(param0: number, param1: number, param2: boolean, param3: number): CollectionInfoCompat;
    public static obtain(param0: number, param1: number, param2: boolean): CollectionInfoCompat;
}
