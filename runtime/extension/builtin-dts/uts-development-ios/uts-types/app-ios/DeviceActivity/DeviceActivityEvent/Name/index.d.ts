import * as DeviceActivity from 'DeviceActivity';
import * as Swift from 'Swift';

export namespace DeviceActivityEvent{
    /**
     * The unique name of an event.
     */
    export class Name{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.String
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
    }
}