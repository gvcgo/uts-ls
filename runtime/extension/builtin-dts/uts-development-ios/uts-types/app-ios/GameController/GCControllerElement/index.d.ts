export * from "./SystemGestureState"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * An input for a physical control, such as a button or thumbstick.
 */
export class GCControllerElement extends ObjectiveC.NSObject{
    /**
     * The enclosing element for this element.
     */
    collection: GameController.GCControllerElement
    /**
     * A Boolean value that indicates whether the element provides analog data.
     */
    isAnalog: Swift.Bool
    /**
     * A Boolean value that indicates whether the user binds the element to a system gesture.
     */
    isBoundToSystemGesture: Swift.Bool
    /**
     * The preferred state for handling input when the user binds the element to a system gesture.
     */
    preferredSystemGestureState: GameController.GCControllerElement.SystemGestureState
    /**
     * A system symbol for the element or the remapped element.
     */
    sfSymbolsName: Swift.String
    /**
     * The localized name for the element or the remapped element.
     */
    localizedName: Swift.String
    /**
     * The element’s system symbol, not the remapped symbol.
     */
    unmappedSfSymbolsName: Swift.String
    /**
     * The element’s localized name, not the remapped name.
     */
    unmappedLocalizedName: Swift.String
    /**
     * The element’s aliases you use when accessing it with the subscript notation.
     */
    aliases: Swift.Set<Swift.String>
    constructor();
}