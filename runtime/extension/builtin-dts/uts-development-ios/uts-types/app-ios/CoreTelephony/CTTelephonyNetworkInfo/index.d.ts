import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * An object that provides notifications of changes to the user’s cellular service provider.
 */
export class CTTelephonyNetworkInfo extends ObjectiveC.NSObject{
    /**
     * The identifier of the service that’s currently providing data.
     */
    dataServiceIdentifier: Swift.String
    /**
     * An object that the system notifies when the data service identifier changes.
     */
    delegate: CoreTelephony.CTTelephonyNetworkInfoDelegate
    /**
     * A dictionary that contains carrier information about each service.
     */
    serviceSubscriberCellularProviders: 
    /**
     * Information about the user’s cellular service provider.
     */
    subscriberCellularProvider: CoreTelephony.CTCarrier
    /**
     * A block dispatched when there are updates to the user’s cellular provider information for any service.
     */
    serviceSubscriberCellularProvidersDidUpdateNotifier: (param0: (Swift.String))=> void
    /**
     * A block dispatched when the user’s cellular service provider information changes.
     */
    subscriberCellularProviderDidUpdateNotifier: (param0: (CoreTelephony.CTCarrier))=> void
    /**
     * A dictionary containing the current radio access technology registered to each service.
     */
    serviceCurrentRadioAccessTechnology: 
    /**
     * The current radio access technology registered with the device.
     */
    currentRadioAccessTechnology: Swift.String
    constructor();
}