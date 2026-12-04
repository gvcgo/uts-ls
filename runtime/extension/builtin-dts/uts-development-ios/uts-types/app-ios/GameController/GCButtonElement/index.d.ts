import * as GameController from 'GameController';

/**
 * The common properties of an element that represents a momentary switch, such as a push button.
 */
export interface GCButtonElement<GCButtonElement> extends GCPhysicalInputElement, NSObjectProtocol{
    /**
     * The input object that provides the linear and press state of the element.
     */
    pressedInput: GameController.GCLinearInput
    /**
     * The input object that provides the touch state of the element.
     */
    touchedInput: GameController.GCTouchedStateInput
}