import Class from '../../../../../java/lang/Class';
import ByteMatrix from '../../../../../com/dcloud/zxing2/qrcode/encoder/ByteMatrix';
export default class MaskUtil {
    public static class: Class<MaskUtil>;
    public static getDataMaskBit(param0: number, param1: number, param2: number): boolean;
    public static applyMaskPenaltyRule4(param0: ByteMatrix): number;
    public static applyMaskPenaltyRule3(param0: ByteMatrix): number;
    public static applyMaskPenaltyRule2(param0: ByteMatrix): number;
    public static applyMaskPenaltyRule1(param0: ByteMatrix): number;
}
