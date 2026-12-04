import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
import Matrix from '../../android/graphics/Matrix';
export default class Camera {
    public static class: Class<Camera>;
    public constructor();
    public rotateZ(param0: number): void;
    public getLocationX(): number;
    public restore(): void;
    public translate(param0: number, param1: number, param2: number): void;
    public save(): void;
    public getLocationZ(): number;
    public rotateX(param0: number): void;
    public dotWithNormal(param0: number, param1: number, param2: number): number;
    public setLocation(param0: number, param1: number, param2: number): void;
    protected finalize(): void;
    public getLocationY(): number;
    public getMatrix(param0: Matrix): void;
    public rotateY(param0: number): void;
    public rotate(param0: number, param1: number, param2: number): void;
    public applyToCanvas(param0: Canvas): void;
}
