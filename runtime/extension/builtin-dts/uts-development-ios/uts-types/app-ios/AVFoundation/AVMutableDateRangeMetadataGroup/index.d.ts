import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';

/**
 * A mutable collection of metadata items that are valid for use within a specific range of dates.
 */
export class AVMutableDateRangeMetadataGroup extends AVFoundation.AVDateRangeMetadataGroup{
    /**
     * The start date for the metadata date range group.
     */
    startDate: Foundation.Date
    /**
     * The end date for the metadata date range group.
     */
    endDate: Foundation.Date
    /**
     * An array of associated metadata items.
     */
    items: AVFoundation.AVMetadataItem[]
    /**
     * @paramLabel items
     * @paramLabel start
     * @paramLabel end
     */
    constructor(items: AVFoundation.AVMetadataItem[], start: Foundation.Date, end: Foundation.Date);
    constructor();
}