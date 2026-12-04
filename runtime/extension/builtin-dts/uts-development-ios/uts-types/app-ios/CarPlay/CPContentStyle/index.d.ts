import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * The types of content style that the vehicle allows.
 */
export class CPContentStyle{
    /**
     * Creates a content style from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The indication from the vehicle to draw the content in a light style.
     */
    static light: CarPlay.CPContentStyle
    /**
     * The indication from the vehicle to draw the content in a dark style.
     */
    static dark: CarPlay.CPContentStyle
}