import KMutableProperty1 from '../../../kotlin/reflect/KMutableProperty1';
import Getter from '../../../kotlin/reflect/KProperty/Getter';
import Setter from '../../../kotlin/reflect/KMutableProperty1/Setter';
import Setter from '../../../kotlin/reflect/KMutableProperty/Setter';
import MutablePropertyReference from '../../../kotlin/jvm/internal/MutablePropertyReference';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import KCallable from '../../../kotlin/reflect/KCallable';
import Getter from '../../../kotlin/reflect/KProperty1/Getter';
export default class MutablePropertyReference1 extends MutablePropertyReference implements KMutableProperty1 {
    public static class: Class<MutablePropertyReference1>;
    public constructor();
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: Object);
    public getGetter(): Getter<any>;
    public getSetter(): Setter<any, any>;
    public getDelegate(param0: Object): Object;
    public invoke(param0: Object): Object;
    public getSetter(): Setter<any>;
    protected computeReflected(): KCallable<any>;
    public getGetter(): Getter<any, any>;
}
