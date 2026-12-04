import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that represents an indexed change within an ordered collection.
 */
export class NSOrderedCollectionChange extends ObjectiveC.NSObject{
    /**
     * An object the change inserts or removes.
     */
    object: any
    /**
     * The type of change.
     */
    changeType: Foundation.NSCollectionChangeType
    /**
     * The index location of the change.
     */
    index: Swift.Int
    /**
     * When this property is set to a value other than 
, the receiver is one half of a move, and this value is the index of the change’s counterpart of the opposite type in the diff.
     */
    associatedIndex: Swift.Int
    /**
     * Creates a change object that represents inserting, removing, or moving an object from an ordered collection at a specific index.
     * @paramLabel object
     * @paramLabel type
     * @paramLabel index
     */
    constructor(object: any, type: Foundation.NSCollectionChangeType, index: Swift.Int);
    /**
     * Creates a change object that represents inserting, removing, or moving an object from an ordered collection at a specific index.
     * @paramLabel object
     * @paramLabel type
     * @paramLabel index
     * @paramLabel associatedIndex
     */
    constructor(object: any, type: Foundation.NSCollectionChangeType, index: Swift.Int, associatedIndex: Swift.Int);
}