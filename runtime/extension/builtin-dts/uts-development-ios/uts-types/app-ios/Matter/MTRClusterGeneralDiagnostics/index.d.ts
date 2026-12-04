import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterGeneralDiagnostics extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    testEventTrigger(_with: Matter.MTRGeneralDiagnosticsClusterTestEventTriggerParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    testEventTrigger(_with: Matter.MTRGeneralDiagnosticsClusterTestEventTriggerParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeNetworkInterfaces(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRebootCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeUpTime(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTotalOperationalHours(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBootReasons(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveHardwareFaults(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveRadioFaults(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveNetworkFaults(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTestEventTriggersEnabled(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}