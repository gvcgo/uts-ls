import AsynchronousServerSocketChannel from '../../../../java/nio/channels/AsynchronousServerSocketChannel';
import AsynchronousChannelGroup from '../../../../java/nio/channels/AsynchronousChannelGroup';
import Class from '../../../../java/lang/Class';
import ThreadFactory from '../../../../java/util/concurrent/ThreadFactory';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
import AsynchronousSocketChannel from '../../../../java/nio/channels/AsynchronousSocketChannel';
export default class AsynchronousChannelProvider {
    public static class: Class<AsynchronousChannelProvider>;
    protected constructor();
    public openAsynchronousServerSocketChannel(param0: AsynchronousChannelGroup): AsynchronousServerSocketChannel;
    public openAsynchronousChannelGroup(param0: number, param1: ThreadFactory): AsynchronousChannelGroup;
    public openAsynchronousChannelGroup(param0: ExecutorService, param1: number): AsynchronousChannelGroup;
    public openAsynchronousSocketChannel(param0: AsynchronousChannelGroup): AsynchronousSocketChannel;
    public static provider(): AsynchronousChannelProvider;
}
