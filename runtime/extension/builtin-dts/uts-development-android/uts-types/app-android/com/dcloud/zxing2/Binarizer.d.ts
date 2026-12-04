import BitMatrix from '../../../com/dcloud/zxing2/common/BitMatrix';
import LuminanceSource from '../../../com/dcloud/zxing2/LuminanceSource';
import BitArray from '../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../java/lang/Class';
export default class Binarizer {
    public static class: Class<Binarizer>;
    protected constructor(param0: LuminanceSource);
    public getWidth(): number;
    public getBlackRow(param0: number, param1: BitArray): BitArray;
    public createBinarizer(param0: LuminanceSource): Binarizer;
    public getLuminanceSource(): LuminanceSource;
    public getHeight(): number;
    public getBlackMatrix(): BitMatrix;
}
