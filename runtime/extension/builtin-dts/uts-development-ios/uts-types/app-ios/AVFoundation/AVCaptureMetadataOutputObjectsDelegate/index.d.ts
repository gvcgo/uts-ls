import * as AVFoundation from 'AVFoundation';

/**
 * Methods for receiving metadata produced by a metadata capture output.
 */
export interface AVCaptureMetadataOutputObjectsDelegate<AVCaptureMetadataOutputObjectsDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that the capture output object emitted new metadata objects. 
     * @paramLabel _
     * @paramLabel didOutput
     * @paramLabel from
     */
    metadataOutput<AVCaptureMetadataOutputObjectsDelegate>(param1: AVFoundation.AVCaptureMetadataOutput, didOutput: AVFoundation.AVMetadataObject[], from: AVFoundation.AVCaptureConnection): void;
}