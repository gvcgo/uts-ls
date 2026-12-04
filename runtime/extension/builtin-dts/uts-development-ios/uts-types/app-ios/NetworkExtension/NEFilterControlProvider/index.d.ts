import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The principal class for a filter control provider extension.
 */
export class NEFilterControlProvider extends NetworkExtension.NEFilterProvider{
    /**
     * A dictionary containing sets of strings used to customize the remediation portion of the block page.
     */
    remediationMap: 
    /**
     * A dictionary containing strings to be appended to URLs.
     */
    urlAppendStringMap: 
    /**
     * Handle a request for remediation from the user.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    handleRemediation(_for: NetworkExtension.NEFilterFlow, completionHandler: (param0: (NetworkExtension.NEFilterControlVerdict))=> void): void;
    /**
     * Handle a request for remediation from the user.
     * @paramLabel for
     */
    handleRemediation(_for: NetworkExtension.NEFilterFlow): NetworkExtension.NEFilterControlVerdict;
    /**
     * Handle a request for new filtering rules.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    handleNewFlow(param1: NetworkExtension.NEFilterFlow, completionHandler: (param0: (NetworkExtension.NEFilterControlVerdict))=> void): void;
    /**
     * Handle a request for new filtering rules.
     * @paramLabel _
     */
    handleNewFlow(param1: NetworkExtension.NEFilterFlow): NetworkExtension.NEFilterControlVerdict;
    /**
     * Notify the Filter Data Provider that the filtering rules have changed on disk.
     */
    notifyRulesChanged(): void;
    constructor();
}