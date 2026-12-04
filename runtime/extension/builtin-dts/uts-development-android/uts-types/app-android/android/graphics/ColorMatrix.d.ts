import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ColorMatrix {
    public static class: Class<ColorMatrix>;
    public constructor(param0: number[]);
    public constructor(param0: ColorMatrix);
    public constructor();
    public getArray(): number[];
    public setRGB2YUV(): void;
    public equals(param0: Object): boolean;
    public setSaturation(param0: number): void;
    public postConcat(param0: ColorMatrix): void;
    public set(param0: ColorMatrix): void;
    public setRotate(param0: number, param1: number): void;
    public setScale(param0: number, param1: number, param2: number, param3: number): void;
    public setYUV2RGB(): void;
    public reset(): void;
    public set(param0: number[]): void;
    public setConcat(param0: ColorMatrix, param1: ColorMatrix): void;
    public preConcat(param0: ColorMatrix): void;
}
