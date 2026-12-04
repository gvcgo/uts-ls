import Class from '../../java/lang/Class';
export default class Matrix4f {
    public static class: Class<Matrix4f>;
    public constructor(param0: number[]);
    public constructor();
    public getArray(): number[];
    public loadPerspective(param0: number, param1: number, param2: number, param3: number): void;
    public translate(param0: number, param1: number, param2: number): void;
    public loadIdentity(): void;
    public transpose(): void;
    public loadFrustum(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number): void;
    public loadTranslate(param0: number, param1: number, param2: number): void;
    public loadOrtho(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number): void;
    public multiply(param0: Matrix4f): void;
    public loadMultiply(param0: Matrix4f, param1: Matrix4f): void;
    public load(param0: Matrix4f): void;
    public set(param0: number, param1: number, param2: number): void;
    public scale(param0: number, param1: number, param2: number): void;
    public inverseTranspose(): boolean;
    public loadProjectionNormalized(param0: number, param1: number): void;
    public loadScale(param0: number, param1: number, param2: number): void;
    public loadOrthoWindow(param0: number, param1: number): void;
    public inverse(): boolean;
    public loadRotate(param0: number, param1: number, param2: number, param3: number): void;
    public get(param0: number, param1: number): number;
    public rotate(param0: number, param1: number, param2: number, param3: number): void;
}
