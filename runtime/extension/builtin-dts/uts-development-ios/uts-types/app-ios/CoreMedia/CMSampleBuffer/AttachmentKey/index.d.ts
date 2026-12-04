import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMSampleBuffer{
    /**
     * Keys that identify sample buffer attachments.
     */
    export class AttachmentKey{
        rawValue: CoreFoundation.CFString
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreFoundation.CFString);
        static resetDecoderBeforeDecoding: CoreMedia.CMSampleBuffer.AttachmentKey
        static drainAfterDecoding: CoreMedia.CMSampleBuffer.AttachmentKey
        static postNotificationWhenConsumed: CoreMedia.CMSampleBuffer.AttachmentKey
        static resumeOutput: CoreMedia.CMSampleBuffer.AttachmentKey
        static transitionID: CoreMedia.CMSampleBuffer.AttachmentKey
        static trimDurationAtStart: CoreMedia.CMSampleBuffer.AttachmentKey
        static trimDurationAtEnd: CoreMedia.CMSampleBuffer.AttachmentKey
        static speedMultiplier: CoreMedia.CMSampleBuffer.AttachmentKey
        static reverse: CoreMedia.CMSampleBuffer.AttachmentKey
        static fillDiscontinuitiesWithSilence: CoreMedia.CMSampleBuffer.AttachmentKey
        static emptyMedia: CoreMedia.CMSampleBuffer.AttachmentKey
        static permanentEmptyMedia: CoreMedia.CMSampleBuffer.AttachmentKey
        static displayEmptyMediaImmediately: CoreMedia.CMSampleBuffer.AttachmentKey
        static endsPreviousSampleDuration: CoreMedia.CMSampleBuffer.AttachmentKey
        static sampleReferenceURL: CoreMedia.CMSampleBuffer.AttachmentKey
        static sampleReferenceByteOffset: CoreMedia.CMSampleBuffer.AttachmentKey
        static gradualDecoderRefresh: CoreMedia.CMSampleBuffer.AttachmentKey
        static droppedFrameReason: CoreMedia.CMSampleBuffer.AttachmentKey
        static droppedFrameReasonInfo: CoreMedia.CMSampleBuffer.AttachmentKey
        static stillImageLensStabilizationInfo: CoreMedia.CMSampleBuffer.AttachmentKey
        static cameraIntrinsicMatrix: CoreMedia.CMSampleBuffer.AttachmentKey
        static forceKeyFrame: CoreMedia.CMSampleBuffer.AttachmentKey
    }
}