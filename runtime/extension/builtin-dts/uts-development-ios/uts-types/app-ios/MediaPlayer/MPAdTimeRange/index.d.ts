import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as CoreMedia from 'CoreMedia';

export class MPAdTimeRange extends ObjectiveC.NSObject{
    timeRange: CoreMedia.CMTimeRange
    /**
     * @paramLabel _
     */
    constructor(param1: CoreMedia.CMTimeRange);
}