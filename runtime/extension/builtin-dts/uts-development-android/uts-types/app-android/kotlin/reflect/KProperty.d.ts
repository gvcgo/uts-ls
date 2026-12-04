import DefaultImpls from '../../kotlin/reflect/KProperty/DefaultImpls';
import Getter from '../../kotlin/reflect/KProperty/Getter';
import Class from '../../java/lang/Class';
import KCallable from '../../kotlin/reflect/KCallable';
import Accessor from '../../kotlin/reflect/KProperty/Accessor';
export default interface KProperty<V> extends KCallable {
    static DefaultImpls: typeof DefaultImpls;
    static Getter: typeof Getter;
    static Accessor: typeof Accessor;
    isLateinit(): boolean;
    getGetter(): Getter<any>;
    isConst(): boolean;
}
