import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import LuminanceSource from '../../../../com/dcloud/zxing2/LuminanceSource';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import Binarizer from '../../../../com/dcloud/zxing2/Binarizer';
import Class from '../../../../java/lang/Class';
export default class GlobalHistogramBinarizer extends Binarizer {
    public static class: Class<GlobalHistogramBinarizer>;
    public constructor(param0: LuminanceSource);
    public getBlackRow(param0: number, param1: BitArray): BitArray;
    public createBinarizer(param0: LuminanceSource): Binarizer;
    public getBlackMatrix(): BitMatrix;
}
