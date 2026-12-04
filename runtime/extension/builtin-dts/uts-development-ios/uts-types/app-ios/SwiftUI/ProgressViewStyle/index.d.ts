import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface ProgressViewStyle<Self.Body>{
    /**
     * Creates a view representing the body of a progress view.
     * @paramLabel configuration
     */
    makeBody<ProgressViewStyle>(configuration: SwiftUI.ProgressViewStyleConfiguration): Self.Body;
    /**
     * The default progress view style in the current context of the view being
 
styled.
     */
    /**
     * A progress view that visually indicates its progress using a circular
 
gauge.
     */
    /**
     * A progress view that visually indicates its progress using a horizontal
 
bar.
     */
}

export namespace ProgressViewStyle{
    export var automatic: SwiftUI.DefaultProgressViewStyle
    export var circular: SwiftUI.CircularProgressViewStyle
    export var linear: SwiftUI.LinearProgressViewStyle
}