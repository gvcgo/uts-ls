import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * Barcode information detected by a metadata capture output.
 */
export class AVMetadataMachineReadableCodeObject extends AVFoundation.AVMetadataObject{
    /**
     * Returns the error-corrected data decoded into a human-readable string.
     */
    stringValue: Swift.String
    /**
     * A Swift array of corner points.
     */
    corners: CoreFoundation.CGPoint[]
}