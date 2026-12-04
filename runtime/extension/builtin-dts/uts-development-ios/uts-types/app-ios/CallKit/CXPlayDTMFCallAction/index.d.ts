export * from "./ActionType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CallKit from 'CallKit';

/**
 * An encapsulation of the act of playing a dual tone multifrequency (DTMF) sequence.
 */
export class CXPlayDTMFCallAction extends CallKit.CXCallAction{
    /**
     * Creates a new action to play dual-tone multifrequency (DTMF) tones with data in an unarchiver.
     * @paramLabel call
     * @paramLabel digits
     * @paramLabel type
     */
    constructor(call: Foundation.UUID, digits: Swift.String, type: CallKit.CXPlayDTMFCallAction.ActionType);
    /**
     * Creates a new action to play dual-tone multifrequency (DTMF) tones with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The digits tapped by the user into the in-call keypad or included in the dial string.
     */
    digits: Swift.String
    /**
     * The type of the call action.
     */
    type: CallKit.CXPlayDTMFCallAction.ActionType
}