import KMutableProperty2 from '../../../kotlin/reflect/KMutableProperty2';
import Getter from '../../../kotlin/reflect/KProperty/Getter';
import Setter from '../../../kotlin/reflect/KMutableProperty2/Setter';
import Getter from '../../../kotlin/reflect/KProperty2/Getter';
import Setter from '../../../kotlin/reflect/KMutableProperty/Setter';
import MutablePropertyReference from '../../../kotlin/jvm/internal/MutablePropertyReference';
import Object from '../../../java/lang/Object';
import KCallable from '../../../kotlin/reflect/KCallable';
import Class from '../../../java/lang/Class';
export default class MutablePropertyReference2 extends MutablePropertyReference implements KMutableProperty2 {
    public static class: Class<MutablePropertyReference2>;
    public constructor();
    public constructor(param0: Class<any>, param1: string, param2: string, param3: number);
    public getGetter(): Getter<any>;
    public getSetter(): Setter<any>;
    public getDelegate(param0: Object, param1: Object): Object;
    public getGetter(): Getter<any, any, any>;
    protected computeReflected(): KCallable<any>;
    public getSetter(): Setter<any, any, any>;
    public invoke(param0: Object, param1: Object): Object;
}
