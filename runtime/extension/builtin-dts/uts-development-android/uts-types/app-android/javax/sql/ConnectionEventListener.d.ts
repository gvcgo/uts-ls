import EventListener from '../../java/util/EventListener';
import Class from '../../java/lang/Class';
import ConnectionEvent from '../../javax/sql/ConnectionEvent';
export default interface ConnectionEventListener extends EventListener {
    connectionClosed(param0: ConnectionEvent): void;
    connectionErrorOccurred(param0: ConnectionEvent): void;
}
