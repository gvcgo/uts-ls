import * as MapKit from 'MapKit';
import * as CarPlay from 'CarPlay';

/**
 * The methods to handle a Point of Interest template’s events.
 */
export interface CPPointOfInterestTemplateDelegate<CPPointOfInterestTemplateDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the user selects a point of interest. 
     * @paramLabel _
     * @paramLabel didChangeMapRegion
     */
    pointOfInterestTemplate<CPPointOfInterestTemplateDelegate>(param1: CarPlay.CPPointOfInterestTemplate, didChangeMapRegion: MapKit.MKCoordinateRegion): void;
    /**
     * Tells the delegate when the user selects a point of interest. 
     * @paramLabel _
     * @paramLabel didSelectPointOfInterest
     */
    pointOfInterestTemplate<CPPointOfInterestTemplateDelegate>(param1: CarPlay.CPPointOfInterestTemplate, didSelectPointOfInterest: CarPlay.CPPointOfInterest): void;
}