import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A concrete feedback generator subclass that creates haptics to indicate a change in selection.
 */
export class UISelectionFeedbackGenerator extends UIKit.UIFeedbackGenerator{
    /**
     * Triggers selection feedback.
     */
    selectionChanged(): void;
    constructor();
}