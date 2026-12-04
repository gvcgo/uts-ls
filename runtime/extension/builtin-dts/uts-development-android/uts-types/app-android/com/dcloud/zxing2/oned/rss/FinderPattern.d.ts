import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class FinderPattern {
    public static class: Class<FinderPattern>;
    public constructor(param0: number, param1: number[], param2: number, param3: number, param4: number);
    public getValue(): number;
    public equals(param0: Object): boolean;
    public getStartEnd(): number[];
    public getResultPoints(): ResultPoint[];
    public hashCode(): number;
}
