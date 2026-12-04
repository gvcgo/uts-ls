import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CellSignalStrength {
    public static class: Class<CellSignalStrength>;
    public static SIGNAL_STRENGTH_NONE_OR_UNKNOWN: number;
    public static SIGNAL_STRENGTH_MODERATE: number;
    public static SIGNAL_STRENGTH_GREAT: number;
    public static SIGNAL_STRENGTH_GOOD: number;
    public static SIGNAL_STRENGTH_POOR: number;
    public constructor();
    public equals(param0: Object): boolean;
    public getAsuLevel(): number;
    public getDbm(): number;
    public getLevel(): number;
    public hashCode(): number;
}
