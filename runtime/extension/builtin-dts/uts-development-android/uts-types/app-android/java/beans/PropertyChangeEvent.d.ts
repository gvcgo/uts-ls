import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import EventObject from '../../java/util/EventObject';
export default class PropertyChangeEvent extends EventObject {
    public static class: Class<PropertyChangeEvent>;
    public constructor(param0: Object, param1: string, param2: Object, param3: Object);
    public toString(): string;
    public getNewValue(): Object;
    public setPropagationId(param0: Object): void;
    public getPropertyName(): string;
    public getPropagationId(): Object;
    public getOldValue(): Object;
}
