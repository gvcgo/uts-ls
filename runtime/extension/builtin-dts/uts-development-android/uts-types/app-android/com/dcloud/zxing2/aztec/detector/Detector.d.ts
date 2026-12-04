import Point from '../../../../../com/dcloud/zxing2/aztec/detector/Detector/Point';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../../java/lang/Class';
import AztecDetectorResult from '../../../../../com/dcloud/zxing2/aztec/AztecDetectorResult';
export default class Detector {
    public static class: Class<Detector>;
    public constructor(param0: BitMatrix);
    public detect(): AztecDetectorResult;
    public detect(param0: boolean): AztecDetectorResult;
}
