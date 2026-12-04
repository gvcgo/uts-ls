import Class from '../../../java/lang/Class';
import Matrix from '../../../android/graphics/Matrix';
export default class Transformation {
    public static class: Class<Transformation>;
    protected mAlpha: number;
    protected mTransformationType: number;
    protected mMatrix: Matrix;
    public static TYPE_BOTH: number;
    public static TYPE_MATRIX: number;
    public static TYPE_ALPHA: number;
    public static TYPE_IDENTITY: number;
    public constructor();
    public toString(): string;
    public toShortString(): string;
    public getTransformationType(): number;
    public getMatrix(): Matrix;
    public setAlpha(param0: number): void;
    public compose(param0: Transformation): void;
    public set(param0: Transformation): void;
    public getAlpha(): number;
    public clear(): void;
    public setTransformationType(param0: number): void;
}
