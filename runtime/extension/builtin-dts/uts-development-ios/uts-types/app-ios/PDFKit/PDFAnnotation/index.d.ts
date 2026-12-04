import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as PDFKit from 'PDFKit';

/**
 * An annotation in a PDF document.
 */
export class PDFAnnotation extends ObjectiveC.NSObject{
    /**
     * Creates a PDF annotation object.
     * @paramLabel bounds
     * @paramLabel forType
     * @paramLabel withProperties
     */
    constructor(bounds: CoreFoundation.CGRect, forType: PDFKit.PDFAnnotationSubtype, withProperties: );
    /**
     * Returns the page that the annotation is associated with.
     */
    page: PDFKit.PDFPage
    /**
     * Returns the type of the annotation.
     */
    type: Swift.String
    /**
     * Returns the bounding box for the annotation in page space.
     */
    bounds: CoreFoundation.CGRect
    /**
     * Returns a Boolean value indicating whether the annotation should be displayed.
     */
    shouldDisplay: Swift.Bool
    /**
     * Returns a Boolean value indicating whether the annotation should appear when the document is printed.
     */
    shouldPrint: Swift.Bool
    /**
     * Returns the modification date of the annotation.
     */
    modificationDate: Foundation.Date
    /**
     * Returns the name of the user who created the annotation.
     */
    userName: Swift.String
    /**
     * Returns the pop-up annotation associated with an annotation.
     */
    popup: PDFKit.PDFAnnotation
    /**
     * Sets the border style for the annotation.
     */
    border: PDFKit.PDFBorder
    /**
     * Sets the stroke color for the annotation.
     */
    color: UIKit.UIColor
    /**
     * Returns the textual content (if any) associated with the annotation.
     */
    contents: Swift.String
    /**
     * An object that represents an action for a PDF element, such as a link annotation.
     */
    action: PDFKit.PDFAction
    /**
     * Returns a Boolean value that indicates whether the annotation has an appearance stream associated with it.
     */
    hasAppearanceStream: Swift.Bool
    /**
     * A Boolean value that indicates whether the annotation is in a highlighted state, such as when the mouse is down on a link annotation.
     */
    isHighlighted: Swift.Bool
    /**
     * Draws the annotation on its associated page.
     * @paramLabel with
     * @paramLabel in
     */
    draw(_with: PDFKit.PDFDisplayBox, _in: CoreGraphics.CGContext): void;
    /**
     * Sets a value in the annotation’s dictionary.
     * @paramLabel _
     * @paramLabel forAnnotationKey
     */
    setValue(param1: any, forAnnotationKey: PDFKit.PDFAnnotationKey): Swift.Bool;
    /**
     * Sets a Boolean value in the annotation’s dictionary.
     * @paramLabel _
     * @paramLabel forAnnotationKey
     */
    setBoolean(param1: Swift.Bool, forAnnotationKey: PDFKit.PDFAnnotationKey): Swift.Bool;
    /**
     * Sets a rectangle value in the annotation’s dictionary.
     * @paramLabel _
     * @paramLabel forAnnotationKey
     */
    setRect(param1: CoreFoundation.CGRect, forAnnotationKey: PDFKit.PDFAnnotationKey): Swift.Bool;
    /**
     * A dictionary that contains a deep copy of the widget’s properties.
     */
    annotationKeyValues: 
    /**
     * Returns a deep copy of the key-value pairs of properties for the specified key.
     * @paramLabel forAnnotationKey
     */
    value(forAnnotationKey: PDFKit.PDFAnnotationKey): any;
    /**
     * Removes a value from the annotation’s dictionary.
     * @paramLabel forAnnotationKey
     */
    removeValue(forAnnotationKey: PDFKit.PDFAnnotationKey): void;
    /**
     * Creates a PDF annotation object.
     */
    constructor();
    /**
     * The font the annotation uses to display text.
     */
    font: UIKit.UIFont
    /**
     * The font color the annotation uses to display text.
     */
    fontColor: UIKit.UIColor
    /**
     * The fill color for drawing a circle, line, or square annotation.
     */
    interiorColor: UIKit.UIColor
    /**
     * The alignment of the free text and text widget annotation’s text content.
     */
    alignment: UIKit.NSTextAlignment
    /**
     * The point where a line begins, in annotation-space coordinates.
     */
    startPoint: CoreFoundation.CGPoint
    /**
     * The point where a line ends, in annotation-space coordinates.
     */
    endPoint: CoreFoundation.CGPoint
    /**
     * The style of the line annotation’s starting point, such as square or filled arrowhead.
     */
    startLineStyle: PDFKit.PDFLineStyle
    /**
     * The style of the line annotation’s ending point, such as square or filled arrowhead.
     */
    endLineStyle: PDFKit.PDFLineStyle
    /**
     * Returns a line style that corresponds to the specified name.
     * @paramLabel fromName
     */
    static lineStyle(fromName: Swift.String): PDFKit.PDFLineStyle;
    /**
     * Returns the name of the line style, which matches the definition in the Adobe PDF Specification.
     * @paramLabel for
     */
    static name(_for: PDFKit.PDFLineStyle): Swift.String;
    /**
     * The type of icon to display for a pop-up text annotation.
     */
    iconType: PDFKit.PDFTextAnnotationIconType
    /**
     * An array of values that represents the points bounding the marked-up text.
     */
    quadrilateralPoints: Foundation.NSValue[]
    /**
     * The markup type that the annotation displays, either highlight, strikethrough, underline, or redact.
     */
    markupType: PDFKit.PDFMarkupType
    /**
     * The type of widget annotation, such as button, choice, or text.
     */
    widgetFieldType: PDFKit.PDFAnnotationWidgetSubtype
    /**
     * The type of button widget control, either radio button, push button, or checkbox.
     */
    widgetControlType: PDFKit.PDFWidgetControlType
    /**
     * A Boolean value that indicates whether the text widget annotation displays multiple lines.
     */
    isMultiline: Swift.Bool
    /**
     * A Boolean value that indicates whether the text widget annotation displays a password field using bullet characters.
     */
    isPasswordField: Swift.Bool
    /**
     * A Boolean value that indicates whether the annotation divides the text widget’s bounds into equally spaced segments, such as in a form entry field.
     */
    hasComb: Swift.Bool
    /**
     * The maximum number of characters the text widget annotation allows.
     */
    maximumLength: Swift.Int
    /**
     * The string value of the widget annotation.
     */
    widgetStringValue: Swift.String
    /**
     * The string value that the widget reverts to when performing a reset form action.
     */
    widgetDefaultStringValue: Swift.String
    /**
     * A Boolean value that indicates whether clicking or tapping a selected radio button toggles it to an unselected state.
     */
    allowsToggleToOff: Swift.Bool
    /**
     * A Boolean value that indicates whether radio buttons in a group turn on and off in unison.
     */
    radiosInUnison: Swift.Bool
    /**
     * A Boolean value that determines whether the widget is editable.
     */
    isReadOnly: Swift.Bool
    /**
     * A Boolean value that indicates whether the choice widget annotation is a list or a pop-up menu.
     */
    isListChoice: Swift.Bool
    /**
     * An array of strings that specifies the options in either a list or a pop-up menu.
     */
    choices: Swift.String[]
    /**
     * An array of strings that specifies the export values for items in a list or a pop-up menu.
     */
    values: Swift.String[]
    /**
     * The current state of the button widget annotation.
     */
    buttonWidgetState: PDFKit.PDFWidgetCellState
    /**
     * A string value that differentiates button widgets in the same group, such as to identify mutually exclusive radio buttons from each other.
     */
    buttonWidgetStateString: Swift.String
    /**
     * A Boolean value that indicates whether the pop-up annotation is in an opened state, displaying its text content, or in a closed state, displaying an icon.
     */
    isOpen: Swift.Bool
    /**
     * An array of bezier paths, in annotation-space coordinates, that compose the annotation.
     */
    paths: UIKit.UIBezierPath[]
    /**
     * Adds a bezier path to the ink annotation.
     * @paramLabel _
     */
    add(param1: UIKit.UIBezierPath): void;
    /**
     * Removes a bezier path from an ink annotation.
     * @paramLabel _
     */
    remove(param1: UIKit.UIBezierPath): void;
    /**
     * The destination for a link annotation.
     */
    destination: PDFKit.PDFDestination
    /**
     * A URL for a link annotation.
     */
    url: Foundation.URL
    /**
     * The widget identifier for form annotation actions and behaviors.
     */
    fieldName: Swift.String
    /**
     * The title of push button widget annotations.
     */
    caption: Swift.String
    /**
     * The color of the widget’s background.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The name of the stamp, a text or graphics annotation that emulates a rubber stamp effect. 
     */
    stampName: Swift.String
}