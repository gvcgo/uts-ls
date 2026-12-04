import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing the call stack for an exception.
 */
export class MXCallStackTree extends ObjectiveC.NSObject{
    /**
     * Returns the contents of the stack tree in JSON format.
     */
    jsonRepresentation(): Foundation.Data;
    constructor();
}