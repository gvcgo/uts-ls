import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import { RoundingMode } from '../../java/math/RoundingMode';
import Serializable from '../../java/io/Serializable';
export default class MathContext implements Serializable {
    public static class: Class<MathContext>;
    public static DECIMAL128: MathContext;
    public static DECIMAL32: MathContext;
    public static UNLIMITED: MathContext;
    public static DECIMAL64: MathContext;
    public constructor(param0: number);
    public constructor(param0: string);
    public constructor(param0: number, param1: RoundingMode);
    public getPrecision(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getRoundingMode(): RoundingMode;
    public hashCode(): number;
}
