import * as CoreImage from 'CoreImage';

/**
 * The properties you use to configure a Core Image filter.
 */
export interface CIFilterProtocol<CIFilterProtocol>{
    /**
     * A 
 object that encapsulates the operations configured in the filter.
     */
    outputImage: CoreImage.CIImage
    /**
     * Returns a dictionary that contains key-value pairs that describe the filter.
     */
}

export namespace CIFilterProtocol{
    export function customAttributes<CIFilterProtocol>(): ;
}