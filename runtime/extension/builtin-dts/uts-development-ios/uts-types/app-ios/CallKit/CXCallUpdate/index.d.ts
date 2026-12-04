import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CallKit from 'CallKit';

/**
 * An encapsulation of new and changed information about a call.
 */
export class CXCallUpdate extends ObjectiveC.NSObject{
    /**
     * The handle for the remote party (for an incoming call, this is the caller; for an outgoing call, this is the callee).
     */
    remoteHandle: CallKit.CXHandle
    /**
     * The localized name of the caller.
     */
    localizedCallerName: Swift.String
    /**
     * A Boolean value that indicates whether the call can be placed on hold or removed from hold.
     */
    supportsHolding: Swift.Bool
    /**
     * A Boolean value that indicates whether the call can be grouped with other calls.
     */
    supportsGrouping: Swift.Bool
    /**
     * A Boolean value that indicates whether the call can be ungrouped from other calls.
     */
    supportsUngrouping: Swift.Bool
    /**
     * A Boolean value that indicates whether the call can send DTMF (dual tone multifrequency) tones via hard pause digits or in-call keypad entries.
     */
    supportsDTMF: Swift.Bool
    /**
     * A Boolean value that indicates whether the call includes video in addition to audio.
     */
    hasVideo: Swift.Bool
    constructor();
}