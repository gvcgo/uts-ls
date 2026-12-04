import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * Methods you can implement to provide alternative attributed-string output.
 */
export interface AVPlayerItemLegibleOutputPushDelegate<AVPlayerItemLegibleOutputPushDelegate> extends AVPlayerItemOutputPushDelegate, NSObjectProtocol{
    /**
     * Asks the delegate to process the delivery of new textual samples.
     * @paramLabel _
     * @paramLabel didOutputAttributedStrings
     * @paramLabel nativeSampleBuffers
     * @paramLabel forItemTime
     */
    legibleOutput<AVPlayerItemLegibleOutputPushDelegate>(param1: AVFoundation.AVPlayerItemLegibleOutput, didOutputAttributedStrings: Foundation.NSAttributedString[], nativeSampleBuffers: any[], forItemTime: CoreMedia.CMTime): void;
}