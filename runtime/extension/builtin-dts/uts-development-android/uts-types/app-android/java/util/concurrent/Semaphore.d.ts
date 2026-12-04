import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class Semaphore implements Serializable {
    public static class: Class<Semaphore>;
    public constructor(param0: number);
    public constructor(param0: number, param1: boolean);
    public tryAcquire(param0: number): boolean;
    public toString(): string;
    public release(param0: number): void;
    public tryAcquire(): boolean;
    public acquireUninterruptibly(param0: number): void;
    public hasQueuedThreads(): boolean;
    public release(): void;
    protected reducePermits(param0: number): void;
    public isFair(): boolean;
    protected getQueuedThreads(): Collection<any>;
    public acquire(): void;
    public tryAcquire(param0: number, param1: TimeUnit): boolean;
    public tryAcquire(param0: number, param1: number, param2: TimeUnit): boolean;
    public drainPermits(): number;
    public getQueueLength(): number;
    public acquireUninterruptibly(): void;
    public acquire(param0: number): void;
    public availablePermits(): number;
}
