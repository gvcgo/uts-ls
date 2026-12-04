import * as AppIntents from 'AppIntents';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class IntentFile{
    data: Foundation.Data
    filename: Swift.String
    fileURL: Foundation.URL
    type: UniformTypeIdentifiers.UTType
    removedOnCompletion: Swift.Bool
    /**
     * @paramLabel data
     * @paramLabel filename
     * @paramLabel type
     */
    constructor(data: Foundation.Data, filename: Swift.String, type: UniformTypeIdentifiers.UTType);
    /**
     * @paramLabel fileURL
     * @paramLabel filename
     * @paramLabel type
     */
    constructor(fileURL: Foundation.URL, filename: Swift.String, type: UniformTypeIdentifiers.UTType);
    static typeDisplayRepresentation: AppIntents.TypeDisplayRepresentation
    displayRepresentation: AppIntents.DisplayRepresentation
    static defaultResolverSpecification: AppIntents.EmptyResolverSpecification<AppIntents.IntentFile>
}