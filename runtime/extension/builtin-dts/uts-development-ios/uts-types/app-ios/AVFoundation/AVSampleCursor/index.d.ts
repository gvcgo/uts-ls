import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * An object that provides information about the media sample at the cursor’s current position.
 */
export class AVSampleCursor extends ObjectiveC.NSObject{
    /**
     * Moves the cursor a given number of samples in decode order.
     * @paramLabel byCount
     */
    stepInDecodeOrder(byCount: Swift.Int64): Swift.Int64;
    /**
     * Moves the cursor a given number of samples in presentation order.
     * @paramLabel byCount
     */
    stepInPresentationOrder(byCount: Swift.Int64): Swift.Int64;
    /**
     * Moves the cursor by a given delta time on the presentation timeline.
     * @paramLabel byDecodeTime
     * @paramLabel wasPinned
     */
    step(byDecodeTime: CoreMedia.CMTime, wasPinned: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): CoreMedia.CMTime;
    /**
     * Moves the cursor by a given delta time on the presentation timeline.
     * @paramLabel byPresentationTime
     * @paramLabel wasPinned
     */
    step(byPresentationTime: CoreMedia.CMTime, wasPinned: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>): CoreMedia.CMTime;
    /**
     * The presentation timestamp of the sample at the current position of the cursor.
     */
    presentationTimeStamp: CoreMedia.CMTime
    /**
     * The decode timestamp of the sample at the current position of the cursor.
     */
    decodeTimeStamp: CoreMedia.CMTime
    /**
     * Compares the relative positions of two sample cursors and returns their relative positions.
     * @paramLabel withPositionOf
     */
    comparePositionInDecodeOrder(withPositionOf: AVFoundation.AVSampleCursor): Foundation.ComparisonResult;
    /**
     * Determines whether a sample earlier in decode order can have a presentation timestamp later than that of the specified sample cursor.
     * @paramLabel laterThan
     */
    maySamplesWithEarlierDecodeTimeStampsHavePresentationTimeStamps(laterThan: AVFoundation.AVSampleCursor): Swift.Bool;
    /**
     * Determines whether a sample later in decode order can have a presentation timestamp earlier than that of the specified sample cursor.
     * @paramLabel earlierThan
     */
    maySamplesWithLaterDecodeTimeStampsHavePresentationTimeStamps(earlierThan: AVFoundation.AVSampleCursor): Swift.Bool;
    /**
     * The presentation duration of the sample at the cursor’s current position.
     */
    currentSampleDuration: CoreMedia.CMTime
    /**
     * Returns the format description of the sample at the cursor’s current position.
     */
    copyCurrentSampleFormatDescription(): CoreMedia.CMFormatDescription;
    /**
     * The synchronization information for the current sample for consideration when resynchronizing a decoder.
     */
    currentSampleSyncInfo: AVFoundation.AVSampleCursorSyncInfo
    /**
     * The dependency information that describes relationships between a media sample and other media samples in the same sample sequence.
     */
    currentSampleDependencyInfo: AVFoundation.AVSampleCursorDependencyInfo
    /**
     * A dictionary of dependency-related sample buffer attachments.
     */
    currentSampleDependencyAttachments: 
    /**
     * The independent decodability information for the audio sample.
     */
    currentSampleAudioDependencyInfo: AVFoundation.AVSampleCursorAudioDependencyInfo
    /**
     * The number of samples prior to the current sample, in decode order, the decoder requires to achieve a coherent output at the current decode time.
     */
    samplesRequiredForDecoderRefresh: Swift.Int
    /**
     * The URL of the storage container of the current sample and other samples to load in the same operation as a chunk.
     */
    currentChunkStorageURL: Foundation.URL
    /**
     * The sample range in the storage container to load together with the current sample as a chunk.
     */
    currentChunkStorageRange: AVFoundation.AVSampleCursorStorageRange
    /**
     * A value that provides information about the chunk of samples to which the current sample belongs.
     */
    currentChunkInfo: AVFoundation.AVSampleCursorChunkInfo
    /**
     * The index of the current sample within the chunk to which it belongs.
     */
    currentSampleIndexInChunk: Swift.Int64
    /**
     * The offset and length of the current sample in the current chunk storage URL.
     */
    currentSampleStorageRange: AVFoundation.AVSampleCursorStorageRange
}