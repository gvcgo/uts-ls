import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * 
, a subclass of 
, defines methods for getting and clearing fields in a PDF form.
 */
export class PDFActionResetForm extends PDFKit.PDFAction{
    /**
     * Initializes a reset form action.
     */
    constructor();
    /**
     * Returns an array of fields associated with the reset action.
     */
    fields: Swift.String[]
    /**
     * Sets whether the fields associated with the reset action are cleared when the action is performed.
     */
    fieldsIncludedAreCleared: Swift.Bool
}