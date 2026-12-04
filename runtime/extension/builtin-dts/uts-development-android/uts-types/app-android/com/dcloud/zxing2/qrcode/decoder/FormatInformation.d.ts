import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
export default class FormatInformation {
    public static class: Class<FormatInformation>;
    public getDataMask(): number;
    public equals(param0: Object): boolean;
    public getErrorCorrectionLevel(): ErrorCorrectionLevel;
    public hashCode(): number;
    public static decodeFormatInformation(param0: number, param1: number): FormatInformation;
    public static numBitsDiffering(param0: number, param1: number): number;
}
