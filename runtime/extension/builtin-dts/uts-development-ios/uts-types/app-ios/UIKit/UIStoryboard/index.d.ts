import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An encapsulation of the design-time view controller graph represented in an Interface Builder storyboard resource file.
 */
export class UIStoryboard extends ObjectiveC.NSObject{
    /**
     * Creates and returns a storyboard object for the specified resource file. 
     * @paramLabel name
     * @paramLabel bundle
     */
    constructor(name: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates the initial view controller and initializes it with the data from the storyboard.
     */
    instantiateInitialViewController(): UIKit.UIViewController;
    /**
     * Creates the view controller with the specified identifier and initializes it with the data from the storyboard.
     * @paramLabel withIdentifier
     */
    instantiateViewController(withIdentifier: Swift.String): UIKit.UIViewController;
    /**
     * Creates and returns a storyboard object for the specified resource file. 
     */
    constructor();
    /**
     * Creates the initial view controller and initializes it with the data from the storyboard.
     * @paramLabel creator
     */
    instantiateInitialViewController<ViewController>(creator: (param0: (Foundation.NSCoder))=> ViewController): ViewController;
    /**
     * Creates the view controller with the specified identifier and initializes it with the data from the storyboard.
     * @paramLabel identifier
     * @paramLabel creator
     */
    instantiateViewController<ViewController>(identifier: Swift.String, creator: (param0: (Foundation.NSCoder))=> ViewController): ViewController;
}