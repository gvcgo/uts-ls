import Class from '../../java/lang/Class';
import Object from '../../java/lang/Object';
import Comparable from '../../java/lang/Comparable';
import Serializable from '../../java/io/Serializable';
export default class Boolean implements Serializable, Comparable {
    public static class: Class<Boolean>;
    public static TYPE: Class<any>;
    public static FALSE: Boolean;
    public static TRUE: Boolean;
    public constructor(param0: boolean);
    public constructor(param0: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public compareTo(param0: Boolean): number;
    public booleanValue(): boolean;
    public compareTo(param0: Object): number;
    public hashCode(): number;
    public static valueOf(param0: boolean): Boolean;
    public static valueOf(param0: string): Boolean;
    public static compare(param0: boolean, param1: boolean): number;
    public static parseBoolean(param0: string): boolean;
    public static logicalOr(param0: boolean, param1: boolean): boolean;
    public static toString(param0: boolean): string;
    public static logicalXor(param0: boolean, param1: boolean): boolean;
    public static logicalAnd(param0: boolean, param1: boolean): boolean;
    public static getBoolean(param0: string): boolean;
    public static hashCode(param0: boolean): number;
}
