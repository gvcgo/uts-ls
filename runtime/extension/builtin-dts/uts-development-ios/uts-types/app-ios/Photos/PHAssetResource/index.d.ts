import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAssetResource extends ObjectiveC.NSObject{
    type: Photos.PHAssetResourceType
    assetLocalIdentifier: Swift.String
    uniformTypeIdentifier: Swift.String
    originalFilename: Swift.String
    pixelWidth: Swift.Int
    pixelHeight: Swift.Int
    /**
     * @paramLabel for
     */
    static assetResources(_for: Photos.PHAsset): Photos.PHAssetResource[];
    /**
     * @paramLabel for
     */
    static assetResources(_for: Photos.PHLivePhoto): Photos.PHAssetResource[];
    constructor();
}