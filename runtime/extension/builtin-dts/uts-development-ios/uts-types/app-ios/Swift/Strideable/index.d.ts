import * as Swift from 'Swift';
import * as Self from 'Self';

export interface Strideable<Strideable, Self.Stride> extends Comparable, Equatable{
    /**
     * Returns the distance from this value to the given value, expressed as a
 
stride.
     * @paramLabel to
     */
    distance<Strideable>(to: Strideable): Self.Stride;
    /**
     * Returns a value that is offset the specified distance from this value.
     * @paramLabel by
     */
    advanced<Strideable>(by: Self.Stride): Strideable;
}

export namespace Strideable{
    
    
    
    
    
    
    
    
}