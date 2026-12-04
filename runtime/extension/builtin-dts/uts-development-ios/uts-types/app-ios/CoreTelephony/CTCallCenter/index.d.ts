import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * An object that provides a list of current cellular calls, and provides the ability to respond to state changes for calls.
 */
export class CTCallCenter extends ObjectiveC.NSObject{
    /**
     * An array representing the cellular calls in progress.
     */
    currentCalls: Swift.Set<CoreTelephony.CTCall>
    /**
     * A closure dispatched when a call changes state.
     */
    callEventHandler: (param0: (CoreTelephony.CTCall))=> void
    constructor();
}