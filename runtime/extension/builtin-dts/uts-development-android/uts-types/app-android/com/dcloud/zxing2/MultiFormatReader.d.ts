import Handler from '../../../android/os/Handler';
import Map from '../../../java/util/Map';
import BinaryBitmap from '../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../com/dcloud/zxing2/Result';
import Class from '../../../java/lang/Class';
import Reader from '../../../com/dcloud/zxing2/Reader';
export default class MultiFormatReader implements Reader {
    public static class: Class<MultiFormatReader>;
    public constructor(param0: Handler);
    public setHints(param0: Map<any, any>): void;
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public decodeWithState(param0: BinaryBitmap): Result;
    public reset(): void;
    public decode(param0: BinaryBitmap): Result;
}
