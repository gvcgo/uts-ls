import * as GameController from 'GameController';

/**
 * The common properties for an element that represents a switch.
 */
export interface GCSwitchElement<GCSwitchElement> extends GCPhysicalInputElement, NSObjectProtocol{
    /**
     * The input object that provides the position of the switch.
     */
    positionInput: GameController.GCSwitchPositionInput
}