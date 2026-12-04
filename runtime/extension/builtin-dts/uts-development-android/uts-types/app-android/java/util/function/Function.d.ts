import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Function<T, R> {
    compose<V>(param0: Function<any, any>): Function<any, any>;
    apply(param0: Object): Object;
    andThen<V>(param0: Function<any, any>): Function<any, any>;
    static identity<T>(): Function<any, any>;
}
