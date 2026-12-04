import Class from '../../../java/lang/Class';
export default class PointerCoords {
    public static class: Class<PointerCoords>;
    public orientation: number;
    public toolMinor: number;
    public size: number;
    public toolMajor: number;
    public touchMajor: number;
    public x: number;
    public y: number;
    public touchMinor: number;
    public pressure: number;
    public constructor();
    public constructor(param0: PointerCoords);
    public getAxisValue(param0: number): number;
    public setAxisValue(param0: number, param1: number): void;
    public clear(): void;
    public copyFrom(param0: PointerCoords): void;
}
