import Class from '../../../java/lang/Class';
export default class LuminanceSource {
    public static class: Class<LuminanceSource>;
    protected constructor(param0: number, param1: number);
    public toString(): string;
    public getWidth(): number;
    public crop(param0: number, param1: number, param2: number, param3: number): LuminanceSource;
    public getRow(param0: number, param1: number[]): number[];
    public isRotateSupported(): boolean;
    public getMatrix(): number[];
    public isCropSupported(): boolean;
    public rotateCounterClockwise(): LuminanceSource;
    public rotateCounterClockwise45(): LuminanceSource;
    public getHeight(): number;
    public invert(): LuminanceSource;
}
