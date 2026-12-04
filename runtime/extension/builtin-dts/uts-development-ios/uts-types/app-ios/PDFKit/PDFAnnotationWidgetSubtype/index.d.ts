import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

export class PDFAnnotationWidgetSubtype{
    /**
     * Creates a widget subtype using the specified raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A button widget type, including push buttons, checkboxes, and radio buttons.
     */
    static button: PDFKit.PDFAnnotationWidgetSubtype
    /**
     * A type that presents a list of choices the user can choose from.
     */
    static choice: PDFKit.PDFAnnotationWidgetSubtype
    /**
     * A digital signature widget type.
     */
    static signature: PDFKit.PDFAnnotationWidgetSubtype
    /**
     * A text field the user can type text in.
     */
    static text: PDFKit.PDFAnnotationWidgetSubtype
}