import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays a map with selectable points of interest.
 */
export class CPPointOfInterestTemplate extends CarPlay.CPTemplate{
    /**
     * Creates a Point of Interest template with a title, the points of interest to display, and the initial selection’s index.
     * @paramLabel title
     * @paramLabel pointsOfInterest
     * @paramLabel selectedIndex
     */
    constructor(title: Swift.String, pointsOfInterest: CarPlay.CPPointOfInterest[], selectedIndex: Swift.Int);
    /**
     * The scrollable picker’s title.
     */
    title: Swift.String
    /**
     * Updates the points of interest and the current selection.
     * @paramLabel _
     * @paramLabel selectedIndex
     */
    setPointsOfInterest(param1: CarPlay.CPPointOfInterest[], selectedIndex: Swift.Int): void;
    /**
     * The points of interest the template displays on the map and in the scrollable picker.
     */
    pointsOfInterest: CarPlay.CPPointOfInterest[]
    /**
     * The current selection’s index.
     */
    selectedIndex: Swift.Int
    /**
     * The object that serves as the template’s delegate.
     */
    pointOfInterestDelegate: CarPlay.CPPointOfInterestTemplateDelegate
}