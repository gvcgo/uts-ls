import ReadWriteProperty from '../../kotlin/properties/ReadWriteProperty';
import Function3 from '../../kotlin/jvm/functions/Function3';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Delegates {
    public static class: Class<Delegates>;
    public static INSTANCE: Delegates;
    public static observable<T>(param0: Object, param1: Function3<any>): ReadWriteProperty<any, any>;
    public static notNull<T>(): ReadWriteProperty<any, any>;
    public static vetoable<T>(param0: Object, param1: Function3<any>): ReadWriteProperty<any, any>;
}
