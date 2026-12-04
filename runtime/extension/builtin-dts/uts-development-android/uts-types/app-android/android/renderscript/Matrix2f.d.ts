import Class from '../../java/lang/Class';
export default class Matrix2f {
    public static class: Class<Matrix2f>;
    public constructor(param0: number[]);
    public constructor();
    public rotate(param0: number): void;
    public getArray(): number[];
    public loadIdentity(): void;
    public transpose(): void;
    public multiply(param0: Matrix2f): void;
    public set(param0: number, param1: number, param2: number): void;
    public load(param0: Matrix2f): void;
    public scale(param0: number, param1: number): void;
    public loadMultiply(param0: Matrix2f, param1: Matrix2f): void;
    public loadRotate(param0: number): void;
    public get(param0: number, param1: number): number;
    public loadScale(param0: number, param1: number): void;
}
