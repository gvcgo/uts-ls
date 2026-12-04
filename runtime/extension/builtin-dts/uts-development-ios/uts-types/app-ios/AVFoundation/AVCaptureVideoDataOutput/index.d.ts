import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output that records video and provides access to video frames for processing.
 */
export class AVCaptureVideoDataOutput extends AVFoundation.AVCaptureOutput{
    /**
     * Creates a new video file output.
     */
    constructor();
    /**
     * Sets the sample buffer delegate and the queue for invoking callbacks.
     * @paramLabel _
     * @paramLabel queue
     */
    setSampleBufferDelegate(param1: AVFoundation.AVCaptureVideoDataOutputSampleBufferDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The capture object’s delegate.
     */
    sampleBufferDelegate: AVFoundation.AVCaptureVideoDataOutputSampleBufferDelegate
    /**
     * The queue on which the system invokes delegate callbacks.
     */
    sampleBufferCallbackQueue: Dispatch.DispatchQueue
    /**
     * The compression settings for the output.
     */
    videoSettings: 
    /**
     * Specifies the recommended settings for use with an AVAssetWriterInput.
     * @paramLabel writingTo
     */
    recommendedVideoSettingsForAssetWriter(writingTo: AVFoundation.AVFileType): ;
    /**
     * The video codecs the output supports for writing video to the output file.
     * @paramLabel writingTo
     */
    availableVideoCodecTypesForAssetWriter(writingTo: AVFoundation.AVFileType): AVFoundation.AVVideoCodecType[];
    /**
     * Returns a video settings dictionary appropriate for capturing video to be recorded to a file with the specified codec and type.
     * @paramLabel forVideoCodecType
     * @paramLabel assetWriterOutputFileType
     */
    recommendedVideoSettings(forVideoCodecType: AVFoundation.AVVideoCodecType, assetWriterOutputFileType: AVFoundation.AVFileType): ;
    /**
     * The video codecs the output supports.
     */
    availableVideoCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * Indicates whether to drop video frames if they arrive late.
     */
    alwaysDiscardsLateVideoFrames: Swift.Bool
    /**
     * A Boolean value that indicates whether the output automatically configures the size of output buffers.
     */
    automaticallyConfiguresOutputBufferDimensions: Swift.Bool
    /**
     * A Boolean value that indicates whether the output is configured to deliver preview-sized buffers.
     */
    deliversPreviewSizedOutputBuffers: Swift.Bool
    /**
     * The video pixel formats the output supports.
     */
    availableVideoPixelFormatTypes: Swift.UInt32[]
}