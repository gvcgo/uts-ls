import AlignmentPattern from '../../../../../com/dcloud/zxing2/qrcode/detector/AlignmentPattern';
import ResultPointCallback from '../../../../../com/dcloud/zxing2/ResultPointCallback';
import FinderPatternInfo from '../../../../../com/dcloud/zxing2/qrcode/detector/FinderPatternInfo';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import DetectorResult from '../../../../../com/dcloud/zxing2/common/DetectorResult';
import PerspectiveTransform from '../../../../../com/dcloud/zxing2/common/PerspectiveTransform';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
export default class Detector {
    public static class: Class<Detector>;
    public constructor(param0: BitMatrix);
    protected getImage(): BitMatrix;
    public detect(): DetectorResult;
    protected calculateModuleSize(param0: ResultPoint, param1: ResultPoint, param2: ResultPoint): number;
    protected findAlignmentInRegion(param0: number, param1: number, param2: number, param3: number): AlignmentPattern;
    protected getResultPointCallback(): ResultPointCallback;
    protected processFinderPatternInfo(param0: FinderPatternInfo): DetectorResult;
    public detect(param0: Map<any, any>): DetectorResult;
}
