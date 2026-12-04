import SocketAddress from '../../../java/net/SocketAddress';
import SocketOption from '../../../java/net/SocketOption';
import CompletionHandler from '../../../java/nio/channels/CompletionHandler';
import AsynchronousChannel from '../../../java/nio/channels/AsynchronousChannel';
import Future from '../../../java/util/concurrent/Future';
import AsynchronousChannelGroup from '../../../java/nio/channels/AsynchronousChannelGroup';
import NetworkChannel from '../../../java/nio/channels/NetworkChannel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AsynchronousChannelProvider from '../../../java/nio/channels/spi/AsynchronousChannelProvider';
export default class AsynchronousServerSocketChannel implements AsynchronousChannel, NetworkChannel {
    public static class: Class<AsynchronousServerSocketChannel>;
    protected constructor(param0: AsynchronousChannelProvider);
    public provider(): AsynchronousChannelProvider;
    public bind(param0: SocketAddress): NetworkChannel;
    public bind(param0: SocketAddress, param1: number): AsynchronousServerSocketChannel;
    public setOption(param0: SocketOption<any>, param1: Object): NetworkChannel;
    public accept(): Future<any>;
    public setOption<T>(param0: SocketOption<any>, param1: Object): AsynchronousServerSocketChannel;
    public getLocalAddress(): SocketAddress;
    public bind(param0: SocketAddress): AsynchronousServerSocketChannel;
    public accept<A>(param0: Object, param1: CompletionHandler<any, any>): void;
    public static open(param0: AsynchronousChannelGroup): AsynchronousServerSocketChannel;
    public static open(): AsynchronousServerSocketChannel;
}
