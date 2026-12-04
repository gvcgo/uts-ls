import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHAssetResourceManager extends ObjectiveC.NSObject{
    static default(): Photos.PHAssetResourceManager;
    /**
     * @paramLabel for
     * @paramLabel options
     * @paramLabel dataReceivedHandler
     * @paramLabel completionHandler
     */
    requestData(_for: Photos.PHAssetResource, options: Photos.PHAssetResourceRequestOptions, dataReceivedHandler: (param0: (Foundation.Data))=> void, completionHandler: (param0: (Error))=> void): Swift.Int32;
    /**
     * @paramLabel for
     * @paramLabel toFile
     * @paramLabel options
     * @paramLabel completionHandler
     */
    writeData(_for: Photos.PHAssetResource, toFile: Foundation.URL, options: Photos.PHAssetResourceRequestOptions, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel toFile
     * @paramLabel options
     */
    writeData(_for: Photos.PHAssetResource, toFile: Foundation.URL, options: Photos.PHAssetResourceRequestOptions): void;
    /**
     * @paramLabel _
     */
    cancelDataRequest(param1: Swift.Int32): void;
    constructor();
}