import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHCachingImageManager extends Photos.PHImageManager{
    allowsCachingHighQualityImages: Swift.Bool
    /**
     * @paramLabel for
     * @paramLabel targetSize
     * @paramLabel contentMode
     * @paramLabel options
     */
    startCachingImages(_for: Photos.PHAsset[], targetSize: CoreFoundation.CGSize, contentMode: Photos.PHImageContentMode, options: Photos.PHImageRequestOptions): void;
    /**
     * @paramLabel for
     * @paramLabel targetSize
     * @paramLabel contentMode
     * @paramLabel options
     */
    stopCachingImages(_for: Photos.PHAsset[], targetSize: CoreFoundation.CGSize, contentMode: Photos.PHImageContentMode, options: Photos.PHImageRequestOptions): void;
    stopCachingImagesForAllAssets(): void;
    constructor();
}