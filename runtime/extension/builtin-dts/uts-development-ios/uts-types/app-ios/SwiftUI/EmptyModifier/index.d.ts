import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * An empty, or identity, modifier, used during development to switch
 
modifiers at compile time.
 */
export class EmptyModifier{
    static identity: SwiftUI.EmptyModifier
    constructor();
    /**
     * Gets the current body of the caller.
     * @paramLabel content
     */
    body(content: SwiftUI._ViewModifier_Content<SwiftUI.EmptyModifier>): Swift.Never;
}