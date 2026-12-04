import * as GameController from 'GameController';

/**
 * The common properties of elements that represent directional pads.
 */
export interface GCDirectionPadElement<GCDirectionPadElement> extends GCPhysicalInputElement, NSObjectProtocol{
    /**
     * The input object that represents the x-axis on the directional pad.
     */
    xAxis: GameController.GCAxisInput
    /**
     * The input object that represents the y-axis on the directional pad.
     */
    yAxis: GameController.GCAxisInput
    /**
     * The input object that represents the up button on the directional pad.
     */
    up: GameController.GCLinearInput
    /**
     * The input object that represents the down button on the directional pad.
     */
    down: GameController.GCLinearInput
    /**
     * The input object that represents the left button on the directional pad.
     */
    left: GameController.GCLinearInput
    /**
     * The input object that represents the right button on the directional pad.
     */
    right: GameController.GCLinearInput
}