import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHCollectionListChangeRequest extends Photos.PHChangeRequest{
    /**
     * @paramLabel withTitle
     */
    static creationRequestForCollectionList(withTitle: Swift.String): PHCollectionListChangeRequest;
    placeholderForCreatedCollectionList: Photos.PHObjectPlaceholder
    /**
     * @paramLabel _
     */
    static deleteCollectionLists(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel for
     */
    constructor(_for: Photos.PHCollectionList);
    /**
     * @paramLabel for
     * @paramLabel childCollections
     */
    constructor(_for: Photos.PHCollectionList, childCollections: Photos.PHFetchResult<Photos.PHCollection>);
    /**
     * @paramLabel forTopLevelCollectionListUserCollections
     */
    constructor(forTopLevelCollectionListUserCollections: Photos.PHFetchResult<Photos.PHCollection>);
    title: Swift.String
    /**
     * @paramLabel _
     */
    addChildCollections(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    insertChildCollections(param1: Foundation.NSFastEnumeration, at: Foundation.IndexSet): void;
    /**
     * @paramLabel _
     */
    removeChildCollections(param1: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel at
     */
    removeChildCollections(at: Foundation.IndexSet): void;
    /**
     * @paramLabel at
     * @paramLabel withChildCollections
     */
    replaceChildCollections(at: Foundation.IndexSet, withChildCollections: Foundation.NSFastEnumeration): void;
    /**
     * @paramLabel at
     * @paramLabel to
     */
    moveChildCollections(at: Foundation.IndexSet, to: Swift.Int): void;
    constructor();
}