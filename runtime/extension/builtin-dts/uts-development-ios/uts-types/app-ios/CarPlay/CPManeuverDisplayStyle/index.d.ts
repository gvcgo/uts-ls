import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A display style that determines the visual layout for a maneuver.
 */
export class CPManeuverDisplayStyle{
    /**
     * Initializes a maneuver display style using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * The symbol appears before the instructions for the maneuver.
     */
    static leadingSymbol: CarPlay.CPManeuverDisplayStyle
    /**
     * The symbol appears after the instructions for the maneuver.
     */
    static trailingSymbol: CarPlay.CPManeuverDisplayStyle
    /**
     * Only the symbol appears for the maneuver.
     */
    static symbolOnly: CarPlay.CPManeuverDisplayStyle
    /**
     * Only the instructions appear for the maneuver.
     */
    static instructionOnly: CarPlay.CPManeuverDisplayStyle
}