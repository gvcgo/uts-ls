import KProperty from '../../kotlin/reflect/KProperty';
import ReadWriteProperty from '../../kotlin/properties/ReadWriteProperty';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class NotNullVar<T> implements ReadWriteProperty {
    public static class: Class<NotNullVar<any>>;
    public constructor();
    public getValue(param0: Object | undefined, param1: KProperty<any>): Object;
    public setValue(param0: Object | undefined, param1: KProperty<any>, param2: Object): void;
}
