import DatagramSocketImpl from '../../java/net/DatagramSocketImpl';
import Class from '../../java/lang/Class';
export default interface DatagramSocketImplFactory {
    createDatagramSocketImpl(): DatagramSocketImpl;
}
