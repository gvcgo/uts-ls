export * from "./UserInfoKey"

import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * An object that contains a list of user-configured widgets and is used for
 
reloading widget timelines.
 */
export class WidgetCenter{
    /**
     * The shared widget center.
     */
    static shared: WidgetKit.WidgetCenter
    /**
     * Invalidates and refreshes the preconfigured intent configurations for
 
user-customizable widgets.
     */
    invalidateConfigurationRecommendations(): void;
    /**
     * Retrieves information about user-configured widgets.
     * @paramLabel _
     */
    getCurrentConfigurations(param1: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Reloads the timelines for all widgets of a particular kind.
     * @paramLabel ofKind
     */
    reloadTimelines(ofKind: Swift.String): void;
    /**
     * Reloads the timelines for all configured widgets belonging to the
 
containing app.
     */
    reloadAllTimelines(): void;
}