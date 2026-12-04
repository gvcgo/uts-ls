import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A protocol for requiring decryption keys for media data.
 */
export interface AVContentKeyRecipient<AVContentKeyRecipient>{
    /**
     * Tells the recipient that a content key is available.
     * @paramLabel _
     * @paramLabel didProvide
     */
    contentKeySession<AVContentKeyRecipient>(param1: AVFoundation.AVContentKeySession, didProvide: AVFoundation.AVContentKey): void;
    /**
     * A Boolean value that indicates whether the recipient requires decryption keys for media data to enable processing.
     */
    mayRequireContentKeysForMediaDataProcessing: Swift.Bool
}