import * as SwiftUI from 'SwiftUI';

/**
 * Identifier types for standard locations that new command groups can be
 
placed relative to. Note that the names for these placements are not
 
user-visible, which is why they are declared using the 
 
initializer.
 */
export class CommandGroupPlacement{
    /**
     * Standard placement for commands that provide information about the app,
 
the terms of the user’s license agreement, etc.
     */
    static appInfo: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that expose app settings and
 
preferences.
     */
    static appSettings: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that expose services provided by other
 
apps.
     */
    static systemServices: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that control the visibility of running
 
apps.
     */
    static appVisibility: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that result in app termination.
     */
    static appTermination: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that create and open different kinds of
 
documents.
     */
    static newItem: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that save open documents and close
 
windows.
     */
    static saveItem: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that relate to importing and exporting
 
data using formats that the app doesn’t natively support.
     */
    static importExport: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands related to printing app content.
     */
    static printItem: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that control the Undo Manager.
     */
    static undoRedo: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that interact with the pasteboard and
 
manipulate content that is currently selected in the app’s view
 
hierarchy.
     */
    static pasteboard: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that manipulate and transform text
 
selections.
     */
    static textEditing: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that manipulate and transform the styles
 
applied to text selections.
     */
    static textFormatting: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that manipulate the toolbar.
     */
    static toolbar: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that control the app’s sidebar and full
 
screen modes.
     */
    static sidebar: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that control the size of the window.
     */
    static windowSize: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that arrange all of an app’s windows.
     */
    static windowArrangement: SwiftUI.CommandGroupPlacement
    /**
     * Standard placement for commands that present documentation and helpful
 
information to the user.
     */
    static help: SwiftUI.CommandGroupPlacement
}