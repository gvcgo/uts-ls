import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface WidgetConfiguration<Self.Body>{
    /**
     * The content and behavior of this widget.
     */
    body: Self.Body
    /**
     * @paramLabel _
     * @paramLabel action
     */
    backgroundTask<WidgetConfiguration, D, R>(param1: SwiftUI.BackgroundTask<D, R>, action: (param0: (D))=> R): some;
}