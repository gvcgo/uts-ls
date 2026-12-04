import * as Foundation from 'Foundation';
import * as GameController from 'GameController';

/**
 * The common functions for objects that contain the differences between a current and previous input state object.
 */
export interface GCDevicePhysicalInputStateDiff<GCDevicePhysicalInputStateDiff> extends NSObjectProtocol{
    /**
     * Returns whether the input value of an element changes.
     * @paramLabel for
     */
    change<GCDevicePhysicalInputStateDiff>(_for: GameController.GCPhysicalInputElement): GameController.GCDevicePhysicalInputElementChange;
    /**
     * The elements that changed in comparison to the previous input state.
     */
    changedElements<GCDevicePhysicalInputStateDiff>(): Foundation.NSEnumerator;
}