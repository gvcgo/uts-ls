import AbstractSelector from '../../../../java/nio/channels/spi/AbstractSelector';
import SocketChannel from '../../../../java/nio/channels/SocketChannel';
import DatagramChannel from '../../../../java/nio/channels/DatagramChannel';
import ProtocolFamily from '../../../../java/net/ProtocolFamily';
import Class from '../../../../java/lang/Class';
import Channel from '../../../../java/nio/channels/Channel';
import ServerSocketChannel from '../../../../java/nio/channels/ServerSocketChannel';
import Pipe from '../../../../java/nio/channels/Pipe';
export default class SelectorProvider {
    public static class: Class<SelectorProvider>;
    protected constructor();
    public openDatagramChannel(param0: ProtocolFamily): DatagramChannel;
    public openSelector(): AbstractSelector;
    public inheritedChannel(): Channel;
    public openServerSocketChannel(): ServerSocketChannel;
    public openPipe(): Pipe;
    public openDatagramChannel(): DatagramChannel;
    public openSocketChannel(): SocketChannel;
    public static provider(): SelectorProvider;
}
