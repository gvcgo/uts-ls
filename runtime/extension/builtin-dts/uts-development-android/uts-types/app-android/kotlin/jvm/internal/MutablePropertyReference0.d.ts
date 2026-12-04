import Getter from '../../../kotlin/reflect/KProperty0/Getter';
import KMutableProperty0 from '../../../kotlin/reflect/KMutableProperty0';
import Getter from '../../../kotlin/reflect/KProperty/Getter';
import Setter from '../../../kotlin/reflect/KMutableProperty0/Setter';
import Setter from '../../../kotlin/reflect/KMutableProperty/Setter';
import MutablePropertyReference from '../../../kotlin/jvm/internal/MutablePropertyReference';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import KCallable from '../../../kotlin/reflect/KCallable';
export default class MutablePropertyReference0 extends MutablePropertyReference implements KMutableProperty0 {
    public static class: Class<MutablePropertyReference0>;
    public constructor();
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: Object);
    public getGetter(): Getter<any>;
    public getGetter(): Getter<any>;
    public getSetter(): Setter<any>;
    public getSetter(): Setter<any>;
    protected computeReflected(): KCallable<any>;
    public invoke(): Object;
    public getDelegate(): Object;
}
