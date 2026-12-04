import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * A layer that supports drawing OpenGL content in iOS and tvOS applications.  
 */
export class CAEAGLLayer extends QuartzCore.CALayer{
    /**
     * A Boolean value that determines whether the layer presents its content using a Core Animation transaction.
     */
    presentsWithTransaction: Swift.Bool
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}