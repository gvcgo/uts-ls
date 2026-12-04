import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * Methods you can implement to handle resource-loading requests coming from a URL asset. 
 */
export interface AVAssetResourceLoaderDelegate<AVAssetResourceLoaderDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that a prior authentication challenge has been cancelled.
     * @paramLabel _
     * @paramLabel shouldWaitForLoadingOfRequestedResource
     */
    resourceLoader<AVAssetResourceLoaderDelegate>(param1: AVFoundation.AVAssetResourceLoader, shouldWaitForLoadingOfRequestedResource: AVFoundation.AVAssetResourceLoadingRequest): Swift.Bool;
    /**
     * Informs the delegate that a prior authentication challenge has been cancelled.
     * @paramLabel _
     * @paramLabel shouldWaitForRenewalOfRequestedResource
     */
    resourceLoader<AVAssetResourceLoaderDelegate>(param1: AVFoundation.AVAssetResourceLoader, shouldWaitForRenewalOfRequestedResource: AVFoundation.AVAssetResourceRenewalRequest): Swift.Bool;
    /**
     * Informs the delegate that a prior authentication challenge has been cancelled.
     * @paramLabel _
     * @paramLabel didCancel
     */
    resourceLoader<AVAssetResourceLoaderDelegate>(param1: AVFoundation.AVAssetResourceLoader, didCancel: AVFoundation.AVAssetResourceLoadingRequest): void;
    /**
     * Informs the delegate that a prior authentication challenge has been cancelled.
     * @paramLabel _
     * @paramLabel shouldWaitForResponseTo
     */
    resourceLoader<AVAssetResourceLoaderDelegate>(param1: AVFoundation.AVAssetResourceLoader, shouldWaitForResponseTo: Foundation.URLAuthenticationChallenge): Swift.Bool;
    /**
     * Informs the delegate that a prior authentication challenge has been cancelled.
     * @paramLabel _
     * @paramLabel didCancel
     */
    resourceLoader<AVAssetResourceLoaderDelegate>(param1: AVFoundation.AVAssetResourceLoader, didCancel: Foundation.URLAuthenticationChallenge): void;
}