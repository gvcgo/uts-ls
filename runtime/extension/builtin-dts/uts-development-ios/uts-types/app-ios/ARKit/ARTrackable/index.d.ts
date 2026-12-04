import * as Swift from 'Swift';

/**
 * An interface for objects that track the location of real-world objects or locations. 
 */
export interface ARTrackable<ARTrackable> extends NSObjectProtocol{
    /**
     * A Boolean value that indicates whether the object’s transform is valid.
     */
    isTracked: Swift.Bool
}