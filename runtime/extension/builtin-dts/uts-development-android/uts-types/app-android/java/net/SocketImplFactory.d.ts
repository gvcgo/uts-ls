import SocketImpl from '../../java/net/SocketImpl';
import Class from '../../java/lang/Class';
export default interface SocketImplFactory {
    createSocketImpl(): SocketImpl;
}
