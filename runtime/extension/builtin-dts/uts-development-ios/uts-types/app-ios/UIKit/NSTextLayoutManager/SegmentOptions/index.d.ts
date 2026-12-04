import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextLayoutManager{
    /**
     * Values that describe where and how the framework extends segments of a selection.
     */
    export class SegmentOptions{
        /**
         * Cceates a new segment option using the value you provide.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Returns the value that causes the framework enumerate text segment rectangles, but avoids preparing a range object.
         */
        static rangeNotRequired: UIKit.NSTextLayoutManager.SegmentOptions
        /**
         * Returns the value that causes the framework to enumerate segments in only the first and last line fragments.
         */
        static middleFragmentsExcluded: UIKit.NSTextLayoutManager.SegmentOptions
        /**
         * Returns the value that causes the framework to extend the segment to the tail edge.
         */
        static headSegmentExtended: UIKit.NSTextLayoutManager.SegmentOptions
        /**
         * Returns the value that causes the framework to extend the segment to the tail edge.
         */
        static tailSegmentExtended: UIKit.NSTextLayoutManager.SegmentOptions
        /**
         * Returns the value that causes the framework to the place the segment based on the upstream affinity for an empty range.
         */
        static upstreamAffinity: UIKit.NSTextLayoutManager.SegmentOptions
    }
}