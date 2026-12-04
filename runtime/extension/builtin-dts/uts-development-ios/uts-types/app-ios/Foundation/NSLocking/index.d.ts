import * as Foundation from 'Foundation';

/**
 * The elementary methods adopted by classes that define lock objects.
 */
export interface NSLocking<NSLocking>{
    /**
     * Attempts to acquire a lock, blocking a thread’s execution until the lock can be acquired.
     */
    lock<NSLocking>(): void;
    /**
     * Relinquishes a previously acquired lock.
     */
    unlock<NSLocking>(): void;
    /**
     * @paramLabel _
     */
    withLock<NSLocking, R>(param1: (param0: void)=> R): R;
}