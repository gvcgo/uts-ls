import FinderPattern from '../../../../../com/dcloud/zxing2/qrcode/detector/FinderPattern';
import Class from '../../../../../java/lang/Class';
export default class FinderPatternInfo {
    public static class: Class<FinderPatternInfo>;
    public constructor(param0: FinderPattern[]);
    public getTopLeft(): FinderPattern;
    public getTopRight(): FinderPattern;
    public getBottomLeft(): FinderPattern;
}
