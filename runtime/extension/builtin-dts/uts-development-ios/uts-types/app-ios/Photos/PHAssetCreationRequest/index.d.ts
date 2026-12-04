import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class PHAssetCreationRequest extends Photos.PHAssetChangeRequest{
    static forAsset(): PHAssetCreationRequest;
    /**
     * @paramLabel _
     */
    static supportsAssetResourceTypes(param1: Foundation.NSNumber[]): Swift.Bool;
    /**
     * @paramLabel with
     * @paramLabel fileURL
     * @paramLabel options
     */
    addResource(_with: Photos.PHAssetResourceType, fileURL: Foundation.URL, options: Photos.PHAssetResourceCreationOptions): void;
    /**
     * @paramLabel with
     * @paramLabel data
     * @paramLabel options
     */
    addResource(_with: Photos.PHAssetResourceType, data: Foundation.Data, options: Photos.PHAssetResourceCreationOptions): void;
    /**
     * @paramLabel for
     */
    constructor(_for: Photos.PHAsset);
    constructor();
}