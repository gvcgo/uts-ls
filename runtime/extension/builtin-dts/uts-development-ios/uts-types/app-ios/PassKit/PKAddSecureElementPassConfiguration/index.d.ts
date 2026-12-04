import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object that describes the configuration of a secure element payment pass.
 */
export class PKAddSecureElementPassConfiguration extends ObjectiveC.NSObject{
    /**
     * An opaque value for the configuration.
     */
    issuerIdentifier: Swift.String
    /**
     * The configuration’s localized description.
     */
    localizedDescription: Swift.String
}