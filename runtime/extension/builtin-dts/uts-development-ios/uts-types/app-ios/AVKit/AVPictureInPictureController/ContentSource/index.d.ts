import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as AVFoundation from 'AVFoundation';
import * as AVKit from 'AVKit';

export namespace AVPictureInPictureController{
    /**
     * An object that represents the source of the content to present in Picture in Picture.
     */
    export class ContentSource extends ObjectiveC.NSObject{
        /**
         * Creates a content source with an active video call.
         * @paramLabel playerLayer
         */
        constructor(playerLayer: AVFoundation.AVPlayerLayer);
        /**
         * The presenting player layer.
         */
        playerLayer: AVFoundation.AVPlayerLayer
        /**
         * Creates a content source with an active video call.
         * @paramLabel sampleBufferDisplayLayer
         * @paramLabel playbackDelegate
         */
        constructor(sampleBufferDisplayLayer: AVFoundation.AVSampleBufferDisplayLayer, playbackDelegate: AVKit.AVPictureInPictureSampleBufferPlaybackDelegate);
        /**
         * The presenting sample buffer display layer.
         */
        sampleBufferDisplayLayer: AVFoundation.AVSampleBufferDisplayLayer
        /**
         * A delegate object that responds to sample buffer playback events.
         */
        sampleBufferPlaybackDelegate: AVKit.AVPictureInPictureSampleBufferPlaybackDelegate
        /**
         * Creates a content source with an active video call.
         * @paramLabel activeVideoCallSourceView
         * @paramLabel contentViewController
         */
        constructor(activeVideoCallSourceView: UIKit.UIView, contentViewController: AVKit.AVPictureInPictureVideoCallViewController);
        /**
         * The view that contains the video content of the call.
         */
        activeVideoCallSourceView: UIKit.UIView
        /**
         * The view controller that presents the video call content.
         */
        activeVideoCallContentViewController: AVKit.AVPictureInPictureVideoCallViewController
    }
}