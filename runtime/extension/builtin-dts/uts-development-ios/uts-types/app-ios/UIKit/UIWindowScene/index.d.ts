export * from "./GeometryPreferences"
export * from "./Geometry"
export * from "./DismissalAnimation"
export * from "./ActivationRequestOptions"
export * from "./PresentationStyle"
export * from "./ActivationInteraction"
export * from "./ActivationConfiguration"
export * from "./ActivationAction"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A scene that manages one or more windows for your app.
 */
export class UIWindowScene extends UIKit.UIScene{
    /**
     * The screen that displays the contents of the scene.
     */
    screen: UIKit.UIScreen
    /**
     * The orientation to use when displaying content in your windows. 
     */
    interfaceOrientation: UIKit.UIInterfaceOrientation
    /**
     * The coordinate space occupied by the scene. 
     */
    coordinateSpace: UIKit.UICoordinateSpace
    /**
     * The traits that describe the current environment of the scene. 
     */
    traitCollection: UIKit.UITraitCollection
    /**
     * Requests an update to the window scene’s geometry using the specified geometry preferences object.
     * @paramLabel _
     * @paramLabel errorHandler
     */
    requestGeometryUpdate(param1: UIKit.UIWindowScene.GeometryPreferences, errorHandler: (param0: (Error))=> void): void;
    /**
     * The current values for the window scene’s geometry in system space.
     */
    effectiveGeometry: UIKit.UIWindowScene.Geometry
    /**
     * The minimum and maximum size of the app's windows. 
     */
    sizeRestrictions: UIKit.UISceneSizeRestrictions
    /**
     * The windows associated with the scene.
     */
    windows: UIKit.UIWindow[]
    /**
     * The key window associated with the scene.
     */
    keyWindow: UIKit.UIWindow
    /**
     * An object that can provide shareable items for a scene.
     */
    activityItemsConfigurationSource: UIKit.UIActivityItemsConfigurationProviding
    /**
     * An object that specifies the behaviors of the window.
     */
    windowingBehaviors: UIKit.UISceneWindowingBehaviors
    /**
     * A Boolean value that indicates whether the window scene is full screen or windowed.
     */
    isFullScreen: Swift.Bool
    /**
     * @paramLabel session
     * @paramLabel connectionOptions
     */
    constructor(session: UIKit.UISceneSession, connectionOptions: UIKit.UIScene.ConnectionOptions);
    /**
     * The focus system that’s responsible for the window scene.
     */
    focusSystem: UIKit.UIFocusSystem
    /**
     * The current configuration of the status bar.
     */
    statusBarManager: UIKit.UIStatusBarManager
    /**
     * An object that generates a high-fidelity version of your app’s content.
     */
    screenshotService: UIKit.UIScreenshotService
}