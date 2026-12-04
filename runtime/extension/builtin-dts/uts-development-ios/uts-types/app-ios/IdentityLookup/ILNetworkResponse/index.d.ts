import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

export class ILNetworkResponse extends ObjectiveC.NSObject{
    urlResponse: Foundation.HTTPURLResponse
    data: Foundation.Data
}