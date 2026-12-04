import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * An object used to identify a cellular call and determine its state.
 */
export class CTCall extends ObjectiveC.NSObject{
    /**
     * The state of the cellular call.
     */
    callState: Swift.String
    /**
     * A unique identifier for the cellular call.
     */
    callID: Swift.String
    constructor();
}