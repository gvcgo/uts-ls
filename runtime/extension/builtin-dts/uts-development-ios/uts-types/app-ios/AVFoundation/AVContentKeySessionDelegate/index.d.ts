import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A protocol that handles content key requests.
 */
export interface AVContentKeySessionDelegate<AVContentKeySessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel didProvide
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, didProvide: AVFoundation.AVContentKeyRequest): void;
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel didProvideRenewingContentKeyRequest
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, didProvideRenewingContentKeyRequest: AVFoundation.AVContentKeyRequest): void;
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel didProvide
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, didProvide: AVFoundation.AVPersistableContentKeyRequest): void;
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel didUpdatePersistableContentKey
     * @paramLabel forContentKeyIdentifier
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, didUpdatePersistableContentKey: Foundation.Data, forContentKeyIdentifier: any): void;
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel contentKeyRequest
     * @paramLabel didFailWithError
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, contentKeyRequest: AVFoundation.AVContentKeyRequest, didFailWithError: Error): void;
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel shouldRetry
     * @paramLabel reason
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, shouldRetry: AVFoundation.AVContentKeyRequest, reason: AVFoundation.AVContentKeyRequest.RetryReason): Swift.Bool;
    /**
     * Tells the content key session that the response to a content key requeset was successfully processed.
     * @paramLabel _
     * @paramLabel contentKeyRequestDidSucceed
     */
    contentKeySession<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession, contentKeyRequestDidSucceed: AVFoundation.AVContentKeyRequest): void;
    /**
     * Tells the receiver the content protection session identifier changed.
     * @paramLabel _
     */
    contentKeySessionContentProtectionSessionIdentifierDidChange<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession): void;
    /**
     * Notifies the sender that an expired session report has been generated.
     * @paramLabel _
     */
    contentKeySessionDidGenerateExpiredSessionReport<AVContentKeySessionDelegate>(param1: AVFoundation.AVContentKeySession): void;
}