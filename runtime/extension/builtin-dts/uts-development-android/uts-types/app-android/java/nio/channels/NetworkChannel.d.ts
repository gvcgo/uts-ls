import SocketAddress from '../../../java/net/SocketAddress';
import SocketOption from '../../../java/net/SocketOption';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Channel from '../../../java/nio/channels/Channel';
export default interface NetworkChannel extends Channel {
    bind(param0: SocketAddress): NetworkChannel;
    setOption<T>(param0: SocketOption<any>, param1: Object): NetworkChannel;
    getOption<T>(param0: SocketOption<any>): Object;
    supportedOptions(): Set<any>;
    getLocalAddress(): SocketAddress;
}
