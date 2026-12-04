import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function from '../../../java/util/function/Function';
export default interface BiFunction<T, U, R> {
    andThen<V>(param0: Function<any, any>): BiFunction<any, any, any>;
    apply(param0: Object, param1: Object): Object;
}
