import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object from a data set type stored in an asset catalog.
 */
export class NSDataAsset extends ObjectiveC.NSObject{
    /**
     * Initializes and returns an object with a reference to the named data asset that’s in an asset catalog in the specified bundle.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * Initializes and returns an object with a reference to the named data asset that’s in an asset catalog in the specified bundle.
     * @paramLabel name
     * @paramLabel bundle
     */
    constructor(name: Swift.String, bundle: Foundation.Bundle);
    /**
     * The name of the data set in the asset catalog.
     */
    name: Swift.String
    /**
     * The raw data values in the data asset.
     */
    data: Foundation.Data
    /**
     * The uniform type identifier for the data asset.
     */
    typeIdentifier: Swift.String
}