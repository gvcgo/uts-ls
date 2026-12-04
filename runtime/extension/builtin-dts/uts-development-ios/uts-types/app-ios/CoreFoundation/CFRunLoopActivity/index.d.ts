import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFRunLoopActivity{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static entry: CoreFoundation.CFRunLoopActivity
    static beforeTimers: CoreFoundation.CFRunLoopActivity
    static beforeSources: CoreFoundation.CFRunLoopActivity
    static beforeWaiting: CoreFoundation.CFRunLoopActivity
    static afterWaiting: CoreFoundation.CFRunLoopActivity
    static exit: CoreFoundation.CFRunLoopActivity
    static allActivities: CoreFoundation.CFRunLoopActivity
}