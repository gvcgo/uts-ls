import * as Self from 'Self';
import * as SwiftUI from 'SwiftUI';

export interface Widget<Self.Body>{
    /**
     * Creates a widget using 
 as its content.
     */
    constructor<Widget>();
    /**
     * The content and behavior of the widget.
     */
    body: Self.Body
}