import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Integer from '../../java/lang/Integer';
import Property from '../../android/util/Property';
export default class IntProperty<T> extends Property {
    public static class: Class<IntProperty<any>>;
    public constructor(param0: string);
    public set(param0: Object, param1: Object): void;
    public setValue(param0: Object, param1: number): void;
    public set(param0: Object, param1: Integer): void;
}
