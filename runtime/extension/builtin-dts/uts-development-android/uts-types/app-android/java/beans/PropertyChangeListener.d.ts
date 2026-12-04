import EventListener from '../../java/util/EventListener';
import Class from '../../java/lang/Class';
import PropertyChangeEvent from '../../java/beans/PropertyChangeEvent';
export default interface PropertyChangeListener extends EventListener {
    propertyChange(param0: PropertyChangeEvent): void;
}
