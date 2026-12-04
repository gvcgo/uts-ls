import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreFoundation from 'CoreFoundation';
import * as ImageIO from 'ImageIO';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHImageManager extends ObjectiveC.NSObject{
    static default(): Photos.PHImageManager;
    /**
     * @paramLabel for
     * @paramLabel options
     * @paramLabel resultHandler
     */
    requestImageDataAndOrientation(_for: Photos.PHAsset, options: Photos.PHImageRequestOptions, resultHandler: (param0: [Foundation.Data, Swift.String, ImageIO.CGImagePropertyOrientation, ])=> void): Swift.Int32;
    /**
     * @paramLabel _
     */
    cancelImageRequest(param1: Swift.Int32): void;
    /**
     * @paramLabel for
     * @paramLabel targetSize
     * @paramLabel contentMode
     * @paramLabel options
     * @paramLabel resultHandler
     */
    requestLivePhoto(_for: Photos.PHAsset, targetSize: CoreFoundation.CGSize, contentMode: Photos.PHImageContentMode, options: Photos.PHLivePhotoRequestOptions, resultHandler: (param0: [Photos.PHLivePhoto, ])=> void): Swift.Int32;
    /**
     * @paramLabel forVideo
     * @paramLabel options
     * @paramLabel resultHandler
     */
    requestPlayerItem(forVideo: Photos.PHAsset, options: Photos.PHVideoRequestOptions, resultHandler: (param0: [AVFoundation.AVPlayerItem, ])=> void): Swift.Int32;
    /**
     * @paramLabel forVideo
     * @paramLabel options
     * @paramLabel exportPreset
     * @paramLabel resultHandler
     */
    requestExportSession(forVideo: Photos.PHAsset, options: Photos.PHVideoRequestOptions, exportPreset: Swift.String, resultHandler: (param0: [AVFoundation.AVAssetExportSession, ])=> void): Swift.Int32;
    /**
     * @paramLabel forVideo
     * @paramLabel options
     * @paramLabel resultHandler
     */
    requestAVAsset(forVideo: Photos.PHAsset, options: Photos.PHVideoRequestOptions, resultHandler: (param0: [AVFoundation.AVAsset, AVFoundation.AVAudioMix, ])=> void): Swift.Int32;
    constructor();
}