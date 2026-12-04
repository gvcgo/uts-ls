import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that contains zero or more action objects to be performed by a call controller.
 */
export class CXTransaction extends ObjectiveC.NSObject{
    /**
     * The unique identifier of the transaction.
     */
    uuid: Foundation.UUID
    /**
     * A Boolean value that indicates whether the transaction has been completed.
     */
    isComplete: Swift.Bool
    /**
     * The actions added to a transaction.
     */
    actions: CallKit.CXAction[]
    /**
     * Initializes a new transaction with the specified actions.
     * @paramLabel actions
     */
    constructor(actions: CallKit.CXAction[]);
    /**
     * Initializes a new transaction with the specified actions.
     * @paramLabel action
     */
    constructor(action: CallKit.CXAction);
    /**
     * Adds the specified action to the transaction.
     * @paramLabel _
     */
    addAction(param1: CallKit.CXAction): void;
    /**
     * Initializes a new transaction with the specified actions.
     */
    constructor();
}