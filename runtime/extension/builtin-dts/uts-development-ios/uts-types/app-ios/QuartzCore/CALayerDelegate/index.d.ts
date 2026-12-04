import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';

/**
 * Methods your app can implement to respond to layer-related events.
 */
export interface CALayerDelegate<CALayerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to implement the display process.
     * @paramLabel _
     */
    display<CALayerDelegate>(param1: QuartzCore.CALayer): void;
    /**
     * Tells the delegate to implement the display process using the layer's 
.
     * @paramLabel _
     * @paramLabel in
     */
    draw<CALayerDelegate>(param1: QuartzCore.CALayer, _in: CoreGraphics.CGContext): void;
    /**
     * Notifies the delegate of an imminent draw.
     * @paramLabel _
     */
    layerWillDraw<CALayerDelegate>(param1: QuartzCore.CALayer): void;
    /**
     * Tells the delegate a layer's bounds have changed.
     * @paramLabel of
     */
    layoutSublayers<CALayerDelegate>(of: QuartzCore.CALayer): void;
    /**
     * Returns the default action of the 
 method. 
     * @paramLabel for
     * @paramLabel forKey
     */
    action<CALayerDelegate>(_for: QuartzCore.CALayer, forKey: Swift.String): QuartzCore.CAAction;
}