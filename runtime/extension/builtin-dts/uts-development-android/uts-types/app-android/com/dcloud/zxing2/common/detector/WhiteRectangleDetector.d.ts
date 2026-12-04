import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class WhiteRectangleDetector {
    public static class: Class<WhiteRectangleDetector>;
    public constructor(param0: BitMatrix, param1: number, param2: number, param3: number);
    public constructor(param0: BitMatrix);
    public detect(): ResultPoint[];
}
