import Map from '../../../../java/util/Map';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import ResultPoint from '../../../../com/dcloud/zxing2/ResultPoint';
import Reader from '../../../../com/dcloud/zxing2/Reader';
export default class ByQuadrantReader implements Reader {
    public static class: Class<ByQuadrantReader>;
    public constructor(param0: Reader);
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public reset(): void;
    public decode(param0: BinaryBitmap): Result;
}
