import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * The types of limitable user interface elements.
 */
export class CPLimitableUserInterface{
    /**
     * Initializes a limitable user interface element using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Indicates that the car is limiting the keyboard display.
     */
    static keyboard: CarPlay.CPLimitableUserInterface
    /**
     * Indicates that the car is limiting the display of lists.
     */
    static lists: CarPlay.CPLimitableUserInterface
}