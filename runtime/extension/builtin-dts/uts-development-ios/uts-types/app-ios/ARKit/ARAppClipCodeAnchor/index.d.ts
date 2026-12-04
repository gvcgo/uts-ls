export * from "./URLDecodingState"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';
import * as Foundation from 'Foundation';

/**
 * An anchor that tracks the position and orientation of an App Clip Code in the physical environment.
 */
export class ARAppClipCodeAnchor extends ARKit.ARAnchor{
    /**
     * The URL encoded in an App Clip Code. 
     */
    url: Foundation.URL
    /**
     * A state that indicates the process of decoding an App Clip Code URL.
     */
    urlDecodingState: ARKit.ARAppClipCodeAnchor.URLDecodingState
    /**
     * The App Clip Code's radius in meters.
     */
    radius: Swift.Float
}