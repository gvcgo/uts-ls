import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PDFKit from 'PDFKit';

/**
 * 
, a subclass of 
, defines methods for getting and setting the URL associated with a URL action. 
 */
export class PDFActionURL extends PDFKit.PDFAction{
    /**
     * Initializes a URL action with the specified URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Returns the URL associated with the URL action.
     */
    url: Foundation.URL
    /**
     * Initializes a URL action with the specified URL.
     */
    constructor();
}