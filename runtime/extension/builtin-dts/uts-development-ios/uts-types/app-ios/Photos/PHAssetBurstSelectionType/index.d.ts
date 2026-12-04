import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAssetBurstSelectionType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static autoPick: Photos.PHAssetBurstSelectionType
    static userPick: Photos.PHAssetBurstSelectionType
}