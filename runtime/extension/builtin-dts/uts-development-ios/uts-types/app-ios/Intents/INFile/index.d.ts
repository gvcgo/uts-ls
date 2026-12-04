import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INFile extends ObjectiveC.NSObject{
    /**
     * @paramLabel data
     * @paramLabel filename
     * @paramLabel typeIdentifier
     */
    constructor(data: Foundation.Data, filename: Swift.String, typeIdentifier: Swift.String);
    /**
     * @paramLabel fileURL
     * @paramLabel filename
     * @paramLabel typeIdentifier
     */
    constructor(fileURL: Foundation.URL, filename: Swift.String, typeIdentifier: Swift.String);
    data: Foundation.Data
    filename: Swift.String
    typeIdentifier: Swift.String
    fileURL: Foundation.URL
    removedOnCompletion: Swift.Bool
    constructor();
}