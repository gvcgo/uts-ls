import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Photos from 'Photos';

export class PHCollectionList extends Photos.PHCollection{
    collectionListType: Photos.PHCollectionListType
    collectionListSubtype: Photos.PHCollectionListSubtype
    startDate: Foundation.Date
    endDate: Foundation.Date
    localizedLocationNames: Swift.String[]
    /**
     * @paramLabel _
     * @paramLabel options
     */
    static fetchCollectionListsContaining(param1: Photos.PHCollection, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollectionList>;
    /**
     * @paramLabel withLocalIdentifiers
     * @paramLabel options
     */
    static fetchCollectionLists(withLocalIdentifiers: Swift.String[], options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollectionList>;
    /**
     * @paramLabel with
     * @paramLabel subtype
     * @paramLabel options
     */
    static fetchCollectionLists(_with: Photos.PHCollectionListType, subtype: Photos.PHCollectionListSubtype, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollectionList>;
    /**
     * @paramLabel with
     * @paramLabel containingMoment
     * @paramLabel options
     */
    static fetchMomentLists(_with: Photos.PHCollectionListSubtype, containingMoment: Photos.PHAssetCollection, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollectionList>;
    /**
     * @paramLabel with
     * @paramLabel options
     */
    static fetchMomentLists(_with: Photos.PHCollectionListSubtype, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollectionList>;
    /**
     * @paramLabel with
     * @paramLabel title
     */
    static transientCollectionList(_with: Photos.PHCollection[], title: Swift.String): Photos.PHCollectionList;
    /**
     * @paramLabel withCollectionsFetchResult
     * @paramLabel title
     */
    static transientCollectionList(withCollectionsFetchResult: Photos.PHFetchResult<Photos.PHCollection>, title: Swift.String): Photos.PHCollectionList;
    constructor();
}