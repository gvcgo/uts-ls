import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * Defines a text transformation that can affect the visual appearance of a string.
 */
export class UIConfigurationTextAttributesTransformer{
    /**
     * A closure that defines the text transformation.
     */
    transform: (param0: (Foundation.AttributeContainer))=> Foundation.AttributeContainer
    /**
     * Creates a new text attributes transformer.
     * @paramLabel _
     */
    constructor(param1: (param0: (Foundation.AttributeContainer))=> Foundation.AttributeContainer);
    /**
     * Calls the transform closure of the text attributes transformer.
     * @paramLabel _
     */
    callAsFunction(param1: Foundation.AttributeContainer): Foundation.AttributeContainer;
}