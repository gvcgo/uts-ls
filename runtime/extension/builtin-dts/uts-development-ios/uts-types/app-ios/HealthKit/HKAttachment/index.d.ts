export * from "./AsyncBytes"

import * as ObjectiveC from 'ObjectiveC';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class HKAttachment extends ObjectiveC.NSObject{
    identifier: Foundation.UUID
    name: Swift.String
    contentType: UniformTypeIdentifiers.UTType
    size: Swift.Int
    creationDate: Foundation.Date
    metadata: 
}