import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIPrinter{
    /**
     * Constants that indicate the types of jobs that the printer supports.
     */
    export class JobTypes{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * The printer support is unknown.
         */
        static unknown: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports standard document printing.
         */
        static document: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing on envelopes.
         */
        static envelope: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing on cut labels.
         */
        static label: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing with photographic print quality.
         */
        static photo: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing receipts on a continuous roll of paper.
         */
        static receipt: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing documents or photos on a continuous roll of paper.
         */
        static roll: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing larger than the ISO A3 size. 
         */
        static largeFormat: UIKit.UIPrinter.JobTypes
        /**
         * The printer supports printing on postcards.
         */
        static postcard: UIKit.UIPrinter.JobTypes
    }
}