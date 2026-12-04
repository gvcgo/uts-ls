export * from "./SessionType"

import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

/**
 * The characters a user types for a particular keyboard.
 */
export class SRTextInputSession extends ObjectiveC.NSObject{
    /**
     * The length of time, in seconds, that the session spans.
     */
    duration: Swift.Double
    /**
     * The input source that generates the session's text.
     */
    sessionType: SensorKit.SRTextInputSession.SessionType
    constructor();
}