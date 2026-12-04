import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Class from '../../../java/lang/Class';
import ThreadFactory from '../../../java/util/concurrent/ThreadFactory';
import AsynchronousChannelProvider from '../../../java/nio/channels/spi/AsynchronousChannelProvider';
import ExecutorService from '../../../java/util/concurrent/ExecutorService';
export default class AsynchronousChannelGroup {
    public static class: Class<AsynchronousChannelGroup>;
    protected constructor(param0: AsynchronousChannelProvider);
    public provider(): AsynchronousChannelProvider;
    public shutdownNow(): void;
    public awaitTermination(param0: number, param1: TimeUnit): boolean;
    public isShutdown(): boolean;
    public isTerminated(): boolean;
    public shutdown(): void;
    public static withThreadPool(param0: ExecutorService): AsynchronousChannelGroup;
    public static withCachedThreadPool(param0: ExecutorService, param1: number): AsynchronousChannelGroup;
    public static withFixedThreadPool(param0: number, param1: ThreadFactory): AsynchronousChannelGroup;
}
