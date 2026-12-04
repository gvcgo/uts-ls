export * from "./TransitionContext"
export * from "./AppClipConfiguration"
export * from "./AppConfiguration"
export * from "./Position"
export * from "./Configuration"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as StoreKit from 'StoreKit';

/**
 * A class that displays an overlay you can use to recommend another app or an App Clip’s corresponding full app.
 */
export class SKOverlay extends ObjectiveC.NSObject{
    /**
     * Creates an overlay you use to recommend another app on the App Store.
     * @paramLabel configuration
     */
    constructor(configuration: StoreKit.SKOverlay.Configuration);
    /**
     * Presents an overlay in a window scene.
     * @paramLabel in
     */
    present(_in: UIKit.UIWindowScene): void;
    /**
     * Dismisses an App Store overlay.
     * @paramLabel in
     */
    static dismiss(_in: UIKit.UIWindowScene): void;
    /**
     * The overlay’s delegate.
     */
    delegate: StoreKit.SKOverlayDelegate
    /**
     * An overlay’s attributes; for example, its position on the screen.
     */
    configuration: StoreKit.SKOverlay.Configuration
}