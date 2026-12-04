import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CarPlay from 'CarPlay';
import * as UIKit from 'UIKit';

/**
 * A window that displays its content on the CarPlay screen.
 */
export class CPWindow extends UIKit.UIWindow{
    /**
     * The layout guide that represents the portion of the map template that map buttons don’t obscure.
     */
    mapButtonSafeAreaLayoutGuide: UIKit.UILayoutGuide
    /**
     * The application scene that contains the window.
     */
    templateApplicationScene: CarPlay.CPTemplateApplicationScene
    /**
     * @paramLabel windowScene
     */
    constructor(windowScene: UIKit.UIWindowScene);
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}