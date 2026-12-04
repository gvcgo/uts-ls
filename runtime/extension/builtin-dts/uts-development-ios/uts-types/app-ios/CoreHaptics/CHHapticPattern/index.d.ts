export * from "./Key"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreHaptics from 'CoreHaptics';
import * as Swift from 'Swift';

/**
 * An object representing a haptic waveform.
 */
export class CHHapticPattern extends ObjectiveC.NSObject{
    /**
     * The duration of the haptic pattern, in seconds.
     */
    duration: Swift.Double
    /**
     * Creates a haptic pattern from a property list dictionary.
     * @paramLabel events
     * @paramLabel parameters
     */
    constructor(events: CoreHaptics.CHHapticEvent[], parameters: CoreHaptics.CHHapticDynamicParameter[]);
    /**
     * Creates a haptic pattern from a property list dictionary.
     * @paramLabel events
     * @paramLabel parameterCurves
     */
    constructor(events: CoreHaptics.CHHapticEvent[], parameterCurves: CoreHaptics.CHHapticParameterCurve[]);
    /**
     * Creates a haptic pattern from a property list dictionary.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Creates a haptic pattern from a property list dictionary.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Returns the dictionary representation of the haptic pattern.
     */
    exportDictionary(): ;
}