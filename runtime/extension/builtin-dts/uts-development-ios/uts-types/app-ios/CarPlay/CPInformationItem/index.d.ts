import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A data object that provides content for an information template.
 */
export class CPInformationItem extends ObjectiveC.NSObject{
    /**
     * Creates an information item with a title and detail text.
     * @paramLabel title
     * @paramLabel detail
     */
    constructor(title: Swift.String, detail: Swift.String);
    /**
     * The text that the template displays as the item’s title.
     */
    title: Swift.String
    /**
     * The text that the template displays below or beside the item’s title.
     */
    detail: Swift.String
}