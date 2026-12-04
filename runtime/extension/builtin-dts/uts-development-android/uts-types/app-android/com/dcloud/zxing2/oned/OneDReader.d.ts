import Map from '../../../../java/util/Map';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import Reader from '../../../../com/dcloud/zxing2/Reader';
export default class OneDReader implements Reader {
    public static class: Class<OneDReader>;
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public reset(): void;
    public decode(param0: BinaryBitmap): Result;
    protected static recordPatternInReverse(param0: BitArray, param1: number, param2: number[]): void;
    protected static patternMatchVariance(param0: number[], param1: number[], param2: number): number;
    protected static recordPattern(param0: BitArray, param1: number, param2: number[]): void;
}
