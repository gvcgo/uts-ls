import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a parameter event on a music track’s destination.
 */
export class AVParameterEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates an event with a parameter identifier, scope, element, and value for the parameter to set.
     * @paramLabel parameterID
     * @paramLabel scope
     * @paramLabel element
     * @paramLabel value
     */
    constructor(parameterID: Swift.UInt32, scope: Swift.UInt32, element: Swift.UInt32, value: Swift.Float);
    /**
     * The identifier of the parameter.
     */
    parameterID: Swift.UInt32
    /**
     * The audio unit scope for the parameter.
     */
    scope: Swift.UInt32
    /**
     * The element index in the scope.
     */
    element: Swift.UInt32
    /**
     * The value of the parameter to set.
     */
    value: Swift.Float
    /**
     * Creates an event with a parameter identifier, scope, element, and value for the parameter to set.
     */
    constructor();
}