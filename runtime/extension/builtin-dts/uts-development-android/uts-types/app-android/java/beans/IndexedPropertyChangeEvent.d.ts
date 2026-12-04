import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import PropertyChangeEvent from '../../java/beans/PropertyChangeEvent';
export default class IndexedPropertyChangeEvent extends PropertyChangeEvent {
    public static class: Class<IndexedPropertyChangeEvent>;
    public constructor(param0: Object, param1: string, param2: Object, param3: Object, param4: number);
    public getIndex(): number;
}
