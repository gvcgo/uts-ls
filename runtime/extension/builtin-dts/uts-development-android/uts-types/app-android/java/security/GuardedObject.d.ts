import Guard from '../../java/security/Guard';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class GuardedObject implements Serializable {
    public static class: Class<GuardedObject>;
    public constructor(param0: Object, param1: Guard);
    public getObject(): Object;
}
