import ObjectOutput from '../../java/io/ObjectOutput';
import ObjectInput from '../../java/io/ObjectInput';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default interface Externalizable extends Serializable {
    writeExternal(param0: ObjectOutput): void;
    readExternal(param0: ObjectInput): void;
}
