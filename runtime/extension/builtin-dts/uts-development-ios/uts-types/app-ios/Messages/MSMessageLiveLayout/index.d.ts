import * as ObjectiveC from 'ObjectiveC';
import * as Messages from 'Messages';

/**
 * A layout that provides a custom, interactive view inside the transcript.
 */
export class MSMessageLiveLayout extends Messages.MSMessageLayout{
    /**
     * Initializes a new live layout using the provided alternate layout.
     * @paramLabel alternateLayout
     */
    constructor(alternateLayout: Messages.MSMessageTemplateLayout);
    /**
     * A template layout to be displayed when the live layout is unavailable.
     */
    alternateLayout: Messages.MSMessageTemplateLayout
}