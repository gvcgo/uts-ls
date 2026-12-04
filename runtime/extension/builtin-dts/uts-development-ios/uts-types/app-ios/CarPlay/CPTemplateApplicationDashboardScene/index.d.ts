import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * A CarPlay scene that controls your app’s dashboard navigation window.
 */
export class CPTemplateApplicationDashboardScene extends UIKit.UIScene{
    /**
     * The object that receives the dashboard scene’s life-cycle events.
     */
    delegate: CarPlay.CPTemplateApplicationDashboardSceneDelegate
    /**
     * The controller that manages the dashboard scene’s shortcut buttons.
     */
    dashboardController: CarPlay.CPDashboardController
    /**
     * The window that belongs to the dashboard scene.
     */
    dashboardWindow: UIKit.UIWindow
    /**
     * @paramLabel session
     * @paramLabel connectionOptions
     */
    constructor(session: UIKit.UISceneSession, connectionOptions: UIKit.UIScene.ConnectionOptions);
}