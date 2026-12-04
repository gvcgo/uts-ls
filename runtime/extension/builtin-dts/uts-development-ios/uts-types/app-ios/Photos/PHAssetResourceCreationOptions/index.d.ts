import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHAssetResourceCreationOptions extends ObjectiveC.NSObject{
    originalFilename: Swift.String
    uniformTypeIdentifier: Swift.String
    shouldMoveFile: Swift.Bool
    constructor();
}