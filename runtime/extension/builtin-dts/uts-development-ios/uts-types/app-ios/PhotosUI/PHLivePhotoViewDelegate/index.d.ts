import * as UIKit from 'UIKit';
import * as PhotosUI from 'PhotosUI';
import * as Swift from 'Swift';

export interface PHLivePhotoViewDelegate<PHLivePhotoViewDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel canBeginPlaybackWith
     */
    livePhotoView<PHLivePhotoViewDelegate>(param1: PhotosUI.PHLivePhotoView, canBeginPlaybackWith: PhotosUI.PHLivePhotoViewPlaybackStyle): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel willBeginPlaybackWith
     */
    livePhotoView<PHLivePhotoViewDelegate>(param1: PhotosUI.PHLivePhotoView, willBeginPlaybackWith: PhotosUI.PHLivePhotoViewPlaybackStyle): void;
    /**
     * @paramLabel _
     * @paramLabel didEndPlaybackWith
     */
    livePhotoView<PHLivePhotoViewDelegate>(param1: PhotosUI.PHLivePhotoView, didEndPlaybackWith: PhotosUI.PHLivePhotoViewPlaybackStyle): void;
    /**
     * @paramLabel _
     * @paramLabel extraMinimumTouchDurationFor
     * @paramLabel with
     */
    livePhotoView<PHLivePhotoViewDelegate>(param1: PhotosUI.PHLivePhotoView, extraMinimumTouchDurationFor: UIKit.UITouch, _with: PhotosUI.PHLivePhotoViewPlaybackStyle): Swift.Double;
}