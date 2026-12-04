import * as StoreKit from 'StoreKit';

/**
 * Methods for responding to the overlay’s appearance, dismissal, or failure to load.
 */
export interface SKOverlayDelegate<SKOverlayDelegate> extends NSObjectProtocol{
    /**
     * Indicates that an overlay failed to load.
     * @paramLabel _
     * @paramLabel error
     */
    storeOverlayDidFailToLoad<SKOverlayDelegate>(param1: StoreKit.SKOverlay, error: Error): void;
    /**
     * Indicates that the platform presents an overlay.
     * @paramLabel _
     * @paramLabel transitionContext
     */
    storeOverlayWillStartPresentation<SKOverlayDelegate>(param1: StoreKit.SKOverlay, transitionContext: StoreKit.SKOverlay.TransitionContext): void;
    /**
     * Indicates that the platform finished presenting an overlay.
     * @paramLabel _
     * @paramLabel transitionContext
     */
    storeOverlayDidFinishPresentation<SKOverlayDelegate>(param1: StoreKit.SKOverlay, transitionContext: StoreKit.SKOverlay.TransitionContext): void;
    /**
     * Indicates that the platform dismisses an overlay.
     * @paramLabel _
     * @paramLabel transitionContext
     */
    storeOverlayWillStartDismissal<SKOverlayDelegate>(param1: StoreKit.SKOverlay, transitionContext: StoreKit.SKOverlay.TransitionContext): void;
    /**
     * Indicates that platform finished dismissing an overlay.
     * @paramLabel _
     * @paramLabel transitionContext
     */
    storeOverlayDidFinishDismissal<SKOverlayDelegate>(param1: StoreKit.SKOverlay, transitionContext: StoreKit.SKOverlay.TransitionContext): void;
}