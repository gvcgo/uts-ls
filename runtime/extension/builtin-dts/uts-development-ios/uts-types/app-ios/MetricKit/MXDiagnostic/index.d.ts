import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetricKit from 'MetricKit';

/**
 * An abstract data class for a diagnostic.
 */
export class MXDiagnostic extends ObjectiveC.NSObject{
    /**
     * A set of system-level information for the device.
     */
    metaData: MetricKit.MXMetaData
    /**
     * The value of the bundle version key in the app’s property list.
     */
    applicationVersion: Swift.String
    /**
     * Returns the contents of the diagnostic in JSON format.
     */
    jsonRepresentation(): Foundation.Data;
    /**
     * Returns the contents of a diagnostic as a dictionary.
     */
    dictionaryRepresentation(): ;
    constructor();
}