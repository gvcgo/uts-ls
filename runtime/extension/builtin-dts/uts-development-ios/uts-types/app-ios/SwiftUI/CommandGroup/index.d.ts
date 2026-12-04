import * as SwiftUI from 'SwiftUI';

/**
 * Command groups describe additional groupings of controls to add to existing
 
command menus.
 */
export class CommandGroup<Content>{
    /**
     * A value describing the complete replacement of the contents of the
 
indicated group with the given views.
     * @paramLabel before
     * @paramLabel addition
     */
    constructor<Content>(before: SwiftUI.CommandGroupPlacement, addition: (param0: void)=> Content);
    /**
     * A value describing the complete replacement of the contents of the
 
indicated group with the given views.
     * @paramLabel after
     * @paramLabel addition
     */
    constructor<Content>(after: SwiftUI.CommandGroupPlacement, addition: (param0: void)=> Content);
    /**
     * A value describing the complete replacement of the contents of the
 
indicated group with the given views.
     * @paramLabel replacing
     * @paramLabel addition
     */
    constructor<Content>(replacing: SwiftUI.CommandGroupPlacement, addition: (param0: void)=> Content);
    /**
     * The contents of the command hierarchy.
     */
    body: some
}