import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTROTAHeaderParser extends ObjectiveC.NSObject{
    /**
     * @paramLabel from
     */
    static header(from: Foundation.Data): Matter.MTROTAHeader;
    constructor();
}