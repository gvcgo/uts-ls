import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * An object that provides the configuration attributes for the assistant cell.
 */
export class CPAssistantCellConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a configuration object with the specified position, visibility, and action.
     * @paramLabel position
     * @paramLabel visibility
     * @paramLabel assistantAction
     */
    constructor(position: CarPlay.CPListItem.AssistantCellPosition, visibility: CarPlay.CPListItem.AssistantCellVisibility, assistantAction: CarPlay.CPAssistantCellActionType);
    /**
     * The position of the assistant cell in the list template.
     */
    position: CarPlay.CPListItem.AssistantCellPosition
    /**
     * The visibility of the assistant cell in the list template.
     */
    visibility: CarPlay.CPListItem.AssistantCellVisibility
    /**
     * The action that Siri performs when the user selects the assistant cell.
     */
    assistantAction: CarPlay.CPAssistantCellActionType
    /**
     * Creates a configuration object with the specified position, visibility, and action.
     */
    constructor();
}