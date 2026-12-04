import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAssetCollection extends Photos.PHCollection{
    assetCollectionType: Photos.PHAssetCollectionType
    assetCollectionSubtype: Photos.PHAssetCollectionSubtype
    estimatedAssetCount: Swift.Int
    startDate: Foundation.Date
    endDate: Foundation.Date
    approximateLocation: CoreLocation.CLLocation
    localizedLocationNames: Swift.String[]
    /**
     * @paramLabel withLocalIdentifiers
     * @paramLabel options
     */
    static fetchAssetCollections(withLocalIdentifiers: Swift.String[], options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAssetCollection>;
    /**
     * @paramLabel with
     * @paramLabel subtype
     * @paramLabel options
     */
    static fetchAssetCollections(_with: Photos.PHAssetCollectionType, subtype: Photos.PHAssetCollectionSubtype, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAssetCollection>;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel options
     */
    static fetchAssetCollectionsContaining(param1: Photos.PHAsset, _with: Photos.PHAssetCollectionType, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAssetCollection>;
    /**
     * @paramLabel withALAssetGroupURLs
     * @paramLabel options
     */
    static fetchAssetCollections(withALAssetGroupURLs: Foundation.URL[], options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAssetCollection>;
    /**
     * @paramLabel inMomentList
     * @paramLabel options
     */
    static fetchMoments(inMomentList: Photos.PHCollectionList, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAssetCollection>;
    /**
     * @paramLabel with
     */
    static fetchMoments(_with: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAssetCollection>;
    /**
     * @paramLabel with
     * @paramLabel title
     */
    static transientAssetCollection(_with: Photos.PHAsset[], title: Swift.String): Photos.PHAssetCollection;
    /**
     * @paramLabel withAssetFetchResult
     * @paramLabel title
     */
    static transientAssetCollection(withAssetFetchResult: Photos.PHFetchResult<Photos.PHAsset>, title: Swift.String): Photos.PHAssetCollection;
    constructor();
}