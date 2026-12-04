import * as ObjectiveC from 'ObjectiveC';
import * as PDFKit from 'PDFKit';

/**
 * 
 defines methods used to work with actions in PDF documents, some of which are named in the Adobe PDF Specification.
 */
export class PDFActionNamed extends PDFKit.PDFAction{
    /**
     * Initializes the 
 object with the specified named action.
     * @paramLabel name
     */
    constructor(name: PDFKit.PDFActionNamedName);
    /**
     * Returns the name of the named action.
     */
    name: PDFKit.PDFActionNamedName
    /**
     * Initializes the 
 object with the specified named action.
     */
    constructor();
}