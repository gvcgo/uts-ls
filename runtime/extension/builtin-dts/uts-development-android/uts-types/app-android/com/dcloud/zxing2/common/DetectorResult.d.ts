import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../java/lang/Class';
import ResultPoint from '../../../../com/dcloud/zxing2/ResultPoint';
export default class DetectorResult {
    public static class: Class<DetectorResult>;
    public moduleSize: number;
    public constructor(param0: BitMatrix, param1: ResultPoint[]);
    public getBits(): BitMatrix;
    public getPoints(): ResultPoint[];
}
