import { TimeUnit } from '../../../../java/util/concurrent/TimeUnit';
import Condition from '../../../../java/util/concurrent/locks/Condition';
import Class from '../../../../java/lang/Class';
export default interface Lock {
    tryLock(): boolean;
    lockInterruptibly(): void;
    lock(): void;
    tryLock(param0: number, param1: TimeUnit): boolean;
    newCondition(): Condition;
    unlock(): void;
}
