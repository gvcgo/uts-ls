import Class from '../../../../java/lang/Class';
export default class PerspectiveTransform {
    public static class: Class<PerspectiveTransform>;
    public buildAdjoint(): PerspectiveTransform;
    public times(param0: PerspectiveTransform): PerspectiveTransform;
    public transformPoints(param0: number[]): void;
    public transformPoints(param0: number[], param1: number[]): void;
    public static quadrilateralToQuadrilateral(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number, param9: number, param10: number, param11: number, param12: number, param13: number, param14: number, param15: number): PerspectiveTransform;
    public static squareToQuadrilateral(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number): PerspectiveTransform;
    public static quadrilateralToSquare(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number): PerspectiveTransform;
}
