import EventListener from '../../../java/util/EventListener';
import HandshakeCompletedEvent from '../../../javax/net/ssl/HandshakeCompletedEvent';
import Class from '../../../java/lang/Class';
export default interface HandshakeCompletedListener extends EventListener {
    handshakeCompleted(param0: HandshakeCompletedEvent): void;
}
