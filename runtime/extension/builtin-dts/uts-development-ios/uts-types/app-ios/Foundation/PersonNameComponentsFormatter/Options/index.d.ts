import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PersonNameComponentsFormatter{
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The formatter should format the component object’s 
 components instead of its own components.
         */
        static phonetic: Foundation.PersonNameComponentsFormatter.Options
    }
}