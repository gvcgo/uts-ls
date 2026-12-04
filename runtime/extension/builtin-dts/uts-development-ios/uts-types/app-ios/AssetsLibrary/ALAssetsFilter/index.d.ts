import * as ObjectiveC from 'ObjectiveC';
import * as AssetsLibrary from 'AssetsLibrary';

/**
 * 
 encapsulates filtering criteria to be used when retrieving assets from a group.
 */
export class ALAssetsFilter extends ObjectiveC.NSObject{
    /**
     * Returns a filter that gets all photos in the assets group.
     */
    static allPhotos(): AssetsLibrary.ALAssetsFilter;
    /**
     * Returns a filter that gets all videos in the assets group.
     */
    static allVideos(): AssetsLibrary.ALAssetsFilter;
    /**
     * Returns a filter that gets all assets in the assets group.
     */
    static allAssets(): AssetsLibrary.ALAssetsFilter;
    constructor();
}