import PropertyReference from '../../../kotlin/jvm/internal/PropertyReference';
import Getter from '../../../kotlin/reflect/KProperty0/Getter';
import Getter from '../../../kotlin/reflect/KProperty/Getter';
import KProperty0 from '../../../kotlin/reflect/KProperty0';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import KCallable from '../../../kotlin/reflect/KCallable';
export default class PropertyReference0 extends PropertyReference implements KProperty0 {
    public static class: Class<PropertyReference0>;
    public constructor();
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: Object);
    public getGetter(): Getter<any>;
    public getGetter(): Getter<any>;
    protected computeReflected(): KCallable<any>;
    public invoke(): Object;
    public getDelegate(): Object;
}
