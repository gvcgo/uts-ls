import EventListener from '../../../java/util/EventListener';
import NodeChangeEvent from '../../../java/util/prefs/NodeChangeEvent';
import Class from '../../../java/lang/Class';
export default interface NodeChangeListener extends EventListener {
    childAdded(param0: NodeChangeEvent): void;
    childRemoved(param0: NodeChangeEvent): void;
}
