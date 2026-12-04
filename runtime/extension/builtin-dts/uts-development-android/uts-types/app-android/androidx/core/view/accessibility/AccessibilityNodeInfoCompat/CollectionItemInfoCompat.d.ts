import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class CollectionItemInfoCompat {
    public static class: Class<CollectionItemInfoCompat>;
    public mInfo: Object;
    public constructor(param0: Object);
    public getRowIndex(): number;
    public getRowSpan(): number;
    public getColumnSpan(): number;
    public getColumnIndex(): number;
    public isSelected(): boolean;
    public isHeading(): boolean;
    public static obtain(param0: number, param1: number, param2: number, param3: number, param4: boolean, param5: boolean): CollectionItemInfoCompat;
    public static obtain(param0: number, param1: number, param2: number, param3: number, param4: boolean): CollectionItemInfoCompat;
}
