import * as GameController from 'GameController';

/**
 * The common properties for an element that represents an absolute or relative input value along an axis.
 */
export interface GCAxisElement<GCAxisElement> extends GCPhysicalInputElement, NSObjectProtocol{
    /**
     * An input object that provides absolute axis values.
     */
    absoluteInput: GameController.GCAxisInput
    /**
     * An input object that provides relative axis values.
     */
    relativeInput: GameController.GCRelativeInput
}