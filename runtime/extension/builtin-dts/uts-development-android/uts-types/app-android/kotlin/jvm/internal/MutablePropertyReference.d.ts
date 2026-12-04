import PropertyReference from '../../../kotlin/jvm/internal/PropertyReference';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import KMutableProperty from '../../../kotlin/reflect/KMutableProperty';
export default class MutablePropertyReference extends PropertyReference implements KMutableProperty {
    public static class: Class<MutablePropertyReference>;
    public constructor();
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: Object);
}
