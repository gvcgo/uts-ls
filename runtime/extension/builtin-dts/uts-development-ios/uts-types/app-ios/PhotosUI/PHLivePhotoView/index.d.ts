import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';
import * as PhotosUI from 'PhotosUI';
import * as UIKit from 'UIKit';

export class PHLivePhotoView extends UIKit.UIView{
    /**
     * @paramLabel options
     */
    static livePhotoBadgeImage(options: PhotosUI.PHLivePhotoBadgeOptions): UIKit.UIImage;
    delegate: PhotosUI.PHLivePhotoViewDelegate
    livePhoto: Photos.PHLivePhoto
    isMuted: Swift.Bool
    playbackGestureRecognizer: UIKit.UIGestureRecognizer
    /**
     * @paramLabel with
     */
    startPlayback(_with: PhotosUI.PHLivePhotoViewPlaybackStyle): void;
    stopPlayback(): void;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}