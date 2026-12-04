import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHFetchResultChangeDetails<ObjectType> extends ObjectiveC.NSObject{
    fetchResultBeforeChanges: Photos.PHFetchResult<ObjectType>
    fetchResultAfterChanges: Photos.PHFetchResult<ObjectType>
    hasIncrementalChanges: Swift.Bool
    removedIndexes: Foundation.IndexSet
    removedObjects: ObjectType[]
    insertedIndexes: Foundation.IndexSet
    insertedObjects: ObjectType[]
    changedIndexes: Foundation.IndexSet
    changedObjects: ObjectType[]
    /**
     * @paramLabel _
     */
    enumerateMoves<ObjectType>(param1: (param0: [Swift.Int, Swift.Int])=> void): void;
    hasMoves: Swift.Bool
    /**
     * @paramLabel from
     * @paramLabel to
     * @paramLabel changedObjects
     */
    constructor<ObjectType>(from: Photos.PHFetchResult<ObjectType>, to: Photos.PHFetchResult<ObjectType>, changedObjects: ObjectType[]);
    constructor<ObjectType>();
}