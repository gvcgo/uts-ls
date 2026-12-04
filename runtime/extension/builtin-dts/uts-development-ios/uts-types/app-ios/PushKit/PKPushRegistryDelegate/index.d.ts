import * as PushKit from 'PushKit';

/**
 * The methods that you use to handle incoming PushKit notifications and registration events.  
 */
export interface PKPushRegistryDelegate<PKPushRegistryDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that a remote push has been received.
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel for
     */
    pushRegistry<PKPushRegistryDelegate>(param1: PushKit.PKPushRegistry, didUpdate: PushKit.PKPushCredentials, _for: PushKit.PKPushType): void;
    /**
     * Notifies the delegate that a remote push has been received.
     * @paramLabel _
     * @paramLabel didReceiveIncomingPushWith
     * @paramLabel for
     */
    pushRegistry<PKPushRegistryDelegate>(param1: PushKit.PKPushRegistry, didReceiveIncomingPushWith: PushKit.PKPushPayload, _for: PushKit.PKPushType): void;
    /**
     * Notifies the delegate that a remote push has been received.
     * @paramLabel _
     * @paramLabel didReceiveIncomingPushWith
     * @paramLabel for
     * @paramLabel completion
     */
    pushRegistry<PKPushRegistryDelegate>(param1: PushKit.PKPushRegistry, didReceiveIncomingPushWith: PushKit.PKPushPayload, _for: PushKit.PKPushType, completion: (param0: void)=> void): void;
    /**
     * Notifies the delegate that a remote push has been received.
     * @paramLabel _
     * @paramLabel didReceiveIncomingPushWith
     * @paramLabel for
     */
    pushRegistry<PKPushRegistryDelegate>(param1: PushKit.PKPushRegistry, didReceiveIncomingPushWith: PushKit.PKPushPayload, _for: PushKit.PKPushType): void;
    /**
     * Notifies the delegate that a remote push has been received.
     * @paramLabel _
     * @paramLabel didInvalidatePushTokenFor
     */
    pushRegistry<PKPushRegistryDelegate>(param1: PushKit.PKPushRegistry, didInvalidatePushTokenFor: PushKit.PKPushType): void;
}