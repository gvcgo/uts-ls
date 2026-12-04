import ServerSocket from '../../../java/net/ServerSocket';
import SelectorProvider from '../../../java/nio/channels/spi/SelectorProvider';
import SocketAddress from '../../../java/net/SocketAddress';
import SocketChannel from '../../../java/nio/channels/SocketChannel';
import SocketOption from '../../../java/net/SocketOption';
import NetworkChannel from '../../../java/nio/channels/NetworkChannel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AbstractSelectableChannel from '../../../java/nio/channels/spi/AbstractSelectableChannel';
export default class ServerSocketChannel extends AbstractSelectableChannel implements NetworkChannel {
    public static class: Class<ServerSocketChannel>;
    protected constructor(param0: SelectorProvider);
    public validOps(): number;
    public setOption<T>(param0: SocketOption<any>, param1: Object): ServerSocketChannel;
    public bind(param0: SocketAddress): NetworkChannel;
    public setOption(param0: SocketOption<any>, param1: Object): NetworkChannel;
    public socket(): ServerSocket;
    public getLocalAddress(): SocketAddress;
    public bind(param0: SocketAddress): ServerSocketChannel;
    public accept(): SocketChannel;
    public bind(param0: SocketAddress, param1: number): ServerSocketChannel;
    public static open(): ServerSocketChannel;
}
