import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * A mechanism for grouping multiple layer-tree operations into atomic updates to the render tree. 
 */
export class CATransaction extends ObjectiveC.NSObject{
    /**
     * Begin a new transaction for the current thread.
     */
    static begin(): void;
    /**
     * Commit all changes made during the current transaction.
     */
    static commit(): void;
    /**
     * Flushes any extant implicit transaction.
     */
    static flush(): void;
    /**
     * Attempts to acquire a recursive spin-lock lock, ensuring that returned layer values are valid until unlocked.
     */
    static lock(): void;
    /**
     * Relinquishes a previously acquired transaction lock.
     */
    static unlock(): void;
    /**
     * Returns the animation duration used by all animations within this transaction group.
     */
    static animationDuration(): Swift.Double;
    /**
     * Sets the animation duration used by all animations within this transaction group.
     * @paramLabel _
     */
    static setAnimationDuration(param1: Swift.Double): void;
    /**
     * Returns the timing function used for all animations within this transaction group. 
     */
    static animationTimingFunction(): QuartzCore.CAMediaTimingFunction;
    /**
     * Sets the timing function used for all animations within this transaction group. 
     * @paramLabel _
     */
    static setAnimationTimingFunction(param1: QuartzCore.CAMediaTimingFunction): void;
    /**
     * Returns whether actions triggered as a result of property changes made within this transaction group are suppressed. 
     */
    static disableActions(): Swift.Bool;
    /**
     * Sets whether actions triggered as a result of property changes made within this transaction group are suppressed.
     * @paramLabel _
     */
    static setDisableActions(param1: Swift.Bool): void;
    /**
     * Returns the completion block object.
     */
    static completionBlock(): (param0: void)=> void;
    /**
     * Sets the completion block object.
     * @paramLabel _
     */
    static setCompletionBlock(param1: (param0: void)=> void): void;
    /**
     * Returns the arbitrary keyed-data specified by the given key. 
     * @paramLabel forKey
     */
    static value(forKey: Swift.String): any;
    /**
     * Sets the arbitrary keyed-data for the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    static setValue(param1: any, forKey: Swift.String): void;
    constructor();
}