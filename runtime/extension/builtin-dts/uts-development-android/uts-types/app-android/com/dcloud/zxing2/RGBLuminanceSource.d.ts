import LuminanceSource from '../../../com/dcloud/zxing2/LuminanceSource';
import Class from '../../../java/lang/Class';
export default class RGBLuminanceSource extends LuminanceSource {
    public static class: Class<RGBLuminanceSource>;
    public constructor(param0: number, param1: number, param2: number[]);
    public crop(param0: number, param1: number, param2: number, param3: number): LuminanceSource;
    public getRow(param0: number, param1: number[]): number[];
    public getMatrix(): number[];
    public isCropSupported(): boolean;
}
