import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

/**
 * Keys for setting properties of annotations.
 */
export class PDFAnnotationKey{
    /**
     * Creates an annotation key using the specified raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A dictionary that contains properties for controlling the annotation’s visual appearance.
     */
    static appearanceDictionary: PDFKit.PDFAnnotationKey
    /**
     * A string that specifies the appearance stream for the annotation.
     */
    static appearanceState: PDFKit.PDFAnnotationKey
    /**
     * An array of integers or border objects that describes the border of the annotation.
     */
    static border: PDFKit.PDFAnnotationKey
    /**
     * An array of floats or a color object that specifies the annotation’s color.
     */
    static color: PDFKit.PDFAnnotationKey
    /**
     * The text that the annotation displays or represents.
     */
    static contents: PDFKit.PDFAnnotationKey
    /**
     * An integer value that specifies flags for the annotation.
     */
    static flags: PDFKit.PDFAnnotationKey
    /**
     * The date, or string representation of a date, of the annotation’s most recent modification.
     */
    static date: PDFKit.PDFAnnotationKey
    /**
     * A string that uniquely identifies the annotation among all annotations on the same page.
     */
    static name: PDFKit.PDFAnnotationKey
    /**
     * A dictionary or PDF page object that includes the annotation.
     */
    static page: PDFKit.PDFAnnotationKey
    /**
     * The rectangle that the annotation occupies on the page, in page-space coordinates.
     */
    static rect: PDFKit.PDFAnnotationKey
    /**
     * The type of annotation that the entries in a dictionary describe.
     */
    static subtype: PDFKit.PDFAnnotationKey
    /**
     * A dictionary or PDF action object that represents an action to take, such as when the user clicks or taps a button.
     */
    static action: PDFKit.PDFAnnotationKey
    /**
     * A dictionary or PDF action object that represents additional actions an annotation can perform, such as when it receives input focus.
     */
    static additionalActions: PDFKit.PDFAnnotationKey
    /**
     * A dictionary that contains the properties of the annotation’s border.
     */
    static borderStyle: PDFKit.PDFAnnotationKey
    /**
     * A string value a free text annotation uses to format the text.
     */
    static defaultAppearance: PDFKit.PDFAnnotationKey
    /**
     * An array, name, or string that represents the destination of an action.
     */
    static destination: PDFKit.PDFAnnotationKey
    /**
     * A string value that defines the way an annotation highlights when the user activates it, such as when clicking or tapping a link.
     */
    static highlightingMode: PDFKit.PDFAnnotationKey
    /**
     * An array of arrays that represents stroked paths.
     */
    static inklist: PDFKit.PDFAnnotationKey
    /**
     * An array of floating point values or a PDF color object that annotations use to fill interior space, such as line endings, squares, or circles.
     */
    static interiorColor: PDFKit.PDFAnnotationKey
    /**
     * An array of floating point values that specifies the starting and ending points, in page-space coordinates, of a line.
     */
    static linePoints: PDFKit.PDFAnnotationKey
    /**
     * An array of string values that specifies the styles to use for the ends of lines.
     */
    static lineEndingStyles: PDFKit.PDFAnnotationKey
    /**
     * A string value that specifies the name of an icon for a text or stamp annotation.
     */
    static iconName: PDFKit.PDFAnnotationKey
    /**
     * A Boolean value that specifies whether the pop-up is in an opened state, showing its text content, or in a closed state and showing an icon.
     */
    static open: PDFKit.PDFAnnotationKey
    /**
     * A dictionary or annotation object that a pop-up or widget belongs to.
     */
    static parent: PDFKit.PDFAnnotationKey
    /**
     * A dictionary or annotation object that specifies the annotation to pop up for text entry or editing.
     */
    static popup: PDFKit.PDFAnnotationKey
    /**
     * An integer value that specifies left, right, or center justification.
     */
    static quadding: PDFKit.PDFAnnotationKey
    /**
     * An array of floating point values that specifies a rectangular region of a page.
     */
    static quadPoints: PDFKit.PDFAnnotationKey
    /**
     * A string that represents the title of the annotation.
     */
    static textLabel: PDFKit.PDFAnnotationKey
    /**
     * A string that a push button widgets displays when it’s in a pressed state.
     */
    static widgetDownCaption: PDFKit.PDFAnnotationKey
    /**
     * An array of floating point values or a PDF color object that specifies the widget’s border color.
     */
    static widgetBorderColor: PDFKit.PDFAnnotationKey
    /**
     * An array of floating point values or a PDF color object that specifies the widget’s background color.
     */
    static widgetBackgroundColor: PDFKit.PDFAnnotationKey
    /**
     * A string that a push button widget displays when it isn’t in a pressed state.
     */
    static widgetCaption: PDFKit.PDFAnnotationKey
    /**
     * A default value for the widget.
     */
    static widgetDefaultValue: PDFKit.PDFAnnotationKey
    /**
     * An integer value that specifies flags for a widget.
     */
    static widgetFieldFlags: PDFKit.PDFAnnotationKey
    /**
     * A string that specifies the type of widget, such as button, checkbox, or signature field.
     */
    static widgetFieldType: PDFKit.PDFAnnotationKey
    /**
     * A dictionary or appearance characteristic object that contains properties for controlling the widget’s visual appearance.
     */
    static widgetAppearanceDictionary: PDFKit.PDFAnnotationKey
    /**
     * An integer value that specifies the maximum length of a text field, in characters.
     */
    static widgetMaxLen: PDFKit.PDFAnnotationKey
    /**
     * An array that specifies the options to present in radio buttons or choice lists.
     */
    static widgetOptions: PDFKit.PDFAnnotationKey
    /**
     * An integer value that specifies the rotation of the widget.
     */
    static widgetRotation: PDFKit.PDFAnnotationKey
    /**
     * A string that push button widgets display when the pointer is over the button, but not clicking it.
     */
    static widgetRolloverCaption: PDFKit.PDFAnnotationKey
    /**
     * A user-visible alternative field name that identifies the widget, typically for accessibility purposes.
     */
    static widgetTextLabelUI: PDFKit.PDFAnnotationKey
    /**
     * The widget’s value, typically for text and choice widgets.
     */
    static widgetValue: PDFKit.PDFAnnotationKey
}