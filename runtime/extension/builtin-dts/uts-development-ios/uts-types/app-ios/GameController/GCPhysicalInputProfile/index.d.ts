import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The base class for controller profiles that support physical buttons, thumbsticks, and directional pads.
 */
export class GCPhysicalInputProfile extends ObjectiveC.NSObject{
    /**
     * The physical device that the profile represents.
     */
    device: GameController.GCDevice
    /**
     * The time of the most recent change to an element’s value.
     */
    lastEventTimestamp: Swift.Double
    /**
     * A Boolean value that indicates whether the user remaps elements in this profile.
     */
    hasRemappedElements: Swift.Bool
    /**
     * The block that the profile calls when an element’s value changes.
     */
    valueDidChangeHandler: (param0: [GameController.GCPhysicalInputProfile, GameController.GCControllerElement])=> void
    /**
     * The elements in the profile as key-value pairs for lookup by name.
     */
    elements: 
    /**
     * The buttons in the profile as key-value pairs for lookup by name.
     */
    buttons: 
    /**
     * The axes in the profile as key-value pairs for lookup by name.
     */
    axes: 
    /**
     * The directional pads in the profile as key-value pairs for lookup by name.
     */
    dpads: 
    /**
     * The touchpads in the profile as key-value pairs for lookup by name.
     */
    touchpads: 
    /**
     * The elements in the profile.
     */
    allElements: Swift.Set<GameController.GCControllerElement>
    /**
     * The buttons in the profile.
     */
    allButtons: Swift.Set<GameController.GCControllerButtonInput>
    /**
     * The axes in the profile.
     */
    allAxes: Swift.Set<GameController.GCControllerAxisInput>
    /**
     * The directional pads in the profile.
     */
    allDpads: Swift.Set<GameController.GCControllerDirectionPad>
    /**
     * The touchpads in the profile.
     */
    allTouchpads: Swift.Set<GameController.GCControllerTouchpad>
    /**
     * Returns a snapshot of the profile with its current element values.
     */
    capture(): GCPhysicalInputProfile;
    /**
     * Copies the input values from a specified physical input profile to a snapshot of the profile.
     * @paramLabel _
     */
    setStateFromPhysicalInput(param1: GameController.GCPhysicalInputProfile): void;
    /**
     * Returns the name of the input element to which the user remaps the given physical element.
     * @paramLabel forPhysicalInputName
     */
    mappedElementAlias(forPhysicalInputName: Swift.String): Swift.String;
    /**
     * Returns the physical input elements to which the user remaps the given input element.
     * @paramLabel forElementAlias
     */
    mappedPhysicalInputNames(forElementAlias: Swift.String): Swift.Set<Swift.String>;
    constructor();
}