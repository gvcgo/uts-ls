import ResultPointCallback from '../../../../../com/dcloud/zxing2/ResultPointCallback';
import FinderPatternInfo from '../../../../../com/dcloud/zxing2/qrcode/detector/FinderPatternInfo';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import List from '../../../../../java/util/List';
import FinderPattern from '../../../../../com/dcloud/zxing2/qrcode/detector/FinderPattern';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
export default class FinderPatternFinder {
    public static class: Class<FinderPatternFinder>;
    protected static MAX_MODULES: number;
    protected static MIN_SKIP: number;
    public constructor(param0: BitMatrix, param1: ResultPointCallback);
    public constructor(param0: BitMatrix);
    public find(param0: Map<any, any>): FinderPatternInfo;
    protected getImage(): BitMatrix;
    protected handlePossibleCenter(param0: number[], param1: number, param2: number, param3: boolean): boolean;
    protected getPossibleCenters(): List<any>;
    protected static foundPatternCross(param0: number[]): boolean;
}
