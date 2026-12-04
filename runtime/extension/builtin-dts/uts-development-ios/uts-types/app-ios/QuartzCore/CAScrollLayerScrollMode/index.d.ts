import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAScrollLayerScrollMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The receiver is unable to scroll.
     */
    static none: QuartzCore.CAScrollLayerScrollMode
    /**
     * The receiver is able to scroll vertically.
     */
    static vertically: QuartzCore.CAScrollLayerScrollMode
    /**
     * The receiver is able to scroll horizontally.
     */
    static horizontally: QuartzCore.CAScrollLayerScrollMode
    /**
     * The receiver is able to scroll both horizontally and vertically.
     */
    static both: QuartzCore.CAScrollLayerScrollMode
}