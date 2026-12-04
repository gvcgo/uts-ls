import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes an audio unit parameter automation event.
 */
export class ParameterEvent{
    constructor();
    /**
     * @paramLabel parameterID
     * @paramLabel scope
     * @paramLabel element
     * @paramLabel value
     */
    constructor(parameterID: Swift.UInt32, scope: Swift.UInt32, element: Swift.UInt32, value: Swift.Float);
}