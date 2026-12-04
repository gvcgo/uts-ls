export * from "./EnvironmentVariants"

import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * An object that contains details about how a widget is rendered, including
 
its size and whether it appears in the widget gallery.
 */
export class TimelineProviderContext{
    /**
     * All environment values that might be set when a widget appears.
     */
    environmentVariants: WidgetKit.TimelineProviderContext.EnvironmentVariants
    /**
     * The user-configured family of the widget: small, medium, or large.
     */
    family: WidgetKit.WidgetFamily
    /**
     * A Boolean value that indicates when the widget appears in the widget gallery.
     */
    isPreview: Swift.Bool
    /**
     * The size, in points, of the widget.
     */
    displaySize: CoreFoundation.CGSize
}