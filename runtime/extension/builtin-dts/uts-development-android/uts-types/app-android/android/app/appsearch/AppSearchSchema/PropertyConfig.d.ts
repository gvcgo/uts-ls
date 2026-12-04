import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class PropertyConfig {
    public static class: Class<PropertyConfig>;
    public static CARDINALITY_REPEATED: number;
    public static CARDINALITY_OPTIONAL: number;
    public static CARDINALITY_REQUIRED: number;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getName(): string;
    public getCardinality(): number;
    public hashCode(): number;
}
