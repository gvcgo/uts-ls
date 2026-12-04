import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A general interface for objects that produce 
 instances.
 */
export interface CIFilterConstructor<CIFilterConstructor>{
    /**
     * Returns a filter object specified by name.
     * @paramLabel withName
     */
    filter<CIFilterConstructor>(withName: Swift.String): CoreImage.CIFilter;
}