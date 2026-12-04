import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object representing a single salient area in a picture.
 */
export class AVMetadataSalientObject extends AVFoundation.AVMetadataObject{
    /**
     * An integer value that defines the unique identifier of an object in a picture.
     */
    objectID: Swift.Int
}