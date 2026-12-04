import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Map from '../../../../java/util/Map';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Class from '../../../../java/lang/Class';
import UPCEANReader from '../../../../com/dcloud/zxing2/oned/UPCEANReader';
export default class UPCAReader extends UPCEANReader {
    public static class: Class<UPCAReader>;
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public decodeRow(param0: number, param1: BitArray, param2: number[], param3: Map<any, any>): Result;
    protected decodeMiddle(param0: BitArray, param1: number[], param2: StringBuilder): number;
    public decode(param0: BinaryBitmap): Result;
    public getBarcodeFormat(): BarcodeFormat;
}
