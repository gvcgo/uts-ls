import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A button that displays a stylized title.
 */
export class CPTextButton extends ObjectiveC.NSObject{
    /**
     * Creates a button that displays a title in a specific style.
     * @paramLabel title
     * @paramLabel textStyle
     * @paramLabel handler
     */
    constructor(title: Swift.String, textStyle: CarPlay.CPTextButtonStyle, handler: (param0: (CarPlay.CPTextButton))=> void);
    /**
     * The text the button displays.
     */
    title: Swift.String
    /**
     * The text style the button applies to its title.
     */
    textStyle: CarPlay.CPTextButtonStyle
}