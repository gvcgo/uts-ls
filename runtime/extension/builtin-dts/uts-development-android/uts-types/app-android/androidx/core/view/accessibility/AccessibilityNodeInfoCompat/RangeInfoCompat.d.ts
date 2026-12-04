import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class RangeInfoCompat {
    public static class: Class<RangeInfoCompat>;
    public mInfo: Object;
    public static RANGE_TYPE_PERCENT: number;
    public static RANGE_TYPE_INT: number;
    public static RANGE_TYPE_FLOAT: number;
    public constructor(param0: Object);
    public getMin(): number;
    public getCurrent(): number;
    public getMax(): number;
    public getType(): number;
    public static obtain(param0: number, param1: number, param2: number, param3: number): RangeInfoCompat;
}
