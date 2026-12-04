import PropertyChangeListener from '../../java/beans/PropertyChangeListener';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import PropertyChangeEvent from '../../java/beans/PropertyChangeEvent';
import Serializable from '../../java/io/Serializable';
export default class PropertyChangeSupport implements Serializable {
    public static class: Class<PropertyChangeSupport>;
    public constructor(param0: Object);
    public fireIndexedPropertyChange(param0: string, param1: number, param2: number, param3: number): void;
    public addPropertyChangeListener(param0: string, param1: PropertyChangeListener): void;
    public addPropertyChangeListener(param0: PropertyChangeListener): void;
    public fireIndexedPropertyChange(param0: string, param1: number, param2: boolean, param3: boolean): void;
    public firePropertyChange(param0: string, param1: Object, param2: Object): void;
    public hasListeners(param0: string): boolean;
    public getPropertyChangeListeners(param0: string): PropertyChangeListener[];
    public firePropertyChange(param0: string, param1: boolean, param2: boolean): void;
    public getPropertyChangeListeners(): PropertyChangeListener[];
    public removePropertyChangeListener(param0: PropertyChangeListener): void;
    public firePropertyChange(param0: string, param1: number, param2: number): void;
    public firePropertyChange(param0: PropertyChangeEvent): void;
    public removePropertyChangeListener(param0: string, param1: PropertyChangeListener): void;
    public fireIndexedPropertyChange(param0: string, param1: number, param2: Object, param3: Object): void;
}
