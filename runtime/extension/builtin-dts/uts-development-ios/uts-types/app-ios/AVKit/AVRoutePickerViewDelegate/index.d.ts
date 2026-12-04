import * as AVKit from 'AVKit';

/**
 * A protocol that defines the methods to adopt to respond to route picker view presentation events.
 */
export interface AVRoutePickerViewDelegate<AVRoutePickerViewDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the route picker view is about to begin presenting routes to the user.
     * @paramLabel _
     */
    routePickerViewWillBeginPresentingRoutes<AVRoutePickerViewDelegate>(param1: AVKit.AVRoutePickerView): void;
    /**
     * Tells the delegate when the route picker view finishes presenting routes to the user.
     * @paramLabel _
     */
    routePickerViewDidEndPresentingRoutes<AVRoutePickerViewDelegate>(param1: AVKit.AVRoutePickerView): void;
}