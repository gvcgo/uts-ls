import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as MapKit from 'MapKit';

/**
 * An annotation view that displays a balloon-shaped marker at the designated location.
 */
export class MKMarkerAnnotationView extends MapKit.MKAnnotationView{
    /**
     * The visibility of the title text rendered beneath the marker balloon.
     */
    titleVisibility: MapKit.MKFeatureVisibility
    /**
     * The visibility of the subtitle text rendered beneath the marker balloon.
     */
    subtitleVisibility: MapKit.MKFeatureVisibility
    /**
     * The background color of the marker balloon.
     */
    markerTintColor: UIKit.UIColor
    /**
     * The color to apply to the glyph text or image.
     */
    glyphTintColor: UIKit.UIColor
    /**
     * The text to display in the marker balloon.
     */
    glyphText: Swift.String
    /**
     * An image to display in the marker balloon.
     */
    glyphImage: UIKit.UIImage
    /**
     * An image to display when the user selects the marker.
     */
    selectedGlyphImage: UIKit.UIImage
    /**
     * A Boolean that indicates whether the marker animates into position onscreen.
     */
    animatesWhenAdded: Swift.Bool
    /**
     * @paramLabel annotation
     * @paramLabel reuseIdentifier
     */
    constructor(annotation: MapKit.MKAnnotation, reuseIdentifier: Swift.String);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    constructor();
}