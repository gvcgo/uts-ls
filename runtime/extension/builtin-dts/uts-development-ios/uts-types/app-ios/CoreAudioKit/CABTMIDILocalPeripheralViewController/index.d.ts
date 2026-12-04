import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreAudioKit from 'CoreAudioKit';

/**
 * A view controller that advertises an iOS device as a Bluetooth-based MIDI peripheral.
 */
export class CABTMIDILocalPeripheralViewController extends UIKit.UIViewController{
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}