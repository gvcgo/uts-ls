import PropertyReference from '../../../kotlin/jvm/internal/PropertyReference';
import Getter from '../../../kotlin/reflect/KProperty/Getter';
import KProperty2 from '../../../kotlin/reflect/KProperty2';
import Getter from '../../../kotlin/reflect/KProperty2/Getter';
import Object from '../../../java/lang/Object';
import KCallable from '../../../kotlin/reflect/KCallable';
import Class from '../../../java/lang/Class';
export default class PropertyReference2 extends PropertyReference implements KProperty2 {
    public static class: Class<PropertyReference2>;
    public constructor();
    public constructor(param0: Class<any>, param1: string, param2: string, param3: number);
    public getGetter(): Getter<any>;
    public getDelegate(param0: Object, param1: Object): Object;
    public getGetter(): Getter<any, any, any>;
    protected computeReflected(): KCallable<any>;
    public invoke(param0: Object, param1: Object): Object;
}
