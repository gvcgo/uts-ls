import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An abstract class that defines the interface for a metadata body object.
 */
export class AVMetadataBodyObject extends AVFoundation.AVMetadataObject{
    /**
     * An integer value that defines the unique identifier of an object in a picture.
     */
    bodyID: Swift.Int
}