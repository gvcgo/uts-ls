import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * A mechanism for creating implicit animations and combining scene graph changes into atomic updates.
 */
export class SCNTransaction extends ObjectiveC.NSObject{
    /**
     * Begins a new transaction for the current thread.
     */
    static begin(): void;
    /**
     * Commits all changes made during the current transaction.
     */
    static commit(): void;
    /**
     * Applies all changes from the current automatic transaction.
     */
    static flush(): void;
    /**
     * Attempts to acquire a recursive spinlock to ensure the validity of values you retrieve during the transaction.
     */
    static lock(): void;
    /**
     * Relinquishes a previously acquired transaction lock.
     */
    static unlock(): void;
    /**
     * Returns the duration, in seconds, of all animations within the current transaction.
     */
    static animationDuration: Swift.Double
    /**
     * Returns the timing function that SceneKit uses for all animations within this transaction group. 
     */
    static animationTimingFunction: QuartzCore.CAMediaTimingFunction
    /**
     * Returns a Boolean value indicating whether changes to animatable properties during the transaction are implicitly animated.
     */
    static disableActions: Swift.Bool
    /**
     * Returns the block previously associated with the current transaction.
     */
    static completionBlock: (param0: void)=> void
    /**
     * Returns the object previously associated with the current transaction using the specified key.
     * @paramLabel forKey
     */
    static value(forKey: Swift.String): any;
    /**
     * Associates an arbitrary object with the current transaction using the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    static setValue(param1: any, forKey: Swift.String): void;
    constructor();
}