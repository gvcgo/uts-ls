import * as SwiftUI from 'SwiftUI';

export interface TextFieldStyle<Self._Body>{
    /**
     * The default text field style, based on the text field’s context.
     */
    /**
     * A text field style with a system-defined rounded border.
     */
    /**
     * A text field style with no decoration.
     */
}

export namespace TextFieldStyle{
    export var automatic: SwiftUI.DefaultTextFieldStyle
    export var roundedBorder: SwiftUI.RoundedBorderTextFieldStyle
    export var plain: SwiftUI.PlainTextFieldStyle
}