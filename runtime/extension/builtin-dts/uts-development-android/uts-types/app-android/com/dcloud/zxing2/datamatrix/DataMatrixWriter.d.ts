import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Writer from '../../../../com/dcloud/zxing2/Writer';
import Map from '../../../../java/util/Map';
import DefaultPlacement from '../../../../com/dcloud/zxing2/datamatrix/encoder/DefaultPlacement';
import Class from '../../../../java/lang/Class';
import SymbolInfo from '../../../../com/dcloud/zxing2/datamatrix/encoder/SymbolInfo';
import ByteMatrix from '../../../../com/dcloud/zxing2/qrcode/encoder/ByteMatrix';
export default class DataMatrixWriter implements Writer {
    public static class: Class<DataMatrixWriter>;
    public constructor();
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
}
