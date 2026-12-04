import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';
import * as CarPlay from 'CarPlay';

/**
 * An object that describes a point of interest on the template’s map and in its scrollable picker. 
 */
export class CPPointOfInterest extends ObjectiveC.NSObject{
    /**
     * Creates a point of interest for a specific location.
     * @paramLabel location
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel summary
     * @paramLabel detailTitle
     * @paramLabel detailSubtitle
     * @paramLabel detailSummary
     * @paramLabel pinImage
     * @paramLabel selectedPinImage
     */
    constructor(location: MapKit.MKMapItem, title: Swift.String, subtitle: Swift.String, summary: Swift.String, detailTitle: Swift.String, detailSubtitle: Swift.String, detailSummary: Swift.String, pinImage: UIKit.UIImage, selectedPinImage: UIKit.UIImage);
    /**
     * Creates a point of interest for a specific location.
     * @paramLabel location
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel summary
     * @paramLabel detailTitle
     * @paramLabel detailSubtitle
     * @paramLabel detailSummary
     * @paramLabel pinImage
     */
    constructor(location: MapKit.MKMapItem, title: Swift.String, subtitle: Swift.String, summary: Swift.String, detailTitle: Swift.String, detailSubtitle: Swift.String, detailSummary: Swift.String, pinImage: UIKit.UIImage);
    static pinImageSize: CoreFoundation.CGSize
    static selectedPinImageSize: CoreFoundation.CGSize
    /**
     * The map item that contains the point of interest’s geographical information.
     */
    location: MapKit.MKMapItem
    /**
     * The title that the picker’s item displays.
     */
    title: Swift.String
    /**
     * The subtitle that the picker’s item displays. 
     */
    subtitle: Swift.String
    /**
     * The summary that the picker’s item displays.
     */
    summary: Swift.String
    /**
     * The detail card’s title.
     */
    detailTitle: Swift.String
    /**
     * The detail card’s subtitle.
     */
    detailSubtitle: Swift.String
    /**
     * The detail card’s summary.
     */
    detailSummary: Swift.String
    /**
     * A custom image that the map annotation displays.
     */
    pinImage: UIKit.UIImage
    selectedPinImage: UIKit.UIImage
    /**
     * The detail card’s primary action button.
     */
    primaryButton: CarPlay.CPTextButton
    /**
     * The detail card’s secondary action button.
     */
    secondaryButton: CarPlay.CPTextButton
    /**
     * An opaque value for the point of interest.
     */
    userInfo: any
}