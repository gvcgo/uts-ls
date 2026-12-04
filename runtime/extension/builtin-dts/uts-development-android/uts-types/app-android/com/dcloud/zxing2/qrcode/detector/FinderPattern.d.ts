import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class FinderPattern extends ResultPoint {
    public static class: Class<FinderPattern>;
    public constructor(param0: number, param1: number, param2: number);
    public aboutEquals(param0: number, param1: number, param2: number): boolean;
    public combineEstimate(param0: number, param1: number, param2: number): FinderPattern;
    public getCount(): number;
    public getEstimatedModuleSize(): number;
}
