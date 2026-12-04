import OneDReader from '../../../../com/dcloud/zxing2/oned/OneDReader';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import CharSequence from '../../../../java/lang/CharSequence';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import EANManufacturerOrgSupport from '../../../../com/dcloud/zxing2/oned/EANManufacturerOrgSupport';
import UPCEANExtensionSupport from '../../../../com/dcloud/zxing2/oned/UPCEANExtensionSupport';
import Map from '../../../../java/util/Map';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default class UPCEANReader extends OneDReader {
    public static class: Class<UPCEANReader>;
    public static L_AND_G_PATTERNS: number[][];
    public static END_PATTERN: number[];
    public static START_END_PATTERN: number[];
    public static L_PATTERNS: number[][];
    public static MIDDLE_PATTERN: number[];
    protected constructor();
    public getBarcodeFormat(): BarcodeFormat;
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public checkChecksum(param0: string): boolean;
    public decodeEnd(param0: BitArray, param1: number): number[];
    public decodeRow(param0: number, param1: BitArray, param2: number[], param3: Map<any, any>): Result;
    protected decodeMiddle(param0: BitArray, param1: number[], param2: StringBuilder): number;
    public static decodeDigit(param0: BitArray, param1: number[], param2: number, param3: number[][]): number;
    public static findStartGuardPattern(param0: BitArray): number[];
    public static findGuardPattern(param0: BitArray, param1: number, param2: boolean, param3: number[]): number[];
    public static checkStandardUPCEANChecksum(param0: CharSequence): boolean;
}
