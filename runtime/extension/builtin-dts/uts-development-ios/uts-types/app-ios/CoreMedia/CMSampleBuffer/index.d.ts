export * from "./NotificationKey"
export * from "./AttachmentKey"
export * from "./SingleSampleBuffers"
export * from "./SampleAttachmentsArray"
export * from "./PerSampleAttachmentsDictionary"
export * from "./DataReadiness"
export * from "./Flags"
export * from "./Error"

import * as Foundation from 'Foundation';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as CoreAudio from 'CoreAudio';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that models a buffer of media data.
 */
export class CMSampleBuffer{
    /**
     * The attachments for this sample buffer.
     */
    attachments: CoreMedia.CMAttachmentBearerAttachments
    /**
     * @paramLabel to
     */
    propagateAttachments<T>(to: T): void;
    /**
     * Returns the type identifier of sample buffer objects.
     */
    static typeID: Swift.UInt
    /**
     * Creates a block buffer that contains a copy of the data from an audio buffer list, and sets it as the sample buffer’s data.
     * @paramLabel _
     */
    setDataBuffer(param1: CoreMedia.CMBlockBuffer): void;
    /**
     * A block buffer that contains the media data.
     */
    dataBuffer: CoreMedia.CMBlockBuffer
    /**
     * An image buffer that contains the media data.
     */
    imageBuffer: CoreVideo.CVBuffer
    /**
     * Creates a block buffer that contains a copy of the data from an audio buffer list, and sets it as the sample buffer’s data.
     * @paramLabel fromAudioBufferList
     * @paramLabel blockBufferMemoryAllocator
     * @paramLabel flags
     */
    setDataBuffer(fromAudioBufferList: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>, blockBufferMemoryAllocator: CoreFoundation.CFAllocator, flags: CoreMedia.CMSampleBuffer.Flags): void;
    /**
     * @paramLabel blockBufferMemoryAllocator
     * @paramLabel flags
     * @paramLabel body
     */
    withAudioBufferList<R>(blockBufferMemoryAllocator: CoreFoundation.CFAllocator, flags: CoreMedia.CMSampleBuffer.Flags, body: (param0: [CoreAudio.UnsafeMutableAudioBufferListPointer, CoreMedia.CMBlockBuffer])=> R): R;
    /**
     * Creates an array of audio stream packet descriptions for the variable bytes per packet or variable frames per packet audio data in a sample buffer.
     */
    audioStreamPacketDescriptions(): CoreAudioTypes.AudioStreamPacketDescription[];
    /**
     * @paramLabel _
     */
    withUnsafeAudioStreamPacketDescriptions<R>(param1: (param0: (Swift.UnsafeBufferPointer<CoreAudioTypes.AudioStreamPacketDescription>))=> R): R;
    /**
     * Copies PCM audio data from a sample buffer into a prepopulated audio buffer list.
     * @paramLabel fromRange
     * @paramLabel into
     */
    copyPCMData(fromRange: Swift.Range<Swift.Int>, into: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): void;
    /**
     * A value that indicates the status of the data the sample buffer contains.
     */
    dataReadiness: CoreMedia.CMSampleBuffer.DataReadiness
    /**
     * Sets the status of the sample buffer’s data.
     * @paramLabel _
     */
    setDataReadiness(param1: CoreMedia.CMSampleBuffer.DataReadiness): void;
    /**
     * Makes the sample buffer’s data ready for use by calling its handler closure.
     */
    makeDataReady(): void;
    /**
     * Associates a sample buffer’s data readiness with that of another sample buffer.
     * @paramLabel _
     */
    trackDataReadiness(param1: CoreMedia.CMSampleBuffer): void;
    /**
     * Invalidates a sample buffer by calling its invalidation handler.
     */
    invalidate(): void;
    /**
     * Sets a closure for the sample buffer to call when it’s invalidated.
     * @paramLabel _
     */
    setInvalidateHandler(param1: (param0: (CoreMedia.CMSampleBuffer))=> void): void;
    /**
     * A Boolean value that indicates whether the sample buffer is valid.
     */
    isValid: Swift.Bool
    /**
     * The number of media samples the buffer contains.
     */
    numSamples: Swift.Int
    /**
     * The total duration of a sample buffer.
     */
    duration: CoreMedia.CMTime
    /**
     * The sample presentation timestamp that’s the earliest numerically in the sample buffer.
     */
    presentationTimeStamp: CoreMedia.CMTime
    /**
     * The decode timestamp of the first sample in the buffer.
     */
    decodeTimeStamp: CoreMedia.CMTime
    /**
     * The output duration of the sample buffer.
     */
    outputDuration: CoreMedia.CMTime
    /**
     * The output presentation timestamp of a sample buffer.
     */
    outputPresentationTimeStamp: CoreMedia.CMTime
    /**
     * Sets an output presentation timestamp to use in place of a calculated value.
     * @paramLabel _
     */
    setOutputPresentationTimeStamp(param1: CoreMedia.CMTime): void;
    /**
     * The output decode timestamp for a sample buffer.
     */
    outputDecodeTimeStamp: CoreMedia.CMTime
    /**
     * Retrieves an array of sample timing information structures that represents each sample in a sample buffer.
     */
    sampleTimingInfos(): CoreMedia.CMSampleTimingInfo[];
    /**
     * Retrieves an array of output sample timing information structures that represents each sample in a sample buffer.
     */
    outputSampleTimingInfos(): CoreMedia.CMSampleTimingInfo[];
    /**
     * Returns sample timing information for a sample at the specified index.
     * @paramLabel at
     */
    sampleTimingInfo(at: Swift.Int): CoreMedia.CMSampleTimingInfo;
    /**
     * Retrieves an array of sample sizes that represents each sample in a sample buffer.
     */
    sampleSizes(): Swift.Int[];
    /**
     * Returns the size of a sample in bytes.
     * @paramLabel at
     */
    sampleSize(at: Swift.Int): Swift.Int;
    /**
     * The total size in bytes of sample data in the buffer.
     */
    totalSampleSize: Swift.Int
    /**
     * An object that describes the details of the media data.
     */
    formatDescription: CoreMedia.CMFormatDescription
    /**
     * An array of sample attachments.
     */
    sampleAttachments: CoreMedia.CMSampleBuffer.SampleAttachmentsArray
    /**
     * Returns all samples in a sample buffer.
     */
    singleSampleBuffers(): CoreMedia.CMSampleBuffer.SingleSampleBuffers;
    /**
     * A notification the system posts when a sample buffer’s data becomes ready.
     */
    static dataBecameReady: Foundation.NSNotification.Name
    /**
     * A notification the system posts when a sample buffer fails to load its data.
     */
    static dataFailed: Foundation.NSNotification.Name
}