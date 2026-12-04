import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class RggbChannelVector {
    public static class: Class<RggbChannelVector>;
    public static BLUE: number;
    public static COUNT: number;
    public static RED: number;
    public static GREEN_EVEN: number;
    public static GREEN_ODD: number;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getGreenEven(): number;
    public getComponent(param0: number): number;
    public copyTo(param0: number[], param1: number): void;
    public getRed(): number;
    public getBlue(): number;
    public getGreenOdd(): number;
    public hashCode(): number;
}
