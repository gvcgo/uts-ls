import * as CoreFoundation from 'CoreFoundation';
import * as GLKit from 'GLKit';

/**
 * Drawing callback methods for use with a 
 object.
 */
export interface GLKViewDelegate<GLKViewDelegate> extends NSObjectProtocol{
    /**
     * Draws the view’s contents.
     * @paramLabel _
     * @paramLabel drawIn
     */
    glkView<GLKViewDelegate>(param1: GLKit.GLKView, drawIn: CoreFoundation.CGRect): void;
}