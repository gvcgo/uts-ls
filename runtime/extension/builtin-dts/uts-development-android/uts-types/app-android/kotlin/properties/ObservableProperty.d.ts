import KProperty from '../../kotlin/reflect/KProperty';
import ReadWriteProperty from '../../kotlin/properties/ReadWriteProperty';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ObservableProperty<V> implements ReadWriteProperty {
    public static class: Class<ObservableProperty<any>>;
    public constructor(param0: Object);
    public getValue(param0: Object | undefined, param1: KProperty<any>): Object;
    protected afterChange(param0: KProperty<any>, param1: Object, param2: Object): void;
    protected beforeChange(param0: KProperty<any>, param1: Object, param2: Object): boolean;
    public setValue(param0: Object | undefined, param1: KProperty<any>, param2: Object): void;
}
