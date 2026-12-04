import { TimeUnit } from '../../../../java/util/concurrent/TimeUnit';
import Date from '../../../../java/util/Date';
import Class from '../../../../java/lang/Class';
export default interface Condition {
    awaitUninterruptibly(): void;
    signal(): void;
    await(): void;
    await(param0: number, param1: TimeUnit): boolean;
    awaitNanos(param0: number): number;
    signalAll(): void;
    awaitUntil(param0: Date): boolean;
}
