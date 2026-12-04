import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A thread of execution.
 */
export class Thread extends ObjectiveC.NSObject{
    /**
     * Returns the thread object representing the current thread of execution.
     */
    static current: Foundation.Thread
    /**
     * @paramLabel _
     */
    static detachNewThread(param1: (param0: void)=> void): void;
    /**
     * Detaches a new thread and uses the specified selector as the thread entry point.
     * @paramLabel _
     * @paramLabel toTarget
     * @paramLabel with
     */
    static detachNewThreadSelector(param1: ObjectiveC.Selector, toTarget: any, _with: any): void;
    /**
     * Returns whether the application is multithreaded.
     */
    static isMultiThreaded(): Swift.Bool;
    /**
     * The thread object's dictionary.
     */
    threadDictionary: Foundation.NSMutableDictionary
    /**
     * Sleeps the thread for a given time interval.
     * @paramLabel until
     */
    static sleep(until: Foundation.Date): void;
    /**
     * Sleeps the thread for a given time interval.
     * @paramLabel forTimeInterval
     */
    static sleep(forTimeInterval: Swift.Double): void;
    /**
     * Terminates the current thread.
     */
    static exit(): void;
    /**
     * Returns the current thread’s priority.
     */
    static threadPriority(): Swift.Double;
    /**
     * Sets the current thread’s priority.
     * @paramLabel _
     */
    static setThreadPriority(param1: Swift.Double): Swift.Bool;
    /**
     * The receiver’s priority
     */
    threadPriority: Swift.Double
    qualityOfService: Foundation.QualityOfService
    /**
     * Returns an array containing the call stack return addresses.
     */
    static callStackReturnAddresses: Foundation.NSNumber[]
    /**
     * Returns an array containing the call stack symbols.
     */
    static callStackSymbols: Swift.String[]
    /**
     * The name of the receiver.
     */
    name: Swift.String
    /**
     * The stack size of the receiver, in bytes.
     */
    stackSize: Swift.Int
    /**
     * A Boolean value that indicates whether the receiver is the main thread.
     */
    isMainThread: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver is the main thread.
     */
    static isMainThread: Swift.Bool
    /**
     * Returns the 
 object representing the main thread.
     */
    static main: Foundation.Thread
    /**
     * Returns an 
 object initialized with the given arguments.
     */
    constructor();
    /**
     * Returns an 
 object initialized with the given arguments.
     * @paramLabel target
     * @paramLabel selector
     * @paramLabel object
     */
    constructor(target: any, selector: ObjectiveC.Selector, object: any);
    /**
     * Returns an 
 object initialized with the given arguments.
     * @paramLabel block
     */
    constructor(block: (param0: void)=> void);
    /**
     * A Boolean value that indicates whether the receiver is executing.
     */
    isExecuting: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver has finished execution.
     */
    isFinished: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver is cancelled.
     */
    isCancelled: Swift.Bool
    /**
     * Changes the cancelled state of the receiver to indicate that it should exit.
     */
    cancel(): void;
    /**
     * Starts the receiver.
     */
    start(): void;
    /**
     * The main entry point routine for the thread. 
     */
    main(): void;
}