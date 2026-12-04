import LuminanceSource from '../../../com/dcloud/zxing2/LuminanceSource';
import Class from '../../../java/lang/Class';
export default class InvertedLuminanceSource extends LuminanceSource {
    public static class: Class<InvertedLuminanceSource>;
    public constructor(param0: LuminanceSource);
    public crop(param0: number, param1: number, param2: number, param3: number): LuminanceSource;
    public rotateCounterClockwise(): LuminanceSource;
    public getRow(param0: number, param1: number[]): number[];
    public rotateCounterClockwise45(): LuminanceSource;
    public isRotateSupported(): boolean;
    public invert(): LuminanceSource;
    public getMatrix(): number[];
    public isCropSupported(): boolean;
}
