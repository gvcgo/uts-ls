import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * Key used to specify the identifier and label associated with
 
an entry of additional accessibility information.
 */
export class AccessibilityCustomContentKey{
    /**
     * Create an 
 with the specified label and
 
identifier.
     * @paramLabel _
     * @paramLabel id
     */
    constructor(param1: SwiftUI.Text, id: Swift.String);
    /**
     * Create an 
 with the specified label and
 
identifier.
     * @paramLabel _
     * @paramLabel id
     */
    constructor(param1: SwiftUI.LocalizedStringKey, id: Swift.String);
    /**
     * Create an 
 with the specified label and
 
identifier.
     * @paramLabel _
     */
    constructor(param1: SwiftUI.LocalizedStringKey);
}