import Class from '../../../../java/lang/Class';
export default class RangeInfo {
    public static class: Class<RangeInfo>;
    public static RANGE_TYPE_PERCENT: number;
    public static RANGE_TYPE_INT: number;
    public static RANGE_TYPE_FLOAT: number;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getMin(): number;
    public getCurrent(): number;
    public getType(): number;
    public getMax(): number;
    public static obtain(param0: number, param1: number, param2: number, param3: number): RangeInfo;
}
