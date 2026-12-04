import Map from '../../../../java/util/Map';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import Reader from '../../../../com/dcloud/zxing2/Reader';
export default class AztecReader implements Reader {
    public static class: Class<AztecReader>;
    public constructor();
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public reset(): void;
    public decode(param0: BinaryBitmap): Result;
}
