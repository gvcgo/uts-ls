import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface BiPredicate<T, U> {
    test(param0: Object, param1: Object): boolean;
    and(param0: BiPredicate<any, any>): BiPredicate<any, any>;
    negate(): BiPredicate<any, any>;
    or(param0: BiPredicate<any, any>): BiPredicate<any, any>;
}
