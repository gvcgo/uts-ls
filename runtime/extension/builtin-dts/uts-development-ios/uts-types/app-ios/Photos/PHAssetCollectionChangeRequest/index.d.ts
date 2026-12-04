import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHAssetCollectionChangeRequest extends Photos.PHChangeRequest{
    /**
     * @paramLabel withTitle
     */
    static creationRequestForAssetCollection(withTitle: Swift.String): PHAssetCollectionChangeRequest;
    placeholderForCreatedAssetCollection: Photos.PHObjectPlaceholder
    /**
     * @paramLabel _
     */
    static deleteAssetCollections(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel for
     */
    constructor(_for: Photos.PHAssetCollection);
    /**
     * @paramLabel for
     * @paramLabel assets
     */
    constructor(_for: Photos.PHAssetCollection, assets: Photos.PHFetchResult<Photos.PHAsset>);
    title: Swift.String
    /**
     * @paramLabel _
     */
    addAssets(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    insertAssets(param1: Foundation.NSFastEnumeration, at: Foundation.IndexSet): void;
    /**
     * @paramLabel _
     */
    removeAssets(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel at
     */
    removeAssets(at: Foundation.IndexSet): void;
    /**
     * @paramLabel at
     * @paramLabel withAssets
     */
    replaceAssets(at: Foundation.IndexSet, withAssets: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel at
     * @paramLabel to
     */
    moveAssets(at: Foundation.IndexSet, to: Swift.Int): void;
    constructor();
}