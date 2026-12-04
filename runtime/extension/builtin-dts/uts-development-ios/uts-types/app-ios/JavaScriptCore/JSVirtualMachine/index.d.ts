import * as ObjectiveC from 'ObjectiveC';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSVirtualMachine extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel _
     * @paramLabel withOwner
     */
    addManagedReference(param1: Any, withOwner: Any): void;
    /**
     * @paramLabel _
     * @paramLabel withOwner
     */
    removeManagedReference(param1: Any, withOwner: Any): void;
}