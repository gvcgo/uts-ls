import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * The type of annotation, such as circle, text, or ink.
 */
export class PDFAnnotationSubtype{
    /**
     * Creates an annotation subtype using the specified raw string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An annotation that displays a collapsible note that contains text.
     */
    static text: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that provides a hyperlink to a location in the document, or an action to perform when the user clicks or taps it.
     */
    static link: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that displays an editable text field.
     */
    static freeText: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that displays a single straight line.
     */
    static line: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that displays a square shape.
     */
    static square: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that renders a circle shape.
     */
    static circle: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that highlights text.
     */
    static highlight: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that underlines text.
     */
    static underline: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that strikes out text.
     */
    static strikeOut: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that represents a freehand scribble.
     */
    static ink: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that displays text or a graphic as if a rubber stamp imprints it on the page.
     */
    static stamp: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that displays text in a pop-up window for entry and editing.
     */
    static popup: PDFKit.PDFAnnotationSubtype
    /**
     * An annotation that displays interactive form elements, including text or signature fields, radio buttons, checkboxes, push buttons, pop-ups, and tables.
     */
    static widget: PDFKit.PDFAnnotationSubtype
}