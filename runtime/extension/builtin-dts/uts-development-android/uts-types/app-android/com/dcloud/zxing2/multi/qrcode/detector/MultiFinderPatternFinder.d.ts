import BitMatrix from '../../../../../../com/dcloud/zxing2/common/BitMatrix';
import FinderPatternFinder from '../../../../../../com/dcloud/zxing2/qrcode/detector/FinderPatternFinder';
import Map from '../../../../../../java/util/Map';
import ResultPointCallback from '../../../../../../com/dcloud/zxing2/ResultPointCallback';
import FinderPatternInfo from '../../../../../../com/dcloud/zxing2/qrcode/detector/FinderPatternInfo';
import Class from '../../../../../../java/lang/Class';
export default class MultiFinderPatternFinder extends FinderPatternFinder {
    public static class: Class<MultiFinderPatternFinder>;
    public constructor(param0: BitMatrix);
    public constructor(param0: BitMatrix, param1: ResultPointCallback);
    public findMulti(param0: Map<any, any>): FinderPatternInfo[];
}
