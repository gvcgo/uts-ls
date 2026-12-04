import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import PerspectiveTransform from '../../../../com/dcloud/zxing2/common/PerspectiveTransform';
import Class from '../../../../java/lang/Class';
export default class GridSampler {
    public static class: Class<GridSampler>;
    public constructor();
    public sampleGrid(param0: BitMatrix, param1: number, param2: number, param3: PerspectiveTransform): BitMatrix;
    public sampleGrid(param0: BitMatrix, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number, param9: number, param10: number, param11: number, param12: number, param13: number, param14: number, param15: number, param16: number, param17: number, param18: number): BitMatrix;
    public static setGridSampler(param0: GridSampler): void;
    protected static checkAndNudgePoints(param0: BitMatrix, param1: number[]): void;
    public static getInstance(): GridSampler;
}
