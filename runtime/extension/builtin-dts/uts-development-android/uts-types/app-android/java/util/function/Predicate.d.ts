import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Predicate<T> {
    test(param0: Object): boolean;
    negate(): Predicate<any>;
    and(param0: Predicate<any>): Predicate<any>;
    or(param0: Predicate<any>): Predicate<any>;
    static isEqual<T>(param0: Object): Predicate<any>;
}
