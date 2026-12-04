import * as Swift from 'Swift';
import * as PhotosUI from 'PhotosUI';

export class PHLivePhotoBadgeOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static overContent: PhotosUI.PHLivePhotoBadgeOptions
    static liveOff: PhotosUI.PHLivePhotoBadgeOptions
}