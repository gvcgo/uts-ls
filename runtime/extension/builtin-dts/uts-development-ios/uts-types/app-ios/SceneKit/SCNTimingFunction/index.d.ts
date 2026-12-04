import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as SceneKit from 'SceneKit';

export class SCNTimingFunction extends ObjectiveC.NSObject{
    /**
     * @paramLabel timingMode
     */
    constructor(timingMode: SceneKit.SCNActionTimingMode);
    /**
     * @paramLabel caMediaTimingFunction
     */
    constructor(caMediaTimingFunction: QuartzCore.CAMediaTimingFunction);
    constructor();
}