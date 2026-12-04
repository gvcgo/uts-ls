import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * Methods for receiving depth data produced by a depth capture output.
 */
export interface AVCaptureDepthDataOutputDelegate<AVCaptureDepthDataOutputDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that captured depth data was not processed.
     * @paramLabel _
     * @paramLabel didOutput
     * @paramLabel timestamp
     * @paramLabel connection
     */
    depthDataOutput<AVCaptureDepthDataOutputDelegate>(param1: AVFoundation.AVCaptureDepthDataOutput, didOutput: AVFoundation.AVDepthData, timestamp: CoreMedia.CMTime, connection: AVFoundation.AVCaptureConnection): void;
    /**
     * Informs the delegate that captured depth data was not processed.
     * @paramLabel _
     * @paramLabel didDrop
     * @paramLabel timestamp
     * @paramLabel connection
     * @paramLabel reason
     */
    depthDataOutput<AVCaptureDepthDataOutputDelegate>(param1: AVFoundation.AVCaptureDepthDataOutput, didDrop: AVFoundation.AVDepthData, timestamp: CoreMedia.CMTime, connection: AVFoundation.AVCaptureConnection, reason: AVFoundation.AVCaptureOutput.DataDroppedReason): void;
}