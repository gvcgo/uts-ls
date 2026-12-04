import * as PhotosUI from 'PhotosUI';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class PHPickerResult{
    itemProvider: Foundation.NSItemProvider
    assetIdentifier: Swift.String
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}