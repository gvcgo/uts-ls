import * as Metal from 'Metal';
import * as Swift from 'Swift';

export interface MTLBufferBinding<MTLBufferBinding> extends MTLBinding, NSObjectProtocol{
    bufferAlignment: Swift.Int
    bufferDataSize: Swift.Int
    bufferDataType: Metal.MTLDataType
    bufferStructType: Metal.MTLStructType
    bufferPointerType: Metal.MTLPointerType
}