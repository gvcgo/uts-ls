import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as CallKit from 'CallKit';

/**
 * An object that represents a telephony provider.
 */
export class CXProvider extends ObjectiveC.NSObject{
    /**
     * Initializes a new provider with the specified configuration.
     * @paramLabel configuration
     */
    constructor(configuration: CallKit.CXProviderConfiguration);
    /**
     * Sets a provider delegate, specifying an optional queue on which to execute delegate methods.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: CallKit.CXProviderDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * Reports a new incoming call with the specified unique identifier to the provider.
     * @paramLabel with
     * @paramLabel update
     * @paramLabel completion
     */
    reportNewIncomingCall(_with: Foundation.UUID, update: CallKit.CXCallUpdate, completion: (param0: (Error))=> void): void;
    /**
     * Reports a new incoming call with the specified unique identifier to the provider.
     * @paramLabel with
     * @paramLabel update
     */
    reportNewIncomingCall(_with: Foundation.UUID, update: CallKit.CXCallUpdate): void;
    /**
     * Reports to the provider that a call with the specified identifier ended at a given date for a particular reason.
     * @paramLabel with
     * @paramLabel updated
     */
    reportCall(_with: Foundation.UUID, updated: CallKit.CXCallUpdate): void;
    /**
     * Reports to the provider that a call with the specified identifier ended at a given date for a particular reason.
     * @paramLabel with
     * @paramLabel endedAt
     * @paramLabel reason
     */
    reportCall(_with: Foundation.UUID, endedAt: Foundation.Date, reason: CallKit.CXCallEndedReason): void;
    /**
     * Reports to the provider that an outgoing call with the specified unique identifier finished connecting at a particular time.
     * @paramLabel with
     * @paramLabel startedConnectingAt
     */
    reportOutgoingCall(_with: Foundation.UUID, startedConnectingAt: Foundation.Date): void;
    /**
     * Reports to the provider that an outgoing call with the specified unique identifier finished connecting at a particular time.
     * @paramLabel with
     * @paramLabel connectedAt
     */
    reportOutgoingCall(_with: Foundation.UUID, connectedAt: Foundation.Date): void;
    /**
     * Reports a new incoming call after your notification service extension decrypts a VoIP call request.
     * @paramLabel _
     * @paramLabel completion
     */
    static reportNewIncomingVoIPPushPayload(param1: , completion: (param0: (Error))=> void): void;
    /**
     * Reports a new incoming call after your notification service extension decrypts a VoIP call request.
     * @paramLabel _
     */
    static reportNewIncomingVoIPPushPayload(param1: ): void;
    /**
     * The configuration of the provider.
     */
    configuration: CallKit.CXProviderConfiguration
    /**
     * Invalidates the provider and completes all active calls with an error.
     */
    invalidate(): void;
    /**
     * Incomplete transactions.
     */
    pendingTransactions: CallKit.CXTransaction[]
    /**
     * Returns all call actions in any pending transactions of the specified class for the specified call identifier that are incomplete.
     * @paramLabel of
     * @paramLabel withCall
     */
    pendingCallActions(of: Swift.AnyObject.Type, withCall: Foundation.UUID): CallKit.CXCallAction[];
}