import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class EventObject implements Serializable {
    public static class: Class<EventObject>;
    protected source: Object;
    public constructor(param0: Object);
    public toString(): string;
    public getSource(): Object;
}
