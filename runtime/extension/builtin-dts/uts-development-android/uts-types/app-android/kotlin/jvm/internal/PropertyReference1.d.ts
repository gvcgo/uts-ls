import PropertyReference from '../../../kotlin/jvm/internal/PropertyReference';
import Getter from '../../../kotlin/reflect/KProperty/Getter';
import KProperty1 from '../../../kotlin/reflect/KProperty1';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import KCallable from '../../../kotlin/reflect/KCallable';
import Getter from '../../../kotlin/reflect/KProperty1/Getter';
export default class PropertyReference1 extends PropertyReference implements KProperty1 {
    public static class: Class<PropertyReference1>;
    public constructor();
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: Object);
    public getGetter(): Getter<any>;
    public getDelegate(param0: Object): Object;
    public invoke(param0: Object): Object;
    protected computeReflected(): KCallable<any>;
    public getGetter(): Getter<any, any>;
}
