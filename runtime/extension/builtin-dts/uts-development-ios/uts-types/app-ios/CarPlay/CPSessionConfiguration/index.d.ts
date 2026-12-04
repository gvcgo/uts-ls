import * as ObjectiveC from 'ObjectiveC';
import * as CarPlay from 'CarPlay';

/**
 * An object that provides vehicle properties and configuration for the CarPlay environment.
 */
export class CPSessionConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a session configuration with a delegate.
     * @paramLabel delegate
     */
    constructor(delegate: CarPlay.CPSessionConfigurationDelegate);
    /**
     * A bit mask value that indicates the user interface limits.
     */
    limitedUserInterfaces: CarPlay.CPLimitableUserInterface
    /**
     * The content style that the vehicle selects.
     */
    contentStyle: CarPlay.CPContentStyle
    /**
     * An object that serves as the delegate to the session configuration. 
     */
    delegate: CarPlay.CPSessionConfigurationDelegate
}