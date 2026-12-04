import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An abstract base class shared by content filters.
 */
export class NEFilterProvider extends NetworkExtension.NEProvider{
    /**
     * Start the filter.
     * @paramLabel completionHandler
     */
    startFilter(completionHandler: (param0: (Error))=> void): void;
    /**
     * Start the filter.
     */
    startFilter(): void;
    /**
     * Stop the filter.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stopFilter(_with: NetworkExtension.NEProviderStopReason, completionHandler: (param0: void)=> void): void;
    /**
     * Stop the filter.
     * @paramLabel with
     */
    stopFilter(_with: NetworkExtension.NEProviderStopReason): void;
    /**
     * An 
 object containing the current filter configuration.
     */
    filterConfiguration: NetworkExtension.NEFilterProviderConfiguration
    /**
     * Receives a report from the framework.
     * @paramLabel _
     */
    handle(param1: NetworkExtension.NEFilterReport): void;
    constructor();
}