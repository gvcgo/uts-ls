import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Class from '../../../../java/lang/Class';
import UPCEANReader from '../../../../com/dcloud/zxing2/oned/UPCEANReader';
export default class UPCEReader extends UPCEANReader {
    public static class: Class<UPCEReader>;
    public static CHECK_DIGIT_ENCODINGS: number[];
    public constructor();
    protected checkChecksum(param0: string): boolean;
    protected decodeEnd(param0: BitArray, param1: number): number[];
    protected decodeMiddle(param0: BitArray, param1: number[], param2: StringBuilder): number;
    public getBarcodeFormat(): BarcodeFormat;
    public static convertUPCEtoUPCA(param0: string): string;
}
