import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../../java/lang/Class';
import 1 from '../../../../../com/dcloud/zxing2/qrcode/decoder/DataMask/1';
export default class DataMask {
    public static class: Class<DataMask>;
    public constructor(param0: any);
    public unmaskBitMatrix(param0: BitMatrix, param1: number): void;
    public isMasked(param0: number, param1: number): boolean;
    public static forReference(param0: number): DataMask;
}
