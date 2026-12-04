import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
import ECBlocks from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version/ECBlocks';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../../java/lang/Class';
import ECB from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version/ECB';
export default class Version {
    public static class: Class<Version>;
    static ECB: typeof ECB;
    static ECBlocks: typeof ECBlocks;
    public toString(): string;
    public getDimensionForVersion(): number;
    public getVersionNumber(): number;
    public getAlignmentPatternCenters(): number[];
    public getECBlocksForLevel(param0: ErrorCorrectionLevel): ECBlocks;
    public getTotalCodewords(): number;
    public buildFunctionPattern(): BitMatrix;
    public static getVersionForNumber(param0: number): Version;
    public static getProvisionalVersionForDimension(param0: number): Version;
    public static decodeVersionInformation(param0: number): Version;
}
