import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';

/**
 * An object indicating whether the app can access cellular data.
 */
export class CTCellularData extends ObjectiveC.NSObject{
    /**
     * A block that handles cellular data restriction state changes.
     */
    cellularDataRestrictionDidUpdateNotifier: (param0: (CoreTelephony.CTCellularDataRestrictedState))=> void
    /**
     * The current state of cellular data restrictions.
     */
    restrictedState: CoreTelephony.CTCellularDataRestrictedState
    constructor();
}