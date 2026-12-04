import Companion from '../../../kotlin/collections/builders/SerializedCollection/Companion';
import Externalizable from '../../../java/io/Externalizable';
import ObjectOutput from '../../../java/io/ObjectOutput';
import Collection from '../../../java/util/Collection';
import Object from '../../../java/lang/Object';
import ObjectInput from '../../../java/io/ObjectInput';
import Class from '../../../java/lang/Class';
export default class SerializedCollection implements Externalizable {
    public static class: Class<SerializedCollection>;
    public static tagList: number;
    public static tagSet: number;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public constructor(param0: Collection<any>, param1: number);
    public writeExternal(param0: ObjectOutput): void;
    public readExternal(param0: ObjectInput): void;
}
