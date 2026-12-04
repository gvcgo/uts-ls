import List from '../../../../../java/util/List';
import MultipleBarcodeReader from '../../../../../com/dcloud/zxing2/multi/MultipleBarcodeReader';
import QRCodeReader from '../../../../../com/dcloud/zxing2/qrcode/QRCodeReader';
import Map from '../../../../../java/util/Map';
import BinaryBitmap from '../../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class QRCodeMultiReader extends QRCodeReader implements MultipleBarcodeReader {
    public static class: Class<QRCodeMultiReader>;
    public constructor();
    public decodeMultiple(param0: BinaryBitmap, param1: Map<any, any>): Result[];
    public decodeMultiple(param0: BinaryBitmap): Result[];
}
