import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class MathContext implements Serializable {
    public static class: Class<MathContext>;
    public static ROUND_HALF_UP: number;
    public static DEFAULT: MathContext;
    public static SCIENTIFIC: number;
    public static ROUND_HALF_EVEN: number;
    public static ROUND_DOWN: number;
    public static ROUND_FLOOR: number;
    public static ENGINEERING: number;
    public static ROUND_HALF_DOWN: number;
    public static ROUND_UP: number;
    public static ROUND_CEILING: number;
    public static PLAIN: number;
    public static ROUND_UNNECESSARY: number;
    public constructor(param0: number);
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: boolean, param3: number);
    public constructor(param0: number, param1: number, param2: boolean);
    public toString(): string;
    public getLostDigits(): boolean;
    public getDigits(): number;
    public getRoundingMode(): number;
    public getForm(): number;
}
