import * as Metal from 'Metal';
import * as Swift from 'Swift';

export interface MTLBinding<MTLBinding> extends NSObjectProtocol{
    name: Swift.String
    type: Metal.MTLBindingType
    access: Metal.MTLArgumentAccess
    index: Swift.Int
    isUsed: Swift.Bool
    isArgument: Swift.Bool
}