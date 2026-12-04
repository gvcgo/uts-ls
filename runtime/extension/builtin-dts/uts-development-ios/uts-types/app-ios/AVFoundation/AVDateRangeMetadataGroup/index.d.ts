import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A collection of metadata items that are valid for use within a specific date range.
 */
export class AVDateRangeMetadataGroup extends AVFoundation.AVMetadataGroup{
    /**
     * Initializes an instance of 
 with a collection of metadata items.
     * @paramLabel items
     * @paramLabel start
     * @paramLabel end
     */
    constructor(items: AVFoundation.AVMetadataItem[], start: Foundation.Date, end: Foundation.Date);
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
     * Initializes an instance of 
 with a collection of metadata items.
     */
    constructor();
}