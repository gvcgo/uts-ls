import Class from '../../java/lang/Class';
export default class Matrix3f {
    public static class: Class<Matrix3f>;
    public constructor(param0: number[]);
    public constructor();
    public loadMultiply(param0: Matrix3f, param1: Matrix3f): void;
    public rotate(param0: number): void;
    public getArray(): number[];
    public load(param0: Matrix3f): void;
    public loadIdentity(): void;
    public transpose(): void;
    public loadTranslate(param0: number, param1: number): void;
    public set(param0: number, param1: number, param2: number): void;
    public scale(param0: number, param1: number, param2: number): void;
    public scale(param0: number, param1: number): void;
    public loadScale(param0: number, param1: number, param2: number): void;
    public multiply(param0: Matrix3f): void;
    public translate(param0: number, param1: number): void;
    public loadRotate(param0: number, param1: number, param2: number, param3: number): void;
    public loadRotate(param0: number): void;
    public get(param0: number, param1: number): number;
    public loadScale(param0: number, param1: number): void;
    public rotate(param0: number, param1: number, param2: number, param3: number): void;
}
