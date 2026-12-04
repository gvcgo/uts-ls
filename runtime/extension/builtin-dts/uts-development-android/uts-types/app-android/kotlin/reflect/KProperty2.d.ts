import KProperty from '../../kotlin/reflect/KProperty';
import Getter from '../../kotlin/reflect/KProperty2/Getter';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
export default interface KProperty2<D, E, V> extends KProperty, Function2 {
    static Getter: typeof Getter;
    get(param0: Object, param1: Object): Object;
    getDelegate(param0: Object, param1: Object): Object | undefined;
    getGetter(): Getter<any, any, any>;
}
