import * as Swift from 'Swift';
import * as GLKit from 'GLKit';

/**
 * Rendering loop callback methods for use with a 
 object.
 */
export interface GLKViewControllerDelegate<GLKViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Called before each frame is displayed.
     * @paramLabel _
     */
    glkViewControllerUpdate<GLKViewControllerDelegate>(param1: GLKit.GLKViewController): void;
    /**
     * Called before the rendering loop is paused or resumed.
     * @paramLabel _
     * @paramLabel willPause
     */
    glkViewController<GLKViewControllerDelegate>(param1: GLKit.GLKViewController, willPause: Swift.Bool): void;
}