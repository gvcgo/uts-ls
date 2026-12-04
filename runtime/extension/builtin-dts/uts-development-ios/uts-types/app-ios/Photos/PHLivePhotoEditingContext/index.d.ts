import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as ImageIO from 'ImageIO';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as CoreImage from 'CoreImage';
import * as Photos from 'Photos';

export class PHLivePhotoEditingContext extends ObjectiveC.NSObject{
    /**
     * @paramLabel livePhotoEditingInput
     */
    constructor(livePhotoEditingInput: Photos.PHContentEditingInput);
    fullSizeImage: CoreImage.CIImage
    duration: CoreMedia.CMTime
    photoTime: CoreMedia.CMTime
    frameProcessor: (param0: [Photos.PHLivePhotoFrame, Swift.AutoreleasingUnsafeMutablePointer])=> CoreImage.CIImage
    audioVolume: Swift.Float
    orientation: ImageIO.CGImagePropertyOrientation
    /**
     * @paramLabel withTargetSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    prepareLivePhotoForPlayback(withTargetSize: CoreFoundation.CGSize, options: , completionHandler: (param0: [Photos.PHLivePhoto, Error])=> void): void;
    /**
     * @paramLabel targetSize
     * @paramLabel options
     */
    livePhotoForPlayback(targetSize: CoreFoundation.CGSize, options: ): Photos.PHLivePhoto;
    /**
     * @paramLabel to
     * @paramLabel options
     * @paramLabel completionHandler
     */
    saveLivePhoto(to: Photos.PHContentEditingOutput, options: , completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel to
     * @paramLabel options
     */
    saveLivePhoto(to: Photos.PHContentEditingOutput, options: ): void;
    cancel(): void;
}