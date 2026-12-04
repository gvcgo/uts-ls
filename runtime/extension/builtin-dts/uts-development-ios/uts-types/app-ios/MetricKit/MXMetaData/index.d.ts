import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object containing system-level information about the device.
 */
export class MXMetaData extends ObjectiveC.NSObject{
    /**
     * The short country code for the region format setting of the device.
     */
    regionFormat: Swift.String
    /**
     * The version of the OS on the device including the type of OS, version number, and build number.
     */
    osVersion: Swift.String
    /**
     * The hardware identifier for the device.
     */
    deviceType: Swift.String
    /**
     * The value of the bundle version key in the app's property list.
     */
    applicationBuildVersion: Swift.String
    /**
     * The name of the processor architecture for the device.
     */
    platformArchitecture: Swift.String
    /**
     * Returns the contents of the metadata in JSON format.
     */
    jsonRepresentation(): Foundation.Data;
    /**
     * Returns the contents of the metadata as a dictionary.
     */
    dictionaryRepresentation(): ;
    constructor();
}