import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

/**
 * A static parameter value that represents a single property of the haptic pattern.
 */
export class CHHapticEventParameter extends ObjectiveC.NSObject{
    /**
     * The haptic parameter ID indicating what type of parameter the current event represents.
     */
    parameterID: CoreHaptics.CHHapticEvent.ParameterID
    /**
     * The value of the parameter.
     */
    value: Swift.Float
    /**
     * Creates a haptic event parameter from its ID and value.
     * @paramLabel parameterID
     * @paramLabel value
     */
    constructor(parameterID: CoreHaptics.CHHapticEvent.ParameterID, value: Swift.Float);
}