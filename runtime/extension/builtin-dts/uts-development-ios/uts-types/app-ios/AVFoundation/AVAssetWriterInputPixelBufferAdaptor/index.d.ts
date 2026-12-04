import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that appends video samples to an asset writer input.
 */
export class AVAssetWriterInputPixelBufferAdaptor extends ObjectiveC.NSObject{
    /**
     * Creates a new pixel buffer adaptor to receive pixel buffers for writing to the output file.
     * @paramLabel assetWriterInput
     * @paramLabel sourcePixelBufferAttributes
     */
    constructor(assetWriterInput: AVFoundation.AVAssetWriterInput, sourcePixelBufferAttributes: );
    /**
     * The asset writer input to which the adaptor appends pixel buffers.
     */
    assetWriterInput: AVFoundation.AVAssetWriterInput
    /**
     * The attributes of the pixel buffers that the pool contains.
     */
    sourcePixelBufferAttributes: 
    /**
     * A pool of pixel buffers to append to the adaptor’s input.
     */
    pixelBufferPool: CoreVideo.CVPixelBufferPool
    /**
     * Appends a pixel buffer to the adaptor.
     * @paramLabel _
     * @paramLabel withPresentationTime
     */
    append(param1: CoreVideo.CVBuffer, withPresentationTime: CoreMedia.CMTime): Swift.Bool;
}