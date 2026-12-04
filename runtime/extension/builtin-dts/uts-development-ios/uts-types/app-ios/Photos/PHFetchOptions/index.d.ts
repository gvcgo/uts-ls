import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class PHFetchOptions extends ObjectiveC.NSObject{
    predicate: Foundation.NSPredicate
    sortDescriptors: Foundation.NSSortDescriptor[]
    includeHiddenAssets: Swift.Bool
    includeAllBurstAssets: Swift.Bool
    includeAssetSourceTypes: Photos.PHAssetSourceType
    fetchLimit: Swift.Int
    wantsIncrementalChangeDetails: Swift.Bool
    constructor();
}