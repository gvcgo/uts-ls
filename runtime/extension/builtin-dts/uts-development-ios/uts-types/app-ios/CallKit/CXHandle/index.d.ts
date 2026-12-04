export * from "./HandleType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CallKit from 'CallKit';

/**
 * A means by which a call recipient can be reached, such as a phone number or email address.
 */
export class CXHandle extends ObjectiveC.NSObject{
    /**
     * The type of the handle.
     */
    type: CallKit.CXHandle.HandleType
    /**
     * The value of the handle.
     */
    value: Swift.String
    /**
     * Initializes a new handle of a given type with the specified value.
     * @paramLabel type
     * @paramLabel value
     */
    constructor(type: CallKit.CXHandle.HandleType, value: Swift.String);
}