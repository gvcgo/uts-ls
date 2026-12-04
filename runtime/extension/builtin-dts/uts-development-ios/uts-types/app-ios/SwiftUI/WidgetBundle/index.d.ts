import * as Self from 'Self';
import * as SwiftUI from 'SwiftUI';

export interface WidgetBundle<Self.Body>{
    /**
     * Creates a widget bundle using the bundle’s body as its content.
     */
    constructor<WidgetBundle>();
    /**
     * Declares the group of widgets that an app supports.
     */
    body: Self.Body
}