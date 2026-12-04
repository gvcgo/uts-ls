import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that mediates resource requests from a URL asset.
 */
export class AVAssetResourceLoader extends ObjectiveC.NSObject{
    /**
     * Sets the delegate and dispatch queue to use with the resource loader. 
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVAssetResourceLoaderDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The delegate object to use when handling resource requests.
     */
    delegate: AVFoundation.AVAssetResourceLoaderDelegate
    /**
     * The dispatch queue to use when handling resource requests. 
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * A Boolean value that indicates whether content keys will be loaded as quickly as possible.
     */
    preloadsEligibleContentKeys: Swift.Bool
}