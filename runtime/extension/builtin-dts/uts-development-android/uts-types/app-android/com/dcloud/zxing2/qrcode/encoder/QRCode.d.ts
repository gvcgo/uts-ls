import Version from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version';
import Class from '../../../../../java/lang/Class';
import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
import { Mode } from '../../../../../com/dcloud/zxing2/qrcode/decoder/Mode';
import ByteMatrix from '../../../../../com/dcloud/zxing2/qrcode/encoder/ByteMatrix';
export default class QRCode {
    public static class: Class<QRCode>;
    public static NUM_MASK_PATTERNS: number;
    public constructor();
    public toString(): string;
    public getMaskPattern(): number;
    public setECLevel(param0: ErrorCorrectionLevel): void;
    public getMatrix(): ByteMatrix;
    public getECLevel(): ErrorCorrectionLevel;
    public setMaskPattern(param0: number): void;
    public setMatrix(param0: ByteMatrix): void;
    public getMode(): Mode;
    public getVersion(): Version;
    public setMode(param0: Mode): void;
    public setVersion(param0: Version): void;
    public static isValidMaskPattern(param0: number): boolean;
}
