import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * Constants that indicate the rendering mode for a widget.
 */
export class WidgetRenderingMode{
    /**
     * The system renders the widget in full color.
     */
    static fullColor: WidgetKit.WidgetRenderingMode
    /**
     * The system divides the widget’s view hierarchy into an accent group and
 
a default group, applying a different color to each group.
     */
    static accented: WidgetKit.WidgetRenderingMode
    /**
     * The system desaturates the widget, making a monochrome version that it
 
uses to create an adaptive, vibrant effect.
     */
    static vibrant: WidgetKit.WidgetRenderingMode
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
}