import Version from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../java/lang/Class';
import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
import ByteMatrix from '../../../../../com/dcloud/zxing2/qrcode/encoder/ByteMatrix';
export default class MatrixUtil {
    public static class: Class<MatrixUtil>;
    public static calculateBCHCode(param0: number, param1: number): number;
    public static makeTypeInfoBits(param0: ErrorCorrectionLevel, param1: number, param2: BitArray): void;
    public static maybeEmbedVersionInfo(param0: Version, param1: ByteMatrix): void;
    public static findMSBSet(param0: number): number;
    public static makeVersionInfoBits(param0: Version, param1: BitArray): void;
    public static embedBasicPatterns(param0: Version, param1: ByteMatrix): void;
    public static clearMatrix(param0: ByteMatrix): void;
    public static embedDataBits(param0: BitArray, param1: number, param2: ByteMatrix): void;
    public static buildMatrix(param0: BitArray, param1: ErrorCorrectionLevel, param2: Version, param3: number, param4: ByteMatrix): void;
    public static embedTypeInfo(param0: ErrorCorrectionLevel, param1: number, param2: ByteMatrix): void;
}
