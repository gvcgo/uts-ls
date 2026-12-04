import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A keyed archiver that supports Metal Performance Shaders kernel decoding.
 */
export class MPSKeyedUnarchiver extends Foundation.NSKeyedUnarchiver{
    /**
     * @paramLabel ofClasses
     * @paramLabel from
     * @paramLabel device
     */
    static unarchivedObject(ofClasses: Swift.Set<Swift.AnyHashable>, from: Foundation.Data, device: Metal.MTLDevice): any;
    /**
     * @paramLabel of
     * @paramLabel from
     * @paramLabel device
     */
    static unarchivedObject(of: Swift.AnyObject.Type, from: Foundation.Data, device: Metal.MTLDevice): any;
    /**
     * @paramLabel forReadingFrom
     * @paramLabel device
     * @paramLabel error
     */
    constructor(forReadingFrom: Foundation.Data, device: Metal.MTLDevice, error: Swift.AutoreleasingUnsafeMutablePointer);
    mpsMTLDevice(): Metal.MTLDevice;
    /**
     * @paramLabel with
     * @paramLabel device
     */
    static unarchiveObject(_with: Foundation.Data, device: Metal.MTLDevice): any;
    /**
     * @paramLabel with
     * @paramLabel device
     */
    static unarchiveTopLevelObject(_with: Foundation.Data, device: Metal.MTLDevice): any;
    /**
     * @paramLabel withFile
     * @paramLabel device
     */
    static unarchiveObject(withFile: Swift.String, device: Metal.MTLDevice): any;
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel forReadingWith
     * @paramLabel device
     */
    constructor(forReadingWith: Foundation.Data, device: Metal.MTLDevice);
}