export * from "./ObjectType"

import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * The abstract superclass for objects provided by a metadata capture output.
 */
export class AVMetadataObject extends ObjectiveC.NSObject{
    /**
     * The media time value associated with the metadata object.
     */
    time: CoreMedia.CMTime
    /**
     * The duration of the media associated with this metadata object.
     */
    duration: CoreMedia.CMTime
    /**
     * The bounding rectangle associated with the metadata.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The type of metadata that this object provides.
     */
    type: AVFoundation.AVMetadataObject.ObjectType
}