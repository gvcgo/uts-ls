import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAssetSourceType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static typeUserLibrary: Photos.PHAssetSourceType
    static typeCloudShared: Photos.PHAssetSourceType
    static typeiTunesSynced: Photos.PHAssetSourceType
}