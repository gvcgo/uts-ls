import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PushKit from 'PushKit';

/**
 * An object that requests the delivery and handles the receipt of PushKit notifications.  
 */
export class PKPushRegistry extends ObjectiveC.NSObject{
    /**
     * The delegate object that receives notifications coming from the push registry object.
     */
    delegate: PushKit.PKPushRegistryDelegate
    /**
     * Registers the push types for this push registry object.
     */
    desiredPushTypes: Swift.Set<PushKit.PKPushType>
    /**
     * Retrieves the locally cached push token for the specified push type.
     * @paramLabel for
     */
    pushToken(_for: PushKit.PKPushType): Foundation.Data;
    /**
     * Creates a push registry with the specified dispatch queue.
     * @paramLabel queue
     */
    constructor(queue: Dispatch.DispatchQueue);
}