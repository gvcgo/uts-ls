import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * A 
 object is an element in a tree-structured hierarchy that can represent the structure of a PDF document.
 */
export class PDFOutline extends ObjectiveC.NSObject{
    /**
     * Initializes a 
 object.
     */
    constructor();
    /**
     * Returns the document with which the outline is associated.
     */
    document: PDFKit.PDFDocument
    /**
     * Returns the parent outline object of the outline (returns 
 if called on the root outline object).
     */
    parent: PDFKit.PDFOutline
    /**
     * Returns the number of child outline objects in the outline.
     */
    numberOfChildren: Swift.Int
    /**
     * Returns the index of the outline.
     */
    index: Swift.Int
    /**
     * Returns the child outline object at the specified index.
     * @paramLabel at
     */
    child(at: Swift.Int): PDFKit.PDFOutline;
    /**
     * Inserts the specified outline object at the specified index.
     * @paramLabel _
     * @paramLabel at
     */
    insertChild(param1: PDFKit.PDFOutline, at: Swift.Int): void;
    /**
     * Removes the outline object from its parent (does nothing if outline object is the root outline object).
     */
    removeFromParent(): void;
    /**
     * Returns the label for the outline.
     */
    label: Swift.String
    /**
     * Returns a Boolean value that indicates whether the outline object is initially disclosed.
     */
    isOpen: Swift.Bool
    /**
     * Returns the destination associated with the outline.
     */
    destination: PDFKit.PDFDestination
    /**
     * Returns the action performed when users click the outline.
     */
    action: PDFKit.PDFAction
}