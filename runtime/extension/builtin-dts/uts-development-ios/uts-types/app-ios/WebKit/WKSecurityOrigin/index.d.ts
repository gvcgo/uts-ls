import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

export class WKSecurityOrigin extends ObjectiveC.NSObject{
    protocol: Swift.String
    host: Swift.String
    port: Swift.Int
}