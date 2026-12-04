import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import LuminanceSource from '../../../../com/dcloud/zxing2/LuminanceSource';
import GlobalHistogramBinarizer from '../../../../com/dcloud/zxing2/common/GlobalHistogramBinarizer';
import Binarizer from '../../../../com/dcloud/zxing2/Binarizer';
import Class from '../../../../java/lang/Class';
export default class HybridBinarizer extends GlobalHistogramBinarizer {
    public static class: Class<HybridBinarizer>;
    public constructor(param0: LuminanceSource);
    public getBlackMatrix(): BitMatrix;
    public createBinarizer(param0: LuminanceSource): Binarizer;
}
