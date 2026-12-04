import Float from '../../java/lang/Float';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Property from '../../android/util/Property';
export default class FloatProperty<T> extends Property {
    public static class: Class<FloatProperty<any>>;
    public constructor(param0: string);
    public set(param0: Object, param1: Object): void;
    public setValue(param0: Object, param1: number): void;
    public set(param0: Object, param1: Float): void;
}
