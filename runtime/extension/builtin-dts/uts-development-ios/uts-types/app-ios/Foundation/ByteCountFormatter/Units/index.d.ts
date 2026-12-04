import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace ByteCountFormatter{
    /**
     * Specifies the units appropriate for the formatter to display. Specifying any units explicitly causes just those units to be used in showing the number.
     */
    export class Units{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Displays bytes in the formatter content.
         */
        static useBytes: Foundation.ByteCountFormatter.Units
        /**
         * Displays kilobytes in the formatter content.
         */
        static useKB: Foundation.ByteCountFormatter.Units
        /**
         * Displays megabytes in the formatter content.
         */
        static useMB: Foundation.ByteCountFormatter.Units
        /**
         * Displays gigabytes in the formatter content.
         */
        static useGB: Foundation.ByteCountFormatter.Units
        /**
         * Displays terabytes in the formatter content.
         */
        static useTB: Foundation.ByteCountFormatter.Units
        /**
         * Displays petabyte in the formatter content.
         */
        static usePB: Foundation.ByteCountFormatter.Units
        /**
         * Displays exabytes in the formatter content.
         */
        static useEB: Foundation.ByteCountFormatter.Units
        /**
         * Displays zettabytes in the formatter content.
         */
        static useZB: Foundation.ByteCountFormatter.Units
        /**
         * Displays yottabytes in the formatter content.
         */
        static useYBOrHigher: Foundation.ByteCountFormatter.Units
        /**
         * Can use any unit in the formatter content.
         */
        static useAll: Foundation.ByteCountFormatter.Units
    }
}