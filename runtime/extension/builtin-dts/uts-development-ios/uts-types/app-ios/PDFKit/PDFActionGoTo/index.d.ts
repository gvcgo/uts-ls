import * as ObjectiveC from 'ObjectiveC';
import * as PDFKit from 'PDFKit';

/**
 * 
, a subclass of 
, defines methods for getting and setting the destination of a go-to action.
 */
export class PDFActionGoTo extends PDFKit.PDFAction{
    /**
     * Initializes the go-to action.
     * @paramLabel destination
     */
    constructor(destination: PDFKit.PDFDestination);
    /**
     * Returns the destination associated with the action.
     */
    destination: PDFKit.PDFDestination
    /**
     * Initializes the go-to action.
     */
    constructor();
}