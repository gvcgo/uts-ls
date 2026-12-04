import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import DetectorResult from '../../../../../com/dcloud/zxing2/common/DetectorResult';
import WhiteRectangleDetector from '../../../../../com/dcloud/zxing2/common/detector/WhiteRectangleDetector';
import ResultPointsAndTransitions from '../../../../../com/dcloud/zxing2/datamatrix/detector/Detector/ResultPointsAndTransitions';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class Detector {
    public static class: Class<Detector>;
    public constructor(param0: BitMatrix);
    public detect(): DetectorResult;
}
