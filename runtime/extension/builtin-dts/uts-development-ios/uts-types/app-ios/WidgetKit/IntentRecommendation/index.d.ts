import * as Swift from 'Swift';
import * as Intents from 'Intents';
import * as SwiftUI from 'SwiftUI';
import * as WidgetKit from 'WidgetKit';

/**
 * An object that describes a recommended intent configuration for a
 
user-customizable widget.
 */
export class IntentRecommendation<T>{
    /**
     * Creates a recommended configuration for a widget on platforms that
 
don’t offer a dedicated user interface to customize widgets.
     * @paramLabel intent
     * @paramLabel description
     */
    constructor<T>(intent: T, description: SwiftUI.Text);
    /**
     * Creates a recommended configuration for a widget on platforms that
 
don’t offer a dedicated user interface to customize widgets.
     * @paramLabel intent
     * @paramLabel description
     */
    constructor<T>(intent: T, description: SwiftUI.LocalizedStringKey);
    /**
     * Creates a recommended configuration for a widget on platforms that
 
don’t offer a dedicated user interface to customize widgets.
     * @paramLabel intent
     * @paramLabel description
     */
    constructor<T, S>(intent: T, description: S);
}