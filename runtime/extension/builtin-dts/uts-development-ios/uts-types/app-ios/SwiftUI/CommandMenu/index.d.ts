import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * Command menus are stand-alone, top-level containers for controls that
 
perform related, app-specific commands.
 */
export class CommandMenu<Content>{
    /**
     * Creates a new menu for a collection of app-specific commands, inserted
 
in the standard location for app menus (after the View menu, in order
 
with other menus declared without an explicit location).
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * Creates a new menu for a collection of app-specific commands, inserted
 
in the standard location for app menus (after the View menu, in order
 
with other menus declared without an explicit location).
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content>(param1: SwiftUI.Text, content: (param0: void)=> Content);
    /**
     * Creates a new menu for a collection of app-specific commands, inserted
 
in the standard location for app menus (after the View menu, in order
 
with other menus declared without an explicit location).
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content, S>(param1: S, content: (param0: void)=> Content);
    /**
     * The contents of the command hierarchy.
     */
    body: some
}