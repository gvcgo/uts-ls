export * from "./Kind"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';

/**
 * A progress reporting capability supported by a context.
 */
export class CLSProgressReportingCapability extends ClassKit.CLSObject{
    /**
     * The kind of progress reporting capability.
     */
    kind: ClassKit.CLSProgressReportingCapability.Kind
    /**
     * A description of the capability presented to teachers.
     */
    details: Swift.String
    /**
     * Creates a new progress reporting capability of the given type with a descriptive string.
     * @paramLabel kind
     * @paramLabel details
     */
    constructor(kind: ClassKit.CLSProgressReportingCapability.Kind, details: Swift.String);
}