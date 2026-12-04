import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class ObjectRef<T> implements Serializable {
    public static class: Class<ObjectRef<any>>;
    public element: Object;
    public constructor();
    public toString(): string;
}
