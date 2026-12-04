import List from '../../../../java/util/List';
import MultipleBarcodeReader from '../../../../com/dcloud/zxing2/multi/MultipleBarcodeReader';
import Map from '../../../../java/util/Map';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import Reader from '../../../../com/dcloud/zxing2/Reader';
export default class GenericMultipleBarcodeReader implements MultipleBarcodeReader {
    public static class: Class<GenericMultipleBarcodeReader>;
    public constructor(param0: Reader);
    public decodeMultiple(param0: BinaryBitmap, param1: Map<any, any>): Result[];
    public decodeMultiple(param0: BinaryBitmap): Result[];
}
