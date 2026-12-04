import Path from '../../android/graphics/Path';
import Class from '../../java/lang/Class';
import Matrix from '../../android/graphics/Matrix';
export default class PathMeasure {
    public static class: Class<PathMeasure>;
    public static TANGENT_MATRIX_FLAG: number;
    public static POSITION_MATRIX_FLAG: number;
    public constructor();
    public constructor(param0: Path, param1: boolean);
    public getPosTan(param0: number, param1: number[], param2: number[]): boolean;
    public getSegment(param0: number, param1: number, param2: Path, param3: boolean): boolean;
    public getLength(): number;
    protected finalize(): void;
    public nextContour(): boolean;
    public setPath(param0: Path, param1: boolean): void;
    public isClosed(): boolean;
    public getMatrix(param0: number, param1: Matrix, param2: number): boolean;
}
