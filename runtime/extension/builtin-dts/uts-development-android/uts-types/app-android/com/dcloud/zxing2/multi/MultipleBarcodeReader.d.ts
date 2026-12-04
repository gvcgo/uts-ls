import Map from '../../../../java/util/Map';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default interface MultipleBarcodeReader {
    decodeMultiple(param0: BinaryBitmap, param1: Map<any, any>): Result[];
    decodeMultiple(param0: BinaryBitmap): Result[];
}
