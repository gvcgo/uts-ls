import Decoder from '../../../../com/dcloud/zxing2/qrcode/decoder/Decoder';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import ResultPoint from '../../../../com/dcloud/zxing2/ResultPoint';
import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import Handler from '../../../../android/os/Handler';
import Map from '../../../../java/util/Map';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import Reader from '../../../../com/dcloud/zxing2/Reader';
export default class QRCodeReader implements Reader {
    public static class: Class<QRCodeReader>;
    public constructor();
    protected getDecoder(): Decoder;
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public reset(): void;
    public updateHandler(param0: Handler): void;
    public decode(param0: BinaryBitmap): Result;
}
