import Class from '../../../../java/lang/Class';
export default class CollectionItemInfo {
    public static class: Class<CollectionItemInfo>;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: boolean);
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: boolean, param5: boolean);
    public getRowIndex(): number;
    public getRowSpan(): number;
    public getColumnSpan(): number;
    public getColumnIndex(): number;
    public isSelected(): boolean;
    public isHeading(): boolean;
    public static obtain(param0: number, param1: number, param2: number, param3: number, param4: boolean, param5: boolean): CollectionItemInfo;
    public static obtain(param0: number, param1: number, param2: number, param3: number, param4: boolean): CollectionItemInfo;
}
