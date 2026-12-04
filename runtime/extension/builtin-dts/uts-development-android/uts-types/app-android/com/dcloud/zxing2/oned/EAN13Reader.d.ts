import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Class from '../../../../java/lang/Class';
import UPCEANReader from '../../../../com/dcloud/zxing2/oned/UPCEANReader';
export default class EAN13Reader extends UPCEANReader {
    public static class: Class<EAN13Reader>;
    public static FIRST_DIGIT_ENCODINGS: number[];
    public constructor();
    protected decodeMiddle(param0: BitArray, param1: number[], param2: StringBuilder): number;
    public getBarcodeFormat(): BarcodeFormat;
}
