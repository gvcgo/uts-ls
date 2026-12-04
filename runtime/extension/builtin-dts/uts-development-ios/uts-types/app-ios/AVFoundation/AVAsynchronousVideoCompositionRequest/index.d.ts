import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that contains information a video compositor needs to render an output pixel buffer.
 */
export class AVAsynchronousVideoCompositionRequest extends ObjectiveC.NSObject{
    /**
     * The rendering context of the video composition.
     */
    renderContext: AVFoundation.AVVideoCompositionRenderContext
    /**
     * A time for which to compose the frame.
     */
    compositionTime: CoreMedia.CMTime
    /**
     * The identifiers of tracks that contain source video.
     */
    sourceTrackIDs: Foundation.NSNumber[]
    /**
     * A video composition instruction that indicates how to compose the frame.
     */
    videoCompositionInstruction: AVFoundation.AVVideoCompositionInstructionProtocol
    /**
     * Returns a source pixel buffer for the track that contains the specified identifier.
     * @paramLabel byTrackID
     */
    sourceFrame(byTrackID: Swift.Int32): CoreVideo.CVBuffer;
    /**
     * Returns a source sample buffer for the track that contains the specified identifier.
     * @paramLabel byTrackID
     */
    sourceSampleBuffer(byTrackID: Swift.Int32): CoreMedia.CMSampleBuffer;
    /**
     * Returns a source timed metadata group for the track that contains the specified identifier.
     * @paramLabel byTrackID
     */
    sourceTimedMetadata(byTrackID: Swift.Int32): AVFoundation.AVTimedMetadataGroup;
    /**
     * Finishes the request with an error.
     * @paramLabel withComposedVideoFrame
     */
    finish(withComposedVideoFrame: CoreVideo.CVBuffer): void;
    /**
     * Finishes the request with an error.
     * @paramLabel with
     */
    finish(_with: Error): void;
    /**
     * Cancels the request to compose a video frame.
     */
    finishCancelledRequest(): void;
    constructor();
    /**
     * The identifiers of tracks that contain source sample data.
     */
    sourceSampleDataTrackIDs: Swift.Int32[]
}