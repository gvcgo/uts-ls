import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * The protocol that provides resource identification.
 */
export interface MPSHandle<MPSHandle> extends NSObjectProtocol, NSSecureCoding, NSCoding{
    label<MPSHandle>(): Swift.String;
}