import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAssetMediaSubtype{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static photoPanorama: Photos.PHAssetMediaSubtype
    static photoHDR: Photos.PHAssetMediaSubtype
    static photoScreenshot: Photos.PHAssetMediaSubtype
    static photoLive: Photos.PHAssetMediaSubtype
    static photoDepthEffect: Photos.PHAssetMediaSubtype
    static videoStreamed: Photos.PHAssetMediaSubtype
    static videoHighFrameRate: Photos.PHAssetMediaSubtype
    static videoTimelapse: Photos.PHAssetMediaSubtype
    static videoCinematic: Photos.PHAssetMediaSubtype
}