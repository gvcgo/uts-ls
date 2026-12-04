import Externalizable from '../../../java/io/Externalizable';
import ObjectOutput from '../../../java/io/ObjectOutput';
import Map from '../../../java/util/Map';
import Companion from '../../../kotlin/collections/builders/SerializedMap/Companion';
import Object from '../../../java/lang/Object';
import ObjectInput from '../../../java/io/ObjectInput';
import Class from '../../../java/lang/Class';
export default class SerializedMap implements Externalizable {
    public static class: Class<SerializedMap>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public constructor(param0: Map<any, any>);
    public writeExternal(param0: ObjectOutput): void;
    public readExternal(param0: ObjectInput): void;
}
