import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class BoundingBox {
    public static class: Class<BoundingBox>;
    public constructor(param0: BoundingBox);
    public constructor(param0: BitMatrix, param1: ResultPoint, param2: ResultPoint, param3: ResultPoint, param4: ResultPoint);
    public getMinY(): number;
    public getTopRight(): ResultPoint;
    public getMaxX(): number;
    public addMissingRows(param0: number, param1: number, param2: boolean): BoundingBox;
    public getBottomLeft(): ResultPoint;
    public getMaxY(): number;
    public getBottomRight(): ResultPoint;
    public getTopLeft(): ResultPoint;
    public getMinX(): number;
    public static merge(param0: BoundingBox, param1: BoundingBox): BoundingBox;
}
