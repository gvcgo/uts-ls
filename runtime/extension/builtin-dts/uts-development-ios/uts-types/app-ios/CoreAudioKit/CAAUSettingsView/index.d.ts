import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as AudioToolbox from 'AudioToolbox';

export class CAAUSettingsView extends UIKit.UIView{
    au: AudioToolbox.AUAudioUnit
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel _
     * @paramLabel numberOfItemsInSection
     */
    collectionView(param1: UIKit.UICollectionView, numberOfItemsInSection: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel cellForItemAt
     */
    collectionView(param1: UIKit.UICollectionView, cellForItemAt: Foundation.IndexPath): UIKit.UICollectionViewCell;
    /**
     * @paramLabel _
     * @paramLabel didSelectItemAt
     */
    collectionView(param1: UIKit.UICollectionView, didSelectItemAt: Foundation.IndexPath): void;
}