import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that coordinates time-matched delivery of data from multiple capture outputs.
 */
export class AVCaptureDataOutputSynchronizer extends ObjectiveC.NSObject{
    /**
     * Creates a capture output synchronizer for the specified capture outputs.
     * @paramLabel dataOutputs
     */
    constructor(dataOutputs: AVFoundation.AVCaptureOutput[]);
    /**
     * The list of data outputs governed by this data output synchronizer.
     */
    dataOutputs: AVFoundation.AVCaptureOutput[]
    /**
     * Designates a delegate object to receive synchronized data and a dispatch queue for delivering that data.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVCaptureDataOutputSynchronizerDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * A delegate object that receives synchronized capture data.
     */
    delegate: AVFoundation.AVCaptureDataOutputSynchronizerDelegate
    /**
     * A dispatch queue for delivering synchronized capture data.
     */
    delegateCallbackQueue: Dispatch.DispatchQueue
}