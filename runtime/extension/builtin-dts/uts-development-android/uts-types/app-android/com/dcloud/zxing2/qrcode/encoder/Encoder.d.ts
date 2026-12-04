import CharSequence from '../../../../../java/lang/CharSequence';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import QRCode from '../../../../../com/dcloud/zxing2/qrcode/encoder/QRCode';
import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
import { CharacterSetECI } from '../../../../../com/dcloud/zxing2/common/CharacterSetECI';
import ByteMatrix from '../../../../../com/dcloud/zxing2/qrcode/encoder/ByteMatrix';
import Version from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import { Mode } from '../../../../../com/dcloud/zxing2/qrcode/decoder/Mode';
export default class Encoder {
    public static class: Class<Encoder>;
    public static DEFAULT_BYTE_MODE_ENCODING: string;
    public static getAlphanumericCode(param0: number): number;
    public static getNumDataBytesAndNumECBytesForBlockID(param0: number, param1: number, param2: number, param3: number, param4: number[], param5: number[]): void;
    public static appendModeInfo(param0: Mode, param1: BitArray): void;
    public static appendLengthInfo(param0: number, param1: Version, param2: Mode, param3: BitArray): void;
    public static appendBytes(param0: string, param1: Mode, param2: BitArray, param3: string): void;
    public static generateECBytes(param0: number[], param1: number): number[];
    public static interleaveWithECBytes(param0: BitArray, param1: number, param2: number, param3: number): BitArray;
    public static chooseMode(param0: string): Mode;
    public static appendKanjiBytes(param0: string, param1: BitArray): void;
    public static appendAlphanumericBytes(param0: CharSequence, param1: BitArray): void;
    public static appendNumericBytes(param0: CharSequence, param1: BitArray): void;
    public static encode(param0: string, param1: ErrorCorrectionLevel): QRCode;
    public static encode(param0: string, param1: ErrorCorrectionLevel, param2: Map<any, any>): QRCode;
    public static append8BitBytes(param0: string, param1: BitArray, param2: string): void;
    public static terminateBits(param0: number, param1: BitArray): void;
}
