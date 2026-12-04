import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
import Supplier from '../../java/util/function/Supplier';
export default class Objects {
    public static class: Class<Objects>;
    public static checkFromIndexSize(param0: number, param1: number, param2: number): number;
    public static isNull(param0: Object): boolean;
    public static nonNull(param0: Object): boolean;
    public static toString(param0: Object): string;
    public static hashCode(param0: Object): number;
    public static requireNonNull<T>(param0: Object, param1: string): Object;
    public static hash(param0: Object[]): number;
    public static compare<T>(param0: Object, param1: Object, param2: Comparator<any>): number;
    public static requireNonNull<T>(param0: Object, param1: Supplier<any>): Object;
    public static toString(param0: Object, param1: string): string;
    public static checkFromToIndex(param0: number, param1: number, param2: number): number;
    public static deepEquals(param0: Object, param1: Object): boolean;
    public static requireNonNullElse<T>(param0: Object, param1: Object): Object;
    public static equals(param0: Object, param1: Object): boolean;
    public static requireNonNullElseGet<T>(param0: Object, param1: Supplier<any>): Object;
    public static checkIndex(param0: number, param1: number): number;
    public static requireNonNull<T>(param0: Object): Object;
}
