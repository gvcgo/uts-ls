import * as CarPlay from 'CarPlay';

/**
 * The methods that templates use to provide buttons for the navigation bar.
 */
export interface CPBarButtonProviding<CPBarButtonProviding> extends NSObjectProtocol{
    /**
     * An array of bar buttons to display on the leading side of the navigation bar.
     */
    leadingNavigationBarButtons: CarPlay.CPBarButton[]
    /**
     * An array of bar buttons to display on the trailing side of the navigation bar.
     */
    trailingNavigationBarButtons: CarPlay.CPBarButton[]
    /**
     * A button to display as the Back button on the navigation bar.
     */
    backButton: CarPlay.CPBarButton
}