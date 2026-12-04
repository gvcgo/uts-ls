import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHCollection extends Photos.PHObject{
    canContainAssets: Swift.Bool
    canContainCollections: Swift.Bool
    localizedTitle: Swift.String
    /**
     * @paramLabel _
     */
    canPerform(param1: Photos.PHCollectionEditOperation): Swift.Bool;
    /**
     * @paramLabel in
     * @paramLabel options
     */
    static fetchCollections(_in: Photos.PHCollectionList, options: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollection>;
    /**
     * @paramLabel with
     */
    static fetchTopLevelUserCollections(_with: Photos.PHFetchOptions): Photos.PHFetchResult<Photos.PHCollection>;
    constructor();
}