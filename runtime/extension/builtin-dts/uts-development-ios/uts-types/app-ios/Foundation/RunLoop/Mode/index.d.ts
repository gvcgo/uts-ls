import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace RunLoop{
    /**
     * Modes that a run loop operates in.
     */
    export class Mode{
        /**
         * Creates a run loop mode using the specified raw string value.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a run loop mode using the specified raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The mode set to handle input sources other than connection objects.
         */
        static default: Foundation.RunLoop.Mode
        /**
         * A pseudo-mode that includes one or more other run loop modes.
         */
        static common: Foundation.RunLoop.Mode
    }
}