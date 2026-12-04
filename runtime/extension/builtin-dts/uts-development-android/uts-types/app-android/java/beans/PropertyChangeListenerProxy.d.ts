import PropertyChangeListener from '../../java/beans/PropertyChangeListener';
import Class from '../../java/lang/Class';
import EventListenerProxy from '../../java/util/EventListenerProxy';
import PropertyChangeEvent from '../../java/beans/PropertyChangeEvent';
export default class PropertyChangeListenerProxy extends EventListenerProxy implements PropertyChangeListener {
    public static class: Class<PropertyChangeListenerProxy>;
    public constructor(param0: string, param1: PropertyChangeListener);
    public propertyChange(param0: PropertyChangeEvent): void;
    public getPropertyName(): string;
}
