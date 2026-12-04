import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparable from '../../java/lang/Comparable';
import Serializable from '../../java/io/Serializable';
export default class Enum<E> implements Comparable, Serializable {
    public static class: Class<Enum<any>>;
    protected constructor(param0: string, param1: number);
    public toString(): string;
    public ordinal(): number;
    public equals(param0: Object): boolean;
    protected finalize(): void;
    public getDeclaringClass(): Class<any>;
    public name(): string;
    protected clone(): Object;
    public compareTo(param0: Object): number;
    public compareTo(param0: Enum<any>): number;
    public hashCode(): number;
    public static valueOf<T>(param0: Class<any>, param1: string): Enum<any>;
}
