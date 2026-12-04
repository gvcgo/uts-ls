import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * A CarPlay scene that controls your app’s user interface.
 */
export class CPTemplateApplicationScene extends UIKit.UIScene{
    /**
     * The object that receives the scene’s life-cycle events.
     */
    delegate: CarPlay.CPTemplateApplicationSceneDelegate
    /**
     * The controller that manages the scene’s user interface.
     */
    interfaceController: CarPlay.CPInterfaceController
    /**
     * The window that belongs to the scene.
     */
    carWindow: CarPlay.CPWindow
    contentStyle: UIKit.UIUserInterfaceStyle
    /**
     * @paramLabel session
     * @paramLabel connectionOptions
     */
    constructor(session: UIKit.UISceneSession, connectionOptions: UIKit.UIScene.ConnectionOptions);
}