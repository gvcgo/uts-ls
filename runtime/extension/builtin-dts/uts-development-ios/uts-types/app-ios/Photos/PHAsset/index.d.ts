export * from "./PlaybackStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAsset extends Photos.PHObject{
    playbackStyle: Photos.PHAsset.PlaybackStyle
    mediaType: Photos.PHAssetMediaType
    mediaSubtypes: Photos.PHAssetMediaSubtype
    pixelWidth: Swift.Int
    pixelHeight: Swift.Int
    creationDate: Foundation.Date
    modificationDate: Foundation.Date
    location: CoreLocation.CLLocation
    duration: Swift.Double
    isHidden: Swift.Bool
    isFavorite: Swift.Bool
    burstIdentifier: Swift.String
    burstSelectionTypes: Photos.PHAssetBurstSelectionType
    representsBurst: Swift.Bool
    sourceType: Photos.PHAssetSourceType
    hasAdjustments: Swift.Bool
    adjustmentFormatIdentifier: Foundation.NSString
    /**
     * @paramLabel _
     */
    canPerform(param1: Photos.PHAssetEditOperation): Swift.Bool;
    /**
     * @paramLabel in
     * @paramLabel options
     */
    static fetchAssets(_in: Photos.PHAssetCollection, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    /**
     * @paramLabel withLocalIdentifiers
     * @paramLabel options
     */
    static fetchAssets(withLocalIdentifiers: Swift.String[], options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    /**
     * @paramLabel in
     * @paramLabel options
     */
    static fetchKeyAssets(_in: Photos.PHAssetCollection, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    /**
     * @paramLabel withBurstIdentifier
     * @paramLabel options
     */
    static fetchAssets(withBurstIdentifier: Swift.String, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    /**
     * @paramLabel with
     */
    static fetchAssets(_with: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    /**
     * @paramLabel with
     * @paramLabel options
     */
    static fetchAssets(_with: Photos.PHAssetMediaType, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    /**
     * @paramLabel withALAssetURLs
     * @paramLabel options
     */
    static fetchAssets(withALAssetURLs: Foundation.URL[], options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHAsset>;
    constructor();
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    requestContentEditingInput(_with: Photos.PHContentEditingInputRequestOptions, completionHandler: (param0: [Photos.PHContentEditingInput, ])=> void): Swift.Int;
    /**
     * @paramLabel _
     */
    cancelContentEditingInputRequest(param1: Swift.Int): void;
}