import * as ObjectiveC from 'ObjectiveC';
import * as PDFKit from 'PDFKit';
import * as Swift from 'Swift';

/**
 * An action that is performed when, for example, a PDF annotation is activated or an outline item is clicked. 
 */
export class PDFAction extends ObjectiveC.NSObject{
    /**
     * Returns the type of the action.
     */
    type: Swift.String
    constructor();
}