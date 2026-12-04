import MultipleBarcodeReader from '../../../../com/dcloud/zxing2/multi/MultipleBarcodeReader';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import ResultPoint from '../../../../com/dcloud/zxing2/ResultPoint';
import Map from '../../../../java/util/Map';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import Reader from '../../../../com/dcloud/zxing2/Reader';
export default class PDF417Reader implements Reader, MultipleBarcodeReader {
    public static class: Class<PDF417Reader>;
    public constructor();
    public decodeMultiple(param0: BinaryBitmap, param1: Map<any, any>): Result[];
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public decodeMultiple(param0: BinaryBitmap): Result[];
    public reset(): void;
    public decode(param0: BinaryBitmap): Result;
}
