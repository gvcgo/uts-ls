import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that creates sample buffers.
 */
export class AVSampleBufferGenerator extends ObjectiveC.NSObject{
    /**
     * Creates a new sample buffer generator.
     * @paramLabel asset
     * @paramLabel timebase
     */
    constructor(asset: AVFoundation.AVAsset, timebase: CoreMedia.CMTimebase);
    /**
     * Creates a sample buffer and attempts to defer I/O for its data.
     * @paramLabel for
     */
    makeSampleBuffer(_for: AVFoundation.AVSampleBufferRequest): CoreMedia.CMSampleBuffer;
    /**
     * Creates a batch object to handle generating multiple sample buffers.
     */
    makeBatch(): AVFoundation.AVSampleBufferGeneratorBatch;
    /**
     * Creates a sample buffer and attempts to defer I/O for its data.
     * @paramLabel for
     * @paramLabel addTo
     */
    makeSampleBuffer(_for: AVFoundation.AVSampleBufferRequest, addTo: AVFoundation.AVSampleBufferGeneratorBatch): CoreMedia.CMSampleBuffer;
    /**
     * Notifies the sample buffer generator when data is ready for the sample buffer reference or an error has occurred.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    static notifyOfDataReady(_for: CoreMedia.CMSampleBuffer, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Notifies the sample buffer generator when data is ready for the sample buffer reference or an error has occurred.
     * @paramLabel for
     */
    static notifyOfDataReady(_for: CoreMedia.CMSampleBuffer): [Swift.Bool, Error];
}