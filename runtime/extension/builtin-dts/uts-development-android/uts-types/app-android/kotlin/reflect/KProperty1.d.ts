import KProperty from '../../kotlin/reflect/KProperty';
import Object from '../../java/lang/Object';
import Getter from '../../kotlin/reflect/KProperty1/Getter';
import Class from '../../java/lang/Class';
import Function1 from '../../kotlin/jvm/functions/Function1';
export default interface KProperty1<T, V> extends KProperty, Function1 {
    static Getter: typeof Getter;
    get(param0: Object): Object;
    getDelegate(param0: Object): Object | undefined;
    getGetter(): Getter<any, any>;
}
